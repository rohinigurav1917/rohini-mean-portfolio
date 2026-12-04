import {
  Component,
  OnInit,
  AfterViewChecked,
  HostListener,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from './services/portfolio.service';
import { PortfolioProfile } from './models/portfolio.model';

declare var bootstrap: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, AfterViewChecked, OnDestroy {
  profile: PortfolioProfile | null = null;
  loadError = '';
  photoError = false;
  isScrolled = false;
  activeSection = 'home';
  showBackToTop = false;

  // Typed text effect state
  displayedRole = 'MCA Student • Full-Stack Developer • Software Developer';
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typingTimer: any;
  private observersInitialized = false;

  // Contact form state
  contactData = { name: '', email: '', subject: '', message: '' };
  submitted = false;
  isSending = false;
  sendSuccess = false;
  sendError = '';

  constructor(
    private portfolioService: PortfolioService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.portfolioService.getPortfolio().subscribe({
      next: (data) => {
        this.profile = data;
        this.cdr.detectChanges();
        this.startTypingEffect();
      },
      error: (err) => {
        console.error('Failed to load portfolio from API:', err);
        this.loadError =
          'Unable to connect to backend (http://localhost:5000/api/portfolio). Make sure node server.js is running.';
        this.cdr.detectChanges();
      }
    });
  }

  ngAfterViewChecked(): void {
    if (this.profile && !this.observersInitialized) {
      this.observersInitialized = true;
      this.initScrollAnimations();
    }
  }

  ngOnDestroy(): void {
    if (this.typingTimer) clearTimeout(this.typingTimer);
  }

  onPhotoError(): void {
    this.photoError = true;
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const scrollPos = window.scrollY;
    this.isScrolled = scrollPos > 30;
    this.showBackToTop = scrollPos > 400;

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((sec: any) => {
      if (scrollPos >= sec.offsetTop - 100) {
        this.activeSection = sec.getAttribute('id');
      }
    });
  }

  closeMobileNav(): void {
    const toggler = document.querySelector('.navbar-collapse');
    if (toggler && toggler.classList.contains('show') && typeof bootstrap !== 'undefined') {
      const bsCollapse = bootstrap.Collapse.getInstance(toggler);
      if (bsCollapse) bsCollapse.hide();
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private startTypingEffect(): void {
    const roles = this.profile?.roles?.length
      ? this.profile.roles
      : ['MCA Student', 'Full-Stack Developer', 'Software Developer'];

    const type = () => {
      const current = roles[this.roleIndex];
      if (this.isDeleting) {
        this.displayedRole = current.substring(0, this.charIndex--);
      } else {
        this.displayedRole = current.substring(0, this.charIndex++);
      }
      this.cdr.detectChanges();

      if (!this.isDeleting && this.charIndex === current.length + 1) {
        this.isDeleting = true;
        this.typingTimer = setTimeout(type, 1600);
        return;
      }
      if (this.isDeleting && this.charIndex < 0) {
        this.isDeleting = false;
        this.roleIndex = (this.roleIndex + 1) % roles.length;
        this.charIndex = 0;
        this.typingTimer = setTimeout(type, 400);
        return;
      }

      this.typingTimer = setTimeout(type, this.isDeleting ? 55 : 90);
    };

    this.typingTimer = setTimeout(type, 1000);
  }

  private initScrollAnimations(): void {
    const fadeEls = document.querySelectorAll(
      '.info-card, .timeline-content, .cert-card, .project-card, .contact-info-item, .skill-category, .contact-form'
    );
    fadeEls.forEach((el) => el.classList.add('fade-in-up'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, 80 * (Array.from(fadeEls).indexOf(entry.target) % 6));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    fadeEls.forEach((el) => observer.observe(el));

    const skillFills = document.querySelectorAll('.skill-fill');
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetWidth = entry.target.getAttribute('data-width');
            (entry.target as HTMLElement).style.width = `${targetWidth}%`;
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    skillFills.forEach((bar) => skillObserver.observe(bar));
  }

  isEmailValid(): boolean {
    return /^\S+@\S+\.\S+$/.test(this.contactData.email.trim());
  }

  onSubmitContact(): void {
    this.submitted = true;
    this.sendError = '';

    if (
      !this.contactData.name.trim() ||
      !this.contactData.email.trim() ||
      !this.isEmailValid() ||
      !this.contactData.message.trim()
    ) {
      return;
    }

    this.isSending = true;
    this.portfolioService.sendContactMessage(this.contactData).subscribe({
      next: () => {
        this.isSending = false;
        this.submitted = false;
        this.sendSuccess = true;
        this.contactData = { name: '', email: '', subject: '', message: '' };
        this.cdr.detectChanges();
        setTimeout(() => {
          this.sendSuccess = false;
          this.cdr.detectChanges();
        }, 5000);
      },
      error: () => {
        this.isSending = false;
        this.sendError = 'Could not send message. Please make sure the backend server is running.';
        this.cdr.detectChanges();
      }
    });
  }
}
