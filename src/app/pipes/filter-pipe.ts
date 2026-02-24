import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone:true
})
export class FilterPipe implements PipeTransform {

  transform(todos:{id:number,title:string,completed:Boolean}[], searchText: string): any[] {
    if (!todos || !searchText) {
      return todos;
    }

    return todos.filter(todo =>
      todo.title.toLowerCase().includes(searchText.toLowerCase())
    );
  }
}