// Sayfa yüklendiğinde çalışacak kodlar
document.addEventListener('DOMContentLoaded', () => {

    // Arama formu yerine filtre formunu seç
    const filterForm = document.getElementById('filter-form');
    const welcomeMessage = document.querySelector('.welcome-message');
    // const resultsSection = document.querySelector('.listings'); // Sonuçları eklemek için

    // Filtre formu gönderildiğinde (butona tıklandığında)
    filterForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Sayfanın yeniden yüklenmesini engelle
        
        // Seçili olan tüm checkbox'ları bul
        const selectedFilters = document.querySelectorAll('#filter-form input[name="filtre"]:checked');
        
        if (selectedFilters.length > 0) {
            // Seçili filtrelerin değerlerini al (hemogram, biyokimya vb.)
            const filterValues = Array.from(selectedFilters).map(cb => cb.value);
            
            // Hoşgeldiniz mesajını gizle
            if (welcomeMessage) {
                welcomeMessage.style.display = 'none';
            }

            // Simülasyon: Hangi filtrelerin seçildiğini göster
            alert(`Filtreleme yapılıyor. Seçilenler: ${filterValues.join(', ')}`);
            
            // Gerçek bir uygulamada burada sunucuya istek atılır
            // ve dönen sonuçlar .listings içine .card olarak eklenir.
            // Örn: resultsSection.innerHTML += yeniKartHTML;

        } else {
            alert('Lütfen en az bir filtre seçin.');
            // Filtre seçilmediyse hoşgeldiniz mesajı kalsın
            if (welcomeMessage) {
                welcomeMessage.style.display = 'block';
            }
        }
    });

});
