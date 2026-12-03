/*
 * INHOUD VAN DE WEBSITE
 * ---------------------
 * Pas hier de thema's, onderwerpen en het adres aan.
 * De homepagina, de menubalk, de themapagina's, de onderwerppagina's
 * en de zoekfunctie worden automatisch opgebouwd uit deze gegevens.
 *
 * - Een thema verschijnt op de homepagina en in de menubalk.
 * - Een thema kan "algemeen" (tekst boven de tegels), "onderwerpen" (tegels),
 *   "inhoud" (gewone tekst) of "faq" (uitklapbare vragen) hebben.
 * - Elk onderwerp heeft een eigen uitlegpagina ("inhoud" mag HTML bevatten).
 * - Antwoorden bij de veelgestelde vragen vul je in bij het veld "antwoord".
 */

const SITE = {
  naam: "Fedasil OOC Steenokkerzeel",
  ondertitel: "Observatie- en Oriëntatiecentrum voor niet-begeleide minderjarige vreemdelingen",

  contact: {"organisatie":"Fedasil – OOC Steenokkerzeel","adres":"Keizerinlaan 2","postcode":"1820 Steenokkerzeel","land":"België","telefoon":"0473 85 57 78","email":"ooc.steenokkerzeel@fedasil.be"},

  themas: [
    {
      id: "thema-1",
      titel: "Intern reglement",
      samenvatting: "Dit zijn de regels van het centrum. Je leest wat je mag doen en wat niet mag. Je leest ook wat je rechten zijn.",
      intro: "Hier lees je de regels van Fedasil die gelden in ons centrum.",
      icoon: "home",
      algemeen: {
        titel: "Algemene informatie",
        inleiding: "Hier lees je je rechten en je plichten. Je leest ook dat dit een open centrum is.",
        inhoud: `
<p>Dit zijn de regels van het centrum. Je leest wat je mag doen. Je leest ook wat je moet doen. Dat zijn je rechten en je plichten.</p>
<p>Het is belangrijk dat je alles goed begrijpt. Begrijp je iets niet? Vraag het aan je maatschappelijk werker.</p>
<p>Dit krijg je in het centrum:</p>
<ul>
<li>Een plaats om te slapen.</li>
<li>Eten.</li>
<li>Toiletten, douches en spullen om je te wassen.</li>
<li>Kleren.</li>
<li>Zakgeld.</li>
<li>Hulp van een maatschappelijk werker.</li>
<li>Hulp van een advocaat.</li>
<li>Hulp van een dokter.</li>
<li>Hulp van een psycholoog.</li>
</ul>
<p>Er zijn regels in het centrum. Zo gaat het goed voor de jongeren en voor de medewerkers.</p>
<p>De regels gaan over:</p>
<ul>
<li>Privacy. Dat is dat anderen jouw spullen en jouw kamer met rust laten.</li>
<li>Rust in het centrum.</li>
<li>Veiligheid van de jongeren en de medewerkers.</li>
<li>Een nette en schone kamer.</li>
<li>Wanneer je in het centrum moet zijn en wanneer niet.</li>
<li>Afspraken maken.</li>
<li>Waarborg. Dat is geld dat je tijdelijk afgeeft.</li>
<li>Controle van je kamer.</li>
<li>Info die je moet geven aan Fedasil.</li>
</ul>
<p>De structuur is een open opvangstructuur. Dit betekent dat u niet verplicht bent om er te verblijven. Als u ervoor kiest om de opvangstructuur te verlaten, dan behoudt u enkel het recht op medische begeleiding door Fedasil. Uw keuze om al dan niet in de opvangstructuur te verblijven heeft geen effect op de behandeling van uw verzoek om internationale bescherming.</p>
`
      },
      rechtenplichten: {
        "titel": "Jouw rechten en jouw plichten",
        "inleiding": "Een recht is iets dat je mag of krijgt. Een plicht is iets dat je moet doen. Hier zie je alles op een rij.",
        "rechtenTitel": "Dit zijn je rechten",
        "rechtenOndertitel": "Dit mag je. Dit krijg je.",
        "rechten": [
          "Je krijgt een plaats om te slapen, eten, toiletten en douches, kleren en zakgeld.",
          "Je krijgt elke week zakgeld.",
          "Je krijgt hulp van een maatschappelijk werker. Die persoon vertelt je ook wat je rechten zijn.",
          "Je krijgt hulp van een advocaat.",
          "Je krijgt hulp van een dokter en van een psycholoog.",
          "Je mag je dossier altijd bekijken. Dat is de map met info over jou.",
          "Je hebt recht op privacy. Anderen laten jouw spullen en jouw kamer met rust.",
          "Je hebt recht op respect. Iedereen heeft recht op respect.",
          "Je mag cursussen en activiteiten volgen. Dat kan als er plaats is en je aan de voorwaarden voldoet.",
          "Na één week mag je bezoek krijgen.",
          "Je mag het centrum verlaten. Dit is een open centrum. Je krijgt dan nog wel hulp van een dokter van Fedasil. Je asielprocedure blijft hetzelfde.",
          "Je mag uitleg vragen over de regels in een taal die je begrijpt.",
          "Je mag je verhaal vertellen voor je een straf krijgt. Je mag iemand meenemen die je vertrouwt.",
          "Je mag een klacht indienen als je niet tevreden bent.",
          "Je mag beroep aantekenen als je niet akkoord bent met een straf of met een beslissing over medische hulp."
        ],
        "plichtenTitel": "Dit zijn je plichten",
        "plichtenOndertitel": "Dit moet je doen.",
        "plichten": [
          "Volg de regels van het centrum. Doe wat de medewerkers zeggen.",
          "Behandel iedereen met respect. Agressie, pesten, racisme en discriminatie mogen niet.",
          "Ga niet zomaar in de kamer van een andere jongere. Maak geen foto’s of opnames van anderen zonder toestemming.",
          "Hou je kamer en de ruimtes die je met anderen deelt netjes en schoon.",
          "Pas goed op de spullen van het centrum en van anderen. Maak je iets kapot? Dan moet je misschien betalen.",
          "Stelen mag niet.",
          "Alcohol, drugs, wapens en gevaarlijke voorwerpen zijn verboden.",
          "Volg de regels voor brand. Gaat het alarm af? Ga meteen naar buiten.",
          "Doe mee aan de lessen en de activiteiten. Die zijn verplicht.",
          "Kom op tijd naar je afspraken en vergaderingen. Bijvoorbeeld bij de dokter of voor een cursus.",
          "Vertel je maatschappelijk werker op tijd belangrijke info. Bijvoorbeeld een brief over je asielprocedure.",
          "Slaap je een nacht niet in het centrum? Zeg het dan. Blijf niet te lang weg.",
          "Volg de regels voor permissie en voor bezoek.",
          "Gebruik tickets alleen voor waar je ze voor kreeg.",
          "Breng geleend materiaal helemaal en in goede staat terug.",
          "Laat het centrum je kamer controleren. Dat hoort bij de regels. Jij mag erbij zijn."
        ]
      },
      onderwerpen: [
        { id: "onderwerp-1-1", titel: "Onze dienstverlening", samenvatting: "Hier lees je welke hulp je krijgt in het centrum.", icoon: "img/01-dienstverlening.svg", inhoud: `
<h2>Wat krijg je in het centrum?</h2>
<ul>
<li>Een plaats om te slapen, met toiletten en douches.</li>
<li>Spullen om je te wassen en proper te blijven.</li>
<li>Je kleren kunnen laten wassen.</li>
<li>Heb je kleren nodig? Dan kun je tweedehandskleren krijgen.</li>
<li>Eten. Je krijgt maaltijden of maaltijdcheques. Of je mag zelf eten kopen.</li>
</ul>
<h2>Persoonlijke begeleiding</h2>
<p>Alle medewerkers hebben regels voor hun gedrag. Ze zijn vriendelijk, eerlijk en neutraal. Ze praten niet over jou met mensen die het niet moeten weten.</p>
<p>Je hebt een maatschappelijk werker. Bij die persoon kun je altijd terecht. Je maatschappelijk werker:</p>
<ul>
<li>Helpt je zolang je in het centrum bent.</li>
<li>Vertelt je wat je rechten zijn.</li>
<li>Stuurt je naar andere hulp als dat nodig is.</li>
<li>Maakt een dossier. Dat is een map met belangrijke info over jou.</li>
</ul>
<p>Ook andere medewerkers van het centrum kunnen hierbij helpen. Je mag je dossier altijd bekijken. Ga je naar een ander centrum? Dan gaat je dossier mee.</p>
<p>Dit kun je van ons verwachten:</p>
<ul>
<li><strong>Hulp in het centrum.</strong> Je maatschappelijk werker praat met jou over wat je nodig hebt.</li>
<li><strong>Hulp bij het leven in België.</strong> Je krijgt advies en hulp. Bijvoorbeeld om je kind in een school in te schrijven.</li>
<li><strong>Hulp bij je asielprocedure.</strong> We leggen uit hoe je asielprocedure werkt. We helpen je om een gratis advocaat te krijgen.</li>
<li><strong>Cursussen en activiteiten.</strong> Is er plaats? En voldoe je aan de voorwaarden? Dan mag je meedoen. Je maatschappelijk werker vertelt je meer.</li>
</ul>
<h2>Dokter en psycholoog</h2>
<p>Ben je ziek? Heb je pijn of een ander probleem met je lichaam? Dan krijg je hulp.</p>
<ul>
<li>Heeft het centrum een medische dienst? Ga dan eerst daarheen.</li>
<li>Is het nodig? Dan maakt de medische dienst een afspraak buiten het centrum.</li>
<li>Heeft het centrum geen medische dienst? Dan vertelt je maatschappelijk werker hoe je naar een dokter kunt gaan.</li>
</ul>
<p><strong>Let op:</strong> Ga je naar een andere dokter of naar het ziekenhuis, en weet het centrum dat niet? Dan betaal je zelf.</p>
<p>Heb je het moeilijk met je gevoelens of je gedachten? Dan kun je praten met een psycholoog. Het centrum stuurt je naar een psycholoog. Die werkt in of buiten het centrum.</p>
<h2>Zakgeld</h2>
<p>Je krijgt elke week zakgeld. Het bedrag is altijd hetzelfde. De wet bepaalt het bedrag.</p>
<p>In sommige centra kun je extra geld verdienen. Dan doe je kleine klusjes in het centrum. Elk centrum beslist zelf hoe dat gaat en hoeveel je verdient.</p>
` },
        { id: "onderwerp-1-2", titel: "Onze regels voor het samenleven", samenvatting: "Hier lees je de regels om fijn samen te leven.", icoon: "img/02-samenleven.svg", inhoud: `
<h2>Privacy en rust</h2>
<ul>
<li>Je hebt recht op privacy. Dat is dat anderen jouw spullen en jouw kamer met rust laten. Doe dat ook bij de andere jongeren. Ga niet zomaar in de kamer van iemand anders.</li>
<li>Maak 's nachts geen lawaai. Iedereen moet kunnen slapen.</li>
<li>Vraag geen minderjarigen op je kamer. Dat mag alleen als hun ouders of begeleider het goed vinden.</li>
<li>Zorg voor rust in het centrum.</li>
<li>Volg de regels voor bezoek. Zorg dat je bezoekers ze ook volgen. Zo blijft de privacy van iedereen veilig.</li>
<li>Pas goed op de spullen van de andere jongeren en van het centrum. Gaat iets van jou kapot of wordt het gestolen? Dan is het centrum niet verantwoordelijk. Maak je zelf iets kapot? Dan moet je misschien betalen.</li>
<li>Wil je een feest organiseren? Vraag eerst toestemming aan de directie. Zeker als het storend kan zijn voor anderen.</li>
<li>Op sommige plaatsen in het centrum mag je niet komen.</li>
</ul>
<h2>Veiligheid</h2>
<ul>
<li>Volg de regels voor brandveiligheid. Maak de brandmelders en de blusmiddelen niet kapot.</li>
<li>Spullen kapotmaken mag niet.</li>
<li>Koken mag niet. Alleen op de plaatsen waar het mag, mag je koken.</li>
<li>Roken en vapen mogen niet. Alleen op de plaatsen waar het mag, mag je roken of vapen.</li>
<li>Alcohol en drugs mogen niet. Je mag ze niet hebben, niet gebruiken en niet verkopen. Dronken zijn mag ook niet.</li>
<li>Gevaarlijke voorwerpen mogen niet. Daarmee kun je iemand pijn doen of iets kapotmaken.</li>
<li>Het centrum mag verboden voorwerpen afnemen.</li>
<li>Pesten, bedreigen, geweld en seksueel geweld mogen niet. Racisme en discriminatie mogen ook niet. Discriminatie is mensen slechter behandelen om wie ze zijn.</li>
</ul>
<h2>Netheid en hygiëne</h2>
<ul>
<li>Je houdt je kamer zelf netjes.</li>
<li>Hou ook de plaatsen netjes die je met anderen deelt.</li>
<li>Dieren mogen niet gehouden worden in het centrum.</li>
</ul>
` },
        { id: "onderwerp-1-3", titel: "Hoe de opvang georganiseerd is", samenvatting: "Hier lees je hoe het centrum werkt.", icoon: "img/03-opvang.svg", inhoud: `
<h2>Belangrijke informatie doorgeven</h2>
<p>Vertel het je maatschappelijk werker als je belangrijke info hebt. Doe dat op tijd. Het gaat over je asielprocedure of over je recht op opvang. Bijvoorbeeld als je een brief krijgt van de Dienst Vreemdelingenzaken. Of als je een beslissing krijgt over je asielaanvraag.</p>

<h2>Afspraken maken en nakomen</h2>
<ul>
<li>Ga je zonder toestemming van het centrum naar een dienst buiten het centrum? Dan betaal je zelf.</li>
<li>Maakt het centrum een afspraak voor jou? Bijvoorbeeld bij de dokter, in het ziekenhuis of voor een cursus. Dan kom je op tijd.</li>
<li>Soms moet je naar een vergadering of een cursus. Je hoort dat vooraf. Je hoort ook hoe laat het is en hoe je er geraakt. Hou je aan die afspraak.</li>
<li>Soms krijg je een vervoerticket. Gebruik het alleen voor waar je het voor kreeg. Bijvoorbeeld voor je asielprocedure, de dokter of de advocaat.</li>
</ul>
<h2>Slapen in het centrum</h2>
<ul>
<li>Je moet vaak in het centrum zijn. Zo houd je je plaats.</li>
<li>Slaap je een nacht niet in het centrum? Zeg het dan aan het centrum. Laat ook je gegevens achter.</li>
<li>Ben je drie nachten weg en heb je niets gezegd? Dan kun je uitgeschreven worden. Je kunt dan je plaats verliezen.</li>
<li>Je mag niet meer dan 10 nachten weg zijn in 30 dagen. Anders kun je uitgeschreven worden.</li>
<li>Wil je daarna weer een plaats? Ga dan naar de Dienst Dispatching van Fedasil. Heb je nog recht op opvang? Dan krijg je een nieuwe plaats.</li>
</ul>
<h2>Waarborg: geld dat je tijdelijk afgeeft</h2>
<p>Soms leen je materiaal van het centrum. Dan vraagt het centrum soms geld. Dat heet waarborg.</p>
<p>Je krijgt het geld terug als je het materiaal heel en netjes terugbrengt. Je krijgt het ook terug als je het centrum verlaat.</p>
<h2>Controle van je kamer en kast</h2>
<ul>
<li>Het centrum kijkt regelmatig in je kamer. Zo is het veilig en proper voor iedereen. En de regels worden gevolgd.</li>
<li>Dat mag hoogstens twee keer per maand. Het mag alleen tussen 9.00 en 17.00 uur.</li>
<li>Is er een speciale reden? Bijvoorbeeld brand, gevaar, vuile kamers of zware problemen met de regels. Dan mag het vaker. Het mag dan ook op andere uren.</li>
<li>Ze kijken in de hele kamer. Jij mag erbij zijn.</li>
<li>Denken we dat je een regel breekt? Dan mogen we je kast openen en nakijken.</li>
<li>Vinden we verboden voorwerpen? Dan nemen we ze af. We maken een lijst. Wil je een kopie van de lijst? Vraag het gerust.</li>
<li>Is een voorwerp gevaarlijk voor jongeren of medewerkers? Dan geven we het aan de juiste diensten.</li>
<li>Namen we iets af voor de netheid, de veiligheid of bij brand? Dan krijg je het terug als je het centrum verlaat.</li>
<li>Liet je iets achter toen je wegging? Dan mag je het nog 10 dagen komen halen.</li>
</ul>
` },
        { id: "onderwerp-1-4", titel: "Sancties en ordemaatregelen", samenvatting: "Hier lees je wat er gebeurt als je een regel breekt.", icoon: "img/04-sancties.svg", inhoud: `
<h2>Eerst praten en herstellen</h2>
<p>Houd je je niet aan de afspraken? Dan gaan we eerst samen in gesprek. We bekijken wat er gebeurd is en hoe je het weer kunt goedmaken. We proberen conflicten op een respectvolle manier op te lossen en de schade te herstellen.</p>
<p>Worden de afspraken herhaaldelijk of ernstig overtreden? Dan kunnen er maatregelen volgen. Die maatregelen heten sancties. In uitzonderlijke gevallen kan dit leiden tot uitsluiting uit het opvangcentrum.</p>
<h2>Straffen (sancties)</h2>
<p>Volg je de regels niet? Of volg je de afspraken niet? Dan kun je een straf krijgen. Een straf heet ook een sanctie.</p>
<p>Doe je buiten het centrum iets dat het centrum veel problemen geeft? Dan kun je ook een straf krijgen.</p>
<p>We kijken altijd goed wat er is gebeurd. We kijken ook hoe erg het is.</p>
<p>Je mag je verhaal vertellen voor je een straf krijgt. Je mag iemand meenemen die je vertrouwt. Je krijgt de straf altijd op papier.</p>
<p>Dit zijn de straffen:</p>
<ol>
<li>Een officiële waarschuwing. Die komt in je dossier.</li>
<li>Een tijdje niet meedoen aan activiteiten in het centrum.</li>
<li>Een tijdje geen klusjes doen waarvoor je betaald wordt.</li>
<li>Minder hulp van bepaalde diensten.</li>
<li>Klusjes doen die goed zijn voor iedereen.</li>
<li>Minder zakgeld of geen zakgeld. Dat is hoogstens vier weken.</li>
<li>Je moet naar een ander centrum.</li>
<li>Een tijdje geen hulp meer van een opvangcentrum.</li>
<li>Nooit meer hulp van een opvangcentrum.</li>
</ol>
<p>Een straf begint meteen.</p>
<p>Krijg je een tijdje of nooit meer hulp van een opvangcentrum? Dan moet de directeur-generaal van Fedasil dat bevestigen. Dat moet binnen drie werkdagen. Op het papier met je straf staat een datum. Op die datum kun je de beslissing ophalen bij de Dienst Dispatching.</p>
<p>Wil je uitleg over een straf? Vraag het aan je maatschappelijk werker.</p>
<h2>Ordemaatregelen (regels voor de orde)</h2>
<p>Een ordemaatregel zorgt voor orde, veiligheid en rust in het centrum.</p>
<p>Ook hier mag je je verhaal vertellen. Je mag iemand meenemen die je vertrouwt.</p>
<p>Je krijgt een ordemaatregel op papier. Geldt hij voor iedereen? Dan hangt hij uit in het centrum.</p>
<p>Een voorbeeld: de tv-zaal gaat 's avonds vroeger dicht. Want er zijn steeds problemen.</p>
` },
        { id: "onderwerp-1-5", titel: "Klachten en beroep", samenvatting: "Hier lees je wat je kunt doen als je niet tevreden bent.", icoon: "img/05-klachten-en-beroep.svg", inhoud: `
<p>Wil je meer uitleg? Vraag het aan een medewerker van het centrum.</p>
<h2>Een klacht indienen</h2>
<p>Ben je niet tevreden over hoe je in het centrum leeft? Of over hoe de regels gebruikt worden? Dan kun je een klacht indienen.</p>
<ul>
<li>Geef je klacht aan de directeur of aan de verantwoordelijke van het centrum. Dat kan op papier. Je kunt het ook zeggen.</li>
<li>Zij bekijken je klacht binnen 7 dagen.</li>
<li>Je mag je klacht schrijven of zeggen in het Nederlands, Frans, Duits of Engels.</li>
<li>Heb je na 7 dagen nog geen antwoord? Dan kun je je klacht op papier sturen naar de directeur-generaal van Fedasil. Of naar iemand die hij daarvoor kiest.</li>
</ul>
<h2>Niet akkoord met een sanctie? Beroep aantekenen</h2>
<p>Ben je het niet eens met een straf? Dan kun je beroep aantekenen. Dat betekent: je vraagt om een nieuwe beslissing.</p>
<p>Dat kan voor de straffen 4, 5, 6 en 7 in de lijst bij Als je een regel breekt. Dat zijn: minder hulp van diensten, klusjes doen, minder zakgeld en naar een ander centrum moeten.</p>
<ul>
<li>Stuur je beroep op papier naar de directeur-generaal van Fedasil. Woon je in een opvang van de gemeente (LOI)? Dan stuur je het naar de OCMW-raad.</li>
<li>Schrijf in het Nederlands, Frans, Duits of Engels.</li>
<li>Stuur je beroep met de post. Dat moet binnen 5 werkdagen nadat je de straf of de ordemaatregel op papier kreeg.</li>
<li>Geef meteen een kopie aan het centrum.</li>
<li>Je krijgt binnen 30 dagen antwoord.</li>
<li>Tot er een nieuwe beslissing is, blijft de straf gelden.</li>
</ul>
<h2>Niet akkoord met een beslissing over medische hulp?</h2>
<p>Ben je het niet eens met een beslissing over medische hulp? Dan kun je ook beroep aantekenen.</p>
<ul>
<li>Stuur je beroep op papier naar de directeur-generaal van Fedasil. Woon je in een opvang van de gemeente (LOI)? Dan stuur je het naar de OCMW-raad.</li>
<li>Schrijf in het Nederlands, Frans, Duits of Engels.</li>
<li>Stuur het met de post. Dat moet binnen 5 werkdagen nadat je de beslissing kreeg bij de dokter.</li>
<li>Geef meteen een kopie aan het centrum.</li>
<li>Je krijgt binnen 30 dagen antwoord.</li>
</ul>
` },
        { id: "onderwerp-1-6", titel: "Afspraken in Steenokkerzeel", samenvatting: "Hier lees je de regels van het centrum in Steenokkerzeel.", icoon: "img/06-steenokkerzeel.svg", inhoud: `
<h2>Het centrum in Steenokkerzeel</h2>
<p>In dit centrum wonen ongeveer 50 jongeren.</p>
<p>Het centrum leert je kennen. Daarna zoeken we de opvang die het best bij jou past. Je blijft hier maar een tijdje. Daarna gaan we samen kijken waar je naartoe gaat.</p>
<p>Ben je jonger dan 18 jaar? Dan krijg je een voogd. Een voogd is een volwassene die niet in het centrum werkt. Je voogd helpt je tot je 18 bent, zolang je in België bent.</p>
<p>Je krijgt ook een persoonlijke assistent. Die praat met jou. Er is een tolk bij.</p>
<p>Dit is een open centrum. Je mag alleen weg met permissie. Lees daarover meer bij Permissie.</p>
<p>Wil je weten hoe een dag eruitziet? Kijk dan bij het thema Dagstructuur op de startpagina.</p>
<h2>Dokter en psycholoog</h2>
<p>In je eerste week nodigen we je uit bij de medische dienst. Je praat dan met een dokter of een verpleegkundige. Heb je klachten of problemen? Vertel het dan.</p>
<p>Heb je later een dokter nodig? Maak een afspraak aan het onthaal. Het onthaal is de plaats waar je binnenkomt.</p>
<p>Wil je naar een dokter buiten het centrum? Of wil je praten met een psycholoog? Vraag dan eerst een afspraak aan het onthaal. Zorg dat je op tijd bent.</p>
<h2>Netheid en hygiëne</h2>
<p>Een nette kamer en goede hygiëne zijn goed voor jouw gezondheid. Ze zijn ook goed voor de gezondheid van de anderen. Zorg dus goed voor jezelf en voor je kamer.</p>
<ul>
<li>Ruim je kamer elke dag op.</li>
<li>Maak elke dag je bed op.</li>
<li>Berg je kleren netjes op in je kleerkast.</li>
<li>Leg geen kleren op bedden waar niemand slaapt.</li>
<li>Sluit je kleerkast altijd af.</li>
<li>Bewaar op je kamer geen eten dat snel slecht wordt.</li>
<li>Ga niet op de bedden van andere jongeren zitten of liggen. Zo krijgen we geen schurft. Schurft is een huidziekte die je van elkaar krijgt.</li>
</ul>
<p>De kamers worden elke dag schoongemaakt, behalve op zaterdag. Dat doe je samen met de jongeren op je kamer. Jullie doen het om de beurt. De assistenten kijken het na en leggen alles uit.</p>
<p>Heb je te weinig kleren? Zeg het aan de begeleiding. In de kledingkamer ligt een kleine voorraad kleren.</p>
<p>Je kunt je kleren laten wassen. Dat kan op vaste momenten. Op de deur van de wasruimte staat wanneer je je was mag brengen.</p>
<p>Elke woensdag maak je je kamer grondig schoon. Dan krijg je ook schone lakens.</p>
<p>Dan is het winkeltje open. Daar koop je spullen om je te wassen. Bijvoorbeeld een tandenborstel, deodorant en shampoo. Je betaalt met punten:</p>
<ul>
<li>Als je aankomt, krijg je 50 punten.</li>
<li>Daarna krijg je elke week 25 punten extra.</li>
</ul>
<h2>Afspraken over gedrag</h2>
<p>Zo voelt iedereen zich veilig in het centrum. Alle jongeren volgen deze regels.</p>
<h3>Geen agressie of pesten</h3>
<p>Agressie mag niet. Niet tegen andere jongeren. Niet tegen medewerkers. Niet tegen bezoekers. Niet tegen andere mensen in en rond het centrum.</p>
<p>Dit is agressie:</p>
<ul>
<li><strong>Met je lichaam:</strong> Slaan, schoppen, duwen, vechten of spullen kapotmaken.</li>
<li><strong>Met woorden:</strong> Uitschelden, vernederen, beledigen, bedreigen of pesten.</li>
<li><strong>Met je gedrag:</strong> Iemand buitensluiten. Of expres gemene roddels vertellen.</li>
<li><strong>Seksuele intimidatie:</strong> Seksuele opmerkingen, berichten of aanrakingen die de ander niet wil. Of andere seksuele handelingen die de ander niet wil.</li>
</ul>
<h3>Geen wapens of gevaarlijke voorwerpen</h3>
<p>Wapens mogen niet. Je mag ook geen voorwerpen hebben, dragen of gebruiken die je als wapen kunt gebruiken. Bijvoorbeeld messen.</p>
<h3>Zorg voor het centrum en het materiaal</h3>
<p>Zorg goed voor het gebouw. Zorg goed voor de kamers en de ruimtes die je met anderen deelt. Zorg goed voor het materiaal.</p>
<ul>
<li>Maak niets kapot. Maak niets vuil. Schilder of teken niet op de muren.</li>
<li>Leen materiaal altijd op de afgesproken manier.</li>
<li>Breng geleend materiaal helemaal en in goede staat terug.</li>
<li>Leen je materiaal? Dan geef je je badge af.</li>
<li>Afval en etensresten horen in de vuilnisbak. Niet op de grond.</li>
</ul>
<h3>Geen diefstal</h3>
<p>Stelen mag niet. Neem geen spullen van andere jongeren, van medewerkers of van het centrum. Alleen met toestemming. Dit gaat over geld, kleren, schoenen, gsm's, oortjes, documenten en eten. Het gaat ook over materiaal van het centrum.</p>
<p>Je hebt een kast met slot en een kluisje. Daar kun je je spullen veilig bewaren.</p>
<p>Vind je iets dat niet van jou is? Breng het naar de begeleiding of naar het onthaal.</p>
<h3>Respect voor elkaar</h3>
<p>Iedereen heeft recht op respect. Discriminatie, racisme, uitsluiten en beledigen mogen niet. Dat gaat over afkomst, nationaliteit, huidskleur, taal en geloof. Het gaat ook over man of vrouw zijn, wie je leuk vindt, een handicap en hoe je eruitziet.</p>
<p>Behandel andere jongeren, medewerkers, vrijwilligers en bezoekers met respect. In het echt en ook online.</p>
<h3>Afspraken nakomen</h3>
<p>Volg de afspraken van het intern reglement. Doe ook wat de medewerkers zeggen.</p>
<p>Doe je dat niet? Dan kunnen we maatregelen nemen. We volgen daarbij de regels van het centrum.</p>
<h2>Wat doe je bij brand?</h2>
<p>Gaat het brandalarm af? Laat alles liggen. Ga naar buiten via de dichtstbijzijnde uitgang. Kies een uitgang zonder rook.</p>
<p>Ga buiten naar de verzamelplaats. Je ziet de verzamelplaats op een bord met een teken.</p>
<p>In je kamer hangt ook uitleg over wat je bij brand moet doen.</p>
<h2>Bezoek ontvangen</h2>
<ul>
<li>Na één week in het centrum mag je bezoek krijgen. De eerste 7 dagen mag je geen bezoek van familie krijgen.</li>
<li>Wil je bezoek? Praat daar eerst over met je persoonlijke assistent of een begeleider. De begeleiding maakt een afspraak.</li>
<li>Samen met de mensen die je kent, maken we een vertrouwenscontract. Dat is een afspraak op papier.</li>
<li>Bezoekers melden zich altijd aan bij het onthaal.</li>
<li>Tijdens de week kan bezoek van 16.00 uur tot 20.00 uur.</li>
<li>Tijdens het weekend kan bezoek doorlopend tot 20.00 uur.</li>
<li>Hou je aan deze bezoekuren.</li>
<li>Bezoekers mogen niet naar de kamers. Jullie zitten in de ruimtes die je met anderen deelt. Of in de gespreksruimtes.</li>
<li>Bezoekers kunnen niet mee-eten.</li>
</ul>
<h2>Permissie</h2>
<p>Permissie is toestemming om weg te gaan. Je gaat op permissie.</p>
<h3>De eerste week</h3>
<p>De eerste zeven dagen mag je niet alleen op permissie. Op je eerste zaterdag ga je mee op uitstap met een begeleider. Daarna kun je toestemming krijgen om in het weekend alleen op permissie te gaan.</p>
<h3>Even weggaan</h3>
<p>Een kleine permissie is toestemming om even weg te gaan.</p>
<ul>
<li>Je mag van maandag tot vrijdag elke dag op permissie.</li>
<li>Permissie loopt van 16.00 uur tot 18.00 uur.</li>
<li>Ben je volwassen verklaard? Dan loopt permissie van 16.00 uur tot 20.00 uur.</li>
<li>Woensdag is geen uitzondering.</li>
</ul>
<p>Neem altijd je permissieblad mee. Kom terug op het afgesproken uur.</p>
<h3>Weggaan in het weekend</h3>
<p>Vraag een weekendpermissie vooraf aan. Dat doe je op de bewonersvergadering. De begeleiding moet ja zeggen.</p>
<p>Een dagpermissie kan op zaterdag en zondag van 8.00 tot 20.00 uur.</p>
<h3>Overnachten bij familie of iemand die je vertrouwt</h3>
<p>Ben je jonger dan 18 jaar? Dan mag je bij familie of een vertrouwenspersoon slapen. Dat mag alleen met toestemming van het centrum.</p>
<p>Eerst maken we een vertrouwenscontract. Daarna gaat het stap voor stap:</p>
<ol>
<li><strong>Dagpermissie.</strong> Je gaat eerst een dag weg. Je bent dezelfde dag voor 20.00 uur terug.</li>
<li><strong>Eén nacht slapen.</strong> Ging de dagpermissie goed? Dan mag je de volgende keer één nacht blijven slapen. Je bent de dag erna voor 20.00 uur terug.</li>
<li><strong>Twee nachten slapen.</strong> Ging de eerste nacht goed? Dan mag je een heel weekend weg. Je kunt op vrijdag vertrekken vanaf 16.00 uur. Je bent op zondag voor 20.00 uur terug.</li>
</ol>
<h3>Bewoners vanaf 18 jaar</h3>
<p>Ben je 18 jaar of ouder? Dan mag je met toestemming van het centrum bij familie of kennissen slapen. Ook dan gaat het stap voor stap. Eerst één nacht. Daarna twee nachten.</p>
<h3>Belangrijke afspraken als je weggaat</h3>
<ul>
<li>Hou je altijd aan de afgesproken uren.</li>
<li>Neem je permissieblad mee als je op permissie gaat.</li>
<li>Kom je later terug dan afgesproken? Zeg het dan aan de begeleiding.</li>
</ul>
<h2>Je telefoon gebruiken</h2>
<p>Je moet je gsm zelf opladen. In de les en bij activiteiten mag je je gsm niet gebruiken.</p>
<h3>De vaste telefoon van het centrum</h3>
<ul>
<li>Een gesprek naar het buitenland duurt hoogstens 5 minuten.</li>
<li>Je mag bellen in deze gevallen:
<ul>
<li><strong>Dringend en privé:</strong> Je moet je familie of je thuisland bellen.</li>
<li><strong>Voor je asielprocedure:</strong> Je moet voor je asielprocedure naar het buitenland bellen.</li>
<li><strong>Eerste telefoontje:</strong> Je belt iemand die je zelf kiest. Zo weet die persoon dat je veilig bent aangekomen.</li>
</ul></li>
</ul>
<h3>De gsm van het centrum</h3>
<p>Het centrum heeft ook een eigen gsm. Je kunt je nummer aan ons geven. Dan kunnen we elkaar makkelijk bereiken via WhatsApp.</p>
<p>Je kunt ons altijd bereiken op 0473 85 57 78. Bel voor vragen, afspraken of belangrijke info.</p>
<h2>Vervoer en tickets</h2>
<p>Je krijgt tickets voor afspraken bij de dokter. Je krijgt ook tickets voor afspraken voor je asielprocedure. Je krijgt ook een ticket als je 10 lessen Nederlands hebt gevolgd.</p>
<p>Tijdens je verblijf heb je één keer recht op een volledig vervoerstraject.</p>
<h2>Zakgeld</h2>
<p>Elke vrijdag krijg je na de les je zakgeld.</p>
<h2>Helpen met klusjes in het centrum</h2>
<p>Je kunt meehelpen met klusjes in het centrum. Bijvoorbeeld het restaurant schoonmaken. Daarvoor krijg je € 1,90 per uur.</p>
<h2>Je spullen veilig bewaren</h2>
<ul>
<li>Je kunt waardevolle spullen aan het onthaal afgeven. Zo raken ze minder snel kwijt. En ze worden minder snel gestolen.</li>
<li>Bewaar geld en waardevolle spullen in je eigen kast. Zorg dat je kast altijd op slot is.</li>
<li>Laat je gsm, je portemonnee of andere waardevolle spullen nooit achter in je kamer.</li>
<li>Laat je spullen bewaren? Dan doe je dat op eigen risico. Gaan ze verloren, worden ze gestolen of gaan ze kapot? Dan is het centrum niet verantwoordelijk.</li>
</ul>
<h2>Familie en vrienden in België</h2>
<p>Heb je familie, vrienden of kennissen in België? Zeg het zo snel mogelijk aan je persoonlijke assistent of een begeleider.</p>
<p>Heb je geen contact met je familie? Dan helpen de medewerkers je. Je mag één keer kort bellen. Zo weet je familie dat je veilig bent.</p>
<h2>Privacy</h2>
<ul>
<li>Laat de privacy van andere jongeren met rust. Ga niet zomaar in andere kamers.</li>
<li>Maak geen foto's, video's of geluidsopnames van anderen. Alleen met hun toestemming.</li>
<li>Zet geen persoonlijke info van andere jongeren op sociale media.</li>
</ul>
` }
      ]
    },
    {
      id: "thema-2",
      titel: "Huishoudelijk reglement",
      samenvatting: "Welkom! Hier lees je wat je kunt verwachten in het centrum.",
      intro: "Hier lees je de afspraken die gelden in ons centrum, het OOC.",
      icoon: "people",
      inhoud: `
<h2>Welkom in Steenokkerzeel</h2>
<p>Welkom in het Observatie- en Oriëntatiecentrum (OOC) van Fedasil. Hier verblijven niet-begeleide minderjarige jongeren uit verschillende landen die zonder hun ouders in België zijn aangekomen.</p>
<p>Tijdens hun verblijf krijgen zij een veilige plek, begeleiding en ondersteuning. Samen bekijken we welke opvang en hulp het beste bij hun situatie past.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-hoe-lang.png" alt="">Hoe lang blijf je hier?</h2>
<p>Je verblijft tijdelijk in dit centrum terwijl we samen bekijken welke opvang het beste bij jou past. De duur van je verblijf kan verschillen van persoon tot persoon.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-wie-helpt.png" alt="">Wie helpt je?</h2>
<p>Na een paar dagen krijg je een persoonlijke assistent. Je eerste gesprek is met een tolk erbij.</p>
<p>De persoonlijke assistent:</p>
<ul>
<li>Leert jou kennen.</li>
<li>Verzamelt informatie over jouw situatie en jouw noden.</li>
<li>Ondersteunt het observatie- en oriëntatieproces.</li>
<li>Helpt mee bepalen welke opvang en begeleiding het best aansluiten bij jouw behoeften.</li>
</ul>
<p>In een OOC ligt de focus niet op het uitwerken van concrete toekomstplannen. De focus ligt op observatie, oriëntatie en inschatting van de ondersteuningsnoden.</p>
<p>Wij vinden het belangrijk dat alle bewoners zich veilig voelen in het centrum. Daarom zijn er assistenten overdag en 's nachts. Je mag hen altijd iets vragen. Heb je 's nachts een probleem? Dan kun je ook 's nachts naar de begeleiding gaan.</p>
<p>Er werken veel assistenten. Sommigen geven les. Sommigen doen sport met jou. Anderen helpen met de was. Anderen delen het eten uit.</p>
<p>Er is ook een dokter en een psycholoog.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-medisch.png" alt="">Medische en psychologische begeleiding</h2>
<p>Tijdens je eerste week in het centrum heb je een medische intake bij de dokter. Tijdens dit gesprek en onderzoek kun je eventuele medische klachten of gezondheidsproblemen bespreken.</p>
<p>Wil je de dokter later nog zien? Vraag het aan een assistent. Die helpt je een afspraak te maken.</p>
<p>Wil je praten met de psycholoog? Vraag het aan je persoonlijke assistent. Die maakt een afspraak voor jou.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-dag.png" alt="">Zo ziet je dag eruit</h2>
<div class="table-wrap"><table class="schedule"><thead><tr><th>Uur</th><th>Wat doe je?</th></tr></thead><tbody><tr><td>7.45</td><td>Een assistent maakt je wakker.</td></tr><tr><td>8.00 – 8.45</td><td>Ontbijt in het restaurant.</td></tr><tr><td>8.00 – 9.45</td><td>Je maakt je kamer schoon. Je doet dat om de beurt met de jongeren op je kamer.</td></tr><tr><td>10.00 – 11.30</td><td>Les. Dat is Nederlands of een ander thema.</td></tr><tr><td>12.00 – 12.45</td><td>Middageten in het restaurant.</td></tr><tr><td>14.00 – 16.00</td><td>Activiteit van twee uur. Je moet meedoen, tenzij je toestemming hebt om weg te gaan. De kamers zijn dan op slot.</td></tr><tr><td>16.00 – 18.00</td><td>Permissie. Je mag weg met toestemming. Of je hebt vrije tijd, met wifi.</td></tr><tr><td>18.00 – 18.45</td><td>Avondeten in het restaurant.</td></tr><tr><td>Vanaf 19.00</td><td>Een film kijken of een spel spelen. Soms is er een activiteit.</td></tr><tr><td>22.30 (vrijdag 23.30)</td><td>Bedtijd. Iedereen blijft op zijn kamer. Je probeert te slapen. Je bent stil.</td></tr></tbody></table></div>
<h3>Uitleg</h3>
<p>Een assistent maakt je wakker om 7.45 uur. Je eet ontbijt in het restaurant. Daarna maak je je kamer schoon. Je doet dat om de beurt met de jongeren op je kamer. Om 10.00 uur begint de les. Na de les eet je in het restaurant.</p>
<p>In de namiddag is er elke dag een activiteit van twee uur, van 14.00 tot 16.00 uur. Soms is het sport. Soms is het iets creatiefs. Je moet meedoen. Wil je liever weg? Dan moet je toestemming vragen. Tijdens de activiteit zijn alle kamers op slot.</p>
<p>Daarna heb je vrije tijd. Je kunt in je vrije tijd wifi gebruiken. Op woensdagnamiddag maken alle jongeren samen het hele centrum schoon.</p>
<p>De dag na aankomst krijg je een badge. Met je badge kun je in je vrije tijd spelletjes lenen. Je kunt ook sportmateriaal, knutselspullen of boeken lenen. In het restaurant geef je je badge ook af om bestek te krijgen.</p>
<p>'s Avonds eet je in het restaurant. Daarna kun je een film kijken of een spel spelen. Is het bedtijd? Dan blijft iedereen op zijn kamer. Je probeert te slapen. Je bent stil. Heb je 's nachts een probleem? Dan kun je ook 's nachts naar de begeleiding gaan.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-winkeltje.png" alt="">Het winkeltje en je was</h2>
<p>Vooraan in je gang is het winkeltje. Elke week kun je daar spullen kopen om je te wassen. Bijvoorbeeld een tandenborstel, deodorant en shampoo. Je betaalt met punten.</p>
<ul>
<li>Op je eerste dag krijg je 50 punten.</li>
<li>Elke week krijg je er 25 punten bij.</li>
<li>Raak je je badge kwijt? Dan krijg je een nieuwe badge. Je doet dan een “free money job”.</li>
</ul>
<p>Je kunt je kleren laten wassen. Op de deur van de wasruimte staan de vaste uren. Op dinsdag en donderdag om 9.30 uur kun je je was brengen.</p>
<p>Heb je nieuwe kleren nodig? Vraag het. Dan zoeken we samen kleren voor jou.</p>
<p>Je lakens worden één keer per week vervangen. Je brengt ze zelf naar de wasruimte. Dat doe je op het afgesproken moment.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-zakgeld.png" alt="">Zakgeld en je spullen</h2>
<p>Je krijgt elke week zakgeld.</p>
<p>Wil je meer geld verdienen? Dan kun je klusjes doen. Bijvoorbeeld helpen met de afwas. Of het restaurant of de toiletten schoonmaken. Je krijgt geld per klusje.</p>
<p>Je kunt je zakgeld of je waardevolle spullen veilig bewaren in je kluisje. Iedereen heeft een kluisje in het kantoor van de assistenten. Wil je iets terug? Vraag het aan een assistent.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-open-centrum.png" alt="">Een open centrum, maar met afspraken</h2>
<p>Dit is een open centrum. Maar je mag niet zomaar weg. Je gaat op permissie. Dit zijn de afspraken:</p>
<ul>
<li><strong>De eerste week:</strong> Je mag niet alleen op permissie. Op zaterdag ga je wel op uitstap met een assistent. Je leert dan met de bus en de trein reizen.</li>
<li><strong>Na zeven dagen:</strong> Je mag alleen of met vrienden op permissie. Je hebt altijd toestemming nodig van de assistenten.</li>
<li><strong>Maandag tot vrijdag:</strong> Je mag elke dag op permissie. Permissie is van 16.00 tot 18.00 uur. Ben je volwassen verklaard? Dan is permissie van 16.00 tot 20.00 uur. Woensdag is geen uitzondering.</li>
<li><strong>Zaterdag en zondag:</strong> Je mag op uitstap van 8.00 tot 20.00 uur. Zeg vooraf waar je naartoe gaat. Dat doe je op de bewonersvergadering van woensdag om 10.00 uur. De assistenten moeten het goedkeuren.</li>
<li><strong>Je permissieblad:</strong> Voor je op permissie gaat, krijg je aan het onthaal een permissieblad. Daarop staan je naam en belangrijke info. Hou het altijd bij je. Geef het terug als je terugkomt.</li>
<li><strong>Tickets:</strong> Tijdens je verblijf heb je één keer recht op een volledig vervoerstraject.</li>
</ul>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-bezoek.png" alt="">Bezoek en overnachten</h2>
<p>Na één week mag je bezoek krijgen. Zeg het vooraf aan de assistenten. Zeg wie er komt en wanneer.</p>
<p>Dit zijn de bezoekuren:</p>
<ul>
<li>Tijdens de week: van 16.00 uur tot 20.00 uur.</li>
<li>Tijdens het weekend: doorlopend mogelijk tot 20.00 uur.</li>
</ul>
<p>Hou je aan deze bezoekuren.</p>
<p>Wil je slapen bij familie of vrienden? Dan komt je familie eerst naar het centrum. Ze stellen zich voor. We vragen hun naam, adres en telefoonnummer. We maken een kopie van hun identiteitskaart. Je mag alleen slapen bij anderen met toestemming van de assistenten.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-niet-aanwezig.png" alt="">Als je er niet bent</h2>
<p>We vinden de veiligheid en het welzijn van jongeren belangrijk. Wanneer een jongere afwezig is en we niet weten waar hij verblijft, maken we ons zorgen.</p>
<p>Als een jongere langer dan 24 uur afwezig is en er geen contact mogelijk is, zijn we verplicht de politie te verwittigen. Het gaat om een minderjarige waarvan we niet weten waar die zich bevindt.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-wat-mag-niet.png" alt="">Wat mag niet?</h2>
<ul>
<li>Alcohol en drugs mogen niet. Vinden we alcohol, drugs of gevaarlijke voorwerpen? Dan nemen we ze af.</li>
<li>Roken mag alleen buiten.</li>
<li>De begeleiders mogen in je kamer, je kasten en je bagage kijken.</li>
</ul>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-samenleven.png" alt="">Samenleven</h2>
<p>Je woont samen met mensen uit verschillende landen. Iedereen heeft zijn eigen gewoontes en waarden. We behandelen elkaar met respect en zijn beleefd en vriendelijk. Dat geldt tegenover andere jongeren en tegenover medewerkers.</p>
<p>Heb je een probleem met een andere jongere of met een medewerker? Praat er dan over met een medewerker die je vertrouwt. Samen zoeken we naar een oplossing. We proberen conflicten op een respectvolle manier op te lossen en de schade te herstellen. Agressief gedrag wordt niet aanvaard.</p>
<p>Houd je je niet aan de afspraken? Dan gaan we eerst samen in gesprek. We bekijken wat er gebeurd is en hoe je het weer kunt goedmaken. Worden de afspraken herhaaldelijk of ernstig overtreden? Dan kunnen er maatregelen volgen. In uitzonderlijke gevallen kan dit leiden tot uitsluiting uit het opvangcentrum.</p>
<h2 class="met-icoon"><img class="h-icon" src="img/icoon-succes.png" alt="">Veel succes</h2>
<p>We wensen je een fijn verblijf in Steenokkerzeel. We wensen je veel succes met je toekomst.</p>
<p>Heb je vragen? Kijk eerst bij de tegel Veelgestelde vragen. Vind je daar je antwoord niet? Ga dan naar een assistent. Die helpt je graag.</p>
`,
      onderwerpen: []
    },
    {
      id: "thema-4",
      titel: "Dagstructuur",
      samenvatting: "Hier zie je hoe je dag eruitziet.",
      intro: "Hier zie je wanneer je opstaat, eet, naar les gaat en slaapt.",
      icoon: "clock",
      inhoud: `
<p>Hier zie je hoe een gewone dag in het centrum eruitziet. Er is een schema voor de weekdagen, voor zaterdag en voor zondag.</p>
<h2>Maandag tot vrijdag</h2>
<div class="table-wrap"><table class="schedule"><thead><tr><th>Uur</th><th>Wat doe je?</th></tr></thead><tbody><tr><td>7.45</td><td>Je wordt wakker gemaakt.</td></tr><tr><td>8.00 – 8.45</td><td>Ontbijt.</td></tr><tr><td>8.00 – 9.45</td><td>Je maakt je kamer schoon.</td></tr><tr><td>10.00 – 11.30</td><td>Les. Dat is Nederlands of een ander thema.</td></tr><tr><td>12.00 – 12.45</td><td>Middageten.</td></tr><tr><td>14.00 – 16.00</td><td>Activiteit. Je moet meedoen. Bijvoorbeeld een uitstap of sport.</td></tr><tr><td>14.00 – 16.00 (woensdag)</td><td>Winkeltje, nieuwe lakens en grote schoonmaak.</td></tr><tr><td>16.00 – 18.00</td><td>Permissie. Je mag weg met toestemming.</td></tr><tr><td>18.00 – 18.45</td><td>Avondeten.</td></tr><tr><td>Vanaf 19.00</td><td>Rusten. Soms is er een activiteit.</td></tr><tr><td>22.30 (vrijdag 23.30)</td><td>Slapen.</td></tr></tbody></table></div>
<h2>Zaterdag</h2>
<div class="table-wrap"><table class="schedule"><thead><tr><th>Uur</th><th>Wat doe je?</th></tr></thead><tbody><tr><td>9.00 – 10.00</td><td>Ontbijt.</td></tr><tr><td>10.00 – 11.00</td><td>Iedereen staat op. Je maakt je kamer schoon.</td></tr><tr><td>12.00 – 12.45</td><td>Middageten.</td></tr><tr><td>Vanaf 13.00</td><td>Rusten. Er is een uitstap naar Brussel met de nieuwe jongeren.</td></tr><tr><td>18.00 – 18.45</td><td>Avondeten.</td></tr><tr><td>Na het avondeten</td><td>Rusten. Soms is er een activiteit.</td></tr><tr><td>23.30</td><td>Slapen.</td></tr></tbody></table></div>
<h2>Zondag</h2>
<div class="table-wrap"><table class="schedule"><thead><tr><th>Uur</th><th>Wat doe je?</th></tr></thead><tbody><tr><td>9.00 – 10.00</td><td>Ontbijt.</td></tr><tr><td>12.00 – 12.45</td><td>Middageten.</td></tr><tr><td>Overdag</td><td>Rusten. Of een vrije activiteit. Bijvoorbeeld een uitstap of sport.</td></tr><tr><td>16.30 – 17.30</td><td>Winkeltje en nieuwe lakens.</td></tr><tr><td>18.00 – 18.45</td><td>Avondeten.</td></tr><tr><td>Na het avondeten</td><td>Rusten. Soms is er een activiteit.</td></tr><tr><td>22.30</td><td>Slapen.</td></tr></tbody></table></div>
<p><strong>Bewonersvergadering:</strong> Elke woensdag van 10.00 tot 11.30 uur zijn alle jongeren en begeleiders samen. Jullie praten over dingen in het centrum. Heb je een vraag of een opmerking? Zeg het dan hier.</p>
<p>In je vrije tijd kun je spelletjes, sportmateriaal, knutselspullen, boeken en woordenboeken lenen. Vraag het aan de balie.</p>
<p>Heb je 's nachts een probleem? Dan kun je ook 's nachts naar de begeleiding gaan.</p>
`,
      onderwerpen: []
    },
    {
      id: "thema-3",
      titel: "Veelgestelde vragen",
      samenvatting: "Heb je een vraag? Hier vind je antwoorden.",
      intro: "Twijfel je? Of begrijp je iets niet? Hier vind je antwoorden op veel gestelde vragen.",
      icoon: "info",
      faqTitel: "Veel gestelde vragen",
      faq: [
        { id: "vraag-1", vraag: "Wat zijn de regels om weg te gaan (permissie)?", antwoord: "" },
        { id: "vraag-2", vraag: "Wanneer mag ik naar de winkel?", antwoord: "" },
        { id: "vraag-3", vraag: "Mag mijn familie op bezoek komen?", antwoord: "" },
        { id: "vraag-4", vraag: "Hoe reis ik met het openbaar vervoer van Steenokkerzeel naar Brussel?", antwoord: "" },
        { id: "vraag-5", vraag: "Waar koop ik tickets voor De Lijn?", antwoord: "" },
        { id: "vraag-6", vraag: "Kan ik mijn kleren laten wassen?", antwoord: "" },
        { id: "vraag-7", vraag: "Hoe werkt het winkeltje? Wat kan ik daar kopen met punten?", antwoord: "" },
        { id: "vraag-8", vraag: "Krijg ik een nieuwe badge als ik mijn badge kwijt ben?", antwoord: "" },
        { id: "vraag-9", vraag: "Hoeveel zakgeld krijg ik? Hoeveel geld krijg ik als ik help in het centrum?", antwoord: "" },
        { id: "vraag-10", vraag: "Hoe laat is het eten? Dat is ontbijt, middageten en avondeten.", antwoord: "" },
        { id: "vraag-11", vraag: "Is er wifi?", antwoord: "" },
        { id: "vraag-12", vraag: "Waarom is mijn deur 's nachts op slot? Niemand mag binnen, behalve een begeleider. Jij kunt wel altijd naar buiten.", antwoord: "" },
        { id: "vraag-13", vraag: "Wanneer mag ik verhuizen naar de tweede fase?", antwoord: "" }
      ],
      onderwerpen: []
    }
  ],

  /* Vaste pagina's die ook doorzocht kunnen worden */
  paginas: [
      {
          "titel": "Home",
          "url": "index.html",
          "tekst": "Startpagina van Fedasil OOC Steenokkerzeel."
      }
  ]
};
