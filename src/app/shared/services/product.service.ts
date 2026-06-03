import { Injectable } from '@angular/core';
import { iprod, ires } from '../model/product';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
private editsubject$:Subject<iprod>=new Subject<iprod>()

editobservable=this.editsubject$ as Observable <iprod>



productArr:Array<iprod> = [
    {
      id: "p101",
      title: "Samsung 43-inch Smart LED TV",
      price: 32999,
      description: "Full HD Smart LED TV with built-in streaming apps",
      image: "https://picsum.photos/id/1/600/400"
    },
    {
      id: "p102",
      title: "LG 50-inch 4K UHD LED TV",
      price: 45999,
      description: "4K Ultra HD Smart TV with HDR support",
      image: "https://picsum.photos/id/20/600/400"
    },
    {
      id: "p103",
      title: "Sony 55-inch Bravia LED TV",
      price: 62999,
      description: "Premium 4K Smart LED TV with Dolby Audio",
      image: "https://picsum.photos/id/24/600/400"
    },
    {
      id: "p108",
      title: "OnePlus 43-inch Y Series LED TV",
      price: 24999,
      description: "Smart Android TV with bezel-less design",
      image: "https://picsum.photos/id/42/600/400"
    },
    {
      id: "p109",
      title: "Xiaomi 50-inch Smart LED TV",
      price: 37999,
      description: "4K Smart TV with PatchWall and Android TV",
      image: "https://picsum.photos/id/60/600/400"
    }
  
];
  constructor() { }

  editemitpatch(product:iprod){
    this.editsubject$.next(product)
  }


  fetchproduct():Observable<Array<iprod>>{
    return of(this.productArr)
  }

  createaddproud(proud:iprod):Observable<ires<iprod>>{
    this.productArr.push(proud)

    return of({
      msg:`Products  ${proud.title}  added successfully `,
      data:proud
    })

  }


  removedproduct(prodid:string):Observable<ires<iprod>>{
    let getindex=this.productArr.findIndex(p => (p.id===prodid))
   let removed= this.productArr.splice(getindex, 1)
    return of({
      msg:`Product ${removed[0].id}  removed successfully `,
      data:removed[0]
    })
  }


  productupdate(updateproud:iprod):Observable<ires<iprod>>{
    let getindex=this.productArr.findIndex(p => (p.id===updateproud.id))
    this.productArr[getindex]=updateproud

      return of({
      msg:`Product  ${updateproud.title}  updated successfully `,
      data:updateproud
    })
  }
}
