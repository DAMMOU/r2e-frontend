import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth/auth.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  isAuthenticated = false;
  currentUser: any = null;
  currentLang = 'fr';

  constructor(
    private authService: AuthService,
    private router: Router,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    // S'abonner à l'état d'authentification
    this.authService.isAuthenticated().subscribe(auth => {
      this.isAuthenticated = auth;
      if (auth) {
        this.currentUser = this.authService.getCurrentUser();
      } else {
        this.currentUser = null;
      }
    });
    // Initialiser la langue actuelle
    const savedLang = localStorage.getItem('userLanguage') || 'fr';
    this.translate.use(savedLang);
    this.currentLang = savedLang;
  }

  switchLanguage(language: string) {
    // Quand on change la langue
    this.translate.use(language);
    this.currentLang = language;
    localStorage.setItem('userLanguage', language);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }




}