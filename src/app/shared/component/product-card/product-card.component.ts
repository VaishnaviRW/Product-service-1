import { Component, OnInit } from '@angular/core';
import { iprod } from '../../model/product';
import { ProductService } from '../../services/product.service';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
productArr:Array<iprod>=[]
  constructor(private _productser :ProductService,
   private _matdailog : MatDialog,
        private _snackbar :SnackbarService
  ) { }

  ngOnInit(): void {
    this._productser.fetchproduct()
    .subscribe({
      next:data=> {
        this.productArr=data
      }
    })
  }


  trackbyproduct(index:number, prouduct:iprod){
    return prouduct.id
  }


  removed(id:string){
    let config=new MatDialogConfig()
    config.disableClose=true
    config.data= `Are you sure you  want to remove this  products? `
    let matref= this._matdailog.open(GetconfirmComponent, config)
    matref.afterClosed()
    .subscribe((isconform) => {
      if(isconform){
 this._productser.removedproduct(id)
    .subscribe({
      next:data=>{
       
        this._snackbar.opensnackbar(data.msg)
      },
      error:err=>{
        this._snackbar.opensnackbar(err.msg)

      }
    })
      }
    })
   
  }


  oneditt(proud:iprod){
    this._productser.editemitpatch(proud)
  }

}
