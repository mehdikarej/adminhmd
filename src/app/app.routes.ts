import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';
import { ViewAllclientsComponent } from './components/view-allclients/view-allclients.component';
import { ViewAllinvoicesComponent } from './components/view-allinvoices/view-allinvoices.component';
import { ViewAlltrainingsComponent } from './components/view-alltrainings/view-alltrainings.component';
import { AddTrainingComponent } from './components/add-training/add-training.component';
import { MonthlySalesFiguresComponent } from './components/monthly-sales-figures/monthly-sales-figures.component';
import { TrainingClientsComponent } from './components/training-clients/training-clients.component';
import { GetEstimateInvoiceComponent } from './components/get-estimate-invoice/get-estimate-invoice.component';
import { GetEstimateComponent } from './components/get-estimate/get-estimate.component';
import { SendingEstimatetrainingComponent } from './components/sending-estimatetraining/sending-estimatetraining.component';
import { AddInvoiceComponent } from './components/add-invoice/add-invoice.component';
import { SearchInvoiceEstimateComponent } from './components/search-invoice-estimate/search-invoice-estimate.component';
import { AddEstimateComponent } from './components/add-estimate/add-estimate.component';
import { EditClientComponent } from './components/edit-client/edit-client.component';
import { EditTrainingComponent } from './components/edit-training/edit-training.component';
import { ViewAllestimatesComponent } from './components/view-allestimates/view-allestimates.component';
import { EditEstimateComponent } from './components/edit-estimate/edit-estimate.component';
import { InvoiceComponent } from './components/invoice/invoice.component';
import { ViewClientComponent } from './components/view-client/view-client.component';
import { ViewTrainingComponent } from './components/view-training/view-training.component';
import { ViewEstimateComponent } from './components/view-estimate/view-estimate.component';
import { ViewInvoiceComponent } from './components/view-invoice/view-invoice.component';

export const routes: Routes = [
    {path:"",component:HomeComponent},//http:localhost:4200
    {path:"signupAdmin",component:SignupComponent},//http://localhost:4200/signupAdmin
    {path:"signupanAccountant",component:SignupComponent},//http://localhost:4200/signupAnAccountant
    {path:"signup",component:SignupComponent},//http://localhost:4200/signup
    {path:"login",component:LoginComponent},//http://localhost:4200/login
    {path:"editClient/:id",component:EditClientComponent},//http://localhost:4200/editClient
    {path:"editTraining/:id",component:EditTrainingComponent},//http://localhost:4200/editTraining
    {path:"editEstimate/:id",component:EditEstimateComponent},//http://localhost:4200/editEstimate
    {path:"viewAllClients",component:ViewAllclientsComponent},//http://localhost:4200/viewAllclients
    {path:"viewAllInvoices",component:ViewAllinvoicesComponent},//http://localhost:4200/viewAllinvoices
    {path:"viewAllTrainings",component:ViewAlltrainingsComponent},//http://localhost:4200/viewAlltrainings
    {path:"viewAllEstimates",component:ViewAllestimatesComponent},//http://localhost:4200/viewAllestimates
    {path:"addTraining",component:AddTrainingComponent},//http://localhost:4200/add-training
    {path:"monthlySalesFigures",component:MonthlySalesFiguresComponent},//http://localhost:4200/monthlySalesfigures
    {path:"trainingClients",component:TrainingClientsComponent},//http://localhost:4200/trainingClients

    {path:"getEstimateInvoice",component:GetEstimateInvoiceComponent},//http://localhost:4200/getEstimateInvoice
    {path:"getEstimate",component:GetEstimateComponent},//http://localhost:4200/getEstimate
    {path:"addEstimate/:id",component:AddEstimateComponent},//http://localhost:4200/addEstimate
    {path:"sendingEstimateInvoice",component:SendingEstimatetrainingComponent},//http://localhost:4200/sendingEstimateInvoice
    {path:"addInvoice",component:AddInvoiceComponent},//http://localhost:4200/addInvoice
    {path:"addTraining",component:AddTrainingComponent},//http://localhost:4200/addTraining
    {path:"searchInvoiceEstimate",component:SearchInvoiceEstimateComponent},
    {path:"invoice/:id",component:InvoiceComponent},//http://localhost:4200/invoice/id
    {path:"viewClient/:id",component:ViewClientComponent},//http://localhost:4200/viewClient/id
    {path:"viewTraining/:id",component:ViewTrainingComponent},//http://localhost:4200/viewTraining/id
    {path:"viewEstimate/:id",component:ViewEstimateComponent},//http://localhost:4200/viewInvoice
    {path:"viewInvoice/:id",component:ViewInvoiceComponent}
];
