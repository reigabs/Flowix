import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-aluno-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <!-- Barra Superior Roxo (tablet e mobile) -->
      <header class="mobile-top-bar">
        <div class="mobile-brand">
          <img src="protótipo-FloWix.png" alt="Logo Flowix" class="cat-logo-img" />
          <span>Flowix</span>
        </div>

        <a
          routerLink="/aluno/notificacoes"
          routerLinkActive="active"
          class="mobile-notif-btn"
          aria-label="Notificações"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
        </a>
      </header>

      <!-- Menu Lateral Roxo (desktop acima de 1080px) -->
      <aside class="sidebar">
        <div class="logo-area">
          <img src="protótipo-FloWix.png" alt="Logo Flowix" class="cat-logo-img" />
          <h2>Flowix</h2>
        </div>

        <nav class="nav-links">
          <a routerLink="/aluno/inicio" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
            <svg class="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
              <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
            <span>Painel</span>
          </a>

          <a routerLink="/aluno/nova-justificativa" routerLinkActive="active">
            <svg class="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
            </svg>
            <span>Nova justificativa</span>
          </a>

          <a routerLink="/aluno/historico" routerLinkActive="active">
            <svg class="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
              <circle cx="16" cy="16" r="3" />
            </svg>
            <span>Meu histórico</span>
          </a>

          <a routerLink="/aluno/notificacoes" routerLinkActive="active">
            <svg class="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            <span>Notificações</span>
          </a>

          <a routerLink="/aluno/perfil" routerLinkActive="active">
            <svg class="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Meu perfil</span>
          </a>
        </nav>

        <div class="logout-area">
          <a routerLink="/login" class="logout-link">
            <svg class="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" x2="9" y1="12" y2="12" />
            </svg>
            <span>Sair da conta</span>
          </a>
        </div>
      </aside>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <!-- Navegação inferior para tablet e celular (até 1080px) -->
      <nav class="bottom-nav">
        <a
          routerLink="/aluno/inicio"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
        >
          <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
            <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
          <span>Painel</span>
        </a>

        <a routerLink="/aluno/nova-justificativa" routerLinkActive="active">
          <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
          </svg>
          <span>Justificar</span>
        </a>

        <a routerLink="/aluno/historico" routerLinkActive="active">
          <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
            <circle cx="16" cy="16" r="3" />
          </svg>
          <span>Histórico</span>
        </a>

        <a routerLink="/aluno/perfil" routerLinkActive="active">
          <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>Perfil</span>
        </a>

        <a routerLink="/login" class="logout-mobile">
          <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" x2="9" y1="12" y2="12" />
          </svg>
          <span>Sair</span>
        </a>
      </nav>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      min-height: 100vh;
      width: 100%;
      overflow-x: hidden;
      background-color: #f8f9fa;
      font-family: 'Inter', sans-serif;
    }

    .mobile-top-bar {
      display: none;
    }

    .sidebar {
      width: 260px;
      background-color: #2D1054;
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 24px 16px;
      position: fixed;
      height: 100vh;
      top: 0;
      left: 0;
      box-sizing: border-box;
    }

    .logo-area {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-left: 12px;
      margin-bottom: 40px;
    }

    .cat-logo-img {
      width: 32px;
      height: 32px;
      object-fit: contain;
    }

    .logo-area h2 {
      font-size: 20px;
      font-weight: bold;
      color: #fff;
      margin: 0;
    }

    .nav-links {
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }

    .nav-links a {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      color: #d1c4e9;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 500;
      font-size: 14px;
      transition: all 0.2s;
    }

    .side-icon {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
    }

    .nav-links a:hover {
      background-color: rgba(255, 255, 255, 0.08);
      color: #fff;
    }

    .nav-links a.active {
      background-color: #6930C3;
      color: #fff;
      font-weight: 600;
    }

    .logout-area {
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      padding-top: 16px;
    }

    .logout-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      color: #ff8a8a;
      text-decoration: none;
      font-weight: 500;
      font-size: 14px;
      border-radius: 8px;
    }

    .logout-link:hover {
      background-color: rgba(239, 68, 68, 0.12);
    }

    .main-content {
      margin-left: 260px;
      flex: 1;
      width: calc(100% - 260px);
      max-width: 100%;
      min-width: 0;
      background-color: #f8f9fa;
      min-height: 100vh;
      box-sizing: border-box;
    }

    /* =====================================
       NAVEGAÇÃO TABLET E MOBILE (ATÉ 1080px)
    ===================================== */
    .bottom-nav {
      display: none;
    }

    @media (max-width: 1080px) {
      .app-layout {
        flex-direction: column;
      }

      .mobile-top-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: sticky;
        top: 0;
        left: 0;
        width: 100%;
        height: 58px;
        padding: 0 20px;
        background-color: #2D1054;
        color: #fff;
        z-index: 900;
        box-sizing: border-box;
      }

      .mobile-brand {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 18px;
        font-weight: 700;
      }

      .mobile-notif-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 10px;
        color: #fff;
        text-decoration: none;
        transition: background-color 0.2s;
      }

      .mobile-notif-btn svg {
        width: 21px;
        height: 21px;
      }

      .mobile-notif-btn:hover,
      .mobile-notif-btn.active {
        background-color: #6930C3;
      }

      .sidebar {
        display: none;
      }

      .main-content {
        margin-left: 0;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        min-height: calc(100vh - 58px);
        padding-bottom: 85px;
        box-sizing: border-box;
      }

      .bottom-nav {
        display: flex;
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 70px;
        background: #fff;
        border-top: 1px solid #eee;
        box-shadow: 0 -3px 12px rgba(0, 0, 0, 0.06);
        justify-content: space-around;
        align-items: center;
        padding: 5px 8px;
        z-index: 1000;
        box-sizing: border-box;
      }

      .bottom-nav a {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        color: #555;
        text-decoration: none;
        font-size: 11px;
        font-weight: 500;
        text-align: center;
        white-space: nowrap;
      }

      .bottom-nav .nav-icon {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
      }

      .bottom-nav a.active {
        color: #6930C3;
        font-weight: 700;
      }

      .bottom-nav .logout-mobile {
        color: #dc2626;
      }

      .bottom-nav .logout-mobile:hover {
        color: #b91c1c;
      }
    }

    @media (max-width: 380px) {
      .bottom-nav a {
        font-size: 9px;
      }

      .bottom-nav .nav-icon {
        width: 18px;
        height: 18px;
      }
    }
  `]
})
export class AlunoLayoutComponent {}