"use client";
export function getData(key:string):any{if(typeof window==="undefined")return null;try{return JSON.parse(localStorage.getItem(key)||"null")}catch{return null}}
export function setData(key:string,val:any){if(typeof window!=="undefined")localStorage.setItem(key,JSON.stringify(val))}
