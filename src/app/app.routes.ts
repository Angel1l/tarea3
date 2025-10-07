import { Routes } from '@angular/router';
import { Busqueda } from './consumo_api/pages/busqueda/busqueda';
import { Producto } from './consumo_api/pages/producto/producto';
import { Principal } from './consumo_api/components/principal/principal';
import { Pago } from './consumo_api/components/pago/pago';
import { Clientes } from './consumo_api/components/clientes/clientes';
import { Mensaje } from './consumo_api/components/mensaje/mensaje';

export const routes: Routes = [
    {
        path:'dashboard',
        loadComponent:()=>import('./consumo_api/pages/dashboard/dashboard').then((m)=>m.Dashboard),
    
        children:[
            {
                path:'busqueda',
                loadComponent:()=> import('./consumo_api/pages/busqueda/busqueda').then(m=>Busqueda)
            },
             {
                path:'producto',
                loadComponent:()=> import('./consumo_api/pages/producto/producto').then(m=>Producto)
            },
            {
                path:'principal',
                loadComponent:()=> import('./consumo_api/pages/menu/menu').then(m=>Principal)
            },
            {
                path:'pago',
                loadComponent:()=> import('./consumo_api/pages/pagos/pagos').then(m=>Pago)
            },
            {
                path:'clientes',
                loadComponent:()=> import('./consumo_api/components/clientes/clientes').then(m=>Clientes)
            },
            {
                path:'mensaje',
                loadComponent:()=> import('./consumo_api/components/mensaje/mensaje').then(m=>Mensaje)
            },
            {
                path:'**',
                redirectTo:'busqueda'
            },
            
        ]
    },
    {
        path:'**',
        redirectTo:'dashboard'
    }
];
