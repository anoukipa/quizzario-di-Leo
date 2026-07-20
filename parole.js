/* ============================================================
   PAROLE DI QUIZZARIO
   ============================================================
   Come aggiungere parole nuove:
   1. Trova la categoria giusta (saluti, colori, verbi, ecc.)
   2. Aggiungi una virgola dopo l'ultima parola della categoria
   3. Scrivi la nuova parola con questo formato esatto:
        { hy: "ParolaArmena", it: "Parola italiana" }
   4. Salva (Commit changes su GitHub)
   5. Aspetta 1 minuto e Quizzario si aggiorna da solo!

   Come aggiungere una CATEGORIA NUOVA:
   1. Copia una categoria intera (dalla riga con "name" a "]}")
   2. Incollala prima del ")" finale
   3. Cambia nome, emoji e parole
   4. Salva
   ============================================================ */

const VOCAB = {

  saluti: {
    name: "Saluti",
    emoji: "\uD83D\uDC4B",
    words: [
      { hy: "Barev", it: "Ciao" },
      { hy: "Voxjuyn", it: "Ciao (saluto)" },
      { hy: "Barev Dzez", it: "Salve (formale)" },
      { hy: "Vonc es", it: "Come stai" },
      { hy: "Vonc eq", it: "Come state" },
      { hy: "Lav em", it: "Sto bene" },
      { hy: "Vat em", it: "Sto male" },
      { hy: "Normal", it: "Normale" },
      { hy: "Shnorhakalutyun", it: "Grazie" },
      { hy: "Mersi", it: "Grazie (informale)" },
      { hy: "Hacheli e", it: "Piacere" },
      { hy: "Ctesutyun", it: "Arrivederci" },
      { hy: "Hajoxutyun", it: "Arrivederci / In bocca al lupo" }
    ]
  },

  presentazioni: {
    name: "Presentazioni",
    emoji: "\uD83D\uDDE3\uFE0F",
    words: [
      { hy: "Inch a qo anuny?", it: "Come ti chiami?" },
      { hy: "Im anuny Leo e", it: "Il mio nome e Leo" },
      { hy: "Qani tarekan es?", it: "Quanti anni hai?" },
      { hy: "Es ut tarekan em", it: "Ho otto anni" },
      { hy: "Vortexic es?", it: "Di dove sei?" },
      { hy: "Es Italiayic em", it: "Sono dell'Italia" },
      { hy: "Es Daniayic em", it: "Sono della Danimarca" },
      { hy: "Es Hayastanic em", it: "Sono dell'Armenia" },
      { hy: "Sa inch e?", it: "Cos'e?" },
      { hy: "Ur es gnum?", it: "Dove vai?" },
      { hy: "Ov ka?", it: "Chi c'e?" },
      { hy: "Inch es anum?", it: "Cosa stai facendo?" },
      { hy: "Chgitem", it: "Non lo so" },
      { hy: "Um", it: "Di chi" },
      { hy: "Sa um payusakn e?", it: "Di chi e questo zaino?" },
      { hy: "Sa um tunn e?", it: "Di chi e questa casa?" }
    ]
  },

  paesi: {
    name: "Paesi e Lingue",
    emoji: "\uD83C\uDF0D",
    words: [
      { hy: "Hayastan", it: "Armenia" },
      { hy: "Italia", it: "Italia" },
      { hy: "Dania", it: "Danimarca" },
      { hy: "Hay", it: "Armeno (persona)" },
      { hy: "Hayeren", it: "Armeno (lingua)" },
      { hy: "Italeren", it: "Italiano (lingua)" },
      { hy: "Ispania", it: "Spagna" },
      { hy: "Ispaniayum", it: "In Spagna" },
      { hy: "Yerevan", it: "Yerevan (capitale)" },
      { hy: "Yerevanum", it: "A Yerevan" },
      { hy: "Ayo", it: "Si (formale)" },
      { hy: "Ha", it: "Si (informale)" },
      { hy: "Voch", it: "No (formale)" },
      { hy: "Che", it: "No (informale)" }
    ]
  },

  famiglia: {
    name: "Famiglia e Amici",
    emoji: "\uD83D\uDC6A",
    words: [
      { hy: "Yntaniq", it: "Famiglia" },
      { hy: "Mama", it: "Mamma" },
      { hy: "Mayrik", it: "Mamma" },
      { hy: "Papa", it: "Papa" },
      { hy: "Hayrik", it: "Papa" },
      { hy: "Axper", it: "Fratello" },
      { hy: "Exbayr", it: "Fratello" },
      { hy: "Quyr", it: "Sorella" },
      { hy: "Papik", it: "Nonno" },
      { hy: "Tatik", it: "Nonna" },
      { hy: "Ynker", it: "Amico" },
      { hy: "Ynkeruhi", it: "Amica" },
      { hy: "Ynkerner", it: "Amici (plurale)" },
      { hy: "Amenamot ynker", it: "Migliore amico" },
      { hy: "Im ynkery", it: "Il mio amico" }
    ]
  },

  luoghi: {
    name: "Luoghi e Cose",
    emoji: "\uD83C\uDFE0",
    words: [
      { hy: "Tun", it: "Casa" },
      { hy: "Dprots", it: "Scuola" },
      { hy: "Sar", it: "Montagna" },
      { hy: "Matit", it: "Matita" },
      { hy: "Xndzor", it: "Mela" },
      { hy: "Hats", it: "Pane" },
      { hy: "Girq", it: "Libro" },
      { hy: "Payusak", it: "Zaino" },
      { hy: "Jur", it: "Acqua" },
      { hy: "Arev", it: "Sole" },
      { hy: "Xot", it: "Erba" },
      { hy: "Shor", it: "Vestito / Gonna" },
      { hy: "Surch", it: "Caffe" },
      { hy: "Ayntex", it: "La (posto)" }
    ]
  },

  persone: {
    name: "Persone e Animali",
    emoji: "\uD83D\uDC31",
    words: [
      { hy: "Txa", it: "Ragazzo" },
      { hy: "Axjik", it: "Ragazza" },
      { hy: "Katu", it: "Gatto" },
      { hy: "Shun", it: "Cane" },
      { hy: "Spritz", it: "Spritz (il nostro gatto)" }
    ]
  },

  colori: {
    name: "Colori",
    emoji: "\uD83C\uDFA8",
    words: [
      { hy: "Guyn", it: "Colore" },
      { hy: "Karmir", it: "Rosso" },
      { hy: "Narnjaguyn", it: "Arancione" },
      { hy: "Deghin", it: "Giallo" },
      { hy: "Kapuyt", it: "Blu" },
      { hy: "Kanach", it: "Verde" },
      { hy: "Manushakaguyn", it: "Viola" },
      { hy: "Vardaguyn", it: "Rosa" },
      { hy: "Spitak", it: "Bianco" },
      { hy: "Mokhraguyn", it: "Grigio" },
      { hy: "Sev", it: "Nero" },
      { hy: "Shaganakaguyn", it: "Marrone" }
    ]
  },

  aggettivi: {
    name: "Aggettivi",
    emoji: "\uD83D\uDCCF",
    words: [
      { hy: "Mets", it: "Grande" },
      { hy: "Poqr", it: "Piccolo" },
      { hy: "Lav", it: "Buono / Bene" },
      { hy: "Sirun", it: "Bello / Carino" },
      { hy: "Bari", it: "Gentile" },
      { hy: "Amenamot", it: "Migliore" },
      { hy: "Nuyn", it: "Stesso / Stessa" }
    ]
  },

  verbi: {
    name: "Verbi",
    emoji: "\uD83C\uDFC3",
    words: [
      { hy: "Xosel", it: "Parlare" },
      { hy: "Utel", it: "Mangiare" },
      { hy: "Sovorel", it: "Studiare" },
      { hy: "Qnel", it: "Dormire" },
      { hy: "Gnal", it: "Andare" },
      { hy: "Unenal", it: "Avere" },
      { hy: "Uzenal", it: "Volere" },
      { hy: "Sirel", it: "Amare / Piacere" },
      { hy: "Nkarel", it: "Disegnare" },
      { hy: "Aprel", it: "Vivere" },
      { hy: "Anel", it: "Fare" },
      { hy: "Xmel", it: "Bere" },
      { hy: "Durs gal", it: "Uscire" },
      { hy: "Anckacnel", it: "Passare (tempo)" },
      { hy: "Talis e", it: "Lui/lei da" },
      { hy: "Xaxal", it: "Giocare" },
      { hy: "Xaxum e", it: "Sta giocando" },
      { hy: "Xaxum en", it: "Stanno giocando" },
      { hy: "Aprum e", it: "Vive" },
      { hy: "Sovorum e", it: "Studia" },
      { hy: "Utum e", it: "Sta mangiando" }
    ]
  },

  tempo: {
    name: "Corpo e Tempo",
    emoji: "\u23F0",
    words: [
      { hy: "Mazer", it: "Capelli" },
      { hy: "Achqer", it: "Occhi" },
      { hy: "Or", it: "Giorno" },
      { hy: "Amen", it: "Ogni" },
      { hy: "Amen or", it: "Ogni giorno" },
      { hy: "Aysor", it: "Oggi" },
      { hy: "Irar het", it: "Insieme" },
      { hy: "Jamanak", it: "Tempo" },
      { hy: "Menak", it: "Da solo" },
      { hy: "Qo het", it: "Con te" },
      { hy: "Hima", it: "Adesso / Ora" },
      { hy: "Shabat", it: "Settimana / Sabato" },
      { hy: "Miasin", it: "Insieme" },
      { hy: "Amen shabat", it: "Ogni settimana" }
    ]
  },

  pronomi: {
    name: "Pronomi e Avere",
    emoji: "\uD83D\uDC64",
    words: [
      { hy: "Es", it: "Io" },
      { hy: "Du", it: "Tu" },
      { hy: "Na", it: "Lui / Lei" },
      { hy: "Menq", it: "Noi" },
      { hy: "Duq", it: "Voi" },
      { hy: "Nranq", it: "Loro" },
      { hy: "Es unem", it: "Io ho" },
      { hy: "Du unes", it: "Tu hai" },
      { hy: "Na uni", it: "Lui/lei ha" },
      { hy: "Menq unenq", it: "Noi abbiamo" },
      { hy: "Duq uneq", it: "Voi avete" },
      { hy: "Nranq unen", it: "Loro hanno" },
      { hy: "Irenc", it: "Loro (di loro)" },
      { hy: "Im", it: "Mio / Mia" },
      { hy: "Qo", it: "Tuo / Tua" },
      { hy: "Nra", it: "Suo / Sua" }
    ]
  },

  volere: {
    name: "Voglio / Vogliamo",
    emoji: "\uD83D\uDCAD",
    words: [
      { hy: "Es uzum em utel", it: "Io voglio mangiare" },
      { hy: "Menq uzum enq xosel hayeren", it: "Noi vogliamo parlare armeno" },
      { hy: "Es uzum em sovorel hayeren", it: "Io voglio studiare armeno" },
      { hy: "Es uzum em xmel", it: "Io voglio bere" },
      { hy: "Es uzum em xaxal", it: "Io voglio giocare" },
      { hy: "Du uzum es qnel?", it: "Tu vuoi dormire?" },
      { hy: "Na uzum e gnal", it: "Lui/lei vuole andare" },
      { hy: "Im shuny sirum e xaxal", it: "Il mio cane ama giocare" },
      { hy: "Axjiky uni mi katu", it: "La ragazza ha un gatto" }
    ]
  },

  possessivo: {
    name: "Il possessivo con -i",
    emoji: "\uD83D\uDD17",
    words: [
      { hy: "Annai xndzory", it: "La mela di Anna" },
      { hy: "Mamayi payusaky", it: "La borsa della mamma" },
      { hy: "Leoi katun", it: "Il gatto di Leo" },
      { hy: "Sonayi shuny", it: "Il cane di Sona" },
      { hy: "Mariayi quyry", it: "La sorella di Maria" },
      { hy: "Elioti axpery", it: "Il fratello di Eliot" },
      { hy: "Tatiki payusaky", it: "La borsa della nonna" },
      { hy: "Tatiki tunn e", it: "E la casa della nonna" },
      { hy: "Papayi anuny", it: "Il nome del papa" },
      { hy: "Papiki katun", it: "Il gatto del nonno" },
      { hy: "Im papiki katun", it: "Il gatto del mio nonno" },
      { hy: "Txayi payusakn e", it: "E lo zaino del ragazzo" },
      { hy: "Arturi ynkery", it: "L'amico di Artur" },
      { hy: "Leoi katun sirun e", it: "Il gatto di Leo e bello" },
      { hy: "Elioti axpery Leonardon e", it: "Il fratello di Eliot e Leonardo" },
      { hy: "Im papayi anuny Paolo e", it: "Il nome del mio papa e Paolo" },
      { hy: "Inch a qo papayi anuny?", it: "Come si chiama il tuo papa?" }
    ]
  },

  aram: {
    name: "La storia di Aram",
    emoji: "\uD83D\uDC66",
    words: [
      { hy: "Aramy tas tarekan e", it: "Aram ha dieci anni" },
      { hy: "Na aprum e Ispaniayum", it: "Lui vive in Spagna" },
      { hy: "Bayc hay e", it: "Ma e armeno" },
      { hy: "Aramy sovorum e dprocum", it: "Aram studia a scuola" },
      { hy: "Na amen or gnum e ayntex", it: "Lui ci va ogni giorno" },
      { hy: "Arami dprocy poqr e", it: "La scuola di Aram e piccola" },
      { hy: "Ayntex na uni shat ynkerner", it: "Li lui ha molti amici" },
      { hy: "Amenamot ynkeroj anuny Artur e", it: "Il migliore amico si chiama Artur" },
      { hy: "Nranq sovorum en nuyn dprocum", it: "Loro studiano nella stessa scuola" },
      { hy: "Artury uni sev mazer", it: "Artur ha i capelli neri" },
      { hy: "Na shat bari e", it: "Lui e molto gentile" },
      { hy: "Artury sirum e football xaxal", it: "Ad Artur piace giocare a calcio" },
      { hy: "Nranq miasin football en xaxum", it: "Loro giocano a calcio insieme" },
      { hy: "Es u du sovorum enq hayeren miasin", it: "Io e te studiamo armeno insieme" },
      { hy: "Vardavar", it: "Vardavar (festa dell'acqua)" },
      { hy: "Jroci", it: "Festa dell'acqua" }
    ]
  }

  // === QUI puoi aggiungere una nuova categoria! ===
  // Esempio:
  // ,numeri: {
  //   name: "Numeri",
  //   emoji: "\uD83D\uDD22",
  //   words: [
  //     { hy: "Mek", it: "Uno" },
  //     { hy: "Yerku", it: "Due" }
  //   ]
  // }

};

