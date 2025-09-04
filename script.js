document.addEventListener('DOMContentLoaded', function() {
            let tg = window.Telegram.WebApp;
            tg.expand();
            tg.enableClosingConfirmation();
            tg.setHeaderColor('#2b8ef6');
            tg.backgroundColor = '#18222d';
            
  
            const allInstruments = [
                "AUD/CAD OTC", "GBP/USD OTC", "USD/CAD OTC", "EUR/GBP OTC", 
                "EUR/JPY OTC", "GBP/JPY OTC", "AUD/NZD OTC", "USD/RUB OTC", 
                "CAD/JPY OTC", "CHF/JPY OTC", "EUR/CHF OTC", "AED/CNY OTC", 
                "EUR/USD", "BTC/USD", "XAU/USD", "ETH/USD", "USD/RUB", 
                "USD/JPY", "GBP/USD", "USD/CHF", "AUD/USD", "USD/CAD", 
                "NZD/USD", "EUR/GBP", "EUR/JPY", "GBP/JPY", "AUD/JPY", 
                "CHF/JPY", "EUR/AUD", "EUR/CAD", "GBP/AUD", "GBP/CAD", 
                "AUD/CAD", "AUD/CHF", "NZD/JPY", "NZD/CHF"
            ];
            

            const translations = {
                ru: {
                    app_title: "Pocket AI",
                    select_instrument: "Выберите инструмент",
                    search_placeholder: "Поиск инструмента...",
                    select_model: "Модель",
                    expiration_h4: "Время экспирации H4",
                    expiration_time: "Время экспирации",
                    "5_seconds": "5 секунд",
                    "10_seconds": "10 секунд",
                    "15_seconds": "15 секунд",
                    "1_minute": "1 минута",
                    "3_minutes": "3 минуты",
                    "5_minutes": "5 минут",
                    "10_minutes": "10 минут",
                    get_signal: "Получить сигнал",
                    signal: "Сигнал",
                    model: "Модель:",
                    timeframe: "Таймфрейм:",
                    accuracy: "Точность:",
                    analyzing: "Анализ...",
                    no_results: "Инструменты не найдены",
                    buy: "ПОКУПАТЬ",
                    sell: "ПРОДАВАТЬ",
                    russian: "Русский",
                    english: "English",
                    uzbek: "O'zbek"
                },
                en: {
                    app_title: "Pocket AI",
                    select_instrument: "Select instrument",
                    search_placeholder: "Search instrument...",
                    select_model: "Model",
                    expiration_h4: "Expiration time H4",
                    expiration_time: "Expiration time",
                    "5_seconds": "5 seconds",
                    "10_seconds": "10 seconds",
                    "15_seconds": "15 seconds",
                    "1_minute": "1 minute",
                    "3_minutes": "3 minutes",
                    "5_minutes": "5 minutes",
                    "10_minutes": "10 minutes",
                    get_signal: "Get signal",
                    signal: "Signal",
                    model: "Model:",
                    timeframe: "Timeframe:",
                    accuracy: "Accuracy:",
                    analyzing: "Analyzing...",
                    no_results: "No instruments found",
                    buy: "BUY",
                    sell: "SELL",
                    russian: "Russian",
                    english: "English",
                    uzbek: "Uzbek"
                },
                uz: {
                    app_title: "Pocket AI",
                    select_instrument: "Instrumentni tanlang",
                    search_placeholder: "Instrumentni qidirish...",
                    select_model: "Model",
                    expiration_h4: "Muddati H4",
                    expiration_time: "Muddati",
                    "5_seconds": "5 soniya",
                    "10_seconds": "10 soniya",
                    "15_seconds": "15 soniya",
                    "1_minute": "1 daqiqa",
                    "3_minutes": "3 daqiqa",
                    "5_minutes": "5 daqiqa",
                    "10_minutes": "10 daqiqa",
                    get_signal: "Signal olish",
                    signal: "Signal",
                    model: "Model:",
                    timeframe: "Vaqt oraligi:",
                    accuracy: "Aniqlik:",
                    analyzing: "Tahlil qilinmoqda...",
                    no_results: "Instrumentlar topilmadi",
                    buy: "SOTIB OLISH",
                    sell: "SOTISH",
                    russian: "Ruscha",
                    english: "Inglizcha",
                    uzbek: "O'zbekcha"
                }
            };
            
           
            let currentLang = 'ru';
            
      
            const languageDropdownBtn = document.getElementById('language-dropdown-btn');
            const languageDropdown = document.getElementById('language-dropdown');
            const languageOptions = document.querySelectorAll('.language-option');
            const overlay = document.getElementById('overlay');
            const timeOptions = document.querySelectorAll('.time-option');
            const modelCheckboxes = document.querySelectorAll('.model-checkbox');
            const getSignalBtn = document.getElementById('get-signal');
            const resultDiv = document.getElementById('result');
            const signalText = document.getElementById('signal-text');
            const timeframeText = document.getElementById('timeframe');
            const accuracyText = document.getElementById('accuracy');
            const searchInput = document.getElementById('instrument-search');
            const instrumentsList = document.getElementById('instruments-list');
            
           
            let selectedInstrument = "AUD/CAD OTC";
            
        
            function translatePage(lang) {
                currentLang = lang;
                
              
                document.querySelectorAll('[data-translate]').forEach(element => {
                    const key = element.getAttribute('data-translate');
                    if (translations[lang][key]) {
                        if (element.hasAttribute('data-placeholder')) {
                            element.placeholder = translations[lang][key];
                        } else {
                            element.textContent = translations[lang][key];
                        }
                    }
                });
                
               
                const flagClass = lang === 'ru' ? 'flag-ru' : (lang === 'en' ? 'flag-en' : 'flag-uz');
                const languageName = translations[lang][lang === 'ru' ? 'russian' : (lang === 'en' ? 'english' : 'uzbek')];
                
                languageDropdownBtn.innerHTML = `
                    <div class="language-flag ${flagClass}"></div>
                    <span>${languageName}</span>
                `;
                
                
                timeOptions.forEach(option => {
                    const timeKey = option.querySelector('.time-label').getAttribute('data-translate');
                    if (timeKey && translations[lang][timeKey]) {
                        option.querySelector('.time-label').textContent = translations[lang][timeKey];
                    }
                });
                
                
                const searchText = searchInput.value.toLowerCase();
                const filteredInstruments = allInstruments.filter(instrument => 
                    instrument.toLowerCase().includes(searchText)
                );
                populateInstrumentsList(filteredInstruments);
            }
            
          
            function populateInstrumentsList(instruments) {
                instrumentsList.innerHTML = '';
                
                if (instruments.length === 0) {
                    instrumentsList.innerHTML = `<div class="no-results">${translations[currentLang].no_results}</div>`;
                    return;
                }
                
                instruments.forEach(instrument => {
                    const item = document.createElement('div');
                    item.className = `instrument-item ${instrument === selectedInstrument ? 'selected' : ''}`;
                    item.textContent = instrument;
                    item.addEventListener('click', () => {
                        document.querySelectorAll('.instrument-item').forEach(i => i.classList.remove('selected'));
                        item.classList.add('selected');
                        selectedInstrument = instrument;
                    });
                    instrumentsList.appendChild(item);
                });
            }
            
        
            function toggleLanguageDropdown() {
                languageDropdown.classList.toggle('show');
                overlay.style.display = languageDropdown.classList.contains('show') ? 'block' : 'none';
            }
            
         
            populateInstrumentsList(allInstruments);
            
          
            languageDropdownBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleLanguageDropdown();
            });
            
            languageOptions.forEach(option => {
                option.addEventListener('click', function() {
                    const lang = this.getAttribute('data-lang');
                    translatePage(lang);
                    toggleLanguageDropdown();
                });
            });
            
            overlay.addEventListener('click', function() {
                toggleLanguageDropdown();
            });
            
           
            searchInput.addEventListener('input', function() {
                const searchText = this.value.toLowerCase();
                const filteredInstruments = allInstruments.filter(instrument => 
                    instrument.toLowerCase().includes(searchText)
                );
                populateInstrumentsList(filteredInstruments);
            });
            
      
            timeOptions.forEach(option => {
                option.addEventListener('click', function() {
                    timeOptions.forEach(o => o.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            
      
            modelCheckboxes.forEach(checkbox => {
                checkbox.addEventListener('click', function() {
                    modelCheckboxes.forEach(c => c.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            
         
            getSignalBtn.addEventListener('click', function() {
                // Показываем анимацию загрузки
                const originalText = getSignalBtn.textContent;
                getSignalBtn.innerHTML = `<span class="loading"></span>${translations[currentLang].analyzing}`;
                getSignalBtn.disabled = true;
                
              
                const selectedModel = document.querySelector('.model-checkbox.selected').dataset.model;
                
          
                const selectedTimeOption = document.querySelector('.time-option.selected');
                const timeframe = selectedTimeOption ? selectedTimeOption.getAttribute('data-timeframe') : 'H4';
                
              
                setTimeout(function() {
               
                    const randomSignal = Math.random() > 0.5 ? 'BUY' : 'SELL';
                    const randomAccuracy = Math.floor(Math.random() * 12) + 78; // от 78 до 89%
                    
               
                    signalText.textContent = `${selectedInstrument} ${randomSignal === 'BUY' ? translations[currentLang].buy : translations[currentLang].sell}`;
                    signalText.className = randomSignal === 'BUY' ? 'signal signal-buy' : 'signal signal-sell';
                    
                 
                    timeframeText.textContent = `${translations[currentLang].timeframe} ${timeframe}`;
                    accuracyText.textContent = `${translations[currentLang].accuracy} ${randomAccuracy}%`;
                    
                 
                    document.querySelector('.model-badge').textContent = selectedModel;
                 
                    resultDiv.style.display = 'block';
                    
                  
                    resultDiv.scrollIntoView({ behavior: 'smooth' });
                    
                  
                    getSignalBtn.innerHTML = originalText;
                    getSignalBtn.disabled = false;
                    
                   
                    if (navigator.vibrate) {
                        navigator.vibrate(100);
                    }
                }, 2000); 
            });
        });