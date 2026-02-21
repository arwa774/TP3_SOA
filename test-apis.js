async function testOpenLibrary() {
    console.log('OPEN LIBRARY API');

    try {
        const response = await fetch('https://openlibrary.org/search.json?q=harry+potter&limit=3');
        const data = await response.json();
        
        console.log('Total trouvés: ' + data.numFound);
        data.docs.forEach((book, i) => {
            console.log('\nLivre ' + (i+1) + ':');
            console.log('   Titre: ' + book.title);
            console.log('   Auteur: ' + (book.author_name ? book.author_name.join(', ') : 'Inconnu'));
            console.log('   Année: ' + (book.first_publish_year || 'N/A'));
        });
    } catch (error) {
        console.error('Erreur OpenLibrary:', error.message);
    }
}

async function testRandomUser() {
    console.log('RANDOMUSER API');

    try {
        const response = await fetch('https://randomuser.me/api/?nat=fr&results=3');
        const data = await response.json();
        
        data.results.forEach((user, i) => {
            console.log('\nUtilisateur ' + (i+1) + ':');
            console.log('   Nom: ' + user.name.first + ' ' + user.name.last);
            console.log('   Email: ' + user.email);
            console.log('   Ville: ' + user.location.city);
            console.log('   Pays: ' + user.location.country);
        });
    } catch (error) {
        console.error('Erreur RandomUser:', error.message);
    }
}

async function testNASA() {
    console.log('NASA API');

    try {
        const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
        const data = await response.json();
        
        console.log('Date: ' + data.date);
        console.log('Titre: ' + data.title);
        console.log('Explication: ' + data.explanation.substring(0, 150) + '...');
        console.log('URL: ' + data.url);
    } catch (error) {
        console.error('Erreur NASA:', error.message);
    }
}

async function runAllTests() {
    console.log('TEST DES APIs RESTful\n');
    
    await testOpenLibrary();
    await testRandomUser();
    await testNASA();
    
    console.log('FIN DES TESTS');
}

runAllTests();