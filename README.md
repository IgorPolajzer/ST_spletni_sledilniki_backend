---
title: "Spletne tehnologije: Vaja 2 – Spletni sledilniki"
author: "Igor Polajžer"
date: "November 2025"
fontsize: 12pt
geometry: margin=2.5cm
---

# Uvod

V tej vaji smo se osredotočili na **spletne sledilnike** (ang. *web trackers*), ki so orodja, ki jih spletne strani uporabljajo za zbiranje podatkov o uporabnikih.  
Namen vaje je razumeti, kako delujejo spletni sledilniki, kako jih prepoznati in kako se lahko zaščitimo pred njimi.

Demo stran `demo.html` je bila gostovana z **Nginx** na portu **8081**.

\pagebreak

# Testiranje z različnimi konfiguracijami brskalnika

## Chrome brez dodatkov

### Prvi obisk strani

![Prvi obisk](images/img.png){ width=70% }

Vidimo, da je strežnik uspešno zaznal novega uporabnika.  
V rdečem okvirju so prikazani podatki o *fingerprintingu*.

### Drugi obisk strani

![Drugi obisk](images/img_1.png){ width=70% }

Vidimo, da je strežnik prepoznal uporabnika kot ponovnega obiskovalca.  
V rdečem okvirju so prikazani podatki o *fingerprintingu*, ki so enaki kot pri prvem obisku.

\pagebreak

## Odvisnost od spreminjanja velikosti okna brskalnika

Če spremenimo velikost okna brskalnika in osvežimo stran, se podatki o fingerprintingu spremenijo, kar kaže na to, da velikost okna vpliva na identifikacijo uporabnika.

![Sprememba velikosti okna](images/img_2.png){ width=65% }

## Chrome incognito način

![Chrome incognito](images/img_3.png){ width=65% }

Opazimo, da v naši implementaciji fingerprintinga incognito način ne vpliva na identifikacijo uporabnika, saj so podatki o fingerprintingu enaki kot pri običajnem načinu brskanja.

## Chrome z dodatkom AdBlock Plus Origin

V tem testu smo uporabili priljubljen dodatek za blokiranje oglasov **AdBlock Plus Origin**.  
Ugotovil sem, da dodatek **ne vpliva** na trenutno implementacijo fingerprintinga, saj so podatki o fingerprintingu enaki kot pri običajnem načinu brskanja brez dodatkov.

\pagebreak

# Primerjava med brskalniki: Chrome, Edge in Opera

Pri tem testu sem na istem sistemu in nastavitvah preizkusil tri različne brskalnike.

### Chrome

![Chrome](images/img_10.png){ width=70% }

Ustvaril se je **nov uporabnik**.

### Edge

![Edge](images/img_9.png){ width=70% }

Uporabnik je bil **prepoznan kot obstoječ uporabnik** (enak kot v Chromu).

\pagebreak

### Opera

![Opera](images/img_7.png){ width=70% }

Uporabnik **ni bil prepoznan**, saj se razlikuje *Canvas fingerprint*.

## Ugotovitve

V brskalniku **Opera** identifikacija ni uspela.  
Na prvi pogled podatki zgledajo enaki, vendar ko pogledamo *Canvas fingerprint*, vidimo, da temu ni tako.

**Rezultati posameznih brskalnikov:**
- Identifikacija uspe med brskalnikoma **Chrome** in **Edge**
- V **Operi** identifikacija ne uspe
- *Canvas fingerprint* se razlikuje, čeprav ostali parametri delujejo podobno

### Primerjava Canvas fingerprintov

**Opera vs. Chrome**

![Opera vs Chrome Canvas](images/img_5.png){ width=70% }

**Chrome vs. Edge**

![Chrome vs Edge Canvas](images/img_8.png){ width=70% }

\pagebreak

# Testiranje vpliva CORS in CSP

V tem delu testa sem preizkusil vpliv **CORS** (*Cross-Origin Resource Sharing*) in **CSP** (*Content Security Policy*) na delovanje spletnih sledilnikov.

## Dovoljen CORS

**server.js**

![img_11.png](images/img_11.png){ width=70% }

![img_12.png](images/img_12.png){ width=70% }

V primeru dovoljenega CORS-a strežnik zahtevek **sprejme**.

## Blokiran CORS

**server.js**

![img_14.png](images/img_14.png){ width=70% }

![img_13.png](images/img_13.png){ width=70% }

V primeru blokiranega CORS-a strežnik **zavrne** zahtevek iz druge domene.

# Zavrnitev z CSP

V **nginx** konfiguraciji sem dodal **CSP glavo**, ki blokira nalaganje skript iz zunanjih virov.

![img_17.png](images/img_17.png){ width=70% }

Ugotovimo, da naš `fetch` na strežnik pade, kar **zavaruje aplikacijo** pred morebitnimi sledilniki iz zunanjih virov.

\pagebreak

# Zaključek

Vaja nam je pokazala, kako razširjena in vztrajna je metoda *browser fingerprintinga*.  
Ugotovili smo, da:
- različni brskalniki različno obravnavajo identifikatorje,
- dodatki, kot je AdBlock, ne vplivajo nujno na fingerprinting,
- in da pravilne varnostne politike (CORS, CSP) pomagajo zaščititi aplikacije pred nezaželenimi sledilniki.
