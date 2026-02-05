/*// pagehome.js
document.addEventListener('DOMContentLoaded', function() {
    // Quando il DOM è completamente caricato
    console.log('DOM fully loaded and parsed - pagehome.js');

    // Memorizziamo in una variabile tutti gli elementi DOM usati più volte
    const elements = {
        movieCards:document.querySelectorAll('.movie-card'),  // tutte le card dei film/serie
        modal: document.getElementById('movieModal'),          // la finestra modale per i dettagli
        closeModal: document.querySelector('.close-modal'),    // bottone per chiudere la modale
        modalTitle: document.getElementById('modalTitle'),     // titolo del film/serie nella modale
        modalSynopsis: document.getElementById('modalSynopsis'), // trama nella modale
        modalPoster: document.getElementById('modalPoster'),   // immagine del poster nella modale
        episodesContainer: document.getElementById('episodesContainer'), // contenitore episodi (se serie)
        episodesList: document.getElementById('episodesList'), // lista degli episodi nella modale
        btnLogin: document.querySelector('.btn-login'),        // bottone login
        navLinks: document.querySelectorAll('.nav-links a'),   // link di navigazione
        btnWatchNow: document.querySelector('.btn-watch'),     // bottone "Guarda ora"
        modalWatchBtn: document.querySelector('.modal-info .btn-watch') // bottone nella modale "Guarda"
    };
    console.log('Cached DOM elements:', elements);

    // Funzione per aprire la modale e mostrare i dettagli del film/serie
    function openModal(movie) {
        console.log('openModal chiamato con movie:', movie);
        // Aggiorniamo titolo, trama e poster nella modale
        elements.modalTitle.textContent = movie.title;
        elements.modalSynopsis.textContent = movie.synopsis;
        elements.modalPoster.src = movie.poster;
        elements.modalPoster.alt = movie.title;

        // Se è una serie mostriamo la lista degli episodi, altrimenti nascondiamo
        if (movie.type === 'series') {
            console.log('Tipo movie: serie - mostro episodi');
            elements.episodesContainer.style.display = 'block';
            renderEpisodes(movie.episodes);
        } else {
            console.log('Tipo movie: film - nascondo episodi');
            elements.episodesContainer.style.display = 'none';
        }

        // Mostriamo la modale e blocchiamo lo scroll della pagina
        elements.modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        console.log('Modal aperta e scroll bloccato');
    }

    // Funzione per chiudere la modale e riabilitare lo scroll
    function closeModal() {
        console.log('closeModal chiamato');
        elements.modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        console.log('Modal chiusa e scroll abilitato');
    }

    // Funzione per creare la lista HTML degli episodi
    function renderEpisodes(episodes) {
        console.log('renderEpisodes chiamato con episodi:', episodes);
        elements.episodesList.innerHTML = episodes.map(episode => `
            <div class="episode">
                <span class="episode-number">Episodio ${episode.number}</span>
                <span class="episode-title">${episode.title}</span>
                <button class="btn-play-episode"><i class="fas fa-play"></i></button>
            </div>
        `).join('');
        console.log('Episodi renderizzati nella lista');
    }

    // Aggiungiamo evento click su ogni card film/serie per aprire la modale
    elements.movieCards.forEach(card => {
        card.addEventListener('click', function() {
            const movieId = this.dataset.movieId;
            console.log('Movie card cliccata con movieId:', movieId);
            const movie = moviesData[movieId];
            if (movie) {
                console.log('Movie trovato:', movie);
                openModal(movie);
            } else {
                console.warn('Movie non trovato per movieId:', movieId);
            }
        });
    });

    // Evento per chiudere la modale con la "x"
    elements.closeModal.addEventListener('click', () => {
        console.log('Click su closeModal');
        closeModal();
    });

    // Evento per chiudere la modale cliccando fuori dalla finestra modale
    window.addEventListener('click', function(event) {
        if (event.target === elements.modal) {
            console.log('Click fuori modale - chiudo modal');
            closeModal();
        }
    });

    // Eventi sui link di navigazione (es. Contatti)
    elements.navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.textContent.trim();
            console.log('Nav link cliccato:', target);

            if (target === 'Contatti') {
                console.log('Redirect a contatti.html');
                window.location.href = 'contatti.html';
            } else {
                alert(`Pagina ${target} in costruzione`);
            }
        });
    });

    // Bottone login: redirect alla pagina login.html
    elements.btnLogin.addEventListener('click', function() {
        console.log('Click su btnLogin - redirect a login.html');
        window.location.href = 'login.html';
    });

    // Bottone "Guarda ora": apre una modale con un film casuale
    elements.btnWatchNow.addEventListener('click', function() {
        const randomMovieId = Math.floor(Math.random() * 5) + 1;
        console.log('btnWatchNow cliccato - movie casuale id:', randomMovieId);
        const movie = moviesData[randomMovieId];
        if (movie) {
            openModal(movie);
        } else {
            console.warn('Movie casuale non trovato:', randomMovieId);
        }
    });

    // Bottone "Guarda" dentro la modale mostra alert con il titolo attuale
    elements.modalWatchBtn.addEventListener('click', function() {
        console.log('modalWatchBtn cliccato - guardando:', elements.modalTitle.textContent);
        alert(`Stai guardando: ${elements.modalTitle.textContent}`);
    });

    // Click su un episodio per mostrare alert con dettagli episodio
    elements.episodesList.addEventListener('click', function(e) {
        if (e.target.closest('.btn-play-episode')) {
            const episodeElement = e.target.closest('.episode');
            const episodeNumber = episodeElement.querySelector('.episode-number').textContent;
            const episodeTitle = episodeElement.querySelector('.episode-title').textContent;
            const seriesTitle = elements.modalTitle.textContent;

            console.log(`Episodio selezionato: ${seriesTitle} - ${episodeNumber}: ${episodeTitle}`);
            alert(`Stai guardando: ${seriesTitle} - ${episodeNumber}: ${episodeTitle}`);
        }
    });
});

// login.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - login.js');

    // Cache degli elementi usati nel login/registrazione
    const elements = {
        loginForm: document.getElementById('login-form'),
        registerForm: document.getElementById('register-form'),
        showRegister: document.getElementById('show-register'),
        showLogin: document.getElementById('show-login'),
        forgotPassword: document.getElementById('forgot-password'),
        feedbackElement: document.getElementById('form-feedback'),
        currentYear: document.getElementById('current-year')
    };
    console.log('Cached login elements:', elements);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  // regex base per email

    // Resetta gli stati di validazione e errori nel form
    function resetForms() {
        console.log('resetForms chiamata');
        document.querySelectorAll('input').forEach(input => {
            input.classList.remove('valid', 'invalid');
        });
        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
        });
        elements.feedbackElement.style.display = 'none';
    }

    // Mostra un messaggio di feedback (successo o errore)
    function showFeedback(message, type) {
        console.log(`showFeedback: ${message} (${type})`);
        elements.feedbackElement.textContent = message;
        elements.feedbackElement.className = `form-feedback ${type}`;
        elements.feedbackElement.style.display = 'block';
        setTimeout(() => {
            elements.feedbackElement.style.display = 'none';
            console.log('Feedback nascosto');
        }, 5000);
    }

    // Controlla se un input è valido e mostra/nasconde errori
    function validateInput(input, validationFn, errorId) {
        const errorElement = document.getElementById(errorId);
        const isValid = validationFn(input.value);
        console.log(`validateInput per ${input.id}: valore="${input.value}", valido=${isValid}`);

        if (isValid) {
            input.classList.remove('invalid');
            input.classList.add('valid');
            errorElement.style.display = 'none';
        } else {
            input.classList.remove('valid');
            input.classList.add('invalid');
            errorElement.style.display = 'block';
        }

        return isValid;
    }
    

    // Simula il submit del form mostrando spinner e messaggio di successo
    function simulateSubmit(form, successMessage, callback) {
        const button = form.querySelector('button');
        const originalText = button.innerHTML;
        console.log('simulateSubmit iniziato');

        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Operazione in corso...';
        button.disabled = true;

        setTimeout(() => {
            showFeedback(successMessage, 'success');
            button.innerHTML = originalText;
            button.disabled = false;
            console.log('simulateSubmit completato');
            if (callback) callback();
        }, 1500);
          if (form.id === 'login') {
            window.location.href = 'pagehome.html';
        }
        
        if (callback) callback();
    }

    // Passa da login a registrazione
    elements.showRegister.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Mostro form registrazione');
        elements.loginForm.style.display = 'none';
        elements.registerForm.style.display = 'block';
        resetForms();
    });

    // Passa da registrazione a login
    elements.showLogin.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Mostro form login');
        elements.registerForm.style.display = 'none';
        elements.loginForm.style.display = 'block';
        resetForms();
    });

    // Funzionalità password dimenticata (solo alert)
    elements.forgotPassword.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Click su forgotPassword');
        showFeedback('Funzionalità di recupero password non implementata', 'error');
    });

    // Validazione in tempo reale sugli input
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', function() {
            if (this.id === 'login-email' || this.id === 'register-email') {
                validateInput(this, value => emailRegex.test(value), `${this.id}-error`);
            } else if (this.id === 'login-password' || this.id === 'register-password') {
                validateInput(this, value => value.length >= 6, `${this.id}-error`);
            } else if (this.id === 'register-confirm') {
                const password = document.getElementById('register-password').value;
                validateInput(this, value => value === password && password.length >= 6, `${this.id}-error`);
            }
        });
    });

    // Submit login: validazione e simulazione invio
    document.getElementById('login').addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Tentativo login');

        const isEmailValid = validateInput(
            document.getElementById('login-email'), 
            value => emailRegex.test(value), 
            'login-email-error'
        );

        const isPasswordValid = validateInput(
            document.getElementById('login-password'), 
            value => value.length >= 6, 
            'login-password-error'
        );

        if (isEmailValid && isPasswordValid) {
            simulateSubmit(this, 'Login effettuato con successo!');
        } else {
            showFeedback('Correggi gli errori nel form', 'error');
        }
    });

    // Submit registrazione: validazione e simulazione invio
    document.getElementById('register').addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Tentativo registrazione');

        const isEmailValid = validateInput(
            document.getElementById('register-email'), 
            value => emailRegex.test(value), 
            'register-email-error'
        );

        const isPasswordValid = validateInput(
            document.getElementById('register-password'), 
            value => value.length >= 6, 
            'register-password-error'
        );

        const isConfirmValid = validateInput(
            document.getElementById('register-confirm'), 
            value => value === document.getElementById('register-password').value, 
            'register-confirm-error'
        );

        const isPrivacyChecked = document.getElementById('privacy-agreement').checked;
        const privacyError = document.getElementById('privacy-error');
        privacyError.style.display = isPrivacyChecked ? 'none' : 'block';
        console.log(`Privacy agreement checked: ${isPrivacyChecked}`);

        if (isEmailValid && isPasswordValid && isConfirmValid && isPrivacyChecked) {
            simulateSubmit(this, 'Registrazione completata con successo!', () => {
                console.log('Registrazione completata, torno al login');
                elements.registerForm.style.display = 'none';
                elements.loginForm.style.display = 'block';
                this.reset();
            });
        } else {
            showFeedback('Correggi gli errori nel form', 'error');
        }
    });

    // Aggiorna l'anno nel footer
    elements.currentYear.textContent = new Date().getFullYear();
    console.log('Anno corrente impostato:', elements.currentYear.textContent);
});

// contatti.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - contatti.js');

    // Cache degli elementi usati nel form contatti
    const elements = {
        privacyCheckbox: document.getElementById('privacy'),
        submitBtn: document.getElementById('submitBtn'),
        contactForm: document.getElementById('contactForm'),
        formFeedback: document.getElementById('formFeedback'),
        currentYear: document.getElementById('currentYear')
    };
    console.log('Cached contact elements:', elements);

    // Abilita/disabilita il bottone Invia a seconda se la privacy è accettata
    elements.privacyCheckbox.addEventListener('change', function() {
        console.log(`Privacy checkbox cambiato: ${this.checked}`);
        elements.submitBtn.disabled = !this.checked;
    });

    // Gestione invio form contatti
    elements.contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Invio form contatti');

        // Honeypot anti-spam (campo nascosto 'website')
        if(document.getElementById('website').value !== '') {
            console.log('Honeypot attivato, submission ignorata');
            return; // blocca invio se honeypot è compilato (spam)
        }

        // Mostra stato caricamento e disabilita bottone
        elements.submitBtn.disabled = true;
        elements.submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Invio in corso...';

        // Simula invio dati con timeout
        setTimeout(() => {
            elements.formFeedback.className = 'success';
            elements.formFeedback.innerHTML = '<i class="fas fa-check-circle"></i> Messaggio inviato con successo!';
            elements.formFeedback.style.display = 'block';
            console.log('Messaggio inviato con successo');

            // Dopo 3 sec resetta il form e riabilita il bottone
            setTimeout(() => {
                this.reset();
                elements.submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Invia';
                elements.formFeedback.style.display = 'none';
                elements.privacyCheckbox.checked = false;
                elements.submitBtn.disabled = true;
                console.log('Form resettato e pulsante disabilitato');
            }, 3000);
        }, 1500);
    });

    // Aggiorna l'anno nel footer
    elements.currentYear.textContent = new Date().getFullYear();
    console.log('Anno corrente impostato:', elements.currentYear.textContent);
});*/


























































document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed - pagehome.js');

    // Memorizziamo singolarmente gli elementi DOM usati più volte
    let movieCards = document.querySelectorAll('.movie-card');         // tutte le card dei film/serie
    let modal = document.getElementById('movieModal');                  // la finestra modale per i dettagli
    let closeModalBtn = document.querySelector('.close-modal');         // bottone per chiudere la modale
    let modalTitle = document.getElementById('modalTitle');             // titolo del film/serie nella modale
    let modalSynopsis = document.getElementById('modalSynopsis');       // trama nella modale
    let modalPoster = document.getElementById('modalPoster');           // immagine del poster nella modale
    let episodesContainer = document.getElementById('episodesContainer'); // contenitore episodi (se serie)
    let episodesList = document.getElementById('episodesList');         // lista degli episodi nella modale
    let btnLogin = document.querySelector('.btn-login');                // bottone login
    let navLinks = document.querySelectorAll('.nav-links a');           // link di navigazione
    let btnWatchNow = document.querySelector('.btn-watch');             // bottone "Guarda ora"
    let modalWatchBtn = document.querySelector('.modal-info .btn-watch');// bottone nella modale "Guarda"

    // Funzione per aprire la modale e mostrare i dettagli del film/serie
    function openModal(movie) {
        console.log('openModal chiamato con movie:', movie);
        modalTitle.textContent = movie.title;
        modalSynopsis.textContent = movie.synopsis;
        modalPoster.src = movie.poster;
        modalPoster.alt = movie.title;

        if (movie.type === 'series') {
            console.log('Tipo movie: serie - mostro episodi');
            episodesContainer.style.display = 'block';
            renderEpisodes(movie.episodes);
        } else {
            console.log('Tipo movie: film - nascondo episodi');
            episodesContainer.style.display = 'none';
        }

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        console.log('Modal aperta e scroll bloccato');
    }

    
    // Funzione per chiudere la modale e riabilitare lo scroll
    function closeModal() {
        console.log('closeModal chiamato');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        console.log('Modal chiusa e scroll abilitato');
    }

    // Funzione per creare la lista HTML degli episodi
    function renderEpisodes(episodes) {
        console.log('renderEpisodes chiamato con episodi:', episodes);
        episodesList.innerHTML = episodes.map(episode => `
            <div class="episode">
                <span class="episode-number">Episodio ${episode.number}</span>
                <span class="episode-title">${episode.title}</span>
                <button class="btn-play-episode"><i class="fas fa-play"></i></button>
            </div>
        `).join('');
        console.log('Episodi renderizzati nella lista');
    }

    // Evento click su ogni card film/serie per aprire la modale
    movieCards.forEach(card => {
        card.addEventListener('click', function() {
            const movieId = this.dataset.movieId;
            console.log('Movie card cliccata con movieId:', movieId);
            const movie = moviesData[movieId];
            if (movie) {
                console.log('Movie trovato:', movie);
                openModal(movie);
            } else {
                console.warn('Movie non trovato per movieId:', movieId);
            }
        });
    });

    // Evento per chiudere la modale con la "x"
    closeModalBtn.addEventListener('click', () => {
        console.log('Click su closeModal');
        closeModal();
    });

    // Evento per chiudere la modale cliccando fuori dalla finestra modale
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            console.log('Click fuori modale - chiudo modal');
            closeModal();
        }
    });

    // Eventi sui link di navigazione (es. Contatti)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.textContent.trim();
            console.log('Nav link cliccato:', target);

            if (target === 'Contatti') {
                console.log('Redirect a contatti.html');
                window.location.href = 'contatti.html';
            } else {
                alert(`Pagina ${target} in costruzione`);
            }
        });
    });

    // Bottone login: redirect alla pagina login.html
    btnLogin.addEventListener('click', function() {
        console.log('Click su btnLogin - redirect a login.html');
        window.location.href = 'login.html';
    });

    // Bottone "Guarda ora": apre una modale con un film casuale
    btnWatchNow.addEventListener('click', function() {
        const randomMovieId = Math.floor(Math.random() * 5) + 1;
        console.log('btnWatchNow cliccato - movie casuale id:', randomMovieId);
        const movie = moviesData[randomMovieId];
        if (movie) {
            openModal(movie);
        } else {
            console.warn('Movie casuale non trovato:', randomMovieId);
        }
    });

    // Bottone "Guarda" dentro la modale mostra alert con il titolo attuale
    modalWatchBtn.addEventListener('click', function() {
        console.log('modalWatchBtn cliccato - guardando:', modalTitle.textContent);
        alert(`Stai guardando: ${modalTitle.textContent}`);
    });

    // Click su un episodio per mostrare alert con dettagli episodio
    episodesList.addEventListener('click', function(e) {
        if (e.target.closest('.btn-play-episode')) {
            const episodeElement = e.target.closest('.episode');
            const episodeNumber = episodeElement.querySelector('.episode-number').textContent;
            const episodeTitle = episodeElement.querySelector('.episode-title').textContent;
            const seriesTitle = modalTitle.textContent;

            console.log(`Episodio selezionato: ${seriesTitle} - ${episodeNumber}: ${episodeTitle}`);
            alert(`Stai guardando: ${seriesTitle} - ${episodeNumber}: ${episodeTitle}`);
        }
    });

    // ===== PLAY POPUP LOGIC =====
    let playPopup = document.getElementById('playPopup');
    let closePlayPopup = document.getElementById('closePlayPopup');
    let confirmPlay = document.getElementById('confirmPlay');
    let cancelPlay = document.getElementById('cancelPlay');
    let playPopupTitle = document.getElementById('playPopupTitle');
    let playIframe = document.getElementById('playIframe');

    const trailerMap = {
        'Interstellar': 'https://www.youtube.com/embed/zSWdZVtXT7E?autoplay=1&mute=1',
        'Inception': 'https://www.youtube.com/embed/YoHD9XEInc0?autoplay=1&mute=1',
        'The Dark Knight': 'https://www.youtube.com/embed/EXeTwQWrcwY?autoplay=1&mute=1',
        'Pulp Fiction': 'https://www.youtube.com/embed/s7EdQ4FqbhY?autoplay=1&mute=1',
        'Fight Club': 'https://www.youtube.com/embed/qtRKdVHc-cE?autoplay=1&mute=1',
        'Stranger Things': 'https://www.youtube.com/embed/b9EkMc79ZSU?autoplay=1&mute=1',
        'Breaking Bad': 'https://www.youtube.com/embed/HhesaQXLuRY?autoplay=1&mute=1',
        'The Mandalorian': 'https://www.youtube.com/embed/aOC8E8z_ifw?autoplay=1&mute=1',
        'Game of Thrones': 'https://www.youtube.com/embed/KPLWWIOCOOQ?autoplay=1&mute=1',
        'The Witcher': 'https://www.youtube.com/embed/ndl1W4ltcmg?autoplay=1&mute=1',
        'Dune': 'https://www.youtube.com/embed/n9xhJrPXop4?autoplay=1&mute=1',
        'No Time to Die': 'https://www.youtube.com/embed/BIhNsAtPbPI?autoplay=1&mute=1',
        'The Batman': 'https://www.youtube.com/embed/mqqft2x_Aa4?autoplay=1&mute=1',
        'Spider-Man: No Way Home': 'https://www.youtube.com/embed/JfVOs4VSpmA?autoplay=1&mute=1',
        'Top Gun: Maverick': 'https://www.youtube.com/embed/giXco2jaZ_4?autoplay=1&mute=1'
    };

    function openPlayPopup(title) {
        playPopupTitle.textContent = `Riproduci: ${title}`;
        const url = trailerMap[title] || 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1';
        if (playIframe) playIframe.src = url;
        playPopup.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function closePlayPopupFn() {
        playPopup.style.display = 'none';
        if (playIframe) playIframe.src = '';
        document.body.style.overflow = 'auto';
    }

    // Delegate play button clicks to open the play popup
    document.body.addEventListener('click', function(e) {
        const playBtn = e.target.closest('.btn-play');
        if (playBtn) {
            e.stopPropagation();
            e.preventDefault();
            const card = playBtn.closest('.movie-card');
            if (!card) return;
            const titleEl = card.querySelector('.movie-info h3');
            const title = titleEl ? titleEl.textContent : 'Titolo';
            openPlayPopup(title);
        }
    });

    closePlayPopup && closePlayPopup.addEventListener('click', closePlayPopupFn);
    cancelPlay && cancelPlay.addEventListener('click', closePlayPopupFn);
    playPopup && playPopup.addEventListener('click', function(e) {
        if (e.target === playPopup) closePlayPopupFn();
    });

    confirmPlay && confirmPlay.addEventListener('click', function() {
        // Here you can integrate a full player or navigate to a watch page
        alert('Riproduzione avviata!');
        closePlayPopupFn();
    });
});



document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - login.js');

    // Memorizziamo singolarmente gli elementi DOM usati nel login/registrazione
    let loginForm = document.getElementById('login-form');
    let registerForm = document.getElementById('register-form');
    let showRegister = document.getElementById('show-register');
    let showLogin = document.getElementById('show-login');
    let forgotPassword = document.getElementById('forgot-password');
    let feedbackElement = document.getElementById('form-feedback');
    let currentYear = document.getElementById('current-year');
 
 
    //rege
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function resetForms() {
        console.log('resetForms chiamata');
        document.querySelectorAll('input').forEach(input => {
            input.classList.remove('valid', 'invalid');
        });
        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
        });
        feedbackElement.style.display = 'none';
    }

    function showFeedback(message, type) {
        console.log(`showFeedback: ${message} (${type})`);
        feedbackElement.textContent = message;
        feedbackElement.className = `form-feedback ${type}`;
        feedbackElement.style.display = 'block';
        setTimeout(() => {
            feedbackElement.style.display = 'none';
            console.log('Feedback nascosto');
        }, 5000);
    }

    function validateInput(input, validationFn, errorId) {
        const errorElement = document.getElementById(errorId);
        const isValid = validationFn(input.value);
        console.log(`validateInput per ${input.id}: valore="${input.value}", valido=${isValid}`);

        if (isValid) {
            input.classList.remove('invalid');
            input.classList.add('valid');
            errorElement.style.display = 'none';
        } else {
            input.classList.remove('valid');
            input.classList.add('invalid');
            errorElement.style.display = 'block';
        }

        return isValid;
    }

    function simulateSubmit(form, successMessage, callback) {
        const button = form.querySelector('button');
        const originalText = button.innerHTML;
        console.log('simulateSubmit iniziato');

        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Operazione in corso...';
        button.disabled = true;

        setTimeout(() => {
            showFeedback(successMessage, 'success');
            button.innerHTML = originalText;
            button.disabled = false;
            console.log('simulateSubmit completato');
            if (callback) callback();
        }, 1500);

        if (form.id != '') {
            window.location.href = 'pagehome.html';
        }

        if (callback) callback();
    }

    showRegister.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Mostro form registrazione');
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        resetForms();
    });

    showLogin.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Mostro form login');
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
        resetForms();
    });

    forgotPassword.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Click su forgotPassword');
        showFeedback('Funzionalità di recupero password non implementata', 'error');
    });

    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', function() {
            if (this.id === 'login-email' || this.id === 'register-email') {
                validateInput(this, value => emailRegex.test(value), `${this.id}-error`);
            } else if (this.id === 'login-password' || this.id === 'register-password') {
                validateInput(this, value => value.length >= 6, `${this.id}-error`);
            } else if (this.id === 'register-confirm') {
                const password = document.getElementById('register-password').value;
                validateInput(this, value => value === password && password.length >= 6, `${this.id}-error`);
            }
        });
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Tentativo login');

        const isEmailValid = validateInput(
            document.getElementById('login-email'),
            value => emailRegex.test(value),
            'login-email-error'
        );

        const isPasswordValid = validateInput(
            document.getElementById('login-password'),
            value => value.length >= 6,
            'login-password-error'
        );

        if (isEmailValid && isPasswordValid) {
            simulateSubmit(this, 'Login effettuato con successo!');
        } else {
            showFeedback('Correggi gli errori nel form', 'error');
        }
    });

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Tentativo registrazione');

        const isEmailValid = validateInput(
            document.getElementById('register-email'),
            value => emailRegex.test(value),
            'register-email-error'
        );

        const isPasswordValid = validateInput(
            document.getElementById('register-password'),
            value => value.length >= 6,
            'register-password-error'
        );

        const isConfirmValid = validateInput(
            document.getElementById('register-confirm'),
            value => value === document.getElementById('register-password').value,
            'register-confirm-error'
        );

        const isPrivacyChecked = document.getElementById('privacy-agreement').checked;
        const privacyError = document.getElementById('privacy-error');
        privacyError.style.display = isPrivacyChecked ? 'none' : 'block';
        console.log(`Privacy agreement checked: ${isPrivacyChecked}`);

        if (isEmailValid && isPasswordValid && isConfirmValid && isPrivacyChecked) {
            simulateSubmit(this, 'Registrazione completata con successo!', () => {
                console.log('Registrazione completata, torno al login');
                registerForm.style.display = 'none';
                loginForm.style.display = 'block';
                this.reset();
            });
        } else {
            showFeedback('Correggi gli errori nel form', 'error');
        }
    });

    // Aggiorna l'anno nel footer
    currentYear.textContent = new Date().getFullYear();
    console.log('Anno corrente impostato:', currentYear.textContent);
});



document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - contatti.js');

    // Memorizziamo singolarmente gli elementi DOM usati nel form contatti
    let privacyCheckbox = document.getElementById('privacy');
    let submitBtn = document.getElementById('submitBtn');
    let contactForm = document.getElementById('contactForm');
    let formFeedback = document.getElementById('formFeedback');
    let currentYear = document.getElementById('currentYear');

    
    // Abilita/disabilita il bottone Invia a seconda se la privacy è accettata
    privacyCheckbox.addEventListener('change', function() {
        console.log(`Privacy checkbox cambiato: ${this.checked}`);
        submitBtn.disabled = !this.checked;
    });

    // Gestione invio form contatti
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Invio form contatti');

        // Honeypot anti-spam (campo nascosto 'website')
        if(document.getElementById('website').value !== '') {
            console.log('Honeypot attivato, submission ignorata');
            return; // blocca invio se honeypot è compilato (spam)
        }

        // Mostra stato caricamento e disabilita bottone
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Invio in corso...';

        // Simula invio dati con timeout
        setTimeout(() => {
            formFeedback.className = 'success';
            formFeedback.innerHTML = '<i class="fas fa-check-circle"></i> Messaggio inviato con successo!';
            formFeedback.style.display = 'block';
            console.log('Messaggio inviato con successo');

            // Dopo 3 sec resetta il form e riabilita il bottone
            setTimeout(() => {
                contactForm.reset();
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Invia';
                formFeedback.style.display = 'none';
                privacyCheckbox.checked = false;
                submitBtn.disabled = true;
                console.log('Form resettato e pulsante disabilitato');
            }, 3000);
        }, 1500);
    });

    // Aggiorna l'anno nel footer
    currentYear.textContent = new Date().getFullYear();
    console.log('Anno corrente impostato:', currentYear.textContent);
});

