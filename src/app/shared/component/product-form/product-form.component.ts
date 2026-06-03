import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { iprod } from '../../model/product';
import { ProductService } from '../../services/product.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
@ViewChild('productform') productform!:NgForm
isineditmode:boolean=false
editobj!:iprod
  constructor(private _productserv :ProductService,
    private _snackbar :SnackbarService
  ) { }

  ngOnInit(): void {
    this._productserv.editobservable
    .subscribe({
      next:data=> {
        this.productform.form.patchValue(data)
        this.isineditmode=true
        this.editobj=data
      }
    })
  }


  
  onsubmitproduct(){
if(this.productform.valid){
  let new_proud:iprod={
    ...this.productform.value,
    id:Date.now().toString()
  }
  this._productserv.createaddproud(new_proud)
  .subscribe({
    next:data=>{
      this._snackbar.opensnackbar(data.msg)
      this.productform.reset()
    },
    error:err=> {
      this._snackbar.opensnackbar(err.msg)

    }
  })
  
}
  }


  onupdate(){
    if(this.productform.valid){
      let new_productup:iprod={
        ...this.productform.value,
        id:this.editobj.id
      }
      this._productserv.productupdate(new_productup)
      .subscribe({
        next:data=> {
          this._snackbar.opensnackbar(data.msg)
          this.productform.reset()
          this.isineditmode=false
        },
        error:err=> {
          this._snackbar.opensnackbar(err.msg)

        }
      })
    }
  }

}
