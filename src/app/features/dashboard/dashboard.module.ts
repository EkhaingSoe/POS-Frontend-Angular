import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardMainComponent } from './dashboard-main/dashboard-main.component';
import { SalesChartComponent } from './sales-chart/sales-chart.component';
import { TopProductsComponent } from './top-products/top-products.component';
import { RecentOrdersComponent } from './recent-orders/recent-orders.component';


@NgModule({
  declarations: [
    DashboardMainComponent,
    SalesChartComponent,
    TopProductsComponent,
    RecentOrdersComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
