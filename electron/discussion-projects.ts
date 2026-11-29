import {constants} from 'node:fs';
import {lstat,open,realpath,stat} from 'node:fs/promises';
import path from 'node:path';
import type {DiscussionConfig,PaneId} from './contracts';

export type DiscussionFile = {path:string; text:string};
const maxBytes = 16 * 1024;

async function readProjectFile(root:string,relative:string):Promise<DiscussionFile>{
  const parts=relative.split(/[\\/]/);
  if(parts.some(part=>!part || part.startsWith('.') || /[\x00-\x1f:]/u.test(part) || /[. ]$/.test(part))){
    throw new Error('請輸入專案內的相對檔案路徑，不可使用隱藏路徑或上層目錄。');
  }
  let target=root;
  for(const [index,part] of parts.entries()){
    target=path.join(target,part);
    const entry=await lstat(target);
    if(entry.isSymbolicLink() || (index<parts.length-1 ? !entry.isDirectory() : !entry.isFile())){
      throw new Error('請選擇一般文字檔案，不可使用連結。');
    }
  }
  const resolved=await realpath(target);
  const inside=path.relative(root,resolved);
  if(!inside || inside==='..' || inside.startsWith('..'+path.sep) || path.isAbsolute(inside)){
    throw new Error('檔案不在選取的專案內。');
  }

  const handle=await open(resolved,constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0));
  try{
    const file=await handle.stat();
    if(!file.isFile() || file.size>maxBytes)throw new Error('單檔限 16 KiB 的一般 UTF-8 文字檔。');
    const content=Buffer.alloc(maxBytes+1);
    let size=0;
    while(size<content.length){
      const {bytesRead}=await handle.read(content,size,content.length-size,null);
      if(!bytesRead)break;
      size+=bytesRead;
    }
    if(size>maxBytes || content.subarray(0,size).includes(0))throw new Error('單檔限 16 KiB 的一般 UTF-8 文字檔。');
    const text=new TextDecoder('utf-8',{fatal:true}).decode(content.subarray(0,size));
    return {path:parts.join('/'),text};
  }finally{await handle.close();}
}

export async function readDiscussionProjects(config:DiscussionConfig,signal:AbortSignal,allowed?:(folder:string)=>boolean):Promise<Partial<Record<PaneId,DiscussionFile[]>>>{
  if(!config.projects)return {};
  const result:Partial<Record<PaneId,DiscussionFile[]>>={};
  const cache=new Map<string,DiscussionFile>();
  for(const id of config.participants){
    signal.throwIfAborted();
    const project=config.projects[id];
    if(!project || !path.isAbsolute(project.folder))throw new Error(`${id} 尚未選擇專案。`);
    const root=await realpath(project.folder).catch(()=>undefined);
    if(!root || (allowed && !allowed(root)) || !(await stat(root)).isDirectory()){
      throw new Error(`${id} 的專案已不存在或不在允許範圍內。`);
    }
    const files:DiscussionFile[]=[];
    for(const relative of new Set(project.files)){
      signal.throwIfAborted();
      const key=JSON.stringify([root,relative]);
      try{
        const file=cache.get(key)??await readProjectFile(root,relative);
        cache.set(key,file);
        files.push(file);
      }catch(error){
        const detail=error instanceof Error && !('code' in error) && !(error instanceof TypeError) ? error.message : '無法讀取 UTF-8 文字檔。';
        throw new Error(`${id} 的檔案 ${relative}：${detail}`);
      }
    }
    result[id]=files;
  }
  return result;
}
