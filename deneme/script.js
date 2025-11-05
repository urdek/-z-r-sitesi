document.addEventListener('DOMContentLoaded', () => {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    const apologyMessage = document.getElementById('apologyMessage');
    const buttonsContainer = document.querySelector('.buttons-container');
    
    let noClickCount = 0;

 // EVET Butonu Tıklandığında
    yesButton.addEventListener('click', () => {
        
        // 1. GIF'in tam URL'sini buraya yapıştırın!
        const finalGifUrl = "https://i.pinimg.com/originals/60/5d/f3/605df37e727539d57b97f3744d964796.gif"; 
        
        // Tüm içeriği temizle ve final mesajını GIF ile yükle
        document.body.innerHTML = `
            <div class="final-message-container">
                <div class="heart-animation">❤️</div>
                <h1>muckkk :33</h1>
                <p>YEYEYEYEYEYEYE </p>
                
                <div class="final-gif-wrapper">
                    <img src="${finalGifUrl}" alt="Teşekkürler GIF'i" class="final-gif">
                </div>
            </div>
        `;
        
        // Final mesajının ortalanması için body stilini güncelle
        document.body.style.justifyContent = 'center';
        document.body.style.alignItems = 'center';
        document.body.style.backgroundColor = '#fff0f5'; 
    });

    // HAYIR Butonu Tıklandığında (YENİ KOD)
    noButton.addEventListener('click', () => {
        noClickCount++;
        
        // 1. EVET butonunun boyutunu artır
        const sizeIncrement = 20 * noClickCount;
        yesButton.style.padding = `${15 + sizeIncrement/2}px ${30 + sizeIncrement}px`;
        yesButton.style.fontSize = `${1.2 + noClickCount * 0.2}em`;

        // 2. HAYIR butonuna kaçma sınıfını ekle
        noButton.classList.add('fleeing');
        
        // ButtonsContainer'ın boyutlarını al (kaçma alanını belirlemek için)
        const rect = buttonsContainer.getBoundingClientRect();
        
        // Rastgele yeni X ve Y koordinatları (Buton konteynerı içinde kalmasını sağla)
        // Maksimum hareket mesafesini ayarlıyoruz (örneğin 100px)
        const moveRange = 100;
        const newX = Math.random() * moveRange * 2 - moveRange; // -100px ile +100px arası
        const newY = Math.random() * moveRange * 2 - moveRange; // -100px ile +100px arası

        // Butonu küçült ve rastgele bir yere taşı
        noButton.style.transform = `translate(${newX}px, ${newY}px) scale(0.6)`; 
        noButton.style.opacity = '0.5';

        // 3. Mesajı güncelle
        apologyMessage.querySelector('p').textContent = `
            ney hayırmı :<  ${noClickCount} kez "Hayır" demen kalbimi kırıyor. 
            kırma benı :<
        `;
        
        // 4. Birkaç saniye sonra butonu eski yerine getir
        setTimeout(() => {
            noButton.classList.remove('fleeing');
            noButton.style.transform = 'none'; // Transform'u sıfırla
            noButton.style.opacity = '1';
        }, 800); // 0.8 saniye sonra (CSS transition süresinden biraz uzun)
    });
});