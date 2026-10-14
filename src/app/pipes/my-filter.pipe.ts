import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myFilter'
})
export class MyFilterPipe implements PipeTransform {

  transform(objs:any[],ch:string):any {
    if(!objs||!ch||ch.trim()===''){
    return [];
    }
  
  ch=ch.toLowerCase();
  return objs.filter((obj:any)=>{
    const firstName=(obj?.user?.firstName??'').toLowerCase();
    const lastName=(obj?.user?.lastName??'').toLowerCase();
    return firstName.includes(ch!) || lastName.includes(ch!);

  });

}
}
