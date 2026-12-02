import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-responsavel-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <!-- Menu Lateral Roxo -->
      <aside class="sidebar">
        <div class="logo-area">
          <img src="protótipo-FloWix.png" alt="Logo Flowix" class="cat-logo-img" />
          <h2>Flowix</h2>
        </div>

        <nav class="nav-links">
          <a routerLink="/responsavel/inicio" routerLinkActive="active">
            🏠 Painel
          </a>
          <a routerLink="/responsavel/nova-justificativa" routerLinkActive="active">
            📄 Nova justificativa
          </a>
          <a routerLink="/responsavel/historico" routerLinkActive="active">
            🕒 Meu histórico
          </a>
          <a routerLink="/responsavel/notificacoes" routerLinkActive="active">
            🔔 Notificações
          </a>
          <a routerLink="/responsavel/perfil" routerLinkActive="active">
            👤 Meu perfil
          </a>
          <a routerLink="/responsavel/perfil-filhos" routerLinkActive="active">
            👥 Perfil dos filhos
          </a>
        </nav>

        <div class="logout-area">
          <a routerLink="/login" class="logout-link">
            ⬅ Sair da conta
          </a>
        </div>
      </aside>

      <!-- Área central onde as páginas são carregadas -->
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      <!-- Navegação inferior para celular -->
<!-- Navegação inferior para celular -->
<nav class="bottom-nav">

  <a routerLink="/login" class="logout-mobile">
    <span class="nav-icon">🚪</span>
    <span>Sair</span>
  </a>

  <a routerLink="/responsavel/inicio"
     routerLinkActive="active"
     [routerLinkActiveOptions]="{exact: true}">
    <span class="nav-icon">🏠</span>
    <span>Painel</span>
  </a>

  <a routerLink="/responsavel/nova-justificativa"
     routerLinkActive="active">
    <span class="nav-icon">📝</span>
    <span>Nova justificativa</span>
  </a>

  <a routerLink="/responsavel/historico"
     routerLinkActive="active">
    <span class="nav-icon">📋</span>
    <span>Meu histórico</span>
  </a>

  <a routerLink="/responsavel/notificacoes"
     routerLinkActive="active">
    <span class="nav-icon">💬</span>
    <span>Notificações</span>
  </a>

  <a routerLink="/responsavel/perfil"
     routerLinkActive="active">
    <span class="nav-icon">♙</span>
    <span>Meu perfil</span>
  </a>

</nav>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      min-height: 100vh;
      background-color: #f8f9fa;
      font-family: 'Inter', sans-serif;
    }

    .sidebar {
      width: 260px;
      background-color: #2D1054; /* Roxo profundo e refinado padronizado */
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 24px 16px;
      position: fixed;
      height: 100vh;
      top: 0;
      left: 0;
      z-index: 100;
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
      color: #d1c4e9; /* Texto inativo com contraste suave */
      text-decoration: none;
      border-radius: 8px;
      font-weight: 500;
      font-size: 14px;
      transition: all 0.2s;
    }

    .nav-links a:hover {
      background-color: rgba(255, 255, 255, 0.08);
      color: #fff;
    }

    .nav-links a.active {
      background-color: #6930C3; /* Roxo vibrante moderno para o item ativo */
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
      background-color: #f8f9fa;
      min-height: 100vh;
    }


/* =====================================
   NAVEGAÇÃO INFERIOR - CELULARES
===================================== */

.bottom-nav {
  display: none;
}

@media (max-width: 768px) {

.bottom-nav .logout-mobile {
  color: #dc2626;
}

.bottom-nav .logout-mobile:hover {
  color: #b91c1c;
}

  /* Esconde somente a sidebar no celular */
  .sidebar {
    display: none;
  }

  /* Remove o espaço reservado à sidebar */
  .main-content {
    margin-left: 0;
    width: 100%;
    min-width: 0;
    padding-bottom: 85px;
    box-sizing: border-box;
  }

  /* Barra fixa inferior */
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
    padding: 5px 2px;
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
    font-size: 10px;
    font-weight: 500;
    text-align: center;
    white-space: nowrap;
  }

  .bottom-nav .nav-icon {
    font-size: 20px;
    line-height: 1;
  }

  .bottom-nav a.active {
    color: #6930C3;
    font-weight: 700;
  }
}

/* Celulares pequenos */
@media (max-width: 380px) {

  .bottom-nav a {
    font-size: 9px;
  }

  .bottom-nav .nav-icon {
    font-size: 18px;
  }
}


  `]
})
export class ResponsavelLayoutComponent {}