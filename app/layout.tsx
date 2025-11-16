import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "🔱 VIP 🔱Vendas | Mediações | Trocas 🔱",
  description: "Estamos aqui para proporcionar segurança as suas vendas, compras e trocas 🤝✅. Mediação segura de contas de jogos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Timestamp do build para forçar atualização
  const buildVersion = Date.now().toString();

  return (
    <html lang="pt-BR">
      <head>
        <meta httpEquiv="Cache-Control" content="no-cache, no-store, must-revalidate, max-age=0" />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
        <meta name="app-version" content={buildVersion} />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={inter.className}>
        <LayoutWrapper>{children}</LayoutWrapper>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Versão atual do app
                const APP_VERSION = '${buildVersion}';
                const VERSION_KEY = 'app-version';
                const CHECK_INTERVAL = 60000; // Verificar a cada 60 segundos (menos frequente)
                let isChecking = false;
                let updateCheckInterval = null;
                let isUserInteracting = false;
                let interactionTimeout = null;

                // Verificar se está na área administrativa
                function isAdminArea() {
                  return window.location.pathname.startsWith('/admin');
                }

                // Verificar se usuário está interagindo (digitando, focando inputs)
                function setUserInteracting() {
                  isUserInteracting = true;
                  clearTimeout(interactionTimeout);
                  interactionTimeout = setTimeout(function() {
                    isUserInteracting = false;
                  }, 5000); // Considerar interação por 5 segundos
                }

                // Detectar interações do usuário
                document.addEventListener('focusin', function(e) {
                  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
                    setUserInteracting();
                  }
                });

                document.addEventListener('input', setUserInteracting);
                document.addEventListener('keydown', setUserInteracting);
                document.addEventListener('click', function(e) {
                  if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.tagName === 'TEXTAREA') {
                    setUserInteracting();
                  }
                });

                // Função para forçar atualização
                function forceReload() {
                  // NÃO recarregar se estiver na área admin ou usuário interagindo
                  if (isAdminArea() || isUserInteracting) {
                    return;
                  }

                  // Limpar todos os caches possíveis
                  if ('caches' in window) {
                    caches.keys().then(function(names) {
                      names.forEach(function(name) {
                        caches.delete(name);
                      });
                    });
                  }
                  sessionStorage.clear();
                  localStorage.removeItem(VERSION_KEY);
                  // Forçar reload sem cache
                  window.location.href = window.location.href.split('?')[0] + '?v=' + Date.now() + '&_=' + Math.random();
                }

                // Verificar versão ao carregar (apenas se não for área admin)
                if (!isAdminArea()) {
                  const storedVersion = sessionStorage.getItem(VERSION_KEY);
                  if (storedVersion && storedVersion !== APP_VERSION) {
                    forceReload();
                    return;
                  }
                }

                // Salvar versão atual
                sessionStorage.setItem(VERSION_KEY, APP_VERSION);

                // Função para verificar atualização
                function checkForUpdate() {
                  // NÃO verificar se estiver na área admin ou usuário interagindo
                  if (isAdminArea() || isUserInteracting || isChecking) {
                    return;
                  }

                  isChecking = true;

                  // Usar múltiplas estratégias para evitar cache
                  const timestamp = Date.now();
                  const random = Math.random();

                  fetch('/?v=' + timestamp + '&_=' + random, {
                    method: 'GET',
                    cache: 'no-store',
                    headers: {
                      'Cache-Control': 'no-cache, no-store, must-revalidate',
                      'Pragma': 'no-cache',
                      'Expires': '0'
                    }
                  })
                  .then(function(response) {
                    return response.text();
                  })
                  .then(function(html) {
                    // Extrair versão do HTML
                    const versionMatch = html.match(/<meta name="app-version" content="([^"]+)"/);
                    if (versionMatch && versionMatch[1] !== APP_VERSION) {
                      // Nova versão encontrada - recarregar (se não for admin)
                      if (!isAdminArea() && !isUserInteracting) {
                        forceReload();
                      }
                    }
                    isChecking = false;
                  })
                  .catch(function() {
                    isChecking = false;
                  });
                }

                // Verificar atualizações periodicamente (apenas se não for área admin)
                if (!isAdminArea()) {
                  updateCheckInterval = setInterval(checkForUpdate, CHECK_INTERVAL);

                  // Verificar quando a página ganha foco (apenas se não for admin)
                  window.addEventListener('focus', function() {
                    if (!isAdminArea() && !isUserInteracting) {
                      checkForUpdate();
                    }
                  });

                  window.addEventListener('visibilitychange', function() {
                    if (!document.hidden && !isAdminArea() && !isUserInteracting) {
                      checkForUpdate();
                    }
                  });

                  // Verificar quando volta online (apenas se não for admin)
                  window.addEventListener('online', function() {
                    if (!isAdminArea() && !isUserInteracting) {
                      checkForUpdate();
                    }
                  });

                  // Verificar imediatamente após um tempo (para garantir)
                  setTimeout(checkForUpdate, 10000);
                }

                // Parar verificação se entrar na área admin
                window.addEventListener('popstate', function() {
                  if (isAdminArea() && updateCheckInterval) {
                    clearInterval(updateCheckInterval);
                    updateCheckInterval = null;
                  } else if (!isAdminArea() && !updateCheckInterval) {
                    updateCheckInterval = setInterval(checkForUpdate, CHECK_INTERVAL);
                  }
                });
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
