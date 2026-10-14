import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myTraining'
})
export class MyTrainingPipe implements PipeTransform {

  transform(objs:any[],ch:string):any {
    if(!objs||!ch||ch.trim()===''){
    return [];
    }
  
  ch=ch.toLowerCase();
  return objs.filter((obj:any)=>{
    const name=(obj?.training?.name??'').toLowerCase();
    return name.includes(ch);

  });

}
}
