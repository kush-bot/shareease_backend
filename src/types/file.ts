export interface FileMeta{
    originalName:string,
    path:string,
    destination:string,
    expireAt:number,
    encoding:string

}


export const files = new Map<string,FileMeta>();