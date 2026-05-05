import { Component } from '@angular/core';
import { ContainerComponent } from '../../shared/components/container/container.component';
import { BannerComponent } from '../../shared/components/banner/banner.component';
import { EmCartazComponent } from '../../shared/components/em-cartaz/em-cartaz.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ContainerComponent, BannerComponent, EmCartazComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
