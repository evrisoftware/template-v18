import {NgOptimizedImage} from '@angular/common';
import {Component, input} from '@angular/core';
import {BusinessInformation, SocialSite} from '../interfaces';

@Component({
  selector: 'footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  standalone: true,
  imports: [NgOptimizedImage],
})
export class Footer {
  businessInformation = input<BusinessInformation>();

  socialSites: SocialSite[] = [
    {
      url: 'https://www.facebook.com',
      name: 'Facebook',
      image: 'assets/SocialMedia/facebook-logo-white.png',
    },
    {
      url: 'https://www.instagram.com',
      name: 'Instagram',
      image: 'assets/SocialMedia/instagram-logo-white.png',
    },
    {
      url: 'https://www.tiktok.com',
      name: 'TikTok',
      image: 'assets/SocialMedia/tiktok-logo-white.png',
    },
    {
      url: 'https://www.whatsapp.com',
      name: 'WhatsApp',
      image: 'assets/SocialMedia/whatsapp-logo-white.png',
    },
    {
      url: 'https://www.twitter.com',
      name: 'X - Twitter',
      image: 'assets/SocialMedia/x-logo-white.png',
    },
  ];
}
