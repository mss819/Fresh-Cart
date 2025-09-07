import { authGuard } from './core/guards/auth-guard';
import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './core/layouts/blank-layout/blank-layout.component';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { HomeComponent } from './features/home/home.component';
import { CartComponent } from './features/cart/cart.component';
import { ProductsComponent } from './features/products/products.component';
import { BrandsComponent } from './features/brands/brands.component';
import { CategoriesComponent } from './features/categories/categories.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { DetailsComponent } from './features/details/details.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { isloggedGuard } from './core/guards/islogged-guard';
import { WishListComponent } from './features/wish-list/wish-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [isloggedGuard],

    children: [
      { path: 'login', component: LoginComponent, title: 'login bage' },
      { path: 'register', component: RegisterComponent },
    ],
  },
  {
    path: '',
    component: BlankLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'home', component: HomeComponent, title: 'Home Page' },
      { path: 'cart', component: CartComponent, title: 'Cart Page' },
      {
        path: 'products',
        component: ProductsComponent,
        title: 'Products Page',
      },
      { path: 'brands', component: BrandsComponent, title: 'Brands Page' },
      {
        path: 'categories',
        component: CategoriesComponent,
        title: 'Categories Page',
      },
      {
        path: 'wishlist/:slug/:id',
        component: WishListComponent,
        title: 'Wish List Page',
      },
      {
        path: 'wishlist/:id',
        component: WishListComponent,
        title: 'Wish List Page',
      },
      {
        path: 'checkout',
        component: CheckoutComponent,
        title: 'Checkout Page',
      },
      {
        path: 'details/:slug/:id',
        component: DetailsComponent,
        title: 'Details Page',
      },
      {
        path: 'details/:id',
        component: DetailsComponent,
        title: 'Details Page',
      },
      { path: '**', component: NotfoundComponent, title: 'Not Found Page' },
    ],
  },
];
