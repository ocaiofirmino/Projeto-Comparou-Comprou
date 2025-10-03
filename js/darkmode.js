      const toggleButton = document.getElementById('toggle-dark');
      const body = document.body;
      const logoClaro = document.getElementById('logo-claro');
      const logoEscuro = document.getElementById('logo-escuro');

      function updateVisuals() { 
          if (body.classList.contains('dark-mode')) {
              if(toggleButton) toggleButton.textContent = '☀️ Modo Claro';
              if(logoClaro) logoClaro.style.display = 'none';
              if(logoEscuro) logoEscuro.style.display = 'block';
          } else {
              if(toggleButton) toggleButton.textContent = '🌙 Modo Escuro';
              if(logoClaro) logoClaro.style.display = 'block';
              if(logoEscuro) logoEscuro.style.display = 'none';
          }
      }

      if (toggleButton) {
          toggleButton.addEventListener('click', () => {
              body.classList.toggle('dark-mode');
              
              if (body.classList.contains('dark-mode')) {
                  localStorage.setItem('theme', 'dark-mode');
              } else {
                  localStorage.setItem('theme', 'light-mode');
              }
              updateVisuals(); 
          });
      }

      document.addEventListener('DOMContentLoaded', () => {
          const savedTheme = localStorage.getItem('theme');
          if (savedTheme === 'dark-mode') {
              body.classList.add('dark-mode');
          }
          
          updateVisuals(); 
      });