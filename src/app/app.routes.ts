
import { Routes } from '@angular/router';
import { RegisterationComponent } from './registeration/registeration.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './auth.guard';
import { ProductComponent } from './product/product.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductTableComponent } from './product-table/product-table.component';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    {path:"register", component: RegisterationComponent},
    {path:"register/:id", component: RegisterationComponent},
    {path:"login",component:LoginComponent},
    {path:"product",component: ProductComponent},
    {path:"product/:id",component: ProductComponent},
    {path:"productList",component: ProductListComponent,canActivate: [authGuard]},
    {path:"productTable",component: ProductTableComponent},
    {
        path: 'profile',
        loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent)
    },
      
    {path:"dialog",component: ConfirmDialogComponent},
];
