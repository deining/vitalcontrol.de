---
title: "Dzīvnieku reģistrācija"
linkTitle: "Dzīvnieku reģistrācija"
date: 2023-07-28T13:25:28+02:00
weight: 60
draft: false
slug: animal-registration
description: >
  Šeit jūs varat pielāgot vairākus rūpnīcā iestatītus standartus attiecībā uz jaunu dzīvnieku reģistrāciju atbilstoši jūsu saimniecības prasībām.
categories: [iestatījumi]
tags: [iestatījumi, Noklusējuma vērtības]
---
## Iestatīt noklusējuma vērtības {#set-default-values}
### Iestatīt reģistrēto svaru {#set-recorded-weights}

Šeit jūs definējat, kurš svars tiek reģistrēts un saglabāts, veidojot jaunus dzīvniekus jūsu saimniecībā. Lai iestatītu reģistrēto svaru jūsu ierīcē, rīkojieties šādi.

1. Jūsu VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Iestatījumi" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "DefaultValues" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. `{{<T "WeightRecorded" >}}` laukums tiek automātiski izvēlēts. Izmantojiet bultiņu taustiņus ◁ ▷, lai izvēlētos svaru, kas jāreģistrē.

    ![VitalControl: izvēlnes iestatījumi Iestatīt reģistrēto svaru](../images/recordweights.png "Iestatīt reģistrēto svaru")

{{% alert title="Padoms" %}}
 Izvēlieties `{{<T "None" >}}`, ja: dzīvnieki tiek automātiski izveidoti fonā (izmantojot transpondera skenēšanu), saimniecībā nav pieejama svari un nav nepieciešamas aplēses vērtības, dzimšanas svari nav zināmi.
{{% /alert %}}

### Iestatīt vecumu reģistrācijas brīdī {#set-age-at-registration}
{{% alert title="Padoms" %}}
Pamatojoties uz šeit ievadīto vecumu, ierīce aprēķina dzimšanas datumu, kas tiek ieteikts manuāli izveidotam dzīvniekam vai kas tiek izmantots automātiskai izveidei fonā (izmantojot transpondera skenēšanu). Piena saimniecībām ievadiet dienu vecumu, kurā jaundzimušie teļi tiek reģistrēti VitalControl. Barības audzēšanas saimniecībām šeit jāievada iegādāto teļu vidējais vecums. Pieļaujamais vērtību diapazons ir no 0 līdz 99 dienām.
{{% /alert %}}

Lai iestatītu vecumu izveides brīdī savā ierīcē, rīkojieties šādi:

1. Galvenajā ekrānā savā VitalControl ierīcē izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "DefaultValues" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "AgeRegistration" >}}`.

5. Izmantojiet bultiņu taustiņus ◁ ▷, lai iestatītu vecumu izveides brīdī.

    ![VitalControl: izvēlnes iestatījumi Iestatīt vecumu reģistrācijā](../images/ageatregistration.png "Iestatīt vecumu reģistrācijā")

### Iestatīt dzimumu {#set-sex}

Šeit jūs definējat, kurš dzimums tiek ieteikts (manuāla izveide) vai automātiski pieņemts (izveide fonā). Lai definētu dzimumu, reģistrējot dzīvnieku savā ierīcē, rīkojieties šādi.

1. Galvenajā ekrānā savā VitalControl ierīcē izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "DefaultValues" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "Sex" >}}`.

5. Izmantojiet bultiņu taustiņus ◁ ▷, lai iestatītu dzimumu izveides brīdī.

    ![VitalControl: izvēlnes iestatījumi Iestatīt dzimumu](../images/setsex.png "Iestatīt dzimumu")

### Iestatīt dzīvnieka tipu {#set-type-of-animal}

Šeit jūs definējat, kāda veida dzīvnieks tiek reģistrēts, veidojot jaunus dzīvniekus jūsu fermā. Lai definētu dzīvnieka veidu, veidojot to savā ierīcē, rīkojieties šādi:

1. VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "DefaultValues" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "TypeAnimal" >}}`.

5. Izmantojiet bultiņu taustiņus ◁ ▷, lai iestatītu dzīvnieka veidu, veidojot.

    ![VitalControl: izvēlnes iestatījumi dzīvnieka veids](../images/typeofanimal.png "dzīvnieka veids")

### Iestatīt šķirni {#set-breed}

Šeit jūs definējat, kāda šķirne no mājlopiem tiek reģistrēta, veidojot jaunus dzīvniekus jūsu fermā. Lai definētu šķirni, veidojot to savā ierīcē, rīkojieties šādi:

1. VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "DefaultValues" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "Breed" >}}`.

5. Izmantojiet bultiņu taustiņus ◁ ▷, lai iestatītu šķirni, veidojot.

    ![VitalControl: izvēlnes iestatījumi dzīvnieka veids](../images/breed.png "dzīvnieka veids")

### Iestatīt atrašanās vietu {#set-whereabouts}

Šeit jūs nosakāt, kuras atrašanās vietas tiek piešķirtas dzīvniekiem, kad tiek izveidoti jauni lauksaimniecības dzīvnieki. Lai noteiktu lauksaimniecības dzīvnieka atrašanās vietu, kad tas tiek izveidots jūsu ierīcē, rīkojieties šādi:

1. Jūsu VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "DefaultValues" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "Whereabouts" >}}`.

5. Izmantojiet bultiņu taustiņus ◁ ▷, lai iestatītu atrašanās vietu, kad tiek izveidots.

    ![VitalControl: izvēlnes iestatījumi atrašanās vieta](../images/whereabout.png "atrašanās vieta")

Saglabājiet iestatījumus un atgriezieties augšējā izvēlnē `{{<T "Settings" >}}`, nospiežot taustiņu `F1` &nbsp;<img src="/icons/footer/save_exit.svg" width="65" align="bottom" alt="Saglabāt un atgriezties" />&nbsp;.

## Automātiskā reģistrācija {#auto-registration}

Šeit jūs nosakāt ierīces uzvedību, kad tiek skenēts jauns transponders, kas vēl nav zināms VitalControl ierīcei. Šim gadījumam var definēt trīs dažādas uzvedības.

{{% alert title = "Padoms" %}}
Kad lietotājs apstiprina dzīvnieku izveidi, parādās ievades ekrāns, kurā lietotājs var ievadīt jaunā dzīvnieka datus (dzimums, dzimšanas datums utt.). Ar automātisko izveidi "Iestatījumi > Izveidot jaunus dzīvniekus" definētās vērtības tiek izmantotas visiem automātiski izveidotajiem dzīvniekiem attiecībā uz dzimumu, vecumu utt. Dzīvniekam specifiski iestatījumi šeit nav iespējami.
{{% /alert %}}

Lai noteiktu uzvedību, kad lietotāja dzīvnieks tiek automātiski izveidots jūsu ierīcē, rīkojieties šādi:

1. Jūsu VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "AutoRegistration" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Iestatījumu lauks `{{<T "AutoRegistration" >}}` tiek izvēlēts automātiski. Izmantojiet bultiņu taustiņus ◁ ▷, lai noteiktu ierīces uzvedību, veidojot jaunus dzīvniekus.

   ![VitalControl: menu settings auto-registration](../images/autoregistration.png "auto-registration")

## Dzīvnieka ID piešķiršana {#assignment-animal-id}

Šeit jūs definējat, kurš dzīvnieka ID tiek piedāvāts (atvasināts no transpondera numura) vai izmantots (secīgs), veidojot jaunu dzīvnieku jūsu saimniecībā.

{{% alert title = "Padoms" %}}
Izvēlieties opciju "Secīgs", ja stallīša numurs, ko izmantojat dzīvnieka vizuālai identifikācijai, tiek piešķirts neatkarīgi no transpondera numura, kas tiek izmantots elektroniskai identifikācijai. Stallīša vai apkakles numuri tad tiek piešķirti secīgi noteiktā diapazonā (piemēram, 1 - 40) un nav tieši saistīti ar izmantotajiem transpondera numuriem. Izvēlieties opciju "Atvasināt no transpondera numura", ja vēlaties saistīt dzīvnieka stallīša numuru tieši ar transpondera numuru, kas tika piešķirts dzīvniekam. Šī opcija ir īpaši noderīga, ja izmantojat dzeltenas elektroniskās ausu birkas, tad kūts numurs ir identisks desmitciparu dzīvnieka numura pēdējiem cipariem, kas ir uzdrukāti uz dzeltenās ausu birkas.
{{% /alert %}}

Lai definētu dzīvnieka ID piešķiršanu, veidojot saimniecības dzīvnieku jūsu ierīcē, rīkojieties šādi:

1. Jūsu VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai atlasītu `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Atlasiet `{{<T "AutoRegistration" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bultiņu taustiņus △ ▽, lai atlasītu `{{<T "AssignmentIDs" >}}`.

5. Izmantojiet bultiņu taustiņus ◁ ▷, lai iestatītu darba dzīvnieka ID piešķiršanu, veidojot.

6. Ja izvēlaties iestatījumu `{{<T "Consecutive" >}}`, jums ir iespēja norādīt `{{<T "NextAnimalID" >}}`. Izmantojiet bultiņu taustiņus △ ▽, lai atlasītu `{{<T "NextAnimalID" >}}` apgabalu un apstipriniet ar `{{<T "Ok" >}}`. Pārvietojieties apgabalā, izmantojot bultiņu taustiņus ◁ ▷. Tagad varat izvēlēties numuru, izmantojot bultiņu taustiņus △ ▽. Ierīce tagad automātiski izmantos šo numuru, lai sāktu nepārtrauktu skaitīšanu no turienes. Turklāt varat iestatīt, vai numuri ir jārēķina nepārtraukti pieaugoši vai nepārtraukti samazinoši. Lai to izdarītu, izmantojiet bultiņu taustiņus ◁ ▷, lai pārietu uz 9/1 simbolu. Izmantojiet bultiņu taustiņus △ ▽, lai pārslēgtos starp nepārtraukti pieaugošu vai nepārtraukti samazinošu skaitīšanu. Saglabājiet iestatījumus, izmantojot taustiņu `F1` vai `{{<T "Ok" >}}` &nbsp;<img src="/icons/footer/save_exit.svg" width="65" align="bottom" alt="Saglabāt un atgriezties" />&nbsp;.

    ![VitalControl: izvēlnes iestatījumi dzīvnieka ID piešķiršana](../images/assignmentanimalid2.png "Dzīvnieka ID piešķiršana")

    ![VitalControl: izvēlnes iestatījumi dzīvnieka ID piešķiršana](../images/assignmentanimalid3.png "dzīvnieka ID piešķiršana")

{{% alert title = "Padoms" %}}
Tikai izmantojot opciju `{{<T "Consecutive" >}}`: ja esat iestatījis izmantot atsevišķus numuru diapazonus vīriešu un sieviešu dzīvniekiem, piešķirot ausu birkas numuru, katram no vīriešu, sieviešu un dzīvniekiem ar nezināmu dzimumu tiek saglabāts nākamais dzīvnieka numurs. Simbols, kas novietots pa kreisi no dzīvnieka numura, norāda, kam nākamais dzīvnieka numurs tiek izmantots: vai nu vīriešu ♀, vai sieviešu ♂, vai dzīvniekiem ar nezināmu dzimumu ♀♂?
{{% /alert %}}

### Jaunā ID cipars {#digit-of-the-new-id}

Šeit jūs nosakāt, kāds garums būs kūts numuram, kas iegūts no transpondera numura jaunam dzīvniekam jūsu saimniecībā. Iespējamais vērtību diapazons ir no 2 līdz 6 cipariem. Lai noteiktu jaunā saimniecības dzīvnieka ID garumu jūsu ierīcē, rīkojieties šādi:

1. Jūsu VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet `{{<T "Ok" >}}` taustiņu.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "AutoRegistration" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "AssignmentIDs" >}}`.

5. Izmantojiet bultiņu taustiņus ◁ ▷, lai iestatītu jaunā darba dzīvnieka ID ciparu, veidojot.

    ![VitalControl: izvēlnes iestatījumi Jaunā ID cipars](../images/digitofnewid.png "Jaunā ID cipars")

### Labais nobīde {#right-offset}

Šeit jūs nosakāt, vai, iegūstot kūts numuru no transpondera numura, tiek ņemta vērā arī nobīde. Bez nobīdes pēdējie 2-6 transpondera numura cipari tiks izmantoti kā stabils numurs, ar nobīdi 1 tiks atmests labākais cipars, ar nobīdi 2 - divi labākie cipari, un tā tālāk.

{{% alert title = "Padoms" %}}
Lai grafiski ilustrētu iestatīto parametru ietekmi, zem līnijas, kurā iestatīta nobīde, tiek parādīts piecpadsmit ciparu transpondera numurs. Zaļš rāmis norāda stall numuru, kas tiktu iegūts no transpondera numura ar pašreizējiem iestatījumiem. Iestatījumu vērtību "Garums" un "Nobīde" maiņa tieši noved pie atvasinātā kūts numura atjaunināšanas.
{{% /alert %}}

Lai iestatītu nobīdi pa labi no dzīvnieka jūsu ierīcē, rīkojieties šādi:

1. Jūsu VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "AutoRegistration" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "OffsetRight" >}}`.

5. Izmantojiet bultiņu taustiņus ◁ ▷, lai iestatītu darba dzīvnieka labās puses nobīdes zonu, veidojot.

    ![VitalControl: menu settings right offset](../images/rightoffset.png "right offset")

Saglabājiet iestatījumus un atgriezieties augšējā izvēlnē <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}`, nospiežot taustiņu `F1` &nbsp;<img src="/icons/footer/save_exit.svg" width="65" align="bottom" alt="Save and return" />&nbsp;.

## Piešķiršanas ausu birkas numurs {#assignment-ear-tag-number}

Šeit jūs definējat, vai tiek izmantoti viens vai divi numuru diapazoni, piešķirot ausu birkas numuru dzīvnieku manuālās pārreģistrācijas laikā. Lai definētu lauksaimniecības dzīvnieka ausu birkas numura piešķiršanu jūsu ierīcē, rīkojieties šādi:

1. Jūsu VitalControl ierīces galvenajā ekrānā izvēlieties izvēlnes vienumu <img src="/icons/gear.svg" width="25" align="bottom" alt="Settings" /> `{{<T "Settings" >}}` un nospiediet taustiņu `{{<T "Ok" >}}`.

2. Atveras apakšizvēlne, kurā tiek parādīti dažādi iestatījumi. Izmantojiet bultiņu taustiņus △ ▽, lai izvēlētos `{{<T "RegistrationAnimals" >}}`. Apstipriniet ar `{{<T "Ok" >}}`.

3. Atveras cita apakšizvēlne, kurā varat izmantot bultiņu taustiņus △ ▽, lai pārslēgtos starp iestatījumu laukiem `{{<T "DefaultValues" >}}`, `{{<T "AutoRegistration" >}}` un `{{<T "AssignmentEartagNr" >}}`. Izvēlieties `{{<T "AssignmentEartagNr" >}}` un apstipriniet ar `{{<T "Ok" >}}`.

4. Izmantojiet bulttaustiņus ◁ ▷, lai piešķirtu ausu birkas numuru darba dzīvniekam, veidojot.

    ![VitalControl: izvēlnes iestatījumi Ausu birkas numura piešķiršana](../images/assignmenteartagnumber.png "Ausu birkas numura piešķiršana")

Saglabājiet iestatījumus un atgriezieties augšējā izvēlnē `{{<T "RegistrationAnimals" >}}`, nospiežot taustiņu `F1` &nbsp;<img src="/icons/footer/save_exit.svg" width="65" align="bottom" alt="Saglabāt un atgriezties" />&nbsp;.

Saglabājiet iestatījumus un atgriezieties augšējā izvēlnē <img src="/icons/gear.svg" width="25" align="bottom" alt="Iestatījumi" /> `{{<T "Settings" >}}`, nospiežot taustiņu `F1` &nbsp;<img src="/icons/footer/save_exit.svg" width="65" align="bottom" alt="Saglabāt un atgriezties" />&nbsp;.
