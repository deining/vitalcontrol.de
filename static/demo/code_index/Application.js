/*******************************************************************************
*
* V I T A L C O N T R O L    D E M O N S T R A T I O N    A P P
*
*                                             specification: Urban GmbH & Co. KG
*                                         programming: Tara Systems GmbH, Munich
*
********************************************************************************
*
* Urban VitalControl is a novel equipment for digital health control of farm
* animals suitable for a variety of documentation and monitoring tasks.
*
* The device combines an RFID reader for animal transponders with a rectal
* fever thermometer. Data transfer and exchange is possible via USB, WiFi
* or bluetooth
*
* VitalControl device is developed and distributed by Urban GmbH & Co.KG:
* https://www.urbanonline.de
*
* For further information visit the product home page:
* https://www.vitalcontrol.de
*
* This file is part of demonstration application developed in order to be able
* to demonstrate the use of the device to both interested parties and 
* prospective customers.
*
* The demonstration application is browser based and can be run from inside any
*  WebGL enabled web browser (Firefox, Chrome, Edge, ...):
*
* Version  : 13.03
* Profile  : WebGLDemonstrator
* Platform : Web.WebGL.RGBA8888
*
*******************************************************************************/

var index;if(!index)throw new Error("The application file '_project.js' isn't yet loaded!"
);if(index.kR)throw new Error("The unit file 'Application.js' included twice!");
index.kR=(function(){var A=index;var C={};
var Cg=[0,0,240,320];var BC=[0,0,240,40];var E_=[0,0,20,30];var Ht=[6,21,14,25];var
I5=[6,15,14,19];var Iy=[6,9,14,13];var Pk=[209,7,229,37];var Qn=[0,40,240,320];var
Qo=[0,228,240,298];var CK=" ";var Fi=[0,40,240,280];var LK=[0,40,232,280];var Qp=[
0,40,116,160];var Kb=[114,40,230,160];var Oq=[0,160,116,280];var Qq=[116,160,232
,280];var M0=[0,280,116,400];var Tn=[116,280,232,400];var U7=[0,400,116,520];var
Aak=[116,400,232,520];var Xn=[-1,520,115,640];var Iz=[232,40,240,280];var U8=[5,
40,235,120];var Aal=[120,140,210,230];var U9=[20,140,110,230];var Aam=[0,0,116,120
];var Xo=[0,0,120,120];var Aan=[0,0,116,45];var Aao=[0,0,8,200];var U_=[0,0,8,20
];var Xp=[30,0,210,40];var Pl=[0,0,40,40];var Aap=[7,8,200,40];var Or=[0,0,200,40
];var RB=[6,1];var Xq="ERROR: Invalid value for ItemHighlighting";var Xr=[10,10,
40,30];var U$=[0,0,120,40];var Xs=[60,0,180,40];var Aaq=[120,0,240,40];var Xt=[0
,0,100,40];var Xu=[83,0,157,40];var RC=[140,0,240,40];var To=[0,0,20,40];var Tp=[
220,0,240,40];var Aar=[0,0,300,30];var Tq=[0,30,300,60];var Aas=[0,60,300,90];var
AfS=[0,90,300,120];var Aat=[0,100,300,110];var Xv=[0,50,300,60];var Qr=[0,30,300
,40];var Aau="*";var Ah8=[40,40];var KL=[0,0,240,80];var Ac5=[0,0,240,50];var LL=
"Cap";var Ah9=[0,40,40,80];var Aos=[200,40,240,80];var NG=[30,40,210,80];var Xw=
"--";var Alm="%d";var Ac6="%m";var Ah_="%Y";var Aav=" (";var Va=[0,0,232,80];var
Aot="Date";var Aou=[48,40,88,78];var Aov=[39,40,79,80];var Aow=[80,44,87,77];var
AfT=".";var Atd=[88,44,120,77];var Ayq=[120,44,127,77];var Ayr=[127,44,191,77];var
Pm=[0,0,80,40];var RD="Text";var Ays=[430,102,430,102];var Vb=[0,0,240,240];var Ate=[
232,0,240,240];var Ayt=[0,10,240,240];var Ayu="UpdateData is called for the base class ListItemBase. Please make "+
"sure this method is implemented by a derived class.";var Aln=[0,80,240,280];var
Ayv="Unhandled option";var AfU="Unhandled animal list action";var Aox="Animal list content not handled.";
var IA=[0,40,240,80];var Aoy="Set Selected";var Atf=" %%";var Xx=[0,180,240,220];
var Atg=[82,127,167,150];var Ath="Group";var Ati=[77,91,167,124];var Aoz=[0,0,90
,33];var Atj=[4,4,18,29];var Alo=[20,4,34,29];var Ayw=[36,4,50,29];var Ayx=[52,4
,66,29];var Ayy=[68,4,82,29];var Atk="ERROR: Unhandled Device::SyncState";var Ayz=
":\n";var Pn="{1}";var AyA="{2}";var AWO=[0,49,240,109];var AWP=[0,170,240,243];
var AWQ=[0,110,240,170];var AWR=[20,243,220,268];var AHP=[30,8];var AHQ="\u2265 ";
var AfV=[0,0,240,160];var AoA=[0,0,0,0];var AWS=[0,0,240,66];var AHR=[10,0,76,66
];var Alp=[33,33];var AHS=[87,0,153,66];var AHT=[164,0,230,66];var AWT="No statistics available";
var AHU="in this environment.";var AWU=" fps";var AWV="CPU: - %%";var Ac7=[0,0,240
,120];var AWW=[130,0,237,20];var AWX=[20,0,120,20];var AHV=[0,20,240,40];var Atl=[
40,20,100,40];var AHW=[100,20,240,40];var AHX=[0,40,240,60];var AyB=[40,40,100,60
];var AHY=[100,40,240,60];var AyC=[0,60,50,80];var AWY=[100,60,240,80];var AWZ=[
0,80,50,100];var AW0=[100,80,240,100];var AW1=[0,100,50,120];var AHZ=[100,100,240
,120];var AW2=[5,5,15,15];var M1="%H";var AyD="%M";var AW3="Time";var AW4=[79,40
,119,78];var AW5=[125,40,164,80];var AW6=[86,40,126,80];var AW7=":";var AW8=[75,
40,115,80];var AH0=[0,0,240,150];var AH1=[60,0,155,40];var AH2=[30,0,65,40];var Atm=[
60,0,100,40];var AyE=[88,0,128,40];var AW9=[60,0,71,40];var AW_=[60,0,74,40];var
AH3=[90,0,123,40];var AW$=[120,0,161,40];var AH4=[120,0,165,40];var AH5=[60,0,88
,40];var AH6=[60,0,95,40];var AXa="Did not expect iterator bigger than number of records";
var AH7=[20,0,240,20];var AXb=[0,38,240,40];var AXc=[0,0,8,4];var Qs=[0,0,240,280
];var Vc=[0,280,240,320];var AXd="ERROR: Parameter list has reached its size limit! Ignoring parameters:[";
var AXe="]";var AXf="ERROR: Cannot find closing bracket \'}\' in text [";var AXg=
"] opened at index ";var AXh="#";var AXi="ERROR: Invalid parameter: {";var AXj="}";
var Ah$=[20,20];var AH8=[0,12];var AXk="ERROR: Not expected Application::FooterFocus, ";
var AXl="%M:%S";var AH9=[30,150,207,170];var AH_=[20,70,217,194];var Atn="Unhandled item.";
var Qt=[0,80,240,120];var AXm="Unhandled Overlay Menu ";var AXn="Invalid bootloader message: ";
var AXo="Unknown USBState: ";var Ato="Invalid fader";var AXp=[2,4,32,40];var AXq=[
29,4,80,40];var AXr=[120,4,200,40];var AXs=[80,0,114,40];var AXt="-1";var AXu="< ";
var Atp=[0,0,232,40];var AXv=[22,40,180,80];var AXw=[2,40,22,80];var AXx=[23,40,
163,80];var AXy=[210,40,230,80];var AXz=[164,40,210,80];var AXA=[169,43,205,77];
var AXB="ERROR: No outlet assigned";var AXC="Unhandled screen";var AXD="ERROR: Cannot cache null screen.";
var AXE="ERROR: Cannot go back, ScreenStack is empty. Falling back to home "+"screen.";
var AH$="Untreated Rating Method type!";var Alq="Unhandled animal type";var AXF=[
5,60,235,140];var AXG=[0,130,240,196];var AXH=[49,240,229,280];var AyF="Implement in derived classes!";
var Alr="Implement in derived class";var Als=[0,40,230,120];var AyG=[0,120,230,200
];var AoB=[0,200,230,280];var Aia=[0,280,230,360];var AXI=[0,360,230,440];var AIa=[
0,440,230,520];var AyH=[230,40,238,280];var AIb="WARNING: Unhandled filter field: ";
var AfW="Should not happen.";var AIc="Invalid Boolean item";var Aaw=[0,120,240,160
];var Alt=[0,160,240,200];var AoC=[0,200,240,240];var AXJ=[1152,11,1392,51];var AXK=[
1152,51,1392,91];var AXL=[1152,91,1392,131];var AXM=[1152,131,1392,171];var AXN=[
1152,171,1392,211];var AoD=[0,240,240,280];var AId=[10,0,240,40];var AIe=[190,0,
230,40];var AXO=[60,3,95,39];var AXP=[95,4,200,40];var AXQ=[3,3];var AXR=[6,6];var
AXS=[59,5,197,35];var AXT=[59,2,200,38];var AXU=[3,2,43,42];var AXV=[0,17,43,40];
var AXW=[50,40];var AXX=[50,0];var AXY="Illegal shifting direction";var AyI=[0,0
,160,30];var AIf=[0,0,25,30];var AIg=[27,0,52,30];var AIh=[54,0,79,30];var AIi=[
81,0,106,30];var AIj=[108,0,133,30];var AIk=[135,0,160,30];var AXZ="Internal queue error";
var AX0="ERROR: No corresponding Id ";var AX1=" found.";var AX2="ERROR: Error in range test";
var AX3=[120,67,210,157];var AX4=[0,40,240,70];var AX5=[20,67,110,157];var AyJ=[
0,160,240,280];var AIl=[20,77,90,147];var AX6=[0,0,210,40];var AIm=[195,0,235,40
];var Aib=[0,40,232,120];var Vd=[0,120,232,200];var AX7=[0,40,232,200];var Aax=[
0,200,232,280];var AX8=[0,320,240,400];var AX9=[0,120,53,200];var Alu=[0,280,232
,360];var AfX="%%";var Ac8=[0,360,232,440];var AoE=[0,440,232,520];var AX_=[0,80
,207,120];var Po=")";var AIn="/";var AIo=[5,0,88,30];var AX$=[88,0,240,30];var AIp=
"276000312345678";var AIq=[5,30,100,60];var AIr=[100,30,240,60];var AYa="Manufacturer";
var AYb="Country";var AYc=[5,60,240,90];var AYd="Niedersachsen";var AYe=[5,90,145
,120];var AYf=[140,90,240,120];var AYg="Protocol";var AYh=[0,0,120,100];var AIs=[
0,40,116,120];var AYi=[40,80,92,107];var AIt=[0,0,50,23];var AIu="ERROR: Unhandled Device::MeasureState";
var AyK=[0,120,240,280];var AYj=[178,159,248,203];var AYk=[10,145,170,225];var AYl=[
0,61,240,101];var AYm=[0,0,40,23];var AYn=[101,113,141,136];var AYo=[101,235,141
,258];var AYp=[69,288,101,313];var AYq=[0,40,240,200];var AoF=[0,200,240,280];var
Atq=[0,280,240,360];var AIv="\u2264 ";var AYr=[0,80,94,160];var AYs=[94,80,184,160
];var AYt=[184,80,240,160];var AYu=[197,105,231,139];var AYv=[105,101,173,127];var
AIw=[7,101,75,127];var AYw=[94,125,184,151];var AYx=[2,125,92,151];var AYy=[0,70
,240,101];var AYz=[0,106,240,280];var AYA=[30,40,240,70];var AYB=[0,40,30,70];var
AYC="\u278B";var AYD=[0,0,240,175];var AIx=[0,0,232,175];var AYE=[232,0,240,175];
var AYF="Text Here !";var AYG=[200,0,240,40];var AIy="1";var AIz="2";var AIA="3";
var AIB="4";var AyL=[0,360,232,400];var AyM="ERROR: invalid item class.";var AyN=[
10,220,250,260];var AYH=[185,0,225,40];var Atr="ERROR: Exceeded limit of maximum actions; No more actions will be "+
"added!";var AIC="ERROR: Received more actions than expected!";var AID=", ";var AYI=
"ERROR: Cannot set action at position=";var AYJ=". Current elements:";var AYK=", max elements:";
var AYL="17";var AYM=[0,0,58,58];var AYN=[0,0,60,60];var AYO=[30,0,58,20];var AYP=[
7,6,25,24];var AYQ=[30,60,130,160];var AYR=[0,0,28,20];var AYS=[4,3,40,24];var AYT=[
0,0,42,27];var AyO=[0,0,17,17];var AYU="Unknown direction of counting enum value: ";
var AYV="Unknown id generation method enum value: ";var AyP="Invalid animal id generation method: ";
var Ats="Unhandled popup id";var Ve="0";var Att=";";var AYW=[0,400,230,480];var AYX=[
5,120,235,200];var AYY=[0,640,230,760];var AIE=[0,0,300,200];var AYZ=[20,40,220,
80];var AIF=[20,80,220,280];var AY0=[140,0,188,40];var AY1="ERROR: Row containing birth weight could not be loaded";
var Atu="ID";var AY2=[40,40,198,70];var AY3="Extra info: ";var AIG=" -";var AY4=[
0,0,230,120];var AY5=[0,0,230,40];var AY6=[0,80,230,120];var AY7="\xB0Brix";var Ac9=[
0,320,230,400];var AY8=[0,410,230,490];var AY9="ERROR: aNumberOfDays can not be < 0 ";
var AY_="{WEIGHTGAIN} ";var AY$="\xB1";var AIH="+";var AZa="{WEIGHTGAIN}";var AZb=
"{DAYS}";var AZc="ERROR: aString can not be null";var AZd=[166,70,240,114];var AZe=[
0,60,160,120];var AZf=[30,0,240,60];var AII=[1,6,29,54];var AZg=[30,60,240,120];
var AZh="Con";var AZi=[70,50,170,70];var AIJ="Unhandled Device::NaisIdValidationResult: ";
var AIK="Unhandled PopupId";var AZj=[110,123,230,248];var AZk=[5,0,250,40];var AZl=[
102,0,186,40];var AZm=[153,0,240,40];var RE="-";var Atv=[170,0,240,40];var AIL=[
220,0,320,30];var AIM=[200,20,300,50];var AoG=[180,0,180,40];var AoH=[170,0,170,
40];var AyQ="Untreated state";var AZn="ERROR: Animal id scanned in an unexpected state : ";
var AIN="ERROR: Null animal id scanned.";var AZo=[40,40,235,100];var AZp=[120,100
,210,190];var AZq=[20,100,110,190];var AZr=[0,40,40,100];var AZs="\u278A";var AZt=
"Action untreated";var AZu="ERROR: No corresponding ";var AZv=" action found!";var
AZw="Unhandled action: ";var AZx=[0,186,240,216];var AZy=[0,220,232,280];var AZz=[
5,190,235,270];var AZA=[232,60];var AZB=[0,2];var AZC=[58,58];var AZD="A";var AZE=[
56,0,156,40];var AoI=[156,0,240,40];var AIO=" 7 ";var AZF=[40,0,156,40];var AIP=
"/-1/-2";var AIQ=[72,0,144,40];var Ac_="\n";var AIR="(";var AZG=[72,0,156,40];var
AIS="%y/%m";var AZH=[70,0,240,40];var AyR=[70,0,120,40];var AZI=[160,0,245,40];var
AZJ="- ";var AyS=" - ";var AZK="{parc}{clr3}";var AZL="{clr0}/^{clr2}";var AZM="{clr0}/^{clr1}";
var AIT=[0,0,85,40];var AoJ="?";var AIU=[0,0,120,140];var AZN=[0,0,116,40];var AIV=[
15,0,100,40];var AIW=[110,0,200,40];var Alv=[0,0,34,34];var AZO=[129,0,157,40];var
AoK=[0,0,25,25];var AZP="\u2611";var AIX="\u2610";var AIY=[5,0,72,40];var AZQ=[150
,0,240,40];var AZR=[72,0,139,40];var AIZ="Unvalid content class: ";var AZS=[0,320
,240,360];var AZT=[0,360,240,400];var AZU=[144,0,170,40];var AZV=[187,0,213,40];
var AZW=[207,10,233,50];var AZX=[247,20,273,60];var AZY=[140,0,150,100];var AZZ=[
165,0,175,100];var AZ0=[185,0,195,100];var AZ1=[205,0,215,100];var AZ2=[211,0,233
,40];var AZ3=[189,0,211,40];var AZ4=[167,0,189,40];var AZ5=[145,0,167,40];var AI0=[
5,0,240,40];var Aay=[10,0,10,40];var AZ6="= \u2211 ";var AyT=[125,0,240,40];var AI1=[
130,0,170,40];var AZ7="\xD8 ";var AI2=[100,10,116,36];var AZ8=[117,10,133,36];var
AZ9=[135,10,151,36];var AZ_="Implement in derieved class";var Atw=[0,80,240,240];
var Atx=[0,120,232,160];var Aty=[0,160,232,200];var Atz=[0,200,232,240];var AyU=[
0,240,232,280];var AoL=[0,320,232,360];var AZ$=[-61,360,232,400];var A0a=[0,400,
32,440];var A0b=[0,100];var A0c=[0,40,240,240];var A0d=[0,50000];var A0e=[0,500];
var A0f=[0,0,240,105];var A0g=[0,105,240,210];var A0h=[0,40,240,81];var A0i=[0,81
,240,122];var A0j=[0,122,240,163];var AI3=[0,163,240,205];var A0k=[0,205,240,240
];var A0l=[0,200];var A0m=[0,40,240,73];var AyV=[0,0,30,40];var A0n=[0,40,30,80];
var AyW=[60,40];var AyX=[60,0];var A0o=[10,0,40,40];var AI4=[0,190,240,260];var AtA=[
0,130,240,190];var AI5=[40,40,200,130];var A0p=[90,230,170,253];var A0q=[80,190,
170,223];var A0r=[0,130,240,180];var A0s=[0,250,240,280];var A0t=[129,0,156,40];
var A0u=[72,0,100,40];var A0v=[100,0,129,40];var A0w=[78,8,103,33];var AI6=[0,0,
300,120];var A0x=[1,-1];var A0y=[20,40,240,120];var A0z=[20,0,240,40];var A0A=[0
,118,240,120];var A0B=[0,20,130,40];var A0C=[130,20,240,40];var AI7=[0,0,10,20];
var AI8="\u2191";var AI9=[230,0,240,20];var AtB=[0,40,232,80];var A0D=[0,80,232,
160];var AI_=[0,160,230,240];var AtC=" p. p.";var AyY="Unknown animal type";var AyZ=[
80,0,140,40];var A0E=[50,0,172,40];var A0F=[172,0,240,40];var A0G=[0,90,240,92];
var AI$="Unhandled menu item";var AJa=[0,0,50,30];var Alw=[0,0,30,30];var A0H="No AnimalActionTemperatureScreen found!";
var A0I="840003123456789";var A0J=[40,0,230,40];var A0K=[50,10,230,30];var Ay0="No AnimalMultiInfoScreen found!";
var AtD=[0,0,25,40];var AJb="/^";var AJc="?/?";var A0L=[100,4,180,40];var A0M=[65
,0,99,40];var A0N=[165,0,200,40];var Bbf=[0,0,60,40];var Bbg="9999/^9999";var Br3=
"Invalid index: ";var Br4="Unknown AnimalIdGenerationMethod: ";var Br5="Invalid gender: ";
var AtE="Invalid input state: ";var Br6="Unhandled AnimalIdGenerationMethod";var
Br7=[42,35,67,75];var Br8=[5,35,39,75];var Br9=[70,40,228,70];var Br_="Invalid direction for setting focus";
var Aic="Invalid index";var Br$="Unvalid direction";var Bsa=[0,0,42,30];var Bbh=[
22,0,42,30];var Bsb=[20,0,40,30];var Bsc=[0,0,158,30];var Bbi=[32,0,62,30];var Bbj=[
64,0,94,30];var Bbk=[96,0,126,30];var Bsd=[128,0,158,30];var Bse=" %% ";var Bsf=[
0,70,240,220];var Bsg=[0,237,240,307];var Bbl="\n44 %% done";var Bsh=[0,0,166,30
];var AJd=[0,0,12,30];var Ay1=[14,0,26,30];var A0O=[28,0,40,30];var A0P=[42,0,54
,30];var A0Q=[56,0,68,30];var A0R=[70,0,82,30];var A0S=[84,0,96,30];var A0T=[98,
0,110,30];var Bbm=[112,0,124,30];var A0U=[126,0,138,30];var Bsi=[140,0,152,30];var
Bsj=[154,0,166,30];var Bbn=[20,0,46,30];var Bsk="\u2642";var Bsl="{fnt3}\u2642{fnt1}";
var Bsm="\u2640";var Bsn="{fnt3}\u2640{fnt1}";var Bso="{parc}";var Bsp=[30,30,210
,80];var Bsq="Implement in derieved class!";var Bsr=[60,4,226,34];var Bbo=[30,4,
58,34];var Bbp=[4,0,27,40];var Bss=[116,4,228,34];var Bst=[60,4,86,34];var Bsu=[
88,4,114,34];var AoM="Implement in derived class!";var Bbq="Implement in derived class.";
var Bsv="Invalid nais id view: ";var Bsw=[0,35,240,75];var Bsx=[0,0,110,30];var Bsy=[
0,0,26,30];var Bsz="100";var A0V="\n\n";var BsA=[240,240];var BsB=[0,240];var BsC=
"Unknown rated attribute: ";var BsD=[120,80,240,280];var BsE=[0,80,120,280];var AJe=
" %% (";var Ay2=" \xB1 ";var Ay3=" (n = ";var A0W=[0,80,232,120];var BsF=[0,242,
232,282];var A0X=[0,280,232,320];var BsG=[35,0,200,40];var BsH=[1,0,31,40];var BsI=[
32,40];var BsJ=[32,0];var BsK=[3,0,83,40];var Bbr=[180,0,240,40];var BsL=[120,0,
180,40];var BsM=[65,0,125,40];var BsN=[0,0,120,200];var BsO=[0,40,120,150];var Bbs=[
15,160,60,190];var Bbt=[60,160,105,190];var BsP=[0,65,240,135];var BsQ=[10,112,170
,192];var BsR=[178,129,248,173];var BsS=[0,40,240,110];var BsT=[10,98,170,178];var
BsU=[178,112,248,156];var BsV=[85,190,160,265];var BsW=[89,194,155,260];var BsX=[
26,190,111,250];var BsY=[125,181,225,211];var BsZ=[100,220,183,250];var Bs0="38.7";
var Bs1=[180,220,225,250];var Bs2="\xB0C";var Bs3=[0,99,240,178];var Bs4=[100,280
,140,320];var Bs5=[0,26,240,105];var Bbu=[30,40];var Bbv=[30,0];var Bs6=[149,0,200
,40];var Bs7=[145,40];var Bs8=[145,0];var Bs9=[38,0,88,40];var A0Y=[0,0,35,40];var
Bs_=[0,0,50,40];var Bs$=[40,0,200,40];var Bta=[95,0,145,40];var Btb=[65,5,223,35
];var A0Z=[0,0,15,40];var Btc=[72,0,140,40];var Bbw="\n(";var Btd="%y/%m/%d";var
Bte="%y ";var Btf=" %m ";var Btg=" %d ";var Bth="20";var Bti=[225,0,240,40];var Btj=[
0,400,232,440];var Btk=[0,440,232,480];var Btl=[0,480,232,520];var Btm=[0,520,232
,560];var Btn=[0,560,232,600];var Bto=[0,598,232,638];var Btp=[5,0,215,40];var Btq=[
215,8,240,33];var Btr="Implement in dervied class.";var Bts="ERROR: Unhandled temperature unit: ";
var AJf="ERROR: Unhandled mass unit: ";var Btt=[-1,160,115,280];var Btu=[114,160
,230,280];var A00=[116,40,232,160];var Ay4="Unknown weight class index: ";var Btv=
"< 35";var Btw="35 - 40";var Btx="40 - 45";var Bty="45 - 50";var Btz="\u2265 50";
var BtA="< 80";var BtB="80 - 90";var BtC="90 - 100";var BtD="100 - 110";var BtE=
"\u2265 110";var Bbx="Unknown mass unit";var BtF=[143,0,193,40];var Bby=[192,0,240
,40];var BtG=[44,28,44,28];var BtH="0 %%";var BtI=[-1,40,115,160];var BtJ=[117,40
,233,160];var BtK=[1,160,117,280];var BtL=[114,158,230,278];var BtM=[1,280,117,400
];var BtN=[30,0,155,40];var Bbz="\u2620";var A01=[380,150,380,190];var BbA=[105,
0,155,50];var A02=[190,1,240,41];var BtO=[72,0,108,40];var BtP=[108,0,180,40];var
BtQ=[60,0,94,40];var BtR=[94,0,200,40];var BtS="Scroll direction not supported.";
var BtT=[44,0,207,40];var BtU=[207,0,240,40];var BtV="99";var BtW="Unknown birth type";
var BtX=[44,0,189,40];var BtY=[5,0,44,40];var BtZ=[44,0,240,40];var Bt0=[240,0,240
,40];var Bt1="\u25C9";var BbB="\u25CB";var Ay5=[0,40,240,120];var A03=[0,120,240
,200];var Bt2=[75,4,215,34];var Bt3=[47,4,73,34];var BbC=[17,4,45,34];var Bt4=[0
,0,138,30];var Bt5=[47,4,215,34];var A04="Unhandled MotherSelectionFilterMode: ";
var Bt6="Read only!";var Bt7="actions array too small to hold all actions";var Bt8=[
120,40];var Bt9=[120,0];var Bt_=[5,0,115,40];var Bt$=[0,0,205,40];var Bua=[59,4,
170,34];var Bub=[59,1,173,37];var Buc=[175,1,205,37];var Bud=[0,0,37,40];var Bue=[
115,98,205,188];var Buf=[0,40,235,100];var Bug=[2,200,240,280];var Buh=" 01234";
var Bui=[0,0];var Buj=[33,63];var Buk=[25,56];var Bul="Unknown transponder image type: ";
var AJg=[0,0,82,82];var Bum=[0,0,81,26];var Bun=[105,120,195,210];var Buo=[10,140
,100,230];var BbD="Unhandled EartagNrAssignmentMode: ";var Bup="Unhandled Gender";
var Buq=[10,35,35,75];var Bur=[44,40,202,70];var Bus=[204,35,232,75];var But="Unvalid FatoryResetScope";
var Buu=[144,0,192,40];var Buv=[144,0,240,40];var Buw=[195,0,245,50];var Bux=[120
,0,120,40];var Buy=[140,0,240,30];var Buz=[30,0,232,40];var BuA=[60,0,160,40];var
BuB=[160,0,200,40];var BuC=[150,17,200,40];var BuD=[155,40];var BuE=[155,0];var BuF=[
146,80,240,160];var BuG=[56,80,146,160];var BuH=[0,80,56,160];var BuI=[13,107,47
,141];var BuJ=[74,109,104,139];var BuK=[50,100,130,150];var BuL=[55,112,145,140];
var BuM=[146,112,236,140];var BuN=[150,86,223,110];var BuO="Menu item for animal table field not found";
var BbE=[0,360,240,440];var BuP=[0,440,240,520];var BuQ=[0,520,230,600];var BuR=[
5,40,235,104];var BuS=[120,108,226,218];var BuT=[20,120,110,210];var BuU=[5,223,
235,280];var BuV=[0,0,64,30];var BuW=[44,0,64,30];var BuX=[185,5,225,35];var BuY=[
170,5,234,35];var BbF=[0,80,240,200];var BuZ="Error!";var Bu0="Unhandled number of digits";
var Bu1=[0,0,126,30];var Bu2=[22,5,149,35];var Bu3=[149,0,232,40];var BbG=[5,20];
var Bu4=[5,0];var Bu5=[2,440,230,520];var Bu6="Unhandled AnimalIdAutoGenerationMethod: ";
var Bu7=[4,440,236,520];var Bu8="Unhandled TransponderAssignmentIdChangeMethod: ";
var Bu9="\n";var Bu_="%";var Bu$=[0,0,160,120];var Bva=[2,2,157,117];var Bvb=[50
,70];var Bvc=[50,50];var Bvd="Unhandled Device::DataExportType: ";var Bve=[0,0,168
,40];var Bvf=[168,0,240,40];var Bvg=[0,47,232,77];var Bvh=[65,0,101,40];var Bvi=[
135,0,175,40];var Bvj=[85,17,135,40];var Bvk=[125,17,175,40];var Bvl=[40,0];var BbH=[
0,40,230,280];var Bvm="ERROR: Exceeded limit of maximum animal table fields; No more animal "+
"table fields will be added!";var Bvn="ERROR: Received more animal table fields than expected!";
var Bvo=[0,80,240,130];var Bvp="Unhandled Device::MassDeregistrationCriterion: ";
var BbI="Unhandled BackupError: ";var Bvq="Unhandled PopupId: ";var Bvr=[203,0,240
,40];var Bvs=[168,0,203,40];var Bvt=[35,0,152,40];var Bvu=[0,0,84,40];var Bvv=[84
,0,167,40];var Bvw="Unhandled TransponderLinkageIdChangeMethod: ";
C.ANh={Device:null,A65:null,GN:null,Init:function(aArg){},DriveCursorHitting:function(
Ts,BI,Fl){if(this.K&&this.K.DriveCursorHitting)return this.K.DriveCursorHitting.
apply(this,arguments);else return A.Core.Root.DriveCursorHitting.apply(this,arguments
);},_Init:function(aArg){A.Core.Root._Init.call(this,aArg);C.GN._Init.call(this.
GN={I:this},0);this.__proto__=C.ANh;this.H(Cg);this.J(this.GN,0);this.Device=A._GetAutoObject(
A.Device.Device);this.A65=A._GetAutoObject(A.Device.Helper);this.Init(aArg);var Kc=
this._variants();if(Kc){this.K={};Kc._Init.call(this,aArg);}},_Done:function(){if(
this.K)this.K._Done.call(this);this.__proto__=A.Core.Root;this.GN._Done();A.Core.
Root._Done.call(this);},_ReInit:function(){A.Core.Root._ReInit.call(this);this.GN.
_ReInit();if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;A.Core.Root.
_Mark.call(this,D);if((B=this.Device)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
A65)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.GN)._cycle!=D)B._Mark(B._cycle=
D);if(this.K)this.K._Mark(D);},_variants:function(){return A.aco.A5_._variants();
},K:null,_className:"Application::Application"};C.AsO=[240,320];C.AB={Background:
null,Eo:null,ADF:null,Aoj:0,Init:function(aArg){A.pe([this,this.A1C],this);A.pe([
this,this.Bf1],this);},L3:function(G){},A1C:function(s){this.L3(s);},CC:function(
G){},AJi:function(s){this.CC(s);},E7:function(G){},Ay6:function(s){this.E7(s);},
Du:function(E){if(this.ADF===E)return;this.ADF=E;A.pe([this,this.Bf1],this);},Bf1:
function(G){var B;if(!!this.ADF)this.Eo.Ack((C.BS.isPrototypeOf(B=A._NewObject(this.
ADF,0))?B:null));else this.Eo.Ack(null);},_Init:function(aArg){C.AbC._Init.call(
this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.Eo._Init.call(this.
Eo={I:this},0);this.__proto__=C.AB;this.Background.A1(0x3F);this.Background.H(Cg
);this.Background.L(A.jb.CV);this.Eo.H(BC);this.Eo.Aq(false);this.J(this.Background
,-1);this.J(this.Eo,0);this.Init(aArg);},_Done:function(){this.__proto__=C.AbC;this.
Background._Done();this.Eo._Done();C.AbC._Done.call(this);},_ReInit:function(){C.
AbC._ReInit.call(this);this.Background._ReInit();this.Eo._ReInit();},_Mark:function(
D){var B;C.AbC._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Screen"
};C.W6={In:null,ZD:function(E){var B;if(this.In===E)return;if(!!this.In)this.AqX(
this.In,null,null,null,[B=this.In,B.Ay6],null,false);this.In=E;if(!!this.In)this.
AkX(this.In,null,null,null,null,null,null,[B=this.In,B.AJi],null,false);},AE1:function(
){return this.In;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=
C.W6;this.H([0,0,C.AsO[0],C.AsO[1]]);},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.In)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::ScreenContainer"
};C.OP={Vm:null,Q:null,AnZ:null,ZQ:null,N7:null,ON:null,TU:null,TW:null,AGH:255,
Hh:function(G){var F;if(!!this.Q){this.A2_();var Adq=(F=this.Q,F[1].call(F[0]));
if(Adq>20)this.ON.L(A.jb.E5);else this.ON.L(A.jb.Gn);this.ON.L((this.ON.AR&0x00FFFFFF
)|(this.AlZ(Adq,0,30)<<24));this.TU.L((this.TU.AR&0x00FFFFFF)|(this.AlZ(Adq,31,60
)<<24));this.TW.L((this.TW.AR&0x00FFFFFF)|(this.AlZ(Adq,61,100)<<24));}},A1A:function(
s){this.Hh(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,
this.A1A],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.A1A],E,0);if(!!E)A.pe([this,
this.A1A],this);},A4m:function(G){var F;if(!!this.AnZ)this.ZQ.Aq((F=this.AnZ,F[1
].call(F[0])));else this.ZQ.Aq(false);this.A$r(255);},A$k:function(E){if(A.aaZ(this.
AnZ,E))return;if(!!this.AnZ)A.z$([this,this.A4m],this.AnZ,0);this.AnZ=E;if(!!E)A.
zX([this,this.A4m],E,0);if(!!E)A.pe([this,this.A4m],this);},A$r:function(E){if(this.
AGH===E)return;this.AGH=E;if(!!this.Vm)this.Vm.L((this.Vm.AR&0x00FFFFFF)|((E&0xFF
)<<24));},AlZ:function(A1G,Bc9,ByI){if(A1G<Bc9)return 0;else if((A1G>=Bc9)&&(A1G<
ByI))return this.AGH&0xFF;else return 255;},A2_:function(){var F;if(!!this.Q){if((
F=this.Q,F[1].call(F[0]))>60)this.Vm=this.TW;else if((F=this.Q,F[1].call(F[0]))>
30)this.Vm=this.TU;else this.Vm=this.ON;}else this.Vm=null;},Bmp:function(){return this.
AGH;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);C.ZQ._Init.call(this.ZQ={
I:this},0);A.acg.Ap._Init.call(this.N7={I:this},0);A.acg.AL._Init.call(this.ON={
I:this},0);A.acg.AL._Init.call(this.TU={I:this},0);A.acg.AL._Init.call(this.TW={
I:this},0);this.__proto__=C.OP;this.H(E_);this.ZQ.Fu(2000);this.N7.H(E_);this.N7.
L(A.jb.Text);this.ON.H(Ht);this.ON.L(A.jb.E5);this.TU.H(I5);this.TU.L(A.jb.E5);this.
TW.H(Iy);this.TW.L(A.jb.E5);this.J(this.N7,0);this.J(this.ON,0);this.J(this.TU,0
);this.J(this.TW,0);this.ZQ.Q=[this,this.Bmp,this.A$r];this.N7.Ax(A.aaL(A.ach.ANr
));},_Done:function(){this.__proto__=A.Core.P;this.ZQ._Done();this.N7._Done();this.
ON._Done();this.TU._Done();this.TW._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.ZQ._ReInit();this.N7._ReInit();this.ON._ReInit(
);this.TU._ReInit();this.TW._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.Vm)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AnZ)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ZQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N7)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.ON)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TU
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TW)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::BatteryIndicator"};C.ZQ={_Init:function(aArg){A.acl.Gp._Init.call(
this,aArg);this.__proto__=C.ZQ;this.Ak_=true;this.B5=0;this.Cy=255;},_className:
"Application::PulseAnimation"};C.Eo={GN:null,AQ:null,Background:null,OP:null,Bo:
null,Dp:null,Lf:0,AvF:0,AvG:0,Apf:0,LW:false,KS:false,QL:false,Aj:function(Ae){var
B;A.Core.P.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);
var GH=this.Bo.Bw;if(!Hg){this.Apf=A.jb.CV;this.Lf=A.jb.Text;}else if(GH){this.Apf=
this.AvF;this.Lf=this.AvG;}else if(Fz){this.Apf=this.AvF;this.Lf=this.AvG;}else{
this.Apf=A.jb.CV;this.Lf=A.jb.Text;}this.Background.L(this.Apf);if(!!this.GN){this.
GN.WW(this.Apf);this.GN.Dh(this.Lf);}this.LW=Hg;this.KS=Fz;this.QL=GH;},QK:function(
G){this.An();A.pe(this.AQ,this);},Ai2:function(G){if(this.Dp.AcC)return;this.An(
);if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);},Ack:function(
E){if(this.GN===E)return;if(!!this.GN)this.HS(this.GN);this.GN=E;if(!!this.GN)this.
J(this.GN,0);this.Bb(E);this.An();},A_4:function(E){if(this.AvF===E)return;this.
AvF=E;this.An();},A_5:function(E){if(this.AvG===E)return;this.AvG=E;this.An();},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={
I:this},0);C.OP._Init.call(this.OP={I:this},0);A.Core.Timer._Init.call(this.Bo={
I:this},0);A.Core.BG._Init.call(this.Dp={I:this},0);this.__proto__=C.Eo;var B;this.
H(BC);this.Background.A1(0x3F);this.Background.H(BC);this.Background.L(A.jb.CV);
this.OP.H(Pk);this.Lf=A.jb.Text;this.Bo.P$(0);this.Bo.WX(50);this.Dp.Filter=1;this.
AvF=A.jb.AV;this.AvG=A.jb.Bm;this.Apf=A.jb.Text;this.J(this.Background,0);this.J(
this.OP,0);this.OP.Au([B=A._GetAutoObject(A.Device.Device),B.Awp,B.Ay7]);this.OP.
A$k([B=A._GetAutoObject(A.Device.Device),B.Aws,B.Ay8]);this.Bo.MS=[this,this.QK];
this.Dp.BH=[this,this.Ai2];},_Done:function(){this.__proto__=A.Core.P;this.Background.
_Done();this.OP._Done();this.Bo._Done();this.Dp._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.
OP._ReInit();this.Bo._ReInit();this.Dp._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.GN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.OP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bo)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::Header"};C.Yf={Ae4:null,UR:null,CC:function(G){if(this.K&&this.K.CC
)return this.K.CC.apply(this,arguments);else return C.AB.CC.apply(this,arguments
);},E7:function(G){if(this.K&&this.K.E7)return this.K.E7.apply(this,arguments);else
return C.AB.E7.apply(this,arguments);},_Init:function(aArg){C.AB._Init.call(this
,aArg);A.acg.Ap._Init.call(this.Ae4={I:this},0);A.acg.Text._Init.call(this.UR={I:
this},0);this.__proto__=C.Yf;this.Ae4.H(Qn);this.UR.H(Qo);this.UR.R(A.jV);this.UR.
L(A.jb.Text);this.UR.Y(false);this.J(this.Ae4,0);this.J(this.UR,0);this.Ae4.Ax(null
);this.UR.S(A.aaL(A.fl.EM));var Kc=this._variants();if(Kc){this.K={};Kc._Init.call(
this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=
C.AB;this.Ae4._Done();this.UR._Done();C.AB._Done.call(this);},_ReInit:function(){
C.AB._ReInit.call(this);this.Ae4._ReInit();this.UR._ReInit();this.UR.S(A.aaL(A.fl.
EM));if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.Ae4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UR)._cycle!=D)B.
_Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:function(){return A.acq.
Yf._variants();},K:null,_className:"Application::BootScreen"};C.AVI={AA5:function(
G){A._GetAutoObject(C.A7).Acr(2);},_Init:function(aArg){C.AB._Init.call(this,aArg
);this.__proto__=C.AVI;this.Background.L(0xFF000000);this.Eo.Y(false);},_className:
"Application::SleepScreen"};C.AvS={DZ:null,Z:null,Yr:null,Ys:null,V1:null,Yi:null
,V2:null,Yg:null,Yl:null,T0:null,Yk:null,Yt:null,Ay:null,CS:function(){this.DL(this
);},Init:function(aArg){var B;A.zX([this,this.DL],[B=A._GetAutoObject(A.Device.Device
),B.ArS,B.AtF],0);A._GetAutoObject(A.Device.Helper).Ak1();this.Bb(this.V1);this.
N.Cu(A.aaL(A.ach.AD$));A.pe([this,this.DL],this);},Bb:function(E){var B;var A3Z=
this.AV;C.AB.Bb.call(this,E);if((this.AV!==A3Z)&&(!!this.AV&&((this.AV.U&0x400)===
0x400))){var AKz=A._NewObject(A.acl.AGE,0);AKz.Fu(250);AKz.HR(1);AKz.WZ(6);this.
Z.HL(this.AV,true,AKz,null);}},CC:function(G){this.A5t(this);A._GetAutoObject(A.
Device.Device).Am.Bk(null);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(
A.Device.Helper).Ak1();A._GetAutoObject(A.Device.Helper).AsI();},Fo:function(G){
var B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.
Ay.MQ(-this.Z.Bs[1]);},Il:function(G){var Cz=(C.Fs.isPrototypeOf(G)?G:null);if(!
Cz)return;if(Cz===this.V1)A._GetAutoObject(C.A7).Cc(35);else if(Cz===this.Yi)A._GetAutoObject(
C.A7).Cc(34);else if(Cz===this.Yl)A._GetAutoObject(C.A7).Cc(69);else if(Cz===this.
V2)A._GetAutoObject(C.A7).Cc(8);else if(Cz===this.Yg)A._GetAutoObject(C.A7).Cc(50
);else if(Cz===this.T0)A._GetAutoObject(C.A7).Cc(25);else if(Cz===this.Yr)A._GetAutoObject(
C.A7).Cc(77);else if(Cz===this.Ys)A._GetAutoObject(C.A7).Cc(70);else if(Cz===this.
Yt)A._GetAutoObject(C.A7).Cc(6);else if(Cz===this.Yk)A._GetAutoObject(C.A7).Cc(63
);},BBZ:function(G){A._GetAutoObject(A.Device.Device).Afg(!A._GetAutoObject(A.Device.
Device).Am6);},DL:function(G){if(A._GetAutoObject(A.Device.Device).Am6)this.N.HA((
A.aaR(A.acf.A8v)+CK)+A.aaR(A.acf.Off).toLowerCase());else this.N.HA((A.aaR(A.acf.
A8v)+CK)+A.aaR(A.acf.A9a).toLowerCase());},AdK:function(G){A._GetAutoObject(A.Device.
Device).Dq(1);},A5t:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).MJ());this.V2.ZM(A._GetAutoObject(A.Device.Device).Am.B8().toFixed(
));},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={
I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.Fs._Init.call(this.Yr={I:this
},0);C.Fs._Init.call(this.Ys={I:this},0);C.Fs._Init.call(this.V1={I:this},0);C.Fs.
_Init.call(this.Yi={I:this},0);C.Ra._Init.call(this.V2={I:this},0);C.Fs._Init.call(
this.Yg={I:this},0);C.Fs._Init.call(this.Yl={I:this},0);C.Fs._Init.call(this.T0={
I:this},0);C.Fs._Init.call(this.Yk={I:this},0);C.Fs._Init.call(this.Yt={I:this},
0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.AvS;this.Background.L(A.
jb.CV);this.N.Aq(false);this.N.Y(true);this.Du(C.Arh);this.DZ.A1(0x3F);this.DZ.H(
Fi);this.DZ.L(A.jb.CM);this.Z.H(LK);this.Z.J5(9);this.Yr.H(Qp);this.Yr.Af(true);
this.Yr.T(A.aaR(A.acf.Gu));this.Ys.H(Kb);this.Ys.Af(true);this.Ys.T(A.aaR(A.acf.
A8T));this.V1.H(Oq);this.V1.Af(true);this.V1.T(A.aaR(A.acf.VM));this.Yi.H(Qq);this.
Yi.Af(true);this.Yi.T(A.aaR(A.acf.TM));this.V2.H(M0);this.V2.Af(true);this.V2.T(
A.aaR(A.acf.AQi));this.Yg.H(Tn);this.Yg.Af(true);this.Yg.T(A.aaR(A.acf.Animal));
this.Yl.H(Kb);this.Yl.Af(true);this.Yl.T(A.aaR(A.acf.A8y));this.T0.H(U7);this.T0.
Aq(true);this.T0.Af(true);this.T0.Y(true);this.T0.T(A.aaR(A.acf.A7i));this.Yk.H(
Aak);this.Yk.Af(true);this.Yk.T(A.aaR(A.acf.Device));this.Yt.H(Xn);this.Yt.Af(true
);this.Yt.T(A.aaR(A.acf.Settings));this.Ay.H(Iz);this.J(this.DZ,0);this.J(this.Z
,0);this.J(this.Yr,0);this.J(this.Ys,0);this.J(this.V1,0);this.J(this.Yi,0);this.
J(this.V2,0);this.J(this.Yg,0);this.J(this.Yl,0);this.J(this.T0,0);this.J(this.Yk
,0);this.J(this.Yt,0);this.J(this.Ay,0);this.N.CE=[this,this.BBZ];this.N.Cf=[this
,this.AdK];this.Z.Eq=[this,this.Fo];this.Yr.AQ=[this,this.Il];this.Yr.DD(A.aaL(A.
ach.AEc));this.Ys.AQ=[this,this.Il];this.Ys.DD(A.aaL(A.ach.AEf));this.V1.AQ=[this
,this.Il];this.V1.DD(A.aaL(A.ach.AQn));this.Yi.AQ=[this,this.Il];this.Yi.DD(A.aaL(
A.ach.AQA));this.V2.AQ=[this,this.Il];this.V2.DD(A.aaL(A.ach.AQZ));this.Yg.AQ=[this
,this.Il];this.Yg.DD(A.aaL(A.ach.AQr));this.Yl.AQ=[this,this.Il];this.Yl.DD(A.aaL(
A.ach.AQ9));this.T0.AQ=[this,this.Il];this.T0.DD(A.aaL(A.ach.AQO));this.Yk.AQ=[this
,this.Il];this.Yk.DD(A.aaL(A.ach.AQL));this.Yt.AQ=[this,this.Il];this.Yt.DD(A.aaL(
A.ach.ARr));this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done(
);this.Z._Done();this.Yr._Done();this.Ys._Done();this.V1._Done();this.Yi._Done();
this.V2._Done();this.Yg._Done();this.Yl._Done();this.T0._Done();this.Yk._Done();
this.Yt._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.DZ._ReInit();this.Z._ReInit();this.Yr._ReInit();this.Ys.
_ReInit();this.V1._ReInit();this.Yi._ReInit();this.V2._ReInit();this.Yg._ReInit(
);this.Yl._ReInit();this.T0._ReInit();this.Yk._ReInit();this.Yt._ReInit();this.Ay.
_ReInit();this.Yr.T(A.aaR(A.acf.Gu));this.Ys.T(A.aaR(A.acf.A8T));this.V1.T(A.aaR(
A.acf.VM));this.Yi.T(A.aaR(A.acf.TM));this.V2.T(A.aaR(A.acf.AQi));this.Yg.T(A.aaR(
A.acf.Animal));this.Yl.T(A.aaR(A.acf.A8y));this.T0.T(A.aaR(A.acf.A7i));this.Yk.T(
A.aaR(A.acf.Device));this.Yt.T(A.aaR(A.acf.Settings));this.CS();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yr)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ys)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yi)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V2)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Yg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yl
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T0)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Yk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yt)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HomeScreen"
};C.Rp={Number:null,Jq:null,I4:null,TS:null,As4:0,Init:function(aArg){var B;A.zX([
this,this.BcL],[B=A._GetAutoObject(A.Device.Device),B.ATs,B.A1g],0);A.pe([this,this.
BcL],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.Aok();},CC:function(G){A.
_GetAutoObject(A.Device.Device).AhX();},E7:function(G){A._GetAutoObject(A.Device.
Device).Aob();},Ami:function(G){var F;this.An();this.TS.Aq(A._GetAutoObject(A.Device.
Device).ScanState===1);if(A._GetAutoObject(A.Device.Device).ScanState===2)A._GetAutoObject(
A.Device.Helper).AeD.Aq(true);if(!this.TS.Bw)(F=this.TS.Q,F[2].call(F[0],this.TS.
B5));},BcL:function(s){this.Ami(s);},Aok:function(){switch(A._GetAutoObject(A.Device.
Device).ScanState){case 4:this.Background.L(A.jb.Gn);break;case 3:this.Background.
L(A.jb.Ib);break;default:this.Background.L(A.jb.CM);}},AkQ:function(E){if(this.As4===
E)return;this.As4=E;this.Jq.AkQ(E);},_Init:function(aArg){C.AB._Init.call(this,aArg
);A.acg.Text._Init.call(this.Number={I:this},0);C.Jq._Init.call(this.Jq={I:this}
,0);A.acg.Ap._Init.call(this.I4={I:this},0);A.acl.Gp._Init.call(this.TS={I:this}
,0);this.__proto__=C.Rp;var B;this.Background.L(A.jb.CM);this.N.Y(false);this.Number.
H(U8);this.Number.LB(true);this.Number.L(A.jb.Text);this.Jq.H(Aal);this.Jq.AkQ(0
);this.I4.H(U9);this.I4.L(A.jb.AV);this.I4.ZF(true);this.TS.Fu(1750);this.TS.UF(
750);this.TS.AkM(0);this.TS.Aq(true);this.TS.B5=3;this.J(this.Number,0);this.J(this.
Jq,0);this.J(this.I4,0);this.Number.S(A.aaL(A.fl.Ag));this.I4.Ax(A.aaL(A.ach.AEe
));this.TS.Q=[B=this.I4,B.ATe,B.Cx];this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Number._Done();this.Jq._Done();this.I4._Done();this.TS._Done();C.AB._Done.
call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Number._ReInit();this.
Jq._ReInit();this.I4._ReInit();this.TS._ReInit();this.Number.S(A.aaL(A.fl.Ag));}
,_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Number)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Jq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I4)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.TS)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::ScanScreen"};C.Fs={C$:null,AD2:null,AQ:null,Bo:null,Dp:null,Background:
null,MI:null,OU:null,Rg:null,G$:null,A6B:true,LW:false,KS:false,QL:false,Init:function(
aArg){},Bl:function(aSize){var B;C.Hk.Bl.call(this,aSize);this.MI.H([0,0,(B=this.
M)[2]-B[0],B[3]-B[1]]);this.Rg.H([0,0+20,(B=this.M)[2]-B[0],(B=this.M)[3]-B[1]]);
this.OU.H(this.Rg.M);this.G$.H([].concat(0,this.G$.M.slice(1,4)));this.G$.H(A.abN(
this.G$.M,aSize[0]));this.G$.H(A.abP(this.G$.M,0));this.G$.H([].concat(this.G$.M.
slice(0,3),47));},Aj:function(Ae){var B;C.Hk.Aj.call(this,Ae);var Hg=((Ae&0x10)===
0x10);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;if(!Hg){this.Rg.L(A.jb.Ang);this.
G$.L(A.jb.CM);this.OU.Y(true);this.OU.L(A.jb.ARJ);this.MI.Y(false);}else if(GH){
this.Rg.L(A.jb.Bm);this.G$.L(A.jb.Bm);this.OU.Y(false);this.MI.Y(true);}else if(
Fz){this.Rg.L(A.jb.Bm);this.G$.L(A.jb.Bm);this.OU.Y(false);this.MI.Y(true);}else{
this.Rg.L(A.jb.Text);this.G$.L(A.jb.Text);this.OU.Y(true);this.OU.L(A.jb.CV);this.
MI.Y(false);}this.LW=Hg;this.KS=Fz;this.QL=GH;},QK:function(G){this.An();A.pe(this.
AQ,this);},Ai2:function(G){if(this.Dp.AcC)return;this.An();if(this.Bo.Bw){A.pe(this.
AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);},T:function(E){if(this.DM===E)return;
this.DM=E;this.G$.R(E);},DD:function(E){if(this.C$===E)return;this.C$=E;this.Rg.
Ax(E);this.OU.Ax(E);},Acj:function(E){if(this.A6B===E)return;this.A6B=E;this.G$.
Y(E);},Acm:function(E){if(this.AD2===E)return;this.AD2=E;this.MI.Ax(E);this.MI.H(
A.abK(this.MI.M,E.FrameSize));},_Init:function(aArg){C.Hk._Init.call(this,aArg);
A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.BG._Init.call(this.Dp={I:this
},0);A.acg.AL._Init.call(this.Background={I:this},0);A.acg.Ap._Init.call(this.MI={
I:this},0);A.acg.Ap._Init.call(this.OU={I:this},0);A.acg.Ap._Init.call(this.Rg={
I:this},0);C.CG._Init.call(this.G$={I:this},0);this.__proto__=C.Fs;this.H(Aam);this.
Bo.P$(0);this.Bo.WX(50);this.Dp.Filter=1;this.Background.H(Xo);this.Background.Y(
false);this.MI.A1(0x14);this.MI.L(A.jb.AV);this.MI.Cx(0);this.OU.L(A.jb.CV);this.
OU.Cx(1);this.G$.H(Aan);this.J(this.Background,0);this.J(this.MI,0);this.J(this.
OU,0);this.J(this.Rg,0);this.J(this.G$,0);this.Bo.MS=[this,this.QK];this.Dp.BH=[
this,this.Ai2];this.MI.Ax(A.aaL(A.ach.N_));this.OU.Ax(A.aaL(A.ach.Av3));this.Rg.
Ax(A.aaL(A.ach.Av3));this.G$.S(A.aaL(A.fl.Ag));this.G$.AZ(A.aaL(A.fl.Ak));this.G$.
Co(A.aaL(A.fl.Bh));this.AD2=A.aaL(A.ach.N_);this.Init(aArg);},_Done:function(){this.
__proto__=C.Hk;this.Bo._Done();this.Dp._Done();this.Background._Done();this.MI._Done(
);this.OU._Done();this.Rg._Done();this.G$._Done();C.Hk._Done.call(this);},_ReInit:
function(){C.Hk._ReInit.call(this);this.Bo._ReInit();this.Dp._ReInit();this.Background.
_ReInit();this.MI._ReInit();this.OU._ReInit();this.Rg._ReInit();this.G$._ReInit(
);this.G$.S(A.aaL(A.fl.Ag));this.G$.AZ(A.aaL(A.fl.Ak));this.G$.Co(A.aaL(A.fl.Bh)
);},_Mark:function(D){var B;C.Hk._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.AD2)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.MI)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
OU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Rg)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.G$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemTopLevel"
};C.Ay={AxE:null,Background:null,Pd:null,AsA:0,Alh:10,AjP:100,AR:0,Ao_:true,Bl:function(
aSize){A.Core.P.Bl.call(this,aSize);this.Background.H([0,0,aSize[0],aSize[1]]);this.
Pd.H([].concat(2,this.Pd.M.slice(1,4)));this.Pd.H(A.abN(this.Pd.M,aSize[0]));},Aj:
function(Ae){var B;A.Core.P.Aj.call(this,Ae);var XR=this.Alh<this.AjP;var AJ7=(B=
this.M)[3]-B[1];var A3L=10;var AuM=AJ7;var A5p=0;if(10>AJ7)A3L=AJ7;if(this.Alh<this.
AjP)AuM=((AuM*this.Alh)/this.AjP)|0;if(AuM<A3L)AuM=A3L;if(this.Alh<this.AjP)A5p=((
this.Bmn()*(AJ7-AuM))/(this.AjP-this.Alh))|0;this.Pd.H(A.abP(this.Pd.M,A5p));this.
Pd.H([].concat(this.Pd.M.slice(0,3),A5p+AuM));this.Pd.Y(XR);this.Background.Y(XR
);if(!!this.AxE&&(this.Ao_!==XR))A.pe(this.AxE,this);this.Ao_=XR;},Bmn:function(
){var E=this.AsA;var HG=this.AjP-this.Alh;if((HG>0)&&(E>HG))E=HG;if(HG<=0)E=0;return E;
},MQ:function(E){if(E<0)E=0;if(this.AsA===E)return;this.AsA=E;this.An();},MR:function(
E){if(E<0)E=0;if(this.Alh===E)return;this.Alh=E;this.An();},MO:function(E){if(E<
0)E=0;if(this.AjP===E)return;this.AjP=E;this.An();},L:function(E){if(this.AR===E
)return;this.AR=E;this.Pd.L(E);},Bou:function(E){if(A.aa0(this.AxE,E))return;this.
AxE=E;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(
this.Background={I:this},0);A.acg.AL._Init.call(this.Pd={I:this},0);this.__proto__=
C.Ay;this.H(Aao);this.Aq(false);this.AR=A.jb.AV;this.Background.A1(0x0);this.Background.
H(U_);this.Background.L(A.jb.CV);this.Pd.A1(0x0);this.Pd.H(U_);this.Pd.L(A.jb.AV
);this.J(this.Background,0);this.J(this.Pd,0);},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Pd._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.Pd._ReInit(
);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AxE)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Pd)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::VertScrollbar"
};C.Ch={Hl:null,Z:null,Ay:null,Ap:null,A70:A.jV,Init:function(aArg){A.pe([this,this.
ABC],this);},DG:function(G){var B;C.AB.DG.call(this,G);this.An();if(!!this.AV&&((
this.AV.U&0x400)===0x400))this.Z.HL(this.AV,true,null,null);this.ABC(this);},Amf:
function(G){if(!!this.N.CE)A.pe(this.N.CE,this);},Ap1:function(G){if(!!this.N.Ce
)A.pe(this.N.Ce,this);},AA5:function(G){if(!!this.N.Cf)A.pe(this.N.Cf,this);},Fo:
function(G){var B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[
3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);A.pe([this,this.BCl],this);},ABC:function(G){
var B;var G2=(C.Cn.isPrototypeOf(B=this.AV)?B:null);this.N.HA(A.jV);this.N.C5(A.
aaL(A.ach.YO));this.N.CE=[this,this.Ey];if(!!G2&&!!G2.AmE){this.N.E8(A.jV);this.
N.JI.C0(255);this.N.Ar7(G2.Aq9);this.N.Cu(G2.Av0);this.N.Cf=G2.AmE;}else{this.N.
E8(A.jV);this.N.Cu(null);this.N.Cf=null;}if(!!G2&&!!G2.AgL){this.N.CT(G2.Ax_);this.
N.GZ.C0(G2.AxF);this.N.AnN(G2.Am8);this.N.C6(G2.Arp);this.N.Ce=G2.AgL;}else{this.
N.CT(A.jV);this.N.C6(null);this.N.Ce=null;}},Jk:function(E){if(this.A70===E)return;
this.A70=E;this.Hl.R(E);},Ey:function(G){A._GetAutoObject(C.A7).FD();},BCl:function(
G){var B;var BBg=this.Ay.Background.Ft();var Be3=(BBg?this.M[2]-((B=this.Ay.M)[2
]-B[0]):this.M[2]);var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var Ajq=X;
X=X.Ai;if(((Ajq.U&0x400)===0x400)){if(!!(A.Core.Akr.isPrototypeOf(Ajq)?Ajq:null)
){var Be9=(A.Core.Akr.isPrototypeOf(Ajq)?Ajq:null);Be9.DE([Be3,Be9.EG[1]]);}else
if(!!(A.Core.Ew.isPrototypeOf(Ajq)?Ajq:null)){var Bg3=(A.Core.Ew.isPrototypeOf(Ajq
)?Ajq:null);Bg3.H(A.abN(Bg3.M,Be3));}}}},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.CG._Init.call(this.Hl={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0
);C.Ay._Init.call(this.Ay={I:this},0);A.acg.Ap._Init.call(this.Ap={I:this},0);this.
__proto__=C.Ch;this.N.Y(true);this.Hl.H(Xp);this.Hl.Aq(false);this.Hl.R(A.aaR(A.
acf.Settings));this.Hl.L(A.jb.Text);this.Z.H(Fi);this.Z.J5(1);this.Ay.H(Iz);this.
Ap.H(Pl);this.Ap.L(A.jb.Text);this.J(this.Hl,0);this.J(this.Z,0);this.J(this.Ay,
0);this.J(this.Ap,0);this.Hl.S(A.aaL(A.fl.Kw));this.Hl.AZ(A.aaL(A.fl.HM));this.Z.
Eq=[this,this.Fo];this.Ap.Ax(A.aaL(A.ach.ADJ));this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Hl._Done();this.Z._Done();this.Ay._Done();this.Ap._Done(
);C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Hl._ReInit(
);this.Z._ReInit();this.Ay._ReInit();this.Ap._ReInit();this.Hl.R(A.aaR(A.acf.Settings
));this.Hl.S(A.aaL(A.fl.Kw));this.Hl.AZ(A.aaL(A.fl.HM));},_Mark:function(D){var B;
C.AB._Mark.call(this,D);if((B=this.Hl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsScreen"
};C.Arh={Timer:null,Text:null,Init:function(aArg){var B;A.zX([this,this.BhZ],[B=
A._GetAutoObject(A.Device.Helper),B.Vf,B.Vi],0);},Dh:function(E){C.BS.Dh.call(this
,E);this.Text.L(E);},BhZ:function(G){this.Text.R(A._GetAutoObject(A.acj.KX).BjZ(
A._GetAutoObject(A.Device.Helper).Dt()));},_Init:function(aArg){C.BS._Init.call(
this,aArg);A.Core.Timer._Init.call(this.Timer={I:this},0);A.acg.Text._Init.call(
this.Text={I:this},0);this.__proto__=C.Arh;this.Timer.WX(1);this.Timer.Aq(true);
this.Text.H(Aap);this.Text.R(A.jV);this.J(this.Text,0);this.Timer.MS=[this,this.
BhZ];this.Text.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.BS;this.Timer._Done();this.Text._Done();C.BS._Done.call(this);},_ReInit:function(
){C.BS._ReInit.call(this);this.Timer._ReInit();this.Text._ReInit();this.Text.S(A.
aaL(A.fl.Ag));},_Mark:function(D){var B;C.BS._Mark.call(this,D);if((B=this.Timer
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderTime"};C.BS={K3:0xFFFFFFFF,L6:0,Dh:function(E){if(
this.K3===E)return;this.K3=E;},WW:function(E){if(this.L6===E)return;this.L6=E;},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=C.BS;this.H(Or
);},_className:"Application::HeaderContent"};C.N={Wb:null,Wc:null,Wd:null,Ahf:null
,Ahg:null,Ahh:null,CE:null,Cf:null,Ce:null,Background:null,N0:null,Jo:null,JI:null
,GZ:null,PT:null,IX:null,Ln:null,Ud:null,Ue:null,Aod:A.jV,Aoe:A.jV,Aof:A.jV,Arq:
0,Arr:0,Ars:0,Ahz:0,ZS:false,W3:false,AsG:false,AsU:false,AsT:false,Init:function(
aArg){},Aj:function(Ae){if(!!this.Wb)this.Jo.S(this.Wb);if(!!this.Wc)this.JI.S(this.
Wc);if(!!this.Wd)this.GZ.S(this.Wd);switch(this.Ahz){case 0:{this.N0.Y(false);this.
Jo.L(A.jb.Bm);this.JI.L(A.jb.Bm);this.GZ.L(A.jb.Bm);this.PT.L(A.jb.Bm);this.IX.L(
A.jb.Bm);this.Ln.L(A.jb.Bm);}break;case 1:{if(!this.Ahf)this.N0.H(A.aaT(this.Jo.
AS8(),RB));else this.N0.H(this.PT.De());this.N0.Y(true);this.Jo.L(A.jb.Text);this.
JI.L(A.jb.Bm);this.GZ.L(A.jb.Bm);this.PT.L(A.jb.Text);this.IX.L(A.jb.Bm);this.Ln.
L(A.jb.Bm);}break;case 3:{if(!this.Ahh)this.N0.H(A.aaT(this.GZ.AS8(),RB));else this.
N0.H(this.Ln.De());this.N0.Y(true);this.Jo.L(A.jb.Bm);this.JI.L(A.jb.Bm);this.GZ.
L(A.jb.Text);this.PT.L(A.jb.Bm);this.IX.L(A.jb.Bm);this.Ln.L(A.jb.Text);}break;case
2:{if(!this.Ahg)this.N0.H(A.aaT(this.JI.AS8(),RB));else this.N0.H(this.IX.De());
this.N0.Y(true);this.Jo.L(A.jb.Bm);this.JI.L(A.jb.Text);this.GZ.L(A.jb.Bm);this.
PT.L(A.jb.Bm);this.IX.L(A.jb.Text);this.Ln.L(A.jb.Bm);}break;default:{this.N0.Y(
false);A.ab5("%s",Xq);}}if(!!this.PT.Al){this.PT.Y(true);this.Jo.Y(false);}else{
this.PT.Y(false);this.Jo.Y(true);}if(this.Aoe.length<=0){this.IX.Y(true);this.JI.
Y(false);}else{this.IX.Y(false);this.JI.Y(true);}if(!!this.Ln.Al){this.Ln.Y(true
);this.GZ.Y(false);}else{this.Ln.Y(false);this.GZ.Y(true);}},HA:function(E){if(this.
Aod===E)return;this.Aod=E;this.Jo.R(E);this.An();},E8:function(E){if(this.Aoe===
E)return;this.Aoe=E;this.JI.R(E);this.An();},CT:function(E){if(this.Aof===E)return;
this.Aof=E;this.GZ.R(E);this.An();},AFN:function(E){if(this.Ahz===E)return;this.
Ahz=E;this.An();},AFE:function(E){if(this.Wb===E)return;this.Wb=E;this.Jo.S(E);this.
An();},Ar7:function(E){if(this.Wc===E)return;this.Wc=E;this.JI.S(E);this.An();},
AnN:function(E){if(this.Wd===E)return;this.Wd=E;this.GZ.S(E);this.An();},A4B:function(
G){this.An();},C5:function(E){if(this.Ahf===E)return;this.Ahf=E;this.PT.Ax(E);this.
An();},Cu:function(E){if(this.Ahg===E)return;this.Ahg=E;this.IX.Ax(E);this.An();
},C6:function(E){if(this.Ahh===E)return;this.Ahh=E;this.Ln.Ax(E);this.An();},O5:
function(E){if(this.AsT===E)return;this.AsT=E;this.Ud.Y(E);if(E)this.Jo.H([].concat(
this.Ud.M[2],this.Jo.M.slice(1,4)));else this.Jo.H([].concat(0,this.Jo.M.slice(1
,4)));this.An();},O6:function(E){if(this.AsU===E)return;this.AsU=E;this.Ue.Y(E);
if(E)this.GZ.H(A.abN(this.GZ.M,this.Ue.M[0]));else this.GZ.H(A.abN(this.GZ.M,this.
M[2]));this.An();},BnT:function(E){if(this.Arq===E)return;this.Arq=E;this.PT.Cx(
E);this.An();},ATW:function(E){if(this.Arr===E)return;this.Arr=E;this.IX.Cx(E);this.
An();},A_9:function(E){if(this.Ars===E)return;this.Ars=E;this.Ln.Cx(E);this.An();
},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={
I:this},0);A.acg.AL._Init.call(this.N0={I:this},0);C.CG._Init.call(this.Jo={I:this
},0);C.CG._Init.call(this.JI={I:this},0);C.CG._Init.call(this.GZ={I:this},0);A.acg.
Ap._Init.call(this.PT={I:this},0);A.acg.Ap._Init.call(this.IX={I:this},0);A.acg.
Ap._Init.call(this.Ln={I:this},0);A.acg.Ap._Init.call(this.Ud={I:this},0);A.acg.
Ap._Init.call(this.Ue={I:this},0);this.__proto__=C.N;this.H(BC);this.Background.
A1(0x3F);this.Background.H(BC);this.Background.L(A.jb.Aeq);this.N0.H(Xr);this.N0.
L(A.jb.CV);this.N0.Y(false);this.Jo.A1(0x14);this.Jo.H(U$);this.Jo.A6(0x12);this.
JI.A1(0x14);this.JI.H(Xs);this.JI.A6(0x12);this.GZ.H(Aaq);this.PT.H(Xt);this.IX.
H(Xu);this.Ln.H(RC);this.Ln.Y(false);this.Ud.H(To);this.Ud.Y(false);this.Ue.H(Tp
);this.Ue.Y(false);this.J(this.Background,0);this.J(this.N0,0);this.J(this.Jo,0);
this.J(this.JI,0);this.J(this.GZ,0);this.J(this.PT,0);this.J(this.IX,0);this.J(this.
Ln,0);this.J(this.Ud,0);this.J(this.Ue,0);this.Jo.S(A.aaL(A.fl.Ak));this.Jo.AZ(A.
aaL(A.fl.Bh));this.Jo.Rk([this,this.A4B]);this.JI.S(A.aaL(A.fl.Ak));this.JI.AZ(A.
aaL(A.fl.Bh));this.JI.Rk([this,this.A4B]);this.GZ.S(A.aaL(A.fl.Ak));this.GZ.AZ(A.
aaL(A.fl.Bh));this.GZ.Rk([this,this.A4B]);this.Wb=A.aaL(A.fl.Ak);this.Wc=A.aaL(A.
fl.Ak);this.Wd=A.aaL(A.fl.Ak);this.PT.Ax(null);this.IX.Ax(null);this.Ln.Ax(null);
this.Ud.Ax(A.aaL(A.ach.ANk));this.Ue.Ax(A.aaL(A.ach.AjE));this.Init(aArg);},_Done:
function(){this.__proto__=A.Core.P;this.Background._Done();this.N0._Done();this.
Jo._Done();this.JI._Done();this.GZ._Done();this.PT._Done();this.IX._Done();this.
Ln._Done();this.Ud._Done();this.Ue._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Background._ReInit();this.N0._ReInit();this.Jo.
_ReInit();this.JI._ReInit();this.GZ._ReInit();this.PT._ReInit();this.IX._ReInit(
);this.Ln._ReInit();this.Ud._ReInit();this.Ue._ReInit();this.Jo.S(A.aaL(A.fl.Ak)
);this.Jo.AZ(A.aaL(A.fl.Bh));this.JI.S(A.aaL(A.fl.Ak));this.JI.AZ(A.aaL(A.fl.Bh)
);this.GZ.S(A.aaL(A.fl.Ak));this.GZ.AZ(A.aaL(A.fl.Bh));this.AFE(A.aaL(A.fl.Ak));
this.Ar7(A.aaL(A.fl.Ak));this.AnN(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Wb)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Wc)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wd)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ahf)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahg)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ahh)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.CE)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cf)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ce)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N0)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Jo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JI).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.GZ)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.PT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IX)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ln)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ud)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ue)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Footer"
};C.ADN={Init:function(aArg){var B;A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.
Helper),B.ArU,B.AkP],0);A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.Helper)
,B.A96,B.AF$],0);A.pe([this,this.NH],this);},DY:function(G){if(!!A._GetAutoObject(
A.Device.Helper).AhT)this.Acl(A._GetAutoObject(A.Device.Helper).AhT.APs());else this.
Acl(-1);if(!!A._GetAutoObject(A.Device.Helper).W5)this.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).Aoi(A._GetAutoObject(A.Device.Helper).W5.Id));else this.OnSetAnimalId(-
1);},_Init:function(aArg){C.Anc._Init.call(this,aArg);this.__proto__=C.ADN;this.
Init(aArg);},_className:"Application::HeaderScannedIds"};C.AHl={EA:null,Em:null,
Ga:null,Yd:null,TT:null,IQ:null,IR:null,Init:function(aArg){},W2:function(G){var
B;C.DS.W2.call(this,G);var ALn=this.AzO(A._GetAutoObject(A.Device.Helper).UU.Get(
A._GetAutoObject(A.Device.Helper).W.AnimalType));var AMb=this.AzO(A._GetAutoObject(
A.Device.Helper).UV.Get(A._GetAutoObject(A.Device.Helper).W.AnimalType));var BA7=
this.AzO(A._GetAutoObject(A.Device.Device).AcZ);this.EA.H(A.abP(this.EA.M,0));this.
EA.H([].concat(this.EA.M.slice(0,3),((B=this.M)[3]-B[1])-ALn));this.IR.H(A.abO(this.
IR.M,this.EA.M[3]-((((B=this.IR.M)[3]-B[1])/2)|0)));this.Em.H(A.abP(this.Em.M,this.
EA.M[3]));this.Em.H([].concat(this.Em.M.slice(0,3),((B=this.M)[3]-B[1])-AMb));this.
IQ.H(A.abO(this.IQ.M,(this.Em.M[3]-((((B=this.IQ.M)[3]-B[1])/2)|0))+2));this.Ga.
H(A.abP(this.Ga.M,this.Em.M[3]));this.Ga.H([].concat(this.Ga.M.slice(0,3),((B=this.
M)[3]-B[1])-BA7));this.TT.H(A.abO(this.TT.M,this.Ga.M[3]-((((B=this.TT.M)[3]-B[1
])/2)|0)));this.Yd.H(A.abP(this.Yd.M,this.Ga.M[3]));this.Yd.H([].concat(this.Yd.
M.slice(0,3),(B=this.M)[3]-B[1]));},AKi:function(Ao6){return A._GetAutoObject(A.
Device.Converter).Alc(Ao6);},AKS:function(){return A._GetAutoObject(A.acj.Temperature
).Al0();},_Init:function(aArg){C.DS._Init.call(this,aArg);A.acg.AL._Init.call(this.
EA={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.acg.AL._Init.call(this.
Ga={I:this},0);A.acg.AL._Init.call(this.Yd={I:this},0);A.acg.AL._Init.call(this.
TT={I:this},0);A.acg.AL._Init.call(this.IQ={I:this},0);A.acg.AL._Init.call(this.
IR={I:this},0);this.__proto__=C.AHl;this.EA.A1(0xD);this.EA.H(Aar);this.EA.L(A.jb.
Gn);this.Em.A1(0xD);this.Em.H(Tq);this.Em.L(A.jb.Ib);this.Ga.A1(0xD);this.Ga.H(Aas
);this.Ga.L(A.jb.E5);this.Yd.A1(0xD);this.Yd.H(AfS);this.Yd.L(A.jb.AfL);this.TT.
A1(0xD);this.TT.H(Aat);this.TT.AwP(A.jb.AfL);this.TT.AwQ(A.jb.AfL);this.TT.AwS(A.
jb.E5);this.TT.AwR(A.jb.E5);this.IQ.A1(0xD);this.IQ.H(Xv);this.IQ.AwP(A.jb.E5);this.
IQ.AwQ(A.jb.E5);this.IQ.AwS(A.jb.Ib);this.IQ.AwR(A.jb.Ib);this.IR.A1(0xD);this.IR.
H(Qr);this.IR.AwP(A.jb.Ib);this.IR.AwQ(A.jb.Ib);this.IR.AwS(A.jb.Gn);this.IR.AwR(
A.jb.Gn);this.J(this.EA,-1);this.J(this.Em,-1);this.J(this.Ga,-1);this.J(this.Yd
,-1);this.J(this.TT,-1);this.J(this.IQ,-1);this.J(this.IR,-1);this.Init(aArg);},
_Done:function(){this.__proto__=C.DS;this.EA._Done();this.Em._Done();this.Ga._Done(
);this.Yd._Done();this.TT._Done();this.IQ._Done();this.IR._Done();C.DS._Done.call(
this);},_ReInit:function(){C.DS._ReInit.call(this);this.EA._ReInit();this.Em._ReInit(
);this.Ga._ReInit();this.Yd._ReInit();this.TT._ReInit();this.IQ._ReInit();this.IR.
_ReInit();},_Mark:function(D){var B;C.DS._Mark.call(this,D);if((B=this.EA)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ga)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yd)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.TT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IQ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.IR)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureGraph"
};C.Cn={AvH:null,Am8:null,AQV:null,Arp:null,Aq9:null,Av0:null,AQ:null,AgL:null,AmE:
null,N:null,Bo:null,Q8:null,Ax_:A.jV,AVD:false,AG$:false,Apw:false,AxF:255,LW:false
,KS:false,QL:false,Aj:function(Ae){var B;C.Pa.Aj.call(this,Ae);var Hg=((Ae&0x10)===
0x10);var Fz=((Ae&0x20)===0x20);var IL=((Ae&0x40)===0x40);var GH=this.Bo.Bw;var FX=
A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hg){this.Background.
L(A.jb.CV);this.V.L(A.jb.CM);}else if(GH){this.Background.L(A.jb.AV);this.V.L(A.
jb.Bm);}else if(IL){this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else if(Fz){this.
Background.L(A.jb.Ang);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1
);}this.LW=Hg;this.KS=Fz;this.QL=GH;this.Apw=IL;},QK:function(G){this.An();A.pe(
this.AQ,this);},BxW:function(s){this.QK(s);},H1:function(G){if(this.Q8.AcC)return;
this.An();if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);
},Alx:function(s){this.H1(s);},Aci:function(E){if(A.aa0(this.AgL,E))return;this.
AgL=E;},A$C:function(E){if(this.Ax_===E)return;this.Ax_=E;},ZI:function(E){if(this.
AvH===E)return;this.AvH=E;},ZJ:function(E){if(this.Am8===E)return;this.Am8=E;},A$i:
function(E){if(this.AxF===E)return;this.AxF=E;},FU:function(E){if(A.aaZ(this.N,E
))return;this.N=E;},T:function(E){if(this.DM===E)return;this.DM=E;this.ALV();},A3_:
function(G){},BHS:function(s){this.A3_(s);},AkL:function(E){if(this.Arp===E)return;
this.Arp=E;},Ly:function(E){if(A.aa0(this.AmE,E))return;this.AmE=E;},BnM:function(
E){if(this.Aq9===E)return;this.Aq9=E;},KD:function(E){if(this.Av0===E)return;this.
Av0=E;},ZN:function(E){if(this.AG$===E)return;this.AG$=E;this.ALV();},ALV:function(
){var B;var Nd=this.DM;if(this.AG$)Nd=Nd+A.aaR(A.acf.Colon);if(this.AVD)Nd=Nd+Aau;
this.V.R(Nd);},AUi:function(E){if(this.AVD===E)return;this.AVD=E;this.ALV();},_Init:
function(aArg){C.Pa._Init.call(this,aArg);A.Core.Timer._Init.call(this.Bo={I:this
},0);A.Core.BG._Init.call(this.Q8={I:this},0);this.__proto__=C.Cn;this.Bo.P$(0);
this.Bo.WX(50);this.Bo.Aq(false);this.Q8.Filter=1;this.Bo.MS=[this,this.BxW];this.
Q8.BH=[this,this.Alx];this.AvH=A.aaL(A.fl.Ak);this.Am8=A.aaL(A.fl.Ak);this.AQV=A.
aaL(A.ach.E6);this.Aq9=A.aaL(A.fl.Ak);},_Done:function(){this.__proto__=C.Pa;this.
Bo._Done();this.Q8._Done();C.Pa._Done.call(this);},_ReInit:function(){C.Pa._ReInit.
call(this);this.Bo._ReInit();this.Q8._ReInit();this.ZI(A.aaL(A.fl.Ak));this.ZJ(A.
aaL(A.fl.Ak));this.BnM(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Pa._Mark.call(
this,D);if((B=this.AvH)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Am8)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AQV)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Arp)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aq9)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.Av0)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AgL)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.AmE)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.N)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Q8)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItem"
};C.Dv={Q:null,Anq:null,Ans:null,Hz:null,H9:null,AM:0,Gt:0,Gg:100,FM:0,Init:function(
aArg){},H1:function(G){this.FM=1;C.Ej.H1.call(this,G);},Bl:function(aSize){C.Ej.
Bl.call(this,aSize);this.Hz.H([0,aSize[1]-40,40,aSize[1]]);this.H9.H([].concat(A.
abe(aSize,Ah8),aSize));},Aj:function(Ae){var B;C.Ej.Aj.call(this,Ae);var Fz=((Ae&
0x20)===0x20);var GH=this.Bo.Bw;this.Hz.L(this.V.AR);this.H9.L(this.V.AR);this.Hz.
Y((Fz||GH)&&(this.AM>this.Gt));this.H9.Y((Fz||GH)&&(this.AM<this.Gg));if(this.FM===
6)this.Hz.L(A.jb.E5);if(this.FM===7)this.H9.L(A.jb.E5);},Bga:function(G){this.FM=
6;this.An();if(this.Bo.Bw){A.pe([this,this.Aze],this);this.Bo.Aq(false);}this.Bo.
Aq(true);},QK:function(G){if(this.FM===6)A.pe([this,this.Aze],this);if(this.FM===
7)A.pe([this,this.Azf],this);if(this.FM===1)A.pe(this.AQ,this);this.FM=0;this.An(
);},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},Adb:function(
s){this.C7(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,
this.Adb],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Adb],E,0);if(!!E)A.pe([this,
this.Adb],this);},Bgb:function(G){this.FM=7;this.An();if(this.Bo.Bw){A.pe([this,
this.Azf],this);this.Bo.Aq(false);}this.Bo.Aq(true);},Kk:function(G){this.FM=0;}
,Azf:function(s){this.Kk(s);},Kf:function(G){this.FM=0;},Aze:function(s){this.Kf(
s);},By:function(E){if(E<this.Gt)E=this.Gt;if(E>this.Gg)E=this.Gg;if(this.AM===E
)return;this.AM=E;this.An();},Bca:function(Ar){this.By(Ar);},Gh:function(E){if(this.
Gt===E)return;this.Gt=E;this.An();},EY:function(E){if(this.Gg===E)return;this.Gg=
E;this.An();},Uy:function(){return this.AM;},_Init:function(aArg){C.Ej._Init.call(
this,aArg);A.Core.BG._Init.call(this.Anq={I:this},0);A.Core.BG._Init.call(this.Ans={
I:this},0);A.acg.Ap._Init.call(this.Hz={I:this},0);A.acg.Ap._Init.call(this.H9={
I:this},0);this.__proto__=C.Dv;this.H(KL);this.Anq.Filter=6;this.Ans.Filter=7;this.
Background.H(KL);this.V.H(Ac5);this.V.R(LL);this.Hz.H(Ah9);this.H9.H(Aos);this.H9.
Cx(1);this.J(this.Hz,0);this.J(this.H9,0);this.Anq.BH=[this,this.Bga];this.Anq.D3=[
this,this.Bga];this.Ans.BH=[this,this.Bgb];this.Ans.D3=[this,this.Bgb];this.V.S(
A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(null);this.Hz.Ax(A.aaL(A.ach.
AjF));this.H9.Ax(A.aaL(A.ach.AjF));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ej;this.Anq._Done();this.Ans._Done();this.Hz._Done();this.H9._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.Anq._ReInit();this.
Ans._ReInit();this.Hz._ReInit();this.H9._ReInit();this.V.S(A.aaL(A.fl.Ag));this.
V.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Anq)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Ans)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hz)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.H9)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemBase"
};C.AC={Q:0,Dx:function(){return-1;},C9:function(aIndex){return-1;},Ge:function(
aIndex){return A.jV;},D0:function(A8){return-1;},H8:function(){return-1;},Au:function(
E){this.Q=E;},Cd:function(Ar){this.Au(Ar);},ADq:function(aIndex){return null;},ADs:
function(aIndex){return 0;},Cb:function(){return this.Q;},_Init:function(aArg){this.
__proto__=C.AC;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Application::Selection"};C.Ix={Ax1:null
,BX:null,AHz:A.jV,AWh:A.jV,Akd:1,Init:function(aArg){},Aj:function(Ae){var B;var
F;C.Dv.Aj.call(this,Ae);if(!this.Ax1){this.BX.L(this.V.AR);if(!!this.Q){if((F=this.
Q,F[1].call(F[0]))===1)this.BX.R(((F=this.Q,F[1].call(F[0])).toFixed()+CK)+this.
AWh);else this.BX.R(((F=this.Q,F[1].call(F[0])).toFixed()+CK)+this.AHz);}}else(B=
this.Ax1)?B[1].call(B[0],this):null;},Kk:function(G){var F;var BQ=this.AM;C.Dv.Kk.
call(this,G);this.By(this.AM+this.Akd);if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[
2].call(F[0],this.AM));A.abo(this.Q,0);}},Kf:function(G){var F;var BQ=this.AM;C.
Dv.Kf.call(this,G);this.By(this.AM-this.Akd);if(this.AM!==BQ){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},I1:function(E){if(this.AHz===E)return;
this.AHz=E;this.An();},Jl:function(E){if(this.AWh===E)return;this.AWh=E;this.An(
);},ATX:function(E){if(this.Akd===E)return;this.Akd=E;},A$z:function(E){if(A.aa0(
this.Ax1,E))return;this.Ax1=E;},_Init:function(aArg){C.Dv._Init.call(this,aArg);
C.CG._Init.call(this.BX={I:this},0);this.__proto__=C.Ix;this.H(KL);this.BX.H(NG);
this.J(this.BX,-1);this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));this.Init(
aArg);},_Done:function(){this.__proto__=C.Dv;this.BX._Done();C.Dv._Done.call(this
);},_ReInit:function(){C.Dv._ReInit.call(this);this.BX._ReInit();this.BX.S(A.aaL(
A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Dv._Mark.call(this
,D);if((B=this.Ax1)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemValue"};C.BW={AC:
null,DC:null,HQ:null,CS:function(){this.Aj(this.U);},Init:function(aArg){},Bl:function(
aSize){var B;C.Dv.Bl.call(this,aSize);this.DC.H([this.Hz.M[2]-10,this.Hz.M[1],this.
H9.M[0]+10,this.Hz.M[3]]);this.DC.AFO((B=this.DC.M)[2]-B[0]);this.DC.HL(this.DC.
Gw,true,null,null);},Aj:function(Ae){var B;C.Dv.Aj.call(this,Ae);var Fz=((Ae&0x20
)===0x20);var GH=this.Bo.Bw;this.DC.AbY(0,this.DC.A0-1);this.Hz.Y(Fz||GH);this.H9.
Y(Fz||GH);},C7:function(G){var F;if(!!this.Q&&!!this.AC)this.By(this.AC.D0((F=this.
Q,F[1].call(F[0]))));},Kk:function(G){var F;var BQ=this.AM;C.Dv.Kk.call(this,G);
this.By(this.AM+1);if(this.AM!==BQ){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[
0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},Kf:function(G){var F;var BQ=this.AM;
C.Dv.Kf.call(this,G);this.By(this.AM-1);if(this.AM!==BQ){if(!!this.Q&&!!this.AC)(
F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(E){
var QQ=0;if(E<this.Gt){E=this.Gg;QQ=-this.DC.Wt*this.DC.A0;}if(E>this.Gg){E=this.
Gt;QQ=this.DC.Wt;}C.Dv.By.call(this,E);if(!!QQ)this.DC.Gi(QQ);this.DC.GX(this.AM
);if(this.DC.BkU())this.DC.Bqo(false,false);this.DC.HL(this.DC.Gw,true,this.HQ,null
);},Ho:function(G){var B;var Gk=this.DC.G8;var CA=(C.CG.isPrototypeOf(B=this.DC.
Ck)?B:null);if(!CA)return;CA.S(this.V.B_);CA.Axo(19);CA.AZ(this.V.Am7);CA.BoE(19
);CA.Co(this.V.Aq8);CA.BoF(19);CA.L(this.V.AR);if(!!this.AC)CA.R(this.AC.Ge(Gk));
else CA.R(Xw);CA.H(A.abK(CA.M,[this.DC.Wt,(B=this.DC.M)[3]-B[1]]));},Bxx:function(
s){this.Ho(s);},CI:function(E){if(this.AC===E)return;this.AC=E;if(!!this.AC){this.
Gh(0);this.EY(this.AC.Dx()-1);this.DC.JG(this.AC.Dx());this.DC.AbY(0,this.DC.A0-
1);}},_Init:function(aArg){C.Dv._Init.call(this,aArg);A.Core.DC._Init.call(this.
DC={I:this},0);A.acl.Gp._Init.call(this.HQ={I:this},0);this.__proto__=C.BW;this.
H(KL);this.DC.Oe(C.CG);this.HQ.WZ(23);this.HQ.HR(1);this.HQ.Fu(200);this.J(this.
DC,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.DC.Ho=[this,this.Bxx
];this.Init(aArg);},_Done:function(){this.__proto__=C.Dv;this.DC._Done();this.HQ.
_Done();C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.
DC._ReInit();this.HQ._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak)
);this.CS();},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.AC)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.DC)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HQ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroup"
};C.S9={FQ:null,OX:null,Dn:null,Aw:null,JE:null,HP:null,PM:null,V$:null,Rf:null,
YB:null,Qm:null,GB:null,GA:null,Gb:0,A_:0,AsE:false,BkQ:false,Init:function(aArg
){},Aj:function(Ae){C.Dv.Aj.call(this,Ae);this.Hz.Y(false);this.H9.Y(false);var Auf=
A.jV;if(!!this.Dn){this.PM.R(this.Aw.Format(Alm));this.Rf.R(this.Aw.Format(Ac6));
this.Qm.R(this.Aw.Format(Ah_));}if(this.A_===1){this.HP.Y(true);this.HP.H(this.PM.
M);this.HP.L(this.V.AR);this.PM.L(this.Background.AR);this.Rf.L(this.V.AR);this.
Qm.L(this.V.AR);Auf=A.aaR(A.acf.A6V);}else if(this.A_===2){this.HP.Y(true);this.
HP.H(this.Rf.M);this.HP.L(this.V.AR);this.PM.L(this.V.AR);this.Rf.L(this.Background.
AR);this.Qm.L(this.V.AR);Auf=A.aaR(A.acf.Hm);}else if(this.A_===3){this.HP.Y(true
);this.HP.H(this.Qm.M);this.HP.L(this.V.AR);this.PM.L(this.V.AR);this.Rf.L(this.
V.AR);this.Qm.L(this.Background.AR);Auf=A.aaR(A.acf.Year);}else{this.HP.Y(false);
this.PM.L(this.V.AR);this.YB.L(this.V.AR);this.Rf.L(this.V.AR);this.V$.L(this.V.
AR);this.Qm.L(this.V.AR);}if(Auf.length>0){if(this.AG$)this.V.R((((this.DM+Aav)+
Auf)+String.fromCharCode(0x29))+A.aaR(A.acf.Colon));else this.V.R(((this.DM+Aav)+
Auf)+String.fromCharCode(0x29));}else this.ALV();},QK:function(G){if(this.FM===1
)A.pe([this,this.Vr],this);else if(this.FM===4)A.pe([this,this.AiR],this);else if(
this.FM===5)A.pe([this,this.AiD],this);C.Dv.QK.call(this,G);},Kk:function(G){switch(
this.A_){case 0:C.Dv.Kk.call(this,G);break;case 3:break;default:this.AdM(this);}
},Kf:function(G){switch(this.A_){case 0:C.Dv.Kf.call(this,G);break;default:this.
AiC(this);}},AdO:function(G){var F;if(!!this.Dn)this.UD((F=this.Dn,F[1].call(F[0
])));},Aco:function(E){if(A.aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdO
],this.Dn,0);this.Dn=E;if(!!E)A.zX([this,this.AdO],E,0);if(!!E)A.pe([this,this.AdO
],this);},UD:function(E){if(this.Gb===E)return;this.Gb=E;this.Aw.Initialize(this.
Gb);this.An();},AdM:function(G){this.FM=1;this.An();if(this.Bo.Bw){A.pe([this,this.
Vr],this);this.Bo.Aq(false);}this.Bo.Aq(true);},BcJ:function(s){this.AdM(s);},Vr:
function(G){this.Ez(this.A_+1);},Amh:function(G){this.FM=4;this.An();if(this.Bo.
Bw){A.pe([this,this.AiR],this);this.Bo.Aq(false);}this.Bo.Aq(true);},Amg:function(
G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.AiD],this);this.Bo.Aq(false
);}this.Bo.Aq(true);},AiR:function(G){var B;var F;var BQ=this.Gb;switch(this.A_){
case 1:{if(this.AsE){var ABL=A._NewObject(A.Core.Aog,0);ABL.Kt=1;if(this.Aw.J(ABL
).J4()>A._GetAutoObject(A.Device.Helper).Dt())return;}if(this.Aw.GO<this.Aw.ZC()
)this.Aw.LA(this.Aw.GO+1);}break;case 2:{if(this.AsE){var ABL=A._NewObject(A.Core.
Aog,0);ABL.Kt=this.Aw.ZC();if(this.Aw.J(ABL).J4()>A._GetAutoObject(A.Device.Helper
).Dt())return;}this.Aw.UH(this.Aw.Hm+1);if(this.Aw.ZC()<this.Aw.GO)this.Aw.LA(this.
Aw.ZC());}break;case 3:{if(this.AsE){var A2w=A._NewObject(A.Core.Bq,0);A2w.Initialize(
this.Aw.J4());A2w.Year+=1;if(A2w.J4()>A._GetAutoObject(A.Device.Helper).Dt())return;
}if(this.Aw.Year>=2100)return;this.Aw.Year=this.Aw.Year+1;}break;default:;}this.
UD(((B=(this.Aw.J4()|0))<0)?B+0x100000000:B);if(this.Gb!==BQ){if(!!this.Dn)(F=this.
Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},AiD:function(G){var B;var F;var BQ=
this.Gb;if(this.A_===1)this.Aw.LA(this.Aw.GO-1);if(this.A_===2){this.Aw.UH(this.
Aw.Hm-1);if(this.Aw.ZC()<this.Aw.GO)this.Aw.LA(this.Aw.ZC());}if(this.A_===3){if(
this.Aw.Year<=2000)return;this.Aw.Year=this.Aw.Year-1;}this.UD(((B=(this.Aw.J4()|
0))<0)?B+0x100000000:B);if(this.Gb!==BQ){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],
this.Gb));A.abo(this.Dn,0);}},DL:function(G){var F;if(!this.N)return;switch(this.
A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[
0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[
0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=
null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeR));(F=this.N,F[1].call(F[0])).
CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vr];}break;case 2:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N
,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Ane
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiC];(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeR));(F=this.N,F[1].call(F[0])).
CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vr];}break;case 3:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N
,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Ane
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiC];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Ak2((F=this.N,F[1].call(F[
0])));}},AF9:function(E){if(this.AsE===E)return;this.AsE=E;},F0:function(G){this.
Ez(1);},Hf:function(G){this.Ez(0);},Ez:function(EP){var F;var AAT=this.A_;if(!this.
A_){this.FQ.AjM((F=this.N,F[1].call(F[0])));if((EP===1)&&!this.Gb){var BQ=this.Gb;
this.UD(A._GetAutoObject(A.Device.Helper).Dt());if(this.Gb!==BQ){if(!!this.Dn)(F=
this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}}}this.A_=EP;this.BkQ=true;if((
this.A_<0)||(this.A_>3))this.A_=0;this.DL(this);this.GB.Bw=!!this.A_;this.GA.Bw=
!!this.A_;if((!!AAT&&!this.A_)&&!!this.OX)A.pe(this.OX,this);this.An();},AiC:function(
G){if(this.A_>1)this.Ez(this.A_-1);},_Init:function(aArg){C.Dv._Init.call(this,aArg
);A.Core.Bq._Init.call(this.Aw={I:this},0);A.Core.BG._Init.call(this.JE={I:this}
,0);A.acg.AL._Init.call(this.HP={I:this},0);A.acg.Text._Init.call(this.PM={I:this
},0);A.acg.Text._Init.call(this.V$={I:this},0);A.acg.Text._Init.call(this.Rf={I:
this},0);A.acg.Text._Init.call(this.YB={I:this},0);A.acg.Text._Init.call(this.Qm={
I:this},0);A.Core.BG._Init.call(this.GB={I:this},0);A.Core.BG._Init.call(this.GA={
I:this},0);this.__proto__=C.S9;this.H(Va);this.V.R(Aot);this.Hz.Y(false);this.H9.
Y(false);this.JE.Filter=1;this.HP.H(Aou);this.HP.L(0x55FFFFFF);this.PM.H(Aov);this.
PM.Jj(true);this.PM.A6(0x14);this.V$.H(Aow);this.V$.Jj(true);this.V$.A6(0x14);this.
V$.R(AfT);this.Rf.H(Atd);this.Rf.Jj(true);this.YB.H(Ayq);this.YB.Jj(true);this.YB.
R(AfT);this.Qm.H(Ayr);this.Qm.Jj(true);this.Qm.A6(0x11);this.GB.Filter=4;this.GB.
Bw=false;this.GA.Filter=5;this.GA.Bw=false;this.J(this.HP,0);this.J(this.PM,0);this.
J(this.V$,0);this.J(this.Rf,0);this.J(this.YB,0);this.J(this.Qm,0);this.JE.BH=[this
,this.BcJ];this.PM.S(A.aaL(A.fl.EM));this.V$.S(A.aaL(A.fl.EM));this.Rf.S(A.aaL(A.
fl.EM));this.YB.S(A.aaL(A.fl.EM));this.Qm.S(A.aaL(A.fl.EM));this.GB.BH=[this,this.
Amh];this.GB.D3=[this,this.AiR];this.GA.BH=[this,this.Amg];this.GA.D3=[this,this.
AiD];this.FQ=A._NewObject(C.AeK,0);this.Init(aArg);},_Done:function(){this.__proto__=
C.Dv;this.Aw._Done();this.JE._Done();this.HP._Done();this.PM._Done();this.V$._Done(
);this.Rf._Done();this.YB._Done();this.Qm._Done();this.GB._Done();this.GA._Done(
);C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.Aw._ReInit(
);this.JE._ReInit();this.HP._ReInit();this.PM._ReInit();this.V$._ReInit();this.Rf.
_ReInit();this.YB._ReInit();this.Qm._ReInit();this.GB._ReInit();this.GA._ReInit(
);this.PM.S(A.aaL(A.fl.EM));this.V$.S(A.aaL(A.fl.EM));this.Rf.S(A.aaL(A.fl.EM));
this.YB.S(A.aaL(A.fl.EM));this.Qm.S(A.aaL(A.fl.EM));},_Mark:function(D){var B;C.
Dv._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
OX)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Dn)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Aw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JE
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.PM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V$)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Rf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YB)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Qm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GB)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemDate"};C.O0={LanguageToString:null,Init:function(aArg){
var B;A.zX([this,this.Be6],[B=A._GetAutoObject(A.Device.Device),B.A9P,B.Bci],0);
A.pe([this,this.Be6],this);},Dx:function(){return 27;},Ge:function(aIndex){return this.
LanguageToString.BT(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(
A.Device.Device).AnQ(E);},Be6:function(G){this.Q=A._GetAutoObject(A.Device.Device
).Language;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(
this,aArg);A.Device.LanguageToString._Init.call(this.LanguageToString={I:this},0
);this.__proto__=C.O0;this.BK.Set(0,0);this.BK.Set(1,1);this.BK.Set(2,5);this.BK.
Set(3,3);this.BK.Set(4,8);this.BK.Set(5,9);this.BK.Set(6,7);this.BK.Set(7,6);this.
BK.Set(8,10);this.BK.Set(9,2);this.BK.Set(10,11);this.BK.Set(11,12);this.BK.Set(
12,13);this.BK.Set(13,14);this.BK.Set(14,15);this.BK.Set(15,16);this.BK.Set(16,18
);this.BK.Set(17,17);this.BK.Set(18,4);this.BK.Set(19,20);this.BK.Set(20,21);this.
BK.Set(21,23);this.BK.Set(22,24);this.BK.Set(23,22);this.BK.Set(24,25);this.BK.Set(
25,26);this.BK.Set(26,27);this.Init(aArg);},_Done:function(){this.__proto__=C.Cp;
this.LanguageToString._Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.
call(this);this.LanguageToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.
call(this,D);if((B=this.LanguageToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::Languages"};C.Ru={TemperatureUnitToString:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.TemperatureUnitToString.
BT(aIndex);},D0:function(A8){return A8;},H8:function(){return 1;},Au:function(E){
C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axs(E);},Init:function(aArg
){var B;A.zX([this,this.BhC],[B=A._GetAutoObject(A.Device.Device),B.ArV,B.AtG],0
);A.pe([this,this.BhC],this);},BhC:function(G){this.Q=A._GetAutoObject(A.Device.
Device).TemperatureUnit;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.
AC._Init.call(this,aArg);A.Device.TemperatureUnitToString._Init.call(this.TemperatureUnitToString={
I:this},0);this.__proto__=C.Ru;this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.TemperatureUnitToString._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.TemperatureUnitToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.TemperatureUnitToString)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::TemperatureUnits"};C.AVX={AjK:null,
AcU:null,KJ:null,AP:null,A$:null,Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.
Background.H(A.abN(this.Background.M,((aSize[0]*60)/100)|0));this.V.H(A.abN(this.
V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);
this.KJ.H([this.V.M[2],0,this.Background.M[2],aSize[1]]);this.A$.H([this.Background.
M[2]-1,0,this.Background.M[2]+1,aSize[1]]);this.AjK.H([this.Background.M[2],0,aSize[
0],aSize[1]]);this.AcU.H(this.AjK.M);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.
KJ.L(this.V.AR);},Init:function(aArg){},Ci:function(Ad){if(!this.AY)return;this.
Hu=Ad;if(!!this.AY){var AlR=this.AY.Hx(Ad,6);var Ap$=this.AY.CH(Ad,7);var Auv=this.
AY.Je(Ad,9);this.T(A._GetAutoObject(A.acj.KX).ADm(AlR));this.KJ.R(A._GetAutoObject(
A.acj.KX).A7z(AlR));this.AcU.R(A._GetAutoObject(A.Device.Converter).Alc(Ap$));this.
AcU.L(A._GetAutoObject(A.acj.Assessment).XO(Auv));this.AjK.L(A._GetAutoObject(A.
acj.Assessment).QH(Auv));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,
aArg);A.acg.AL._Init.call(this.AjK={I:this},0);A.acg.Text._Init.call(this.AcU={I:
this},0);A.acg.Text._Init.call(this.KJ={I:this},0);A.acg.AL._Init.call(this.AP={
I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=C.AVX;this.V.H(
Pm);this.AcU.L(A.jb.Text);this.KJ.R(RD);this.KJ.L(A.jb.Text);this.AP.L(A.jb.Bc);
this.A$.H(Ays);this.A$.L(A.jb.Bc);this.J(this.AjK,0);this.J(this.AcU,0);this.J(this.
KJ,0);this.J(this.AP,0);this.J(this.A$,0);this.AcU.S(A.aaL(A.fl.Ag));this.KJ.S(A.
aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AjK._Done(
);this.AcU._Done();this.KJ._Done();this.AP._Done();this.A$._Done();C.Ba._Done.call(
this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AjK._ReInit();this.AcU._ReInit(
);this.KJ._ReInit();this.AP._ReInit();this.A$._ReInit();this.AcU.S(A.aaL(A.fl.Ag
));this.KJ.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((
B=this.AjK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcU)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.KJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureListItem"
};C.Gj={AY:null,AQ:null,Cs:null,AD:null,AfD:null,N3:null,KY:A.jV,Ls:null,AWj:true
,Ho:function(G){var B;var Gk=this.AD.G8;var Aa=(C.Ba.isPrototypeOf(B=this.AD.Ck)?
B:null);if(!Aa)return;Aa.ZG(this.AY);Aa.Ci(Gk);Aa.AQ=this.AQ;Aa.H(A.abK(Aa.M,[(B=
this.AD.M)[2]-B[0],this.AD.GT]));},Oe:function(E){if(E===this.Ls)return;this.Ls=
E;this.AD.Oe(E);},ZG:function(E){if(this.AY===E)return;if(!!this.AY)A.z9([this,this.
Ci],this.AY,0);this.AY=E;if(!!E)A.zV([this,this.Ci],E,0);A.pe([this,this.Ci],this
);},Ci:function(G){if(this.AWj===false)return;if(!!this.AY){this.AD.JG(this.AY.B8(
));this.AD.AbY(0,this.AD.A0-1);}else this.AD.JG(0);if((this.AD.A0>0)&&(this.FS()<
0))this.GX(0);if(this.FS()>=this.AD.A0){this.GX(0);this.AD.Gi(0);}if(this.AD.A0<=
0){this.N3.Y(true);this.GX(-1);}else{this.N3.Y(false);this.AB$(null,null);}},Fo:
function(G){var B;this.AfD.MO(this.AD.GT*this.AD.A0);this.AfD.MR((B=this.AD.M)[3
]-B[1]);this.AfD.MQ(-this.AD.Bs);},DG:function(G){if(this.AD.A0>0){switch(this.Cs.
CR){case 4:if(this.FS()>0)this.GX(this.FS()-1);break;case 5:if(this.FS()<(this.AD.
A0-1))this.GX(this.FS()+1);break;default:this.Cs.MF=true;}this.AD.HL(this.FS(),true
,null,null);}else if((this.Cs.CR!==4)&&(this.Cs.CR!==5))this.Cs.MF=true;},ZK:function(
E){if(A.aa0(this.AQ,E))return;this.AQ=E;this.AD.AbY(0,this.AD.A0);},GX:function(
E){this.AD.GX(E);this.AD.HL(E,true,null,null);},FS:function(){return this.AD.Gw;
},Dm:function(E){if(this.KY===E)return;this.KY=E;this.N3.R(E);},AB$:function(Ade
,E$){this.AD.AB$(Ade,E$);},AUy:function(E){if(this.AWj===E)return;this.AWj=E;if(
E)A.pe([this,this.Ci],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.Core.BG._Init.call(this.Cs={I:this},0);A.Core.CO._Init.call(this.AD={I:this}
,0);C.Ay._Init.call(this.AfD={I:this},0);A.acg.Text._Init.call(this.N3={I:this},
0);this.__proto__=C.Gj;this.H(Vb);this.Ls=C.Ba;this.Cs.Filter=147;this.AD.A1(0x3F
);this.AD.H(Vb);this.AD.Afl(40);this.AfD.A1(0x3A);this.AfD.H(Ate);this.N3.A1(0x3F
);this.N3.H(Ayt);this.N3.Hp(10);this.N3.LB(true);this.N3.A6(0xA);this.N3.L(A.jb.
Text);this.J(this.AD,0);this.J(this.AfD,0);this.J(this.N3,0);this.Cs.BH=[this,this.
DG];this.Cs.D3=[this,this.DG];this.AD.Eq=[this,this.Fo];this.AD.Ho=[this,this.Ho
];this.N3.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=A.Core.P;this.Cs._Done(
);this.AD._Done();this.AfD._Done();this.N3._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Cs._ReInit();this.AD._ReInit();this.
AfD._ReInit();this.N3._ReInit();this.N3.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.AY)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cs)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfD
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N3)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::VertScrollList"};C.Ba={AY:null,Hu:-1,CS:function(){this.Ci(this.Hu
);},Aj:function(Ae){var B;C.Cn.Aj.call(this,Ae);if(!((Ae&0x20)===0x20)){if((this.
Hu%2)===1)this.Background.L(A.jb.CM);else this.Background.L(A.jb.CV);}},ZG:function(
E){if(this.AY===E)return;this.AY=E;},Ci:function(Ad){A.ab5("%s",Ayu);},_Init:function(
aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.Ba;},_ReInit:function(){C.Cn._ReInit.
call(this);this.CS();},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.
AY)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::ListItem"};C.GM={
Bg:null,FG:null,DR:null,Fr:null,Wg:null,Kr:null,KY:A.jV,AUX:0,AUY:0,ASf:Aln,AfE:
false,CS:function(){if(A._GetAutoObject(A.Device.Device).OverlayMenu===6){A._GetAutoObject(
A.Device.Device).Dq(0);A.pe([this,this.BbW],this);}},Init:function(aArg){var B;A.
zX([this,this.BfL],[B=A._GetAutoObject(A.Device.Device),B.AE3,B.AJk],0);A.zV([this
,this.BxU],A._GetAutoObject(A.Device.Device).Am,0);A.zV([this,this.Aag],A._GetAutoObject(
A.Device.Device).Am,0);A.zX([this,this.BCq],[B=A._GetAutoObject(A.Device.Helper)
,B.Vf,B.Vi],0);A.pe([this,this.Aag],this);A.pe([this,this.A1p],this);A.pe([this,
this.AxW],this);},WU:function(G){this.AgM();var O;for(O=this.Kr.Dx()-1;O>=0;O=O-
1)switch(this.Kr.C9(O)){case 0:this.Ad7(A.aaR(A.acf.A53),[this,this.Bo4],0);break;
case 14:this.Ad7(A.aaR(A.acf.Bih),[this,this.Bo5],14);break;case 1:this.Ad7(A.aaR(
A.acf.Temperature),[this,this.AUB],1);break;case 2:this.Ad7(A.aaR(A.acf.Rating),[
this,this.AUA],2);break;case 3:this.Ad7(A.aaR(A.acf.AfM),[this,this.AUC],3);break;
default:A.ab5("%s",Ayv);}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NW(A.
aaR(A.acf.Bjf));A._GetAutoObject(A.Device.Device).Dq(6);},BbW:function(s){this.WU(
s);},DG:function(G){var D8=(A.Core.BG.isPrototypeOf(G)?G:null);var Age=this.Kr.D0(
A._GetAutoObject(A.Device.Device).Kr);if(this.AfE)return;switch(D8.CR){case 6:{Age=
Age-1;if(Age<0)Age=this.Kr.Dx()-1;A._GetAutoObject(A.Device.Device).ZE(this.Kr.C9(
Age));}break;case 7:{Age=Age+1;if(Age>=this.Kr.Dx())Age=0;A._GetAutoObject(A.Device.
Device).ZE(this.Kr.C9(Age));}break;default:D8.MF=true;}},CC:function(G){if(this.
DR.AAr()){this.DR.Adn();if(this.DR.AAr()===false)this.Bg.AUy(true);return;}else if(
this.AfE)this.ABt(this);if(!!this.Bg)this.Bg.AUy(true);},E7:function(G){if(!!this.
Bg)this.Bg.AUy(false);},AxW:function(G){var B;if(!!this.Bg)this.HS(this.Bg);this.
Bg=A._NewObject(C.AM8,0);this.Bg.H(this.ASf);this.Bg.ZG(A._GetAutoObject(A.Device.
Device).Am);this.Bg.ZK([this,this.Aaz]);if(!!this.FG)this.Bg.A_B([B=this.FG,B.A98
,B.A$v]);this.A5a(this);this.J(this.Bg,0);if(this.AfE===false)this.Bb(this.Bg);this.
BfL(this);this.Baq(this);},A_y:function(G){A._GetAutoObject(A.Device.Device).Dq(
0);this.Du(this.A7M());this.Eo.AQ=[this,this.Aaz];this.AL0(this);this.Eo.Aq(true
);this.Bb(this.Eo);this.AfE=true;},BlM:function(G){var B;A._GetAutoObject(A.Device.
Device).Dq(0);if(!this.Bg)return;var Aa=(C.ACA.isPrototypeOf(B=this.Bg.AD.Bkt(this.
Bg.AD.Gw))?B:null);if(!!Aa)A._GetAutoObject(A.Device.Helper).GW(Aa.Hu);else A._GetAutoObject(
A.Device.Helper).W.E9();this.Agy();},Agv:function(G){var F;if(!this.Fr)this.A69(
this);else switch((F=this.Fr,F[1].call(F[0]))){case 19:break;case 0:this.A69(this
);break;case 1:this.Bjg(this);break;case 9:this.A6_(this);break;case 4:this.Bji(
this);break;case 6:this.Bjj(this);break;case 8:this.Bjl(this);break;case 2:this.
Bjm(this);break;case 3:this.Bjn(this);break;case 7:this.Bjp(this);break;case 5:this.
Bjq(this);break;case 10:this.Bjs(this);break;case 11:this.Bjh(this);break;case 12:
this.Bjk(this);break;case 13:this.A7d(this);break;case 14:this.A6$(this);break;case
18:this.A7a(this);break;case 15:this.A7b(this);break;case 16:this.Bjo(this);break;
case 17:this.A7c(this);break;default:A.ab5("%s%e",AfU,(F=this.Fr,F[1].call(F[0])
));}},Aaz:function(s){this.Agv(s);},BmY:function(G){this.Du(C.Ky);this.Eo.AQ=null;
this.AfE=false;this.Aag(this);this.Bg6();this.N.Ud.C0(255);this.N.Ue.C0(255);this.
Bb(this.Bg);this.Eo.Aq(false);},AnB:function(G){A._GetAutoObject(C.A7).FD();},Dm:
function(E){if(this.KY===E)return;this.KY=E;this.A5a(this);},AbM:function(){switch(
A._GetAutoObject(A.Device.Device).Kr){case 14:return C.ANH;case 2:return C.ANJ;case
1:return C.ANK;case 3:return C.ANM;case 0:case 8:case 9:case 10:case 4:case 5:case
6:return C.AqM;case 7:return C.ACz;case 12:return C.ACC;case 11:return C.ACy;case
13:return C.ACB;default:throw new Error(Aox);}},AbN:function(){switch(A._GetAutoObject(
A.Device.Device).Kr){case 14:return C.AP$;case 2:return C.ADU;case 1:return C.AQb;
case 3:return C.AQd;case 4:return C.ADQ;case 0:case 8:case 9:case 10:case 5:case
6:return C.Ari;case 7:return C.ADS;case 12:return C.ADT;case 11:return C.ADR;case
13:return C.ADV;default:throw new Error(Aox);}},BfL:function(G){this.AUb(A._GetAutoObject(
A.Device.Device).Kr);if(!!this.Bg){this.Bg.Oe(this.AbM());this.Bqe(this);}},Bqe:
function(G){var B;if(!!this.FG)this.HS(this.FG);this.FG=(C.Df.isPrototypeOf(B=A.
_NewObject(this.AbN(),0))?B:null);this.FG.H(IA);if(!!this.Bg)this.Bg.A_B([B=this.
FG,B.A98,B.A$v]);this.J(this.FG,0);},BlK:function(G){this.Rn(this);A._GetAutoObject(
A.Device.Device).Dq(0);},AUB:function(G){A._GetAutoObject(A.Device.Device).ZE(1);
},AUA:function(G){A._GetAutoObject(A.Device.Device).ZE(2);},AUC:function(G){A._GetAutoObject(
A.Device.Device).ZE(3);},Rn:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(
A._GetAutoObject(A.Device.Helper).MJ());},A1p:function(s){this.Rn(s);},HT:function(
G){if(this.AfE){this.AL0(this);return;}this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(
A.ach.AEa));this.N.C6(A.aaL(A.ach.Options));this.N.CE=[this,this.AnB];this.N.Cf=[
this,this.A_y];this.N.Ce=[this,this.BbW];this.N.HA(A.jV);this.N.E8(A.jV);this.N.
CT(A.jV);if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.N.IX.C0(100);this.N.
Cf=null;}else this.N.IX.C0(255);},AoP:function(s){this.HT(s);},Ad7:function(Aiq,
Air,AJW){A._GetAutoObject(C.B4).AB_(Aiq,Air,[this,this.A92,this.AUb],AJW);},AaX:
function(G){this.A5a(this);if(this.AfE)A.pe([this,this.AL0],this);},BxU:function(
s){this.AaX(s);},Agy:function(){A._GetAutoObject(C.A7).Cc(9);},A5a:function(G){if(
!this.Bg)return;if(!A._GetAutoObject(A.Device.Device).Am.QZ()||!A._GetAutoObject(
A.Device.Device).Am.Filter)this.Bg.Dm(A.aaR(A.acf.AES));else if(A._GetAutoObject(
A.Device.Helper).Ary(A._GetAutoObject(A.Device.Device).Am.Filter))this.Bg.Dm(this.
KY);else if(!A._GetAutoObject(A.Device.Device).Am.Filter.DN(1,4)){if(A._GetAutoObject(
A.Device.Helper).ADv(A._GetAutoObject(A.Device.Device).Am.Filter)===1)this.Bg.Dm(
A.aaR(A.acf.AOI));else this.Bg.Dm(A.aaR(A.acf.AOH));}else this.Bg.Dm(A.aaR(A.acf.
AST));},AFh:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],0));},Aw$:function(
E){if(A.aaZ(this.Fr,E))return;if(!!this.Fr)A.z$([this,this.A1y],this.Fr,0);this.
Fr=E;if(!!E)A.zX([this,this.A1y],this.Fr,0);if(!!E)A.pe([this,this.A1y],this);},
AFn:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],1));},Axe:function(
G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],2));},AUf:function(G){var F;if(!
!this.Fr)(F=this.Fr,F[2].call(F[0],3));},AUt:function(G){var F;if(!!this.Fr)(F=this.
Fr,F[2].call(F[0],7));},AUu:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(
F[0],5));},Bjm:function(G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.
Helper).GW(this.Bg.FS());this.DR.QF(1);}},Ja:function(Aiq,Air,Apb){A._GetAutoObject(
C.B4).AB_(Aiq,Air,[this,this.A93,this.AUc],Apb);},Bm9:function(G){var F;if(!!this.
Fr)(F=this.Fr,F[2].call(F[0],4));},Bji:function(G){if(!this.Bg)return;if(this.Ns(
)){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.BCS();}},Bm_:function(
G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],6));},Bjj:function(G){if(!this.Bg
)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.
BCT();}},Bjl:function(G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.
Helper).GW(this.Bg.FS());this.DR.QF(1024);}},Boh:function(G){var F;if(!!this.Fr)(
F=this.Fr,F[2].call(F[0],8));},AkE:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2
].call(F[0],9));},Bjn:function(G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QF(2);}},A69:function(G){if(!this.Bg)return;
if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());if(A._GetAutoObject(
A.Device.Helper).Akf(A._GetAutoObject(A.Device.Helper).W.WhereAbouts))A._GetAutoObject(
A.Device.Device).AW(66,true,A.jV,0,null);else this.BCE();}},Bjg:function(G){if(!
this.Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());
this.DR.QF(16);}},BCE:function(){A._GetAutoObject(C.A7).Cc(94);},Bjp:function(G){
if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS(
));this.DR.QF(4);}},Bjq:function(G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QF(8);}},A6_:function(G){var B;if(!this.
Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());if(this.
AfE){A.zX([this,this.AAV],[B=this.DR,B.SW,B.EZ],0);this.ABt(this);}this.DR.Adn();
}},Au0:function(Aiq,Air,Bzw){A._GetAutoObject(C.B4).Bid(Aiq,Air,Bzw);},AL0:function(
G){this.N.HA(A.jV);this.N.CT(A.jV);this.N.C5(A.aaL(A.ach.AeQ));this.N.CE=[this,this.
BmY];this.N.Ud.C0(100);this.N.Ue.C0(100);var Gl=A._GetAutoObject(A.Device.Device
).Am.B8();if(Gl<=0){this.N.Cu(null);this.N.C6(null);this.N.Cf=null;this.N.Ce=null;
this.N.W3=false;this.N.ZS=false;}else if(Gl===1){this.N.Cu(null);this.N.C6(A.aaL(
A.ach.AeR));this.N.Cf=null;this.N.Ce=[this,this.Aaz];this.N.W3=false;this.N.ZS=false;
}else{this.N.Cu(A.aaL(A.ach.Aro));this.N.C6(A.aaL(A.ach.Arw));this.N.Cf=[this,this.
A4u];this.N.Ce=[this,this.A4v];this.N.W3=true;this.N.ZS=true;}},A4u:function(G){
if(!this.Bg)return;if(this.Bg.FS()<(A._GetAutoObject(A.Device.Device).Am.B8()-1)
)this.Bg.GX(this.Bg.FS()+1);},A4v:function(G){if(!this.Bg)return;if(this.Bg.FS()>
0)this.Bg.GX(this.Bg.FS()-1);},Baq:function(G){if(A._GetAutoObject(A.Device.Helper
).W.Id>0){var Bd=A._GetAutoObject(A.Device.Device).Am.L8(0,A._GetAutoObject(A.Device.
Helper).W.Id);if(Bd>=0){this.Bg.GX(Bd);A.ab5("%s",Aoy);}}},Ns:function(){return this.
Bg.FS()>=0;},Aks:function(){return A._GetAutoObject(A.Device.Device).Am.B8()>5;}
,AgM:function(){this.A5R();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.AVl),[this,this.
A_y]);A._GetAutoObject(C.B4).F$();},Aag:function(G){if(this.AfE)this.AL0(this);else
this.HT(this);},ABt:function(G){var aFilter=A._GetAutoObject(A.Device.Device).Am.
Filter.Fc();var Azr=aFilter.DN(1,4);if(!!Azr){aFilter.ND(Azr);A._GetAutoObject(A.
Device.Device).Am.Bk(aFilter);if(!!this.Bg)this.Bg.GX(0);}},BHW:function(s){this.
ABt(s);},AAV:function(G){var B;if(!this.DR.EH&&this.AfE){A.z$([this,this.AAV],[B=
this.DR,B.SW,B.EZ],0);this.ABt(this);}},BoV:function(G){var F;if(!!this.Fr)(F=this.
Fr,F[2].call(F[0],10));},Bjs:function(G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QF(256);}},A4j:function(G){var F;this.
AUc((F=this.Fr,F[1].call(F[0])));A.pe([this,this.AoP],this);},A1y:function(s){this.
A4j(s);},Bm6:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],11));},Bjh:
function(G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(
this.Bg.FS());this.DR.QF(4096);}},Bjk:function(G){if(!this.Bg)return;if(this.Ns(
)){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.QF(16384);}},A7d:function(
G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.BCF();}},BCF:function(){A._GetAutoObject(C.A7).Acr(75);},A6$:function(
G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.DR.QF(32768);}},A7b:function(G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QF(65536);}},Bjo:function(G){if(!this.
Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.
DR.QF(131072);}},A5R:function(){if(!A._GetAutoObject(A.Device.Device).Am.Filter||
A._GetAutoObject(A.Device.Helper).Ary(A._GetAutoObject(A.Device.Device).Am.Filter
))A._GetAutoObject(C.B4).Abb(A.aaR(A.acf.ACF));else A._GetAutoObject(C.B4).TN(A.
aaR(A.acf.ACF),[this,this.BlK]);A._GetAutoObject(C.B4).TN(A.aaR(A.acf.Ak6),[this
,this.BlM]);A._GetAutoObject(C.B4).F$();},A7c:function(G){if(!this.Bg)return;if(
this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.QF(128);}}
,BCq:function(G){var B;if(!this.Bg)return;A.pe([B=this.Bg,B.Ci],this);},A7a:function(
G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.DR.QF(524288);}},Bjr:function(G){if(!this.Bg)return;if(this.Ns()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QF(262144);}},AUb:function(E){if(this.
AUX===E)return;this.AUX=E;A.abo([this,this.A92,this.AUb],0);},AUc:function(E){if(
this.AUY===E)return;this.AUY=E;A.abo([this,this.A93,this.AUc],0);},A7M:function(
){return C.YJ;},Bg6:function(){var B;var Filter;var FilterCriterion;if(!!A._GetAutoObject(
A.Device.Device).Am.Filter){Filter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc(
);FilterCriterion=(A.Device.Int32FilterCriterion.isPrototypeOf(B=Filter.DN(1,4))?
B:null);if(!!FilterCriterion)Filter.ND(FilterCriterion);A._GetAutoObject(A.Device.
Device).Am.Bk(Filter);}},Bo4:function(G){A._GetAutoObject(A.Device.Device).ZE(0);
},Bo5:function(G){A._GetAutoObject(A.Device.Device).ZE(14);},A$d:function(E){if(
A.aaY(this.ASf,E))return;this.ASf=E;if(!!this.Bg)this.Bg.H(E);},A92:function(){return this.
AUX;},A93:function(){return this.AUY;},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.ADU._Init.call(this.Wg={I:this},0);C.Kr._Init.call(this.Kr={I:this},0);
this.__proto__=C.GM;this.Background.H(Cg);this.N.Y(true);this.N.O5(true);this.N.
O6(true);this.Eo.A_4(A.jb.CV);this.Eo.A_5(A.jb.Text);this.Du(C.Ky);this.Wg.H(IA);
this.KY=A.aaR(A.acf.AES);this.J(this.Wg,0);this.DR=A._GetAutoObject(C.DR);this.Init(
aArg);},_Done:function(){this.__proto__=C.AB;this.Wg._Done();this.Kr._Done();C.AB.
_Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Wg._ReInit();
this.Kr._ReInit();this.Dm(A.aaR(A.acf.AES));this.CS();},_Mark:function(D){var B;
C.AB._Mark.call(this,D);if((B=this.Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.FG)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DR)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Fr)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Wg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Kr)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::AnimalListScreen"};C.ACA={AP:null,A$:null,UX:null,AcS:
null,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(
A.abN(this.V.M,((aSize[0]*40)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,
aSize[1]]);this.UX.H([this.V.M[2],0,((aSize[0]*80)/100)|0,aSize[1]]);this.A$.H([
this.UX.M[2]-1,0,this.UX.M[2]+1,aSize[1]]);this.AcS.H([this.UX.M[2],0,aSize[0],aSize[
1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.UX.L(this.V.AR);this.AcS.L(this.
V.AR);},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){this.T(this.
AY.CH(Ad,1).toFixed());this.UX.R(this.AY.CH(Ad,2).toFixed());this.AcS.R(this.AY.
CH(Ad,3).toFixed());this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);
A.acg.Text._Init.call(this.UX={I:this},0);A.acg.Text._Init.call(this.AcS={I:this
},0);this.__proto__=C.ACA;this.AP.L(A.jb.Bc);this.A$.L(A.jb.Bc);this.UX.L(A.jb.Text
);this.AcS.L(A.jb.Text);this.J(this.AP,0);this.J(this.A$,0);this.J(this.UX,0);this.
J(this.AcS,0);this.UX.S(A.aaL(A.fl.Ag));this.AcS.S(A.aaL(A.fl.Ag));this.Init(aArg
);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.A$._Done();this.UX.
_Done();this.AcS._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.
call(this);this.AP._ReInit();this.A$._ReInit();this.UX._ReInit();this.AcS._ReInit(
);this.UX.S(A.aaL(A.fl.Ag));this.AcS.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.Ba._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UX)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AcS)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListItem"
};C.Aeo={OR:null,S_:null,MC:null,Init:function(aArg){var B;A.zX([this,this.A33],[
B=A._GetAutoObject(A.Device.Device),B.Aws,B.Ay8],0);A.zX([this,this.AdN],[B=A._GetAutoObject(
A.Device.Device),B.Awp,B.Ay7],0);A.pe([this,this.AdN],this);},Aj:function(Ae){C.
AB.Aj.call(this,Ae);this.S_.R(A._GetAutoObject(A.Device.Device).Abm.toFixed()+Atf
);this.OR.Y(A._GetAutoObject(A.Device.Device).AmR);},AdN:function(G){this.An();}
,Nb:function(G){A._GetAutoObject(C.A7).FD();},A33:function(G){if(A._GetAutoObject(
A.Device.Device).AmR===false){this.OR.Y(false);A._GetAutoObject(C.A7).FD();}else
this.OR.Y(true);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.Text._Init.
call(this.OR={I:this},0);A.acg.Text._Init.call(this.S_={I:this},0);C.MC._Init.call(
this.MC={I:this},0);this.__proto__=C.Aeo;var B;this.Background.L(A.jb.CV);this.N.
Y(true);this.N.CT(A.aaR(A.acf.Ok));this.OR.H(Xx);this.OR.R(A.aaR(A.acf.OR));this.
OR.L(A.jb.Text);this.OR.Y(false);this.S_.H(Atg);this.S_.R(Ath);this.S_.L(A.jb.Text
);this.MC.H(Ati);this.J(this.OR,0);this.J(this.S_,0);this.J(this.MC,0);this.N.Ce=[
this,this.Nb];this.OR.S(A.aaL(A.fl.Ag));this.S_.S(A.aaL(A.fl.Ag));this.MC.Au([B=
A._GetAutoObject(A.Device.Device),B.Awp,B.Ay7]);this.MC.A$k([B=A._GetAutoObject(
A.Device.Device),B.Aws,B.Ay8]);this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.OR._Done();this.S_._Done();this.MC._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.OR._ReInit();this.S_._ReInit();this.MC._ReInit(
);this.N.CT(A.aaR(A.acf.Ok));this.OR.R(A.aaR(A.acf.OR));this.OR.S(A.aaL(A.fl.Ag)
);this.S_.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((
B=this.OR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.S_)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.MC)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ChargeScreen"
};C.MC={Aej:null,Aek:null,Hh:function(G){var F;if(!!this.Q){this.A2_();var Adq=(
F=this.Q,F[1].call(F[0]));if(Adq>20)this.ON.L(A.jb.E5);else this.ON.L(A.jb.Gn);this.
ON.L((this.ON.AR&0x00FFFFFF)|(this.AlZ(Adq,0,20)<<24));this.TU.L((this.TU.AR&0x00FFFFFF
)|(this.AlZ(Adq,21,40)<<24));this.TW.L((this.TW.AR&0x00FFFFFF)|(this.AlZ(Adq,41,
60)<<24));this.Aej.L((this.Aej.AR&0x00FFFFFF)|(this.AlZ(Adq,61,80)<<24));this.Aek.
L((this.Aek.AR&0x00FFFFFF)|(this.AlZ(Adq,81,100)<<24));}},A2_:function(){var F;if(
!!this.Q){if((F=this.Q,F[1].call(F[0]))>80)this.Vm=this.Aek;else if((F=this.Q,F[
1].call(F[0]))>60)this.Vm=this.Aej;else if((F=this.Q,F[1].call(F[0]))>40)this.Vm=
this.TW;else if((F=this.Q,F[1].call(F[0]))>20)this.Vm=this.TU;else this.Vm=this.
ON;}else this.Vm=null;},_Init:function(aArg){C.OP._Init.call(this,aArg);A.acg.AL.
_Init.call(this.Aej={I:this},0);A.acg.AL._Init.call(this.Aek={I:this},0);this.__proto__=
C.MC;this.H(Aoz);this.N7.H(Aoz);this.ON.H(Atj);this.TU.H(Alo);this.TW.H(Ayw);this.
Aej.H(Ayx);this.Aej.L(A.jb.E5);this.Aek.H(Ayy);this.Aek.L(A.jb.E5);this.J(this.Aej
,0);this.J(this.Aek,0);this.N7.Ax(A.aaL(A.ach.ANq));},_Done:function(){this.__proto__=
C.OP;this.Aej._Done();this.Aek._Done();C.OP._Done.call(this);},_ReInit:function(
){C.OP._ReInit.call(this);this.Aej._ReInit();this.Aek._ReInit();},_Mark:function(
D){var B;C.OP._Mark.call(this,D);if((B=this.Aej)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aek)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::BatteryIndicatorBig"
};C.AVS={On:null,LD:null,Alg:null,Aad:null,Aac:null,CS:function(){this.An();},Init:
function(aArg){var B;A.zX([this,this.Ap2],[B=A._GetAutoObject(A.Device.Device),B.
ATu,B.A1i],0);A.zX([this,this.Ap2],[B=A._GetAutoObject(A.Device.Device),B.ATx,B.
A1k],0);A.zX([this,this.Ap2],[B=A._GetAutoObject(A.Device.Device),B.A_g,B.Bcs],0
);A.pe([this,this.Ap2],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.GK(this
);this.ABX(this);this.BDL(this);this.DL(this);},BB4:function(G){A._GetAutoObject(
A.Device.Device).AsX();},Ap2:function(G){this.An();},GK:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:case 1:case 2:case 3:case 5:case 6:case 7:this.
Aad.Y(false);break;case 4:{var A4O;if(!A._GetAutoObject(A.Device.Device).AfI)A4O=
0;else A4O=((A._GetAutoObject(A.Device.Device).Ayb*100)/A._GetAutoObject(A.Device.
Device).AfI)|0;this.Aad.By(A4O);this.Aad.Y(true);}break;default:A.ab5("%s%e",Atk
,A._GetAutoObject(A.Device.Device).SyncState);}},BDL:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:case 1:case 2:case 3:case 4:case 5:case 6:{this.
Background.L(A.jb.CM);this.LD.L(A.jb.Text);this.On.L(A.jb.Text);}break;case 7:{this.
Background.L(A.jb.Gn);this.LD.L(A.jb.Bm);this.On.L(A.jb.Bm);}break;default:A.ab5(
"%s%e",Atk,A._GetAutoObject(A.Device.Device).SyncState);}},DL:function(G){switch(
A._GetAutoObject(A.Device.Device).SyncState){case 1:case 2:case 3:case 4:case 5:
case 0:case 6:{this.N.C5(null);this.N.CE=null;this.N.CT(A.jV);this.N.Ce=null;}break;
case 7:{this.N.C5(null);this.N.CE=null;this.N.CT(A.aaR(A.acf.Ok));this.N.Ce=[this
,this.BB4];}break;default:A.ab5("%s%e",Atk,A._GetAutoObject(A.Device.Device).SyncState
);}},ABX:function(G){switch(A._GetAutoObject(A.Device.Device).SyncState){case 0:
case 6:this.LD.R(A.aaR(A.acf.Bq2));break;case 1:this.LD.R(A.aaR(A.acf.BqZ));break;
case 2:this.LD.R(A.aaR(A.acf.BqW));break;case 3:this.LD.R(A.aaR(A.acf.Bq0));break;
case 4:this.LD.R((A.aaR(A.acf.BqY)+Ayz)+A._GetAutoObject(A.Device.Helper).MX(A._GetAutoObject(
A.Device.Helper).MX(A.aaR(A.acf.Bpz),Pn,A._GetAutoObject(A.Device.Device).Ayb.toFixed(
)),AyA,A._GetAutoObject(A.Device.Device).AfI.toFixed()));break;case 5:this.LD.R(
A.aaR(A.acf.Bq1));break;case 7:this.LD.R(A.aaR(A.acf.BqX));break;default:A.ab5("%s%e"
,Atk,A._GetAutoObject(A.Device.Device).SyncState);}},_Init:function(aArg){C.AB._Init.
call(this,aArg);C.CG._Init.call(this.On={I:this},0);C.CG._Init.call(this.LD={I:this
},0);A.acg.Ap._Init.call(this.Alg={I:this},0);A.acs.ADX._Init.call(this.Aad={I:this
},0);A.acs.ADY._Init.call(this.Aac={I:this},0);this.__proto__=C.AVS;this.N.Y(true
);this.On.H(AWO);this.On.R(A.aaR(A.acf.On));this.LD.A1(0x3F);this.LD.H(AWP);this.
LD.A6(0x12);this.Alg.H(AWQ);this.Alg.L(A.jb.AV);this.Aad.H(AWR);this.Aad.Aq(false
);this.Aad.By(0);this.Aac.BoP(0);this.Aac.A$I(0);this.Aac.A$G(A.jb.AV);this.Aac.
A$F(0);this.Aac.AGv(AHP);this.J(this.On,0);this.J(this.LD,0);this.J(this.Alg,0);
this.J(this.Aad,0);this.On.S(A.aaL(A.fl.EM));this.On.AZ(A.aaL(A.fl.Ag));this.On.
Co(A.aaL(A.fl.Ak));this.LD.S(A.aaL(A.fl.Ag));this.LD.AZ(A.aaL(A.fl.Ak));this.LD.
Co(A.aaL(A.fl.Bh));this.Alg.Ax(A.aaL(A.ach.ARx));this.Aad.OnSetAppearance(this.Aac
);this.Aac.A$H(A.aaL(A.ach.N_));this.Aac.A$E(A.aaL(A.ach.N_));this.Init(aArg);},
_Done:function(){this.__proto__=C.AB;this.On._Done();this.LD._Done();this.Alg._Done(
);this.Aad._Done();this.Aac._Done();C.AB._Done.call(this);},_ReInit:function(){C.
AB._ReInit.call(this);this.On._ReInit();this.LD._ReInit();this.Alg._ReInit();this.
Aad._ReInit();this.Aac._ReInit();this.On.R(A.aaR(A.acf.On));this.On.S(A.aaL(A.fl.
EM));this.On.AZ(A.aaL(A.fl.Ag));this.On.Co(A.aaL(A.fl.Ak));this.LD.S(A.aaL(A.fl.
Ag));this.LD.AZ(A.aaL(A.fl.Ak));this.LD.Co(A.aaL(A.fl.Bh));this.CS();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.On)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.LD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Alg)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aad)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aac)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SyncScreen"};C.Arg={_Init:function(aArg){
C.ADN._Init.call(this,aArg);this.__proto__=C.Arg;this.A_7(false);},_className:"Application::HeaderScannedAnimalId"
};C.Gender={Animal:null,GenderToString:null,BK:A.abi(3,0,{0:2,2:1}),Dx:function(
){return 3;},C9:function(aIndex){if(aIndex>=3)return-1;return this.BK.Get(aIndex
);},Ge:function(aIndex){return this.GenderToString.BT(this.C9(aIndex));},D0:function(
A8){var O=0;while(O<3){if(this.BK.Get(O)===A8)return O;O=O+1;}return-1;},H8:function(
){var O=0;var max=-1;while(O<3){if(this.BK.Get(O)>max)max=this.BK.Get(O);O=O+1;}
return max;},Au:function(E){C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.J6(
E);},Mc:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.z$([this,
this.Agi],[B=this.Animal,B.WT,B.J6],0);this.Animal=E;if(!!this.Animal)A.zX([this
,this.Agi],[B=this.Animal,B.WT,B.J6],0);A.pe([this,this.Agi],this);},Agi:function(
G){if(!!this.Animal)this.Q=this.Animal.Gender;else this.Q=2;A.abo([this,this.Cb,
this.Cd],0);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.GenderToString.
_Init.call(this.GenderToString={I:this},0);(this.BK=[]).__proto__=C.Gender.BK;this.
__proto__=C.Gender;},_Done:function(){this.__proto__=C.AC;this.GenderToString._Done(
);C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.GenderToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.GenderToString)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::Gender"};C.BirthType={Animal:null,BirthTypeToString:
null,BK:A.abi(4,0,{1:1,2:2,3:3}),Dx:function(){return 4;},C9:function(aIndex){if(
aIndex>=4)return-1;return this.BK.Get(aIndex);},Ge:function(aIndex){return this.
BirthTypeToString.BT(this.C9(aIndex));},D0:function(A8){var O=0;while(O<4){if(this.
BK.Get(O)===A8)return O;O=O+1;}return-1;},H8:function(){var O=0;var max=-1;while(
O<4){if(this.BK.Get(O)>max)max=this.BK.Get(O);O=O+1;}return max;},Au:function(E){
C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.AkF(E);},A2o:function(G){if(!!
this.Animal)this.Q=this.Animal.BirthType;else this.Q=0;A.abo([this,this.Cb,this.
Cd],0);},Mc:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.z$([this
,this.A2o],[B=this.Animal,B.AS_,B.AkF],0);this.Animal=E;if(!!this.Animal)A.zX([this
,this.A2o],[B=this.Animal,B.AS_,B.AkF],0);A.pe([this,this.A2o],this);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.BirthTypeToString._Init.call(this.BirthTypeToString={
I:this},0);(this.BK=[]).__proto__=C.BirthType.BK;this.__proto__=C.BirthType;},_Done:
function(){this.__proto__=C.AC;this.BirthTypeToString._Done();C.AC._Done.call(this
);},_ReInit:function(){C.AC._ReInit.call(this);this.BirthTypeToString._ReInit();
},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.BirthTypeToString)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::BirthType"};C.AnimalType={Animal:null,AcJ:null,Dx:
function(){return A._GetAutoObject(A.Device.Helper).Aee.MV;},C9:function(aIndex){
if(aIndex>=A._GetAutoObject(A.Device.Helper).Aee.MV)return-1;return A._GetAutoObject(
A.Device.Helper).Aee.Get(aIndex);},Ge:function(aIndex){return this.AcJ.BT(this.C9(
aIndex));},D0:function(A8){var O=0;while(O<A._GetAutoObject(A.Device.Helper).Aee.
MV){if(A._GetAutoObject(A.Device.Helper).Aee.Get(O)===A8)return O;O=O+1;}return-
1;},H8:function(){var O=0;var max=-1;while(O<A._GetAutoObject(A.Device.Helper).UU.
MV){if(A._GetAutoObject(A.Device.Helper).UU.Get(O)>max)max=A._GetAutoObject(A.Device.
Helper).UU.Get(O);O=O+1;}return max;},Au:function(E){C.AC.Au.call(this,E);if(!!this.
Animal)this.Animal.EF(E);},A2h:function(G){if(!!this.Animal)this.Q=this.Animal.AnimalType;
else this.Q=0;A.abo([this,this.Cb,this.Cd],0);},Mc:function(E){var B;if(this.Animal===
E)return;if(!!this.Animal)A.z$([this,this.A2h],[B=this.Animal,B.P9,B.EF],0);this.
Animal=E;if(!!this.Animal)A.zX([this,this.A2h],[B=this.Animal,B.P9,B.EF],0);A.pe([
this,this.A2h],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
AnimalTypeToString._Init.call(this.AcJ={I:this},0);this.__proto__=C.AnimalType;}
,_Done:function(){this.__proto__=C.AC;this.AcJ._Done();C.AC._Done.call(this);},_ReInit:
function(){C.AC._ReInit.call(this);this.AcJ._ReInit();},_Mark:function(D){var B;
C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.AcJ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalType"
};C.AVx={Init:function(aArg){var B;A.pe([this,this.AfY],this);A.zX([this,this.AfY
],[B=A._GetAutoObject(A.Device.Device),B.ArV,B.AtG],0);},A4T:function(G){A._GetAutoObject(
A.Device.Device).AW(38,true,A.jV,0,[this,this.BcK]);},A4s:function(G){var B;var As=(
A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===7))A._GetAutoObject(
A.Device.Device).AsJ(this);},A2H:function(G){var F;if(this.A_===1){var BQ=this.D_;
this.D_=this.D_-10;if(this.D_<this.Al7)this.D_=this.Al7;if(this.D_<A._GetAutoObject(
A.Device.Device).AcZ)this.D_=A._GetAutoObject(A.Device.Device).AcZ;if(this.DX!==
BQ){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.D_));A.abo(this.J9,0);}}if(this.
A_===2){var BQ=this.DX;this.DX=this.DX-10;if(this.DX<this.D_)this.DX=this.D_;if(
this.DX!==BQ){if(!!this.J8)(F=this.J8,F[2].call(F[0],this.DX));A.abo(this.J8,0);
}}this.DL(this);this.An();},A3h:function(G){var F;if(this.A_===1){var BQ=this.D_;
this.D_=this.D_+10;if(this.D_>this.DX)this.D_=this.DX;if(this.D_!==BQ){if(!!this.
J9)(F=this.J9,F[2].call(F[0],this.D_));A.abo(this.J9,0);}}if(this.A_===2){var BQ=
this.DX;this.DX=this.DX+10;if(this.DX>this.Al2)this.DX=this.Al2;if(this.DX!==BQ){
if(!!this.J8)(F=this.J8,F[2].call(F[0],this.DX));A.abo(this.J8,0);}}this.DL(this
);this.An();},GK:function(G){this.P3.R(AHQ+A._GetAutoObject(A.Device.Converter).
Alc(this.D_));this.P4.R(AHQ+A._GetAutoObject(A.Device.Converter).Alc(this.DX));this.
SQ.R(A._GetAutoObject(A.acj.Temperature).Al0());},A3a:function(AtM){if(AtM===1)return this.
P3;else if(AtM===2)return this.P4;else return null;},_Init:function(aArg){C.AcI.
_Init.call(this,aArg);this.__proto__=C.AVx;this.Al2=5000;this.Al7=3000;this.T(A.
aaR(A.acf.ArK));this.Background.H(AfV);this.V.H(BC);this.V.R(A.aaR(A.acf.AHq));this.
V.A6(0x12);this.Init(aArg);},_ReInit:function(){C.AcI._ReInit.call(this);this.T(
A.aaR(A.acf.ArK));this.V.R(A.aaR(A.acf.AHq));},_className:"Application::SettingsItemThresholdsTemp"
};C.EE={Background:null,_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.
AL._Init.call(this.Background={I:this},0);this.__proto__=C.EE;this.H(BC);this.Background.
H(BC);this.Background.L(A.jb.CM);this.J(this.Background,0);},_Done:function(){this.
__proto__=A.Core.P;this.Background._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Background._ReInit();},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::ListHeadline"};C.Rating={AQ:null,Abp:null,Abt:null,Abr:
null,Background:null,Abo:null,Abs:null,Abq:null,AjQ:null,ArQ:null,V6:null,A4:0,BBK:
function(G){if(this.AjQ.CR===6){if(this.A4===1)this.AnW(2);else if(this.A4===2)this.
AnW(3);else this.AnW(1);}else if(this.AjQ.CR===7){if(this.A4===3)this.AnW(2);else
if(this.A4===2)this.AnW(1);else this.AnW(3);}},AnW:function(E){if(this.A4===E)return;
this.A4=E;switch(this.A4){case 3:this.Background.H(this.Abo.M);break;case 2:this.
Background.H(this.Abs.M);break;case 1:this.Background.H(this.Abq.M);break;default:
this.Background.H(AoA);}},H1:function(G){var B;if(!!this.AQ)(B=this.AQ)?B[1].call(
B[0],this):null;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Hr._Init.
call(this.Abp={I:this},0);A.acg.Hr._Init.call(this.Abt={I:this},0);A.acg.Hr._Init.
call(this.Abr={I:this},0);A.acg.Ap._Init.call(this.Background={I:this},0);A.acg.
AeF._Init.call(this.Abo={I:this},0);A.acg.AeF._Init.call(this.Abs={I:this},0);A.
acg.AeF._Init.call(this.Abq={I:this},0);A.Core.BG._Init.call(this.AjQ={I:this},0
);A.Core.BG._Init.call(this.ArQ={I:this},0);A.Graphics.ANi._Init.call(this.V6={I:
this},0);this.__proto__=C.Rating;this.H(AWS);this.Abp.H(AHR);this.Abp.L(A.jb.Text
);this.Abp.AnU(Alp);this.Abp.NB(3);this.Abp.Y(true);this.Abt.H(AHS);this.Abt.L(A.
jb.Text);this.Abt.AnU(Alp);this.Abt.NB(3);this.Abt.Y(true);this.Abr.H(AHT);this.
Abr.L(A.jb.Text);this.Abr.AnU(Alp);this.Abr.NB(3);this.Abr.Y(true);this.Background.
H(AoA);this.Background.L(A.jb.AV);this.Abo.H(AHR);this.Abo.L(A.jb.E5);this.Abo.AnU(
Alp);this.Abo.Y(true);this.Abs.H(AHS);this.Abs.L(A.jb.Ib);this.Abs.AnU(Alp);this.
Abs.Y(true);this.Abq.H(AHT);this.Abq.L(A.jb.Gn);this.Abq.AnU(Alp);this.Abq.Y(true
);this.AjQ.Filter=147;this.ArQ.Filter=1;this.V6.Bnn(360);this.V6.BoC(22);this.V6.
BoN(2);this.J(this.Abp,0);this.J(this.Abt,0);this.J(this.Abr,0);this.J(this.Background
,0);this.J(this.Abo,0);this.J(this.Abs,0);this.J(this.Abq,0);this.Abp.ZL(this.V6
);this.Abt.ZL(this.V6);this.Abr.ZL(this.V6);this.Background.Ax(A.aaL(A.ach.N9));
this.Abo.ZL(this.V6);this.Abs.ZL(this.V6);this.Abq.ZL(this.V6);this.AjQ.BH=[this
,this.BBK];this.ArQ.BH=[this,this.H1];},_Done:function(){this.__proto__=A.Core.P;
this.Abp._Done();this.Abt._Done();this.Abr._Done();this.Background._Done();this.
Abo._Done();this.Abs._Done();this.Abq._Done();this.AjQ._Done();this.ArQ._Done();
this.V6._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Abp._ReInit();this.Abt._ReInit();this.Abr._ReInit();this.Background.
_ReInit();this.Abo._ReInit();this.Abs._ReInit();this.Abq._ReInit();this.AjQ._ReInit(
);this.ArQ._ReInit();this.V6._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Abp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abt)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Abr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Abo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abs).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Abq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AjQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ArQ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.V6)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Rating"
};C.AsL={Aku:null,Asw:null,Background:null,T7:null,T2:null,Acf:null,Ace:null,Acd:
null,AcN:null,AcM:null,AcL:null,AcE:null,AcD:null,Ab9:null,Ab8:null,Act:null,Acs:
null,AqS:null,Init:function(aArg){},Blm:function(G){this.Acf.R(AWT);this.Ace.R(A.
jV);this.Acd.R(A.jV);this.AcN.R(AHU);this.AcM.R(A.jV);this.AcL.R(A.jV);this.AcE.
R(A.jV);this.AcD.R(A.jV);this.Ab9.R(A.jV);this.Ab8.R(A.jV);this.Act.R(A.jV);this.
Acs.R(A.jV);},Bpg:function(G){this.T2.Y(true);this.T7.Y(true);var IN=this.Ir();if(
!IN)return;this.T7.R(IN.GetFPS().toFixed()+AWU);this.T2.R(AWV);this.T2.L(0xFFFFFFFF
);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Core.Timer._Init.call(
this.Aku={I:this},0);A.Core.Timer._Init.call(this.Asw={I:this},0);A.acg.AL._Init.
call(this.Background={I:this},0);A.acg.Text._Init.call(this.T7={I:this},0);A.acg.
Text._Init.call(this.T2={I:this},0);A.acg.Text._Init.call(this.Acf={I:this},0);A.
acg.Text._Init.call(this.Ace={I:this},0);A.acg.Text._Init.call(this.Acd={I:this}
,0);A.acg.Text._Init.call(this.AcN={I:this},0);A.acg.Text._Init.call(this.AcM={I:
this},0);A.acg.Text._Init.call(this.AcL={I:this},0);A.acg.Text._Init.call(this.AcE={
I:this},0);A.acg.Text._Init.call(this.AcD={I:this},0);A.acg.Text._Init.call(this.
Ab9={I:this},0);A.acg.Text._Init.call(this.Ab8={I:this},0);A.acg.Text._Init.call(
this.Act={I:this},0);A.acg.Text._Init.call(this.Acs={I:this},0);A.acg.AL._Init.call(
this.AqS={I:this},0);this.__proto__=C.AsL;this.H(Ac7);this.Aq(false);this.Aku.P$(
2000);this.Aku.WX(1);this.Aku.Aq(true);this.Asw.Aq(true);this.Background.A1(0x3F
);this.Background.H(Ac7);this.Background.L(0x78000000);this.T7.H(AWW);this.T7.A6(
0x14);this.T7.R(A.jV);this.T7.L(0xFFFFFC00);this.T7.Y(false);this.T2.H(AWX);this.
T2.A6(0x11);this.T2.R(A.jV);this.T2.Y(false);this.Acf.H(AHV);this.Acf.A6(0x11);this.
Acf.R(A.jV);this.Ace.H(Atl);this.Ace.A6(0x11);this.Ace.R(A.jV);this.Acd.H(AHW);this.
Acd.A6(0x14);this.Acd.R(A.jV);this.AcN.H(AHX);this.AcN.A6(0x11);this.AcN.R(A.jV);
this.AcM.H(AyB);this.AcM.A6(0x11);this.AcM.R(A.jV);this.AcL.H(AHY);this.AcL.A6(0x14
);this.AcL.R(A.jV);this.AcE.H(AyC);this.AcE.A6(0x11);this.AcE.R(A.jV);this.AcD.H(
AWY);this.AcD.A6(0x14);this.AcD.R(A.jV);this.Ab9.H(AWZ);this.Ab9.A6(0x11);this.Ab9.
R(A.jV);this.Ab8.H(AW0);this.Ab8.A6(0x14);this.Ab8.R(A.jV);this.Act.H(AW1);this.
Act.A6(0x11);this.Act.R(A.jV);this.Acs.H(AHZ);this.Acs.A6(0x14);this.Acs.R(A.jV);
this.AqS.H(AW2);this.J(this.Background,0);this.J(this.T7,0);this.J(this.T2,0);this.
J(this.Acf,0);this.J(this.Ace,0);this.J(this.Acd,0);this.J(this.AcN,0);this.J(this.
AcM,0);this.J(this.AcL,0);this.J(this.AcE,0);this.J(this.AcD,0);this.J(this.Ab9,
0);this.J(this.Ab8,0);this.J(this.Act,0);this.J(this.Acs,0);this.J(this.AqS,0);this.
Aku.MS=[this,this.Blm];this.Asw.MS=[this,this.Bpg];this.T7.S(A.aaL(A.fl.Ak));this.
T2.S(A.aaL(A.fl.Ak));this.Acf.S(A.aaL(A.fl.Ak));this.Ace.S(A.aaL(A.fl.Ak));this.
Acd.S(A.aaL(A.fl.Ak));this.AcN.S(A.aaL(A.fl.Ak));this.AcM.S(A.aaL(A.fl.Ak));this.
AcL.S(A.aaL(A.fl.Ak));this.AcE.S(A.aaL(A.fl.Ak));this.AcD.S(A.aaL(A.fl.Ak));this.
Ab9.S(A.aaL(A.fl.Ak));this.Ab8.S(A.aaL(A.fl.Ak));this.Act.S(A.aaL(A.fl.Ak));this.
Acs.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;
this.Aku._Done();this.Asw._Done();this.Background._Done();this.T7._Done();this.T2.
_Done();this.Acf._Done();this.Ace._Done();this.Acd._Done();this.AcN._Done();this.
AcM._Done();this.AcL._Done();this.AcE._Done();this.AcD._Done();this.Ab9._Done();
this.Ab8._Done();this.Act._Done();this.Acs._Done();this.AqS._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Aku._ReInit();this.
Asw._ReInit();this.Background._ReInit();this.T7._ReInit();this.T2._ReInit();this.
Acf._ReInit();this.Ace._ReInit();this.Acd._ReInit();this.AcN._ReInit();this.AcM.
_ReInit();this.AcL._ReInit();this.AcE._ReInit();this.AcD._ReInit();this.Ab9._ReInit(
);this.Ab8._ReInit();this.Act._ReInit();this.Acs._ReInit();this.AqS._ReInit();this.
T7.S(A.aaL(A.fl.Ak));this.T2.S(A.aaL(A.fl.Ak));this.Acf.S(A.aaL(A.fl.Ak));this.Ace.
S(A.aaL(A.fl.Ak));this.Acd.S(A.aaL(A.fl.Ak));this.AcN.S(A.aaL(A.fl.Ak));this.AcM.
S(A.aaL(A.fl.Ak));this.AcL.S(A.aaL(A.fl.Ak));this.AcE.S(A.aaL(A.fl.Ak));this.AcD.
S(A.aaL(A.fl.Ak));this.Ab9.S(A.aaL(A.fl.Ak));this.Ab8.S(A.aaL(A.fl.Ak));this.Act.
S(A.aaL(A.fl.Ak));this.Acs.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P.
_Mark.call(this,D);if((B=this.Aku)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Asw).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.T7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T2)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Acf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ace)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Acd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AcN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcM)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AcL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcE)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AcD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab9)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ab8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Act)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Acs)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AqS)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ResourceMonitor"
};C.AG9={FQ:null,Dn:null,Aw:null,JE:null,HP:null,Uw:null,Bc:null,SE:null,GB:null
,GA:null,Gb:0,A_:0,BkV:false,Init:function(aArg){},Aj:function(Ae){C.Dv.Aj.call(
this,Ae);this.Hz.Y(false);this.H9.Y(false);if(!!this.Dn){this.SE.R(this.Aw.Format(
M1));this.Uw.R(this.Aw.Format(AyD));}if(this.A_===1){this.HP.Y(true);this.HP.H(this.
SE.M);this.HP.L(A.jb.Bm);this.SE.L(this.Background.AR);this.Uw.L(A.jb.Bm);}else if(
this.A_===2){this.HP.Y(true);this.HP.H(this.Uw.M);this.HP.L(A.jb.Bm);this.SE.L(A.
jb.Bm);this.Uw.L(this.Background.AR);}else{this.HP.Y(false);this.SE.L(this.V.AR);
this.Bc.L(this.V.AR);this.Uw.L(this.V.AR);}},QK:function(G){if(this.FM===1)A.pe([
this,this.Vr],this);else if(this.FM===4)A.pe([this,this.AiR],this);else if(this.
FM===5)A.pe([this,this.AiD],this);C.Dv.QK.call(this,G);},Kk:function(G){switch(this.
A_){case 0:C.Dv.Kk.call(this,G);break;case 2:break;default:this.AdM(this);}},Kf:
function(G){switch(this.A_){case 0:C.Dv.Kf.call(this,G);break;default:this.AiC(this
);}},AdO:function(G){var F;if(!!this.Dn)this.UD((F=this.Dn,F[1].call(F[0])));},Aco:
function(E){if(A.aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdO],this.Dn
,0);this.Dn=E;if(!!E)A.zX([this,this.AdO],E,0);if(!!E)A.pe([this,this.AdO],this);
},UD:function(E){if(this.Gb===E)return;this.Gb=E;this.Aw.Initialize(this.Gb);this.
An();},AdM:function(G){this.FM=1;this.An();if(this.Bo.Bw){A.pe([this,this.Vr],this
);this.Bo.Aq(false);}this.Bo.Aq(true);},Vr:function(G){this.Ez(this.A_+1);},Amh:
function(G){this.FM=4;this.An();if(this.Bo.Bw){A.pe([this,this.AiR],this);this.Bo.
Aq(false);}this.Bo.Aq(true);},Amg:function(G){this.FM=5;this.An();if(this.Bo.Bw){
A.pe([this,this.AiD],this);this.Bo.Aq(false);}this.Bo.Aq(true);},AiR:function(G){
var B;var F;var BQ=this.Gb;if(this.A_===1)this.Aw.AnP(this.Aw.Aj4+1);if(this.A_===
2)this.Aw.AnS(this.Aw.Awh+1);this.Aw.AnV(0);this.UD(((B=(this.Aw.J4()|0))<0)?B+0x100000000:
B);if(this.Gb!==BQ){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.
Dn,0);}},AiD:function(G){var B;var F;var BQ=this.Gb;if(this.A_===1)this.Aw.AnP(this.
Aw.Aj4-1);if(this.A_===2)this.Aw.AnS(this.Aw.Awh-1);this.Aw.AnV(0);this.UD(((B=(
this.Aw.J4()|0))<0)?B+0x100000000:B);if(this.Gb!==BQ){if(!!this.Dn)(F=this.Dn,F[
2].call(F[0],this.Gb));A.abo(this.Dn,0);}},DL:function(G){var F;if(!this.N)return;
switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N
,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeR));(F=this.N,F[1].call(
F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vr];}break;case 2:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.
N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Ane
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiC];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Ak2((F=this.N,F[1].call(F[
0])));}},F0:function(G){this.Ez(1);},Hf:function(G){this.Ez(0);},Ez:function(EP){
var F;if(!this.A_)this.FQ.AjM((F=this.N,F[1].call(F[0])));this.A_=EP;this.BkV=true;
if((this.A_<0)||(this.A_>2))this.A_=0;this.DL(this);this.GB.Bw=!!this.A_;this.GA.
Bw=!!this.A_;this.An();},AiC:function(G){if(this.A_>1)this.Ez(this.A_-1);},_Init:
function(aArg){C.Dv._Init.call(this,aArg);A.Core.Bq._Init.call(this.Aw={I:this},
0);A.Core.BG._Init.call(this.JE={I:this},0);A.acg.AL._Init.call(this.HP={I:this}
,0);A.acg.Text._Init.call(this.Uw={I:this},0);A.acg.Text._Init.call(this.Bc={I:this
},0);A.acg.Text._Init.call(this.SE={I:this},0);A.Core.BG._Init.call(this.GB={I:this
},0);A.Core.BG._Init.call(this.GA={I:this},0);this.__proto__=C.AG9;this.H(Va);this.
V.R(AW3);this.V.L(A.jb.Bm);this.Hz.Y(false);this.H9.Y(false);this.JE.Filter=1;this.
HP.H(AW4);this.HP.L(0x55FFFFFF);this.Uw.H(AW5);this.Uw.Jj(true);this.Bc.H(AW6);this.
Bc.A6(0x14);this.Bc.R(AW7);this.SE.H(AW8);this.SE.Jj(true);this.SE.A6(0x14);this.
GB.Filter=4;this.GB.Bw=false;this.GA.Filter=5;this.GA.Bw=false;this.J(this.HP,0);
this.J(this.Uw,0);this.J(this.Bc,0);this.J(this.SE,0);this.JE.BH=[this,this.AdM];
this.Uw.S(A.aaL(A.fl.EM));this.Bc.S(A.aaL(A.fl.EM));this.SE.S(A.aaL(A.fl.EM));this.
GB.BH=[this,this.Amh];this.GB.D3=[this,this.AiR];this.GA.BH=[this,this.Amg];this.
GA.D3=[this,this.AiD];this.FQ=A._NewObject(C.AeK,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.Dv;this.Aw._Done();this.JE._Done();this.HP._Done();this.Uw._Done(
);this.Bc._Done();this.SE._Done();this.GB._Done();this.GA._Done();C.Dv._Done.call(
this);},_ReInit:function(){C.Dv._ReInit.call(this);this.Aw._ReInit();this.JE._ReInit(
);this.HP._ReInit();this.Uw._ReInit();this.Bc._ReInit();this.SE._ReInit();this.GB.
_ReInit();this.GA._ReInit();this.Uw.S(A.aaL(A.fl.EM));this.Bc.S(A.aaL(A.fl.EM));
this.SE.S(A.aaL(A.fl.EM));},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((
B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Dn)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Aw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JE
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Uw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.SE)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GB)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemTime"
};C.CG={B_:null,Am7:null,Aq8:null,Eq:null,Text:null,String:A.jV,BeO:A.jV,Kq:0x12
,ALJ:0,AR:0xFFFFFFFF,Oj:0,AVe:0,Bad:0,BeP:true,G6:function(CP){var LX=(A.Core.AR$.
isPrototypeOf(CP)?CP:null);if(!!LX)this.BDW(this);return A.Core.P.G6.call(this,CP
);},Bl:function(aSize){A.Core.P.Bl.call(this,aSize);A.pe([this,this.Ajw],this);}
,De:function(aFilter){return A.abh(this.Text.De(),this.M.slice(0,2));},R:function(
E){if(this.String===E)return;this.String=E;if(this.BeP){this.BeO=E;this.BeP=false;
}this.ALJ=E.length;A.pe([this,this.Ajw],this);},S:function(E){if(this.B_===E)return;
this.B_=E;A.pe([this,this.Ajw],this);},AZ:function(E){if(this.Am7===E)return;this.
Am7=E;A.pe([this,this.Ajw],this);},Co:function(E){if(this.Aq8===E)return;this.Aq8=
E;A.pe([this,this.Ajw],this);},A6:function(E){if(E===this.Kq)return;this.Kq=E;this.
Text.A6(E);},Ajw:function(G){var B;var ALP=0;if(!this.ALJ){this.Text.Y(false);return;
}this.Text.Y(true);this.Text.R(this.String);this.Text.LB(false);if(!!this.B_){ALP=
this.B_.YH(this.String,0,this.ALJ);if(ALP<(((B=this.M)[2]-B[0])-(2*this.Text.Jm)
)){this.Text.S(this.B_);this.Text.Axo(this.Oj);return;}}this.Text.LB(true);if(!!
this.Am7){ALP=this.Am7.YH(this.String,0,this.ALJ);this.Text.S(this.Am7);this.Text.
Axo(this.AVe);if((ALP<(((B=this.M)[2]-B[0])-(2*this.Text.Jm)))&&(((B=this.Text.De(
))[3]-B[1])<=((B=this.M)[3]-B[1])))return;}if(!!this.Aq8){this.Text.S(this.Aq8);
if(((B=this.Text.De())[3]-B[1])>((B=this.M)[3]-B[1]))this.Text.Axo((((this.Text.
B_.Ascent+this.Text.B_.Descent)*75)/100)|0);}},L:function(E){if(E===this.AR)return;
this.AR=E;this.Text.L(E);},BDW:function(G){this.R(this.BeO);},Rk:function(E){if(
A.aa0(this.Eq,E))return;this.Eq=E;this.Text.Rk(E);},AS8:function(){return A.abh(
this.Text.De(),this.M.slice(0,2));},Afx:function(Ao1){return A.abf(this.M.slice(
0,2),this.Text.Afx(Ao1));},Axo:function(E){if(this.Oj===E)return;this.Oj=E;A.pe([
this,this.Ajw],this);},BoE:function(E){if(this.AVe===E)return;this.AVe=E;A.pe([this
,this.Ajw],this);},BoF:function(E){if(this.Bad===E)return;this.Bad=E;A.pe([this,
this.Ajw],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text.
_Init.call(this.Text={I:this},0);this.__proto__=C.CG;this.H(AH0);this.Aq(false);
this.Text.A1(0x3F);this.Text.H(AH0);this.Text.R(RD);this.J(this.Text,0);},_Done:
function(){this.__proto__=A.Core.P;this.Text._Done();A.Core.P._Done.call(this);}
,_ReInit:function(){A.Core.P._ReInit.call(this);this.Text._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Am7)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aq8)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AutoSizeText"
};C.Aj2={Z:null,IW:null,Ae2:null,Jf:null,Np:null,AeW:null,Ae1:null,Ae0:null,AeX:
null,AeZ:null,AeY:null,Nr:null,N$:null,MK:null,Dh:function(E){C.YI.Dh.call(this,
E);this.IW.L(E);this.Ae2.L(E);this.Jf.L(E);this.Np.L(E);this.MK.L(E);this.AeW.L(
E);this.Nr.L(E);this.N$.L(E);this.Ae1.L(E);this.Ae0.L(E);this.AeX.L(E);this.AeZ.
L(E);this.AeY.L(E);},DY:function(G){C.YI.DY.call(this,G);this.X2(8,1,this.Np);this.
X2(12,1,this.MK);this.X2(11,1,this.AeW);this.X2(7,1,this.Nr);this.X2(14,1,this.N$
);this.X2(1,4,this.IW);this.X2(1,1,this.Ae2);this.X2(4,1,this.Jf);this.X2(22,1,this.
Ae1);this.X2(26,1,this.Ae0);this.X2(30,1,this.AeX);this.X2(19,1,this.AeZ);this.X2(
31,1,this.AeY);this.Text.Y(!this.Z.T5(null,0x1));},X2:function(AJX,Ed,Af$){var ABE=
false;if(!!A._GetAutoObject(A.Device.Device).Am.Filter){var Adz=A._GetAutoObject(
A.Device.Device).Am.Filter.DN(AJX,Ed);if(!!Adz){ABE=true;switch(AJX){case 14:{var
AzR=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(Adz)?Adz:null);if(!!AzR)Af$.
Ax(A._GetAutoObject(A.Device.Converter).A57(AzR.A4));}break;case 7:{var AzR=(A.Device.
GenderFilterCriterion.isPrototypeOf(Adz)?Adz:null);if(!!AzR)Af$.Ax(A._GetAutoObject(
A.Device.Converter).Am9(AzR.A4));}break;case 1:if(Ed===4)Af$.Ax(A.aaL(A.ach.AEa)
);else if(Adz.Operator===4)ABE=false;break;case 22:switch(Adz.Operator){case 0:case
3:Af$.Ax(A.aaL(A.ach.ARf));break;default:Af$.Ax(A.aaL(A.ach.Aj8));}break;case 26:
switch(Adz.Operator){case 0:case 3:Af$.Ax(A.aaL(A.ach.ARd));break;default:Af$.Ax(
A.aaL(A.ach.AvT));}break;default:;}}else if((AJX===1)&&(Ed===4)){ABE=true;Af$.Ax(
A.aaL(A.ach.AeS));}}else if((AJX===1)&&(Ed===4)){ABE=true;Af$.Ax(A.aaL(A.ach.AeS
));}Af$.Y(ABE);},_Init:function(aArg){C.YI._Init.call(this,aArg);A.Core.Z._Init.
call(this.Z={I:this},0);A.acg.Ap._Init.call(this.IW={I:this},0);A.acg.Ap._Init.call(
this.Ae2={I:this},0);A.acg.Ap._Init.call(this.Jf={I:this},0);A.acg.Ap._Init.call(
this.Np={I:this},0);A.acg.Ap._Init.call(this.AeW={I:this},0);A.acg.Ap._Init.call(
this.Ae1={I:this},0);A.acg.Ap._Init.call(this.Ae0={I:this},0);A.acg.Ap._Init.call(
this.AeX={I:this},0);A.acg.Ap._Init.call(this.AeZ={I:this},0);A.acg.Ap._Init.call(
this.AeY={I:this},0);A.acg.Ap._Init.call(this.Nr={I:this},0);A.acg.Ap._Init.call(
this.N$={I:this},0);A.acg.Ap._Init.call(this.MK={I:this},0);this.__proto__=C.Aj2;
this.Z.A1(0x3F);this.Z.H(AH1);this.Z.J5(3);this.IW.H(AH2);this.Ae2.H(Atm);this.Ae2.
Af(true);this.Jf.H(AyE);this.Jf.Af(true);this.Np.H(AW9);this.Np.Af(true);this.AeW.
H(AW_);this.AeW.Af(true);this.Ae1.H(AH3);this.Ae1.Af(true);this.Ae0.H(AH3);this.
Ae0.Af(true);this.AeX.H(AW$);this.AeX.Af(true);this.AeZ.H(AH4);this.AeZ.Af(true);
this.AeY.H(AH4);this.AeY.Af(true);this.Nr.H(AH5);this.Nr.Af(true);this.N$.H(AH6);
this.N$.Af(true);this.Text.R(A.aaR(A.acf.None));this.MK.H(AH5);this.MK.Af(true);
this.Iw(this.Gy,-3);this.Iw(this.D4,-3);this.Iw(this.A$,-3);this.Iw(this.AP,-2);
this.J(this.Z,-2);this.J(this.IW,-2);this.J(this.Ae2,-2);this.J(this.Jf,-2);this.
J(this.Np,-2);this.J(this.AeW,-2);this.J(this.Ae1,-2);this.J(this.Ae0,-2);this.J(
this.AeX,-2);this.J(this.AeZ,-2);this.J(this.AeY,-2);this.J(this.Nr,-2);this.J(this.
N$,-2);this.J(this.MK,0);this.IW.Ax(A.aaL(A.ach.AeS));this.Ae2.Ax(A.aaL(A.ach.AQ4
));this.Jf.Ax(A.aaL(A.ach.AQq));this.Np.Ax(A.aaL(A.ach.AD7));this.AeW.Ax(A.aaL(A.
ach.Ahi));this.Ae1.Ax(A.aaL(A.ach.Aj8));this.Ae0.Ax(A.aaL(A.ach.AvT));this.AeX.Ax(
A.aaL(A.ach.AQ1));this.AeZ.Ax(A.aaL(A.ach.AQ2));this.AeY.Ax(A.aaL(A.ach.AQ0));this.
Nr.Ax(A.aaL(A.ach.AD9));this.N$.Ax(A.aaL(A.ach.AvX));this.MK.Ax(A.aaL(A.ach.AEd)
);},_Done:function(){this.__proto__=C.YI;this.Z._Done();this.IW._Done();this.Ae2.
_Done();this.Jf._Done();this.Np._Done();this.AeW._Done();this.Ae1._Done();this.Ae0.
_Done();this.AeX._Done();this.AeZ._Done();this.AeY._Done();this.Nr._Done();this.
N$._Done();this.MK._Done();C.YI._Done.call(this);},_ReInit:function(){C.YI._ReInit.
call(this);this.Z._ReInit();this.IW._ReInit();this.Ae2._ReInit();this.Jf._ReInit(
);this.Np._ReInit();this.AeW._ReInit();this.Ae1._ReInit();this.Ae0._ReInit();this.
AeX._ReInit();this.AeZ._ReInit();this.AeY._ReInit();this.Nr._ReInit();this.N$._ReInit(
);this.MK._ReInit();this.Text.R(A.aaR(A.acf.None));},_Mark:function(D){var B;C.YI.
_Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IW)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ae2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Np)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AeW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae1)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ae0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeX)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AeZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeY)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Nr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
N$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.MK)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderFilter"};C.AmI={Ia:null,CC:function(G){if(A._GetAutoObject(
A.Device.Device).Bt.Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(
A.Device.Device).Bt.HN().toFixed(),0,null);this.Ia.Gu();this.Ia.OnSetAnimalId(A.
_GetAutoObject(A.Device.Helper).W.Id);C.Rt.CC.call(this,G);},Aok:function(){C.Rt.
Aok.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case 3:{this.
Background.L(A._GetAutoObject(A.acj.Temperature).BAU(A._GetAutoObject(A.Device.Helper
).W.AnimalType,A._GetAutoObject(A.Device.Device).LF));this.C$.L(A._GetAutoObject(
A.acj.Temperature).BAX(A._GetAutoObject(A.Device.Helper).W.AnimalType,A._GetAutoObject(
A.Device.Device).LF));this.JZ.L(A._GetAutoObject(A.acj.Temperature).BAV(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LF));this.HI.L(A.
_GetAutoObject(A.acj.Temperature).BAW(A._GetAutoObject(A.Device.Helper).W.AnimalType
,A._GetAutoObject(A.Device.Device).LF));this.MY.L(this.JZ.AR);this.TemperatureUnit.
L(this.JZ.AR);}break;default:;}},Aag:function(){C.Rt.Aag.call(this);switch(A._GetAutoObject(
A.Device.Device).MeasureState){case 3:{this.N.Cu(A.aaL(A.ach.ARq));this.N.C6(A.aaL(
A.ach.Anf));}break;case 4:{this.N.Cu(null);this.N.C6(A.aaL(A.ach.Av5));}break;default:;
}},W$:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
case 1:if((A._GetAutoObject(A.Device.Device).LF>3240)&&(A._GetAutoObject(A.Device.
Device).LF<5460)){A._GetAutoObject(A.Device.Device).Ah0();A._GetAutoObject(A.Device.
Device).UpdateMeasureState(3);}break;case 3:{this.Ia.OnSetTemperature(A._GetAutoObject(
A.Device.Device).LF);var B3=A._GetAutoObject(A.Device.Converter).AsZ(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LF);this.Ia.OnSetRatingTemperature(
B3);this.Ia.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();
}break;case 4:this.ALd(this);break;default:;}},Ak9:function(G){C.Rt.Ak9.call(this
,G);switch(A._GetAutoObject(A.Device.Device).MeasureState){case 3:A._GetAutoObject(
A.Device.Device).Dq(9);break;case 4:this.ALd(this);break;default:;}},Ayh:function(
){C.Rt.Ayh.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
3:this.JZ.R(A._GetAutoObject(A.acj.Temperature).BA3(A._GetAutoObject(A.Device.Helper
).W.AnimalType,A._GetAutoObject(A.Device.Device).LF));break;default:;}},Ayi:function(
){C.Rt.Ayi.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
3:{A._GetAutoObject(A.Device.Device).WY(A._GetAutoObject(A.acj.Temperature).BAY(
A._GetAutoObject(A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).
LF));this.Jp.Aq(true);}break;case 4:{A._GetAutoObject(A.Device.Device).WY(16711680
);this.Jp.Aq(true);}break;default:this.Jp.Aq(false);}},AVr:function(){this.C$.Ax(
A.aaL(A.ach.Av4));this.C$.Cx(A._GetAutoObject(A.acj.Temperature).BA4(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LF));this.N9.Cx(
0);},_Init:function(aArg){C.Rt._Init.call(this,aArg);this.__proto__=C.AmI;this.Du(
C.IU);this.Ia=A._NewObject(A.Device.Rating,0);},_Mark:function(D){var B;C.Rt._Mark.
call(this,D);if((B=this.Ia)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::AnimalActionTemperatureScreen"
};C.AhN={Oi:null,DM:null,Iq:null,Bc:null,AuT:null,String:A.jV,Ax7:A.jV,MN:7,Akl:
2,K3:0,AVE:false,Init:function(aArg){},Bl:function(aSize){A.Core.P.Bl.call(this,
aSize);this.DM.H([0,0,aSize[0]-this.Akl,(aSize[1]/2)|0]);if(aSize[1]<=40)this.DM.
S(A.aaL(A.fl.Bh));else this.DM.S(A.aaL(A.fl.Ak));this.Iq.S(this.DM.B_);this.Iq.H(
this.DM.M);this.Bc.H([].concat([0,aSize[1]-2],aSize));A.pe([this,this.W2],this);
},R:function(E){if(this.String===E)return;this.String=E;this.DM.R(E);},AhJ:function(
E){if(this.Ax7===E)return;this.Ax7=E;this.Iq.R(E);},Acn:function(E){this.MN=E;if(
E<10)this.ATY(2);else if(E<40)this.ATY(1);else this.ATY(0);A.pe([this,this.W2],this
);},W2:function(G){var B;while(!!this.Bc.Ai)this.HS(this.Bc.Ai);if(this.MN>1){var
Adu=this.APn();var A25=this.APl();var ApG=(((B=this.M)[3]-B[1])/2)|0;var x1;var x2;
var AAw;var ALD;var Aus;var Amo=null;if(!!this.Oi&&(this.Oi.A0>0))Amo=this.Oi.K_;
while((Adu>=A25)&&(Adu>0)){var At4=A._NewObject(C.AjG,0);x1=Math.round(((((B=this.
M)[2]-B[0])-this.Akl)*(((Adu-A25)/86400)|0))/this.MN)|0;x2=Math.round(((((B=this.
M)[2]-B[0])-this.Akl)*((((Adu-A25)/86400)|0)+1))/this.MN)|0;while(!!Amo&&(Amo.Timestamp>=
Adu)){if(Amo.Timestamp<(Adu+86400))At4.OJ(Amo.A4,Amo.Timestamp);Amo=Amo.Ai;}var AuE=
0;if(At4.A0>0)AuE=((((((B=this.M)[3]-B[1])/2)|0)-((B=this.Bc.M)[3]-B[1]))/At4.A0
)|0;else if(this.MN<10){AuE=((((B=this.M)[3]-B[1])/2)|0)-((B=this.Bc.M)[3]-B[1]);
Aus=A._NewObject(A.acg.Text,0);Aus.H([x1,ApG,x2,ApG+AuE]);Aus.S(A.aaL(A.fl.Bh));
Aus.L(A.jb.Text);Aus.R(A.aaR(A.acf.Afu));this.J(Aus,0);}var AKq=At4.K_;var O=0;while(
!!AKq){if(O>=At4.A0)throw new Error(AXa);AAw=A._NewObject(A.acg.AL,0);AAw.L(A._GetAutoObject(
A.acj.Assessment).QH(AKq.A4));if(O===(At4.A0-1))AAw.H([x1,ApG+(O*AuE),x2,this.Bc.
M[1]]);else AAw.H([x1,ApG+(O*AuE),x2,ApG+((O+1)*AuE)]);this.J(AAw,0);AKq=AKq.Ai;
O=O+1;}if(this.AVE){var BzD=A._GetAutoObject(A.Device.Helper).AqH(A._GetAutoObject(
A.Device.Helper).Dt());var BzC=A._GetAutoObject(A.Device.Helper).AqH(Adu);if(BzD===
BzC){var AL6=A._NewObject(A.acg.AeF,0);AL6.L(A.jb.Text);var Bfb=(x1+this.Akl)+(((
x2-x1)/2)|0);AL6.H([Bfb-4,this.Bc.M[1]-4,Bfb+4,this.Bc.M[1]]);AL6.ZL(this.AuT);this.
J(AL6,0);}}Adu=Adu-86400;if(this.Akl>0){ALD=A._NewObject(A.acg.AL,0);ALD.H([x1,ApG
,x1+this.Akl,ApG+((((B=this.M)[3]-B[1])/2)|0)]);ALD.L(A.jb.Bc);this.J(ALD,0);}}}
},Acp:function(E){this.Oi=E;A.pe([this,this.W2],this);},ATY:function(E){if(this.
Akl===E)return;this.Akl=E;A.pe([this,this.W2],this);},Dh:function(E){if(this.K3===
E)return;this.K3=E;this.DM.L(E);this.Iq.L(E);},APl:function(){var B;return this.
APn()-(((((B=this.MN)<0)?B+0x100000000:B)-1)*86400);},APn:function(){return A._GetAutoObject(
A.Device.Converter).Ah4();},BoJ:function(E){if(this.AVE===E)return;this.AVE=E;A.
pe([this,this.W2],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.
acg.Text._Init.call(this.DM={I:this},0);A.acg.Text._Init.call(this.Iq={I:this},0
);A.acg.AL._Init.call(this.Bc={I:this},0);C.Ayf._Init.call(this.AuT={I:this},0);
this.__proto__=C.AhN;this.H(BC);this.Aq(false);this.DM.H(AH7);this.DM.Hp(5);this.
DM.A6(0x11);this.DM.L(A.jb.Text);this.Iq.H(AH7);this.Iq.Hp(5);this.Iq.A6(0x14);this.
Iq.L(A.jb.Text);this.Bc.H(AXb);this.Bc.L(A.jb.Bc);this.K3=A.jb.Text;this.AuT.H(AXc
);this.J(this.DM,0);this.J(this.Iq,0);this.J(this.Bc,0);this.DM.S(A.aaL(A.fl.Ak)
);this.Iq.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=A.
Core.P;this.DM._Done();this.Iq._Done();this.Bc._Done();this.AuT._Done();A.Core.P.
_Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.DM._ReInit(
);this.Iq._ReInit();this.Bc._ReInit();this.AuT._ReInit();this.DM.S(A.aaL(A.fl.Ak
));this.Iq.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P._Mark.call(this,
D);if((B=this.Oi)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DM)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Iq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AuT)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RatingHistoryItem"};C.A6b={Ai:null,Timestamp:0,A4:0,_Init:function(
aArg){this.__proto__=C.A6b;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::AssessmentRecord"};C.AjG={K_:null,M$:null,A0:0,OJ:
function(A8,Qy){var Hj;Hj=A._NewObject(C.A6b,0);Hj.A4=A8;Hj.Timestamp=Qy;if(!this.
K_){this.K_=Hj;this.M$=Hj;this.A0=1;}else{this.M$.Ai=Hj;this.M$=Hj;this.A0=this.
A0+1;}},_Init:function(aArg){this.__proto__=C.AjG;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
K_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.M$)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::AssessmentRecordList"};C.En={Z:null,Ay:null,Init:function(
aArg){A.pe([this,this.M2],this);},DG:function(G){var B;var Fm=0;var X=this.AV;switch(
this.Cs.CR){case 6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;
default:;}X=this.QY(X,Fm,0x414);if(!!X)this.Bb(X);if(!!X&&((X.U&0x400)===0x400))
this.Z.HL(X,true,null,null);this.DL(this);},Amf:function(G){A._GetAutoObject(C.A7
).FD();},Ap1:function(G){var B;if(!!(C.Cn.isPrototypeOf(B=this.AV)?B:null).AgL)A.
pe((C.Cn.isPrototypeOf(B=this.AV)?B:null).AgL,this);},Fo:function(G){var B;this.
Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.
Z.Bs[1]);},DL:function(G){var B;var G2=(C.Cn.isPrototypeOf(B=this.AV)?B:null);if(
!!G2){this.N.HA(A.jV);this.N.CT(G2.Ax_);this.N.Jo.C0(255);this.N.GZ.C0(G2.AxF);this.
N.AFE(G2.AvH);this.N.AnN(G2.Am8);this.N.C5(G2.AQV);this.N.C6(G2.Arp);G2.A3_(this
);}},M2:function(s){this.DL(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);
A.Core.Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.
__proto__=C.En;this.Background.H(Qs);this.Background.L(A.jb.CV);this.N.H(Vc);this.
N.Aq(false);this.N.Y(true);this.Z.H(Fi);this.Z.J5(1);this.Ay.H(Iz);this.J(this.Z
,0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Z._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.Z._ReInit();this.Ay._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DeviceScreen"
};C.AUI={NT:null,ATD:null,Aei:null,V0:null,GY:null,PopupTimeout:null,Acu:null,AgW:
null,PopupIdToString:null,AtZ:null,Text:A.jV,AkT:A.jV,AKJ:A.jV,Ale:0,ALR:-1,AzP:-
1,ALk:0,AUK:0,A3d:false,CS:function(){this.A$B(this.PopupIdToString.BT(this.AUK)
);},Init:function(aArg){this.Bqc(this);},Bh0:function(G){var B;if(this.Ale>0){this.
A$P((this.Ale/1000)|0);this.PopupTimeout.WX(0);this.PopupTimeout.P$(1000);this.PopupTimeout.
StartTimer(this);}else this.PopupTimeout.Ax6(this);},BhW:function(G){var Nd=this.
Text;var Agc=this.AkT;var ALi=A.abi(16,A.jV,null);var index=0;var AzK=0;while(Agc
!==A.jV){AzK=Agc.indexOf(A.Device.PopupParamSeparator,0);if(AzK!==-1){ALi.Set(index
,A.ab1(Agc,AzK,(Agc.length-AzK)+1));Agc=A.ab1(Agc,0,AzK+1);index=index+1;if(index>=
16){A.ab5("%s",(AXd+Agc)+AXe);Agc=A.jV;}}else{ALi.Set(index,Agc);Agc=A.jV;}}index=
0;while(index<Nd.length){if((Nd.charCodeAt(index)||0)===0x7B){var BeN=Nd.indexOf(
String.fromCharCode(0x7D),index);if(BeN===-1){A.ab5("%s",(((AXf+Nd)+AXg)+index.toFixed(
))+AfT);index=Nd.length;}else{var BgF=(BeN-index)-1;var A4K=A.abW(Nd,index+1,BgF
);var ALh=A.wz(A4K,-1,10);Nd=A.ab1(Nd,index,BgF+2);if(A4K===AXh)this.Bo1(index);
else if(((ALh>0)&&(ALh<=16))&&(this.AkT!==A.jV)){Nd=A.abU(Nd,ALi.Get(ALh-1),index
);if(this.A3d===true)this.Bo0(A.wz(ALi.Get(ALh-1),0,10));}else A.ab5("%s",(AXi+A4K
)+AXj);}}index=index+1;}this.BoZ(Nd);},CC:function(G){A.pe([this,this.Bh0],this);
},Aj:function(Ae){var B;this.Aei.H(A.aaT(this.GY.De(),Ah$));this.V0.H(A.aaT(this.
GY.De(),Ah$));if(!!this.NT){this.NT.H(A.abM(this.NT.M,this.GY.M[0]));this.NT.H(A.
abO(this.NT.M,this.GY.M[3]+10));this.NT.H(A.abL(this.NT.M,(B=this.GY.M)[2]-B[0])
);this.NT.H(A.abI(this.NT.M,8));this.Aei.H(A.abh(A.aaT(this.GY.De(),Ah$),AH8));this.
V0.H(A.abh(A.aaT(this.GY.De(),Ah$),AH8));}else{this.Aei.H(A.aaT(this.GY.De(),Ah$
));this.V0.H(A.aaT(this.GY.De(),Ah$));}},DG:function(G){var JM=(A.Core.BG.isPrototypeOf(
G)?G:null);if((JM.CR===4)&&((this.V0.M[1]+this.M[1])<this.M[1])){this.GY.H(A.abO(
this.GY.M,this.GY.M[1]+28));this.An();}else if((JM.CR===5)&&((this.V0.M[3]+this.
M[1])>this.N.M[1])){this.GY.H(A.abO(this.GY.M,this.GY.M[1]-28));this.An();}if((JM.
CR===6)&&!!this.D2().CE)this.D2().AFN(1);else if((JM.CR===7)&&!!this.D2().Ce)this.
D2().AFN(3);},H1:function(G){switch(this.D2().Ahz){case 1:this.Amf(this);break;case
3:this.Ap1(this);break;case 2:this.AA5(this);break;case 0:break;default:A.ab5("%s%e"
,AXk,this.D2().Ahz);}},Amf:function(G){var B;(B=this.D2().CE)?B[1].call(B[0],this
):null;},Ap1:function(G){var B;(B=this.D2().Ce)?B[1].call(B[0],this):null;},AA5:
function(G){var B;(B=this.D2().Cf)?B[1].call(B[0],this):null;},L3:function(G){this.
N.IX.L((this.N.IX.AR&0x00FFFFFF)|(100<<24));},E7:function(G){var B;this.PopupTimeout.
Ax6(this);},A$B:function(E){if(this.Text===E)return;this.Text=E;A.pe([this,this.
BhW],this);},BB9:function(G){var B;this.A$P(this.AzP-1);if(this.AzP<=0){this.PopupTimeout.
Ax6(this);(B=this.ATD)?B[1].call(B[0],this):null;}},A$D:function(E){if(this.Ale===
E)return;this.Ale=E;A.pe([this,this.Bh0],this);},A$o:function(E){if(this.AkT===E
)return;this.AkT=E;A.pe([this,this.BhW],this);},BoZ:function(E){if(this.AKJ===E)
return;this.AKJ=E;this.ABX(this);this.BzK(this);},ABX:function(G){if((this.AzP!==-
1)&&(this.ALR!==-1)){var BAC=this.AtZ.Format(AXl);this.GY.R(A.abU(this.AKJ,BAC,this.
ALR));}else this.GY.R(this.AKJ);this.GY.H(AH9);},Bo1:function(E){if(this.ALR===E
)return;this.ALR=E;this.ABX(this);},A$P:function(E){if(this.AzP===E)return;this.
AzP=E;this.AtZ.AGg(E);A.pe([this,this.ABX],this);},BzK:function(G){this.GY.De();
if(this.GY.M[1]<=this.M[1])this.GY.H(A.abO(this.GY.M,28));this.An();},A$R:function(
E){if(this.A3d===E)return;this.A3d=E;if(E===true)A.pe([this,this.BCJ],this);},BCJ:
function(G){if(!this.NT){this.NT=A._NewObject(A.acs.ADX,0);this.NT.Gh(0);this.NT.
EY(100);this.NT.OnSetAppearance(this.Acu);this.J(this.NT,0);this.AhQ(this.NT,this.
GY);}this.NT.By(this.ALk);},Bo0:function(E){if(this.ALk===E)return;this.ALk=E;if(
!!this.NT)this.NT.By(this.ALk);},Bqc:function(G){var B;this.N.C0(0);this.AgW.An_(
this);},Boy:function(E){if(this.AUK===E)return;this.AUK=E;},_Init:function(aArg){
C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.Aei={I:this},0);A.acg.BY._Init.
call(this.V0={I:this},0);A.acg.Text._Init.call(this.GY={I:this},0);A.Core.Timer.
_Init.call(this.PopupTimeout={I:this},0);A.acs.ADY._Init.call(this.Acu={I:this},
0);A.acl.Gp._Init.call(this.AgW={I:this},0);A.Device.PopupIdToString._Init.call(
this.PopupIdToString={I:this},0);A.Core.Bq._Init.call(this.AtZ={I:this},0);this.
__proto__=C.AUI;var B;this.H(Cg);this.Background.H(Fi);this.Background.L(0x88FFFFFF
);this.Background.Y(false);this.Eo.Aq(false);this.Eo.Y(false);this.Aei.H(AH_);this.
Aei.L(A.jb.CM);this.V0.H(AH_);this.V0.NB(2);this.V0.L(A.jb.Text);this.GY.H(AH9);
this.GY.Hp(10);this.GY.Jj(true);this.GY.BoX(0);this.GY.LB(true);this.GY.L(A.jb.Text
);this.PopupTimeout.P$(0);this.Acu.A$I(0);this.Acu.A$G(A.jb.AV);this.Acu.A$F(0);
this.Acu.AGv(AHP);this.AgW.HR(1);this.AgW.B5=255;this.AgW.Cy=0;this.Iw(this.Eo,-
1);this.J(this.Aei,0);this.J(this.V0,0);this.J(this.GY,0);this.GY.S(A.aaL(A.fl.Ag
));this.PopupTimeout.MS=[this,this.BB9];this.Acu.A$H(A.aaL(A.ach.N_));this.Acu.A$E(
A.aaL(A.ach.N_));this.AgW.Q=[B=this.N,B.AwE,B.A1b];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Aei._Done();this.V0._Done();this.GY._Done();this.PopupTimeout.
_Done();this.Acu._Done();this.AgW._Done();this.PopupIdToString._Done();this.AtZ.
_Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.
Aei._ReInit();this.V0._ReInit();this.GY._ReInit();this.PopupTimeout._ReInit();this.
Acu._ReInit();this.AgW._ReInit();this.PopupIdToString._ReInit();this.AtZ._ReInit(
);this.GY.S(A.aaL(A.fl.Ag));this.CS();},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.NT)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ATD)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aei)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.V0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GY)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.PopupTimeout)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Acu).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.AgW)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.PopupIdToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AtZ)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::PopUpWindow"};C.Ll={Aj:function(Ae
){C.Cn.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=A.jb.Text;
G1=A.jb.Bm;}if(!this.LW){this.Background.L(FX);this.V.L(A.jb.Ang);}else if(this.
QL){this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else if(this.KS){this.Background.
L(A.jb.AV);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}},_Init:function(
aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.Ll;},_className:"Application::DarkThemeMenuItem"
};C.Anv={AdS:0,_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.
Anv;},_className:"Application::MenuItemPopUp"};C.OverlayMenu={AaZ:function(G){A.
_GetAutoObject(A.Device.Device).Dq(0);},Lw:function(){if(!this.BR){this.BR=A._NewObject(
C.N,0);this.BR.Ce=[this,this.A3$];this.BR.Cf=null;this.BR.CE=[this,this.AaZ];this.
BR.CT(A.aaR(A.acf.Ok));this.BR.Cu(null);this.BR.C5(A.aaL(A.ach.AeQ));}return this.
BR;},A3$:function(G){var B;if(!!(C.Cn.isPrototypeOf(B=this.AV)?B:null))(C.Cn.isPrototypeOf(
B=this.AV)?B:null).H1(this);},CC:function(G){},AJi:function(s){this.CC(s);},E7:function(
G){},Ay6:function(s){this.E7(s);},_Init:function(aArg){C.AbC._Init.call(this,aArg
);this.__proto__=C.OverlayMenu;},_className:"Application::OverlayMenu"};C.AQk={Wq:
null,Y6:null,YY:null,Init:function(aArg){this.Bb(this.Wq);},Vz:function(G){var Aa=(
C.Cn.isPrototypeOf(G)?G:null);if(!Aa)return;if(Aa===this.Y6)A._GetAutoObject(A.Device.
Device).AW(6,true,A.jV,0,[this,this.BCX]);else if(Aa===this.Wq)A._GetAutoObject(
A.Device.Device).AW(9,true,A.jV,0,[this,this.BDg]);else if(Aa===this.YY)A._GetAutoObject(
C.A7).Cc(4);else throw new Error(Atn);A._GetAutoObject(A.Device.Device).Dq(0);},
BCX:function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(
As.PopupState===7))A._GetAutoObject(A.Device.Device).AGT();},BDg:function(G){var
As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===7))
A._GetAutoObject(A.Device.Device).AxX();},_Init:function(aArg){C.OverlayMenu._Init.
call(this,aArg);C.Ll._Init.call(this.Wq={I:this},0);C.Ll._Init.call(this.Y6={I:this
},0);C.Ll._Init.call(this.YY={I:this},0);this.__proto__=C.AQk;this.H(Ac7);this.Wq.
H(BC);this.Wq.Aq(true);this.Wq.T(A.aaR(A.acf.Bav));this.Wq.Bi(true);this.Y6.H(IA
);this.Y6.Aq(true);this.Y6.T(A.aaR(A.acf.Bac));this.Y6.Bi(true);this.YY.H(Qt);this.
YY.Aq(true);this.YY.T(A.aaR(A.acf.S_));this.YY.Bi(true);this.J(this.Wq,0);this.J(
this.Y6,0);this.J(this.YY,0);this.Wq.AQ=[this,this.Vz];this.Y6.AQ=[this,this.Vz];
this.YY.AQ=[this,this.Vz];this.Init(aArg);},_Done:function(){this.__proto__=C.OverlayMenu;
this.Wq._Done();this.Y6._Done();this.YY._Done();C.OverlayMenu._Done.call(this);}
,_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Wq._ReInit();this.Y6._ReInit(
);this.YY._ReInit();this.Wq.T(A.aaR(A.acf.Bav));this.Y6.T(A.aaR(A.acf.Bac));this.
YY.T(A.aaR(A.acf.S_));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);
if((B=this.Wq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y6)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.YY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HomeOverlayMenu"
};C.GN={AaV:null,OverlayMenu:null,W6:null,A45:null,Lk:null,A4J:null,AkV:null,Og:
null,AAC:100,BdG:false,Init:function(aArg){var B;A.zX([this,this.Bf9],[B=A._GetAutoObject(
A.Device.Device),B.AwF,B.Azd],0);A.zX([this,this.Bf4],[B=A._GetAutoObject(A.Device.
Device),B.ATi,B.A0$],0);A.zX([this,this.A33],[B=A._GetAutoObject(A.Device.Device
),B.Aws,B.Ay8],0);A.zX([this,this.BBF],[B=A._GetAutoObject(A.Device.Device),B.Awp
,B.Ay7],0);A.zX([this,this.BBG],[B=A._GetAutoObject(A.Device.Device),B.A9x,B.Bb9
],0);A.zX([this,this.Ap2],[B=A._GetAutoObject(A.Device.Device),B.ATu,B.A1i],0);A.
zX([this,this.Bgn],[B=A._GetAutoObject(A.Device.Device),B.UB,B.Vj],0);A.pe([this
,this.Bf9],this);A.pe([this,this.Bf4],this);A.pe([this,this.Ap2],this);A.pe([this
,this.Bgn],this);this.A45.Au([B=this.W6,B.AE1,B.ZD]);this.J(this.W6,0);this.Bb(this.
W6);this.Bzn(this);},Aj:function(Ae){},Bf4:function(G){var B;if(A._GetAutoObject(
A.Device.Device).AEN){if(!this.AaV){this.AaV=A._NewObject(C.AsL,0);this.AaV.H(A.
abJ(this.AaV.M,this.W6.M.slice(0,2)));this.AaV.H(A.abO(this.AaV.M,this.W6.M[3]-((
B=this.AaV.M)[3]-B[1])));this.J(this.AaV,1);}}else{if(!!this.AaV)this.HS(this.AaV
);this.AaV=null;}},Bf9:function(G){switch(A._GetAutoObject(A.Device.Device).OverlayMenu
){case 0:this.Dq(null);break;case 1:this.Dq(A._NewObject(C.AQk,0));break;case 8:
this.Dq(A._NewObject(C.AMC,0));break;case 2:this.Dq(A._NewObject(C.AMz,0));break;
case 3:this.Dq(A._NewObject(C.AMG,0));break;case 4:this.Dq(A._NewObject(C.AU3,0)
);break;case 5:this.Dq(A._NewObject(C.AWA,0));break;case 6:this.Dq(A._NewObject(
C.AUD,0));break;case 7:this.Dq(A._NewObject(C.AmK,0));break;case 11:this.Dq(A._NewObject(
C.AM_,0));break;case 12:this.Dq(A._NewObject(C.AM9,0));break;case 9:this.Dq(A._NewObject(
C.ASu,0));break;case 10:this.Dq(A._NewObject(C.AM5,0));break;case 14:this.Dq(A._NewObject(
C.ASq,0));break;case 15:this.Dq(A._NewObject(C.ASr,0));break;case 13:this.Dq(A._NewObject(
C.ASs,0));break;case 16:this.Dq(A._NewObject(C.ANt,0));break;case 17:this.Dq(A._NewObject(
C.AUS,0));break;default:throw new Error(AXm+A._GetAutoObject(A.Device.Device).OverlayMenu.
toFixed());}},Dq:function(E){var B;if(this.OverlayMenu===E)return;if(!!this.OverlayMenu
){A._GetAutoObject(C.W0).Ar0(null);this.Og.AqX(this.OverlayMenu,A._GetAutoObject(
C.Ax0),null,null,[B=this.OverlayMenu,B.Ay6],null,true);this.Bb(this.W6);}this.OverlayMenu=
E;if(!!this.OverlayMenu){this.Og.AkX(this.OverlayMenu,A._GetAutoObject(C.AxZ),null
,null,null,null,null,[B=this.OverlayMenu,B.AJi],null,false);this.Bb(this.Og);A._GetAutoObject(
C.W0).Ar0(this.OverlayMenu.Lw());}else if(!!this.Lk){this.Bb(this.Og);A._GetAutoObject(
C.W0).Ar0(this.Lk.AkA().Lw());}},AhE:function(E){var B;if(this.Lk===E)return;if(
!!this.Lk){A._GetAutoObject(C.W0).Ar0(null);this.Og.AqX(this.Lk.AkA(),A._GetAutoObject(
C.Afz),null,null,[B=this.Lk.AkA(),B.Ay6],null,false);this.Bb(this.W6);}this.Lk=E;
if(!!this.Lk){this.Og.AkX(this.Lk.AkA(),A._GetAutoObject(C.Afz),null,null,null,null
,null,[this,this.BmW],null,false);this.Bb(this.Og);A._GetAutoObject(C.W0).Ar0(this.
Lk.AkA().Lw());}else if(!!this.OverlayMenu){this.Bb(this.Og);A._GetAutoObject(C.
W0).Ar0(this.OverlayMenu.Lw());}},Bzn:function(G){var B;var F;this.J(this.A4J,0);(
F=A._GetAutoObject(C.W0),F.H(A.abO(F.M,((B=this.M)[3]-B[1])-((B=A._GetAutoObject(
C.W0).M)[3]-B[1]))));this.ZT(this.Og);},A33:function(G){if(A._GetAutoObject(A.Device.
Device).AmR)switch(A._GetAutoObject(A.Device.Device).In){case 4:case 38:case 5:break;
case 39:A._GetAutoObject(C.A7).Acr(4);break;default:if(A._GetAutoObject(A.Device.
Device).Abm<98)A._GetAutoObject(C.A7).Cc(4);}else{this.AAC=100;this.BdQ();}},BBF:
function(G){this.BdQ();},BdQ:function(){if(!A._GetAutoObject(A.Device.Device).AmR
){if(A._GetAutoObject(A.Device.Device).Abm<=2){if(this.AAC>2)switch(A._GetAutoObject(
A.Device.Device).In){case 38:break;case 4:case 39:A._GetAutoObject(C.A7).Acr(38);
break;default:A._GetAutoObject(C.A7).Cc(38);}}else if(A._GetAutoObject(A.Device.
Device).Abm<=10){if(this.AAC>10)switch(A._GetAutoObject(A.Device.Device).In){case
39:break;case 4:case 38:A._GetAutoObject(C.A7).Acr(39);break;default:A._GetAutoObject(
C.A7).Cc(39);}}else if(A._GetAutoObject(A.Device.Device).Abm<=20){if(this.AAC>20
)switch(A._GetAutoObject(A.Device.Device).In){case 39:break;case 4:case 38:A._GetAutoObject(
C.A7).Acr(39);break;default:A._GetAutoObject(C.A7).Cc(39);}}else switch(A._GetAutoObject(
A.Device.Device).In){case 38:case 4:case 39:A._GetAutoObject(C.A7).FD();break;default:;
}this.AAC=A._GetAutoObject(A.Device.Device).Abm;}},BBG:function(G){switch(A._GetAutoObject(
A.Device.Device).AqK){case 0:break;case 1:{A._GetAutoObject(A.Device.Device).AW(
40,true,A.jV,0,null);A._GetAutoObject(A.Device.Device).AnK(0);}break;case 2:{A._GetAutoObject(
A.Device.Device).AW(75,true,A.jV,0,null);A._GetAutoObject(A.Device.Device).AnK(0
);}break;default:A.ab5("%s",AXn+A._GetAutoObject(A.Device.Device).AqK.toFixed());
}},Ap2:function(G){switch(A._GetAutoObject(A.Device.Device).SyncState){case 1:{A.
_GetAutoObject(A.Device.Device).Dq(0);A._GetAutoObject(C.A7).Cc(5);}break;case 0:
if(A._GetAutoObject(A.Device.Device).In===5)A._GetAutoObject(C.A7).Acr(3);break;
default:;}},Bgn:function(G){switch(A._GetAutoObject(A.Device.Device).Qi.Aaf){case
0:case 1:case 2:A._GetAutoObject(A.Device.Device).UI(false);break;case 5:{A._GetAutoObject(
A.Device.Device).WY(65535);A._GetAutoObject(A.Device.Device).UI(true);}break;case
3:{A._GetAutoObject(A.Device.Device).WY(255);A._GetAutoObject(A.Device.Device).UI(
true);}break;case 4:{A._GetAutoObject(A.Device.Device).WY(16776960);A._GetAutoObject(
A.Device.Device).UI(true);}break;case 6:{A._GetAutoObject(A.Device.Device).WY(16711935
);A._GetAutoObject(A.Device.Device).UI(true);}break;default:A.ab5("%s",AXo+A._GetAutoObject(
A.Device.Device).Qi.Aaf.toFixed());}this.BoY(A._GetAutoObject(A.Device.Helper).ARX(
));},BmW:function(G){var B;this.Lk.AkA().CC(this);this.Lk.BB7(this);},BoY:function(
E){if(this.BdG===E)return;this.BdG=E;if(E){if(A._GetAutoObject(A.Device.Device).
In===3)A._GetAutoObject(C.A7).Cc(27);else if(A._GetAutoObject(A.Device.Device).In
!==27)A._GetAutoObject(A.Device.Device).AW(111,true,A.jV,0,null);}else if(A._GetAutoObject(
A.Device.Device).In===27)A._GetAutoObject(A.Device.Device).AW(112,true,A.jV,0,[this
,this.A10]);},A10:function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null
);if((!!As&&(As.Id===112))&&(As.PopupState===7))A._GetAutoObject(C.A7).Acr(85);}
,BlZ:function(){return this.Lk;},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);C.AkV._Init.call(this.AkV={I:this},0);C.Og._Init.call(this.Og={I:this},0);this.
__proto__=C.GN;this.H(Cg);this.Og.H(Qs);this.J(this.Og,0);this.W6=A._NewObject(C.
W6,0);this.A45=A._GetAutoObject(C.A7);this.AkV.AOb=[this,this.BlZ,this.AhE];this.
A4J=A._GetAutoObject(C.W0);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.
P;this.AkV._Done();this.Og._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.AkV._ReInit();this.Og._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.AaV)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.OverlayMenu)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.W6)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.A45)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Lk)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.A4J)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.AkV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Og)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Content"};C.AbC={A$2:
null,BR:null,N:null,Cs:null,Ann:null,Anp:null,Q8:null,Ano:null,Anl:null,Anr:null
,Anm:null,DG:function(G){var Fm=0;var X=this.AV;switch(this.Cs.CR){case 6:Fm=2;break;
case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.QY(X,Fm,0x14
);if(!!X)this.Bb(X);},BcI:function(s){this.DG(s);},Amf:function(G){var D8=(A.Core.
BG.isPrototypeOf(G)?G:null);if(D8.AcC&&(this.D2().AsG===false))return;A.pe(this.
D2().CE,this);},AJv:function(s){this.Amf(s);},Ap1:function(G){var D8=(A.Core.BG.
isPrototypeOf(G)?G:null);if(D8.AcC&&(this.D2().ZS===false))return;A.pe(this.D2().
Ce,this);},AJx:function(s){this.Ap1(s);},H1:function(G){if(this.Q8.AcC)return;},
Alx:function(s){this.H1(s);},AA5:function(G){var D8=(A.Core.BG.isPrototypeOf(G)?
G:null);if(D8.AcC&&(this.D2().W3===false))return;A.pe(this.D2().Cf,this);},AJw:function(
s){this.AA5(s);},D2:function(){if(!!this.Lw())return this.BR;else return this.N;
},Lw:function(){return this.BR;},Gv:function(E){this.A$2=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);C.N._Init.call(this.N={I:this},0);A.Core.BG._Init.
call(this.Cs={I:this},0);A.Core.BG._Init.call(this.Ann={I:this},0);A.Core.BG._Init.
call(this.Anp={I:this},0);A.Core.BG._Init.call(this.Q8={I:this},0);A.Core.BG._Init.
call(this.Ano={I:this},0);A.Core.BG._Init.call(this.Anl={I:this},0);A.Core.BG._Init.
call(this.Anr={I:this},0);A.Core.BG._Init.call(this.Anm={I:this},0);this.__proto__=
C.AbC;this.H([0,0,C.AsO[0],C.AsO[1]]);this.N.H(Vc);this.N.Aq(false);this.N.Y(false
);this.Cs.Filter=147;this.Ann.Filter=26;this.Anp.Filter=28;this.Q8.Filter=1;this.
Ano.Filter=27;this.Anl.Filter=44;this.Anr.Filter=9;this.Anm.Filter=42;this.J(this.
N,0);this.Cs.BH=[this,this.BcI];this.Cs.D3=[this,this.BcI];this.Ann.BH=[this,this.
AJv];this.Ann.D3=[this,this.AJv];this.Anp.BH=[this,this.AJx];this.Anp.D3=[this,this.
AJx];this.Q8.BH=[this,this.Alx];this.Q8.D3=[this,this.Alx];this.Ano.BH=[this,this.
AJw];this.Ano.D3=[this,this.AJw];this.Anl.BH=[this,this.AJv];this.Anl.D3=[this,this.
AJv];this.Anr.BH=[this,this.AJx];this.Anr.D3=[this,this.AJx];this.Anm.BH=[this,this.
AJw];this.Anm.D3=[this,this.AJw];},_Done:function(){this.__proto__=A.Core.P;this.
N._Done();this.Cs._Done();this.Ann._Done();this.Anp._Done();this.Q8._Done();this.
Ano._Done();this.Anl._Done();this.Anr._Done();this.Anm._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.N._ReInit();this.Cs.
_ReInit();this.Ann._ReInit();this.Anp._ReInit();this.Q8._ReInit();this.Ano._ReInit(
);this.Anl._ReInit();this.Anr._ReInit();this.Anm._ReInit();},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.A$2)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.BR)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.N)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ann)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Anp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q8
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ano)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Anl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Anr)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Anm)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Dialog"
};C.AxZ={_Init:function(){A.acl.AHd._Init.call(this,0);this.Kq=0x22;this.Aem=true;
this.Avl=4;},_ReInit:function(){},_variants:function(){return this;},_this:null};
C.Ax0={_Init:function(){A.acl.AHd._Init.call(this,0);this.Kq=0x22;this.Aem=true;
this.Avl=5;},_ReInit:function(){},_variants:function(){return this;},_this:null};
C.AVC={Ss:function(){var B;var Ao=(A.acl.Afs.isPrototypeOf(B=A.acl.AeC.Ss.call(this
))?B:null);if(!Ao)throw new Error(Ato);Ao.Cr.Cy=100;return Ao;},Sr:function(){var
B;var Ao=(A.acl.AxG.isPrototypeOf(B=A.acl.AeC.Sr.call(this))?B:null);if(!Ao)throw new
Error(Ato);Ao.E4.B5=100;return Ao;},_Init:function(aArg){A.acl.AeC._Init.call(this
,aArg);this.__proto__=C.AVC;},_className:"Application::ShadeTransition"};C.Anc={
Ahl:null,Td:null,HU:null,DT:null,AnimalId:-1,GroupId:-1,ADE:true,Dh:function(E){
C.BS.Dh.call(this,E);this.Td.L(E);this.HU.L(E);this.Ahl.L(E);},OnSetAnimalId:function(
E){if(this.AnimalId===E)return;this.AnimalId=E;if(E<0)this.HU.R(A.aaR(A.acf.Afu)
);else this.HU.R(E.toFixed());},Acl:function(E){if(this.GroupId===E)return;this.
GroupId=E;if(E<0)this.Td.R(A.aaR(A.acf.Afu));else this.Td.R(E.toFixed());},DY:function(
G){},NH:function(s){this.DY(s);},A_7:function(E){if(this.ADE===E)return;this.ADE=
E;this.Td.Y(this.ADE);this.Ahl.Y(this.ADE);},_Init:function(aArg){C.BS._Init.call(
this,aArg);A.acg.Ap._Init.call(this.Ahl={I:this},0);A.acg.Text._Init.call(this.Td={
I:this},0);A.acg.Text._Init.call(this.HU={I:this},0);C.DT._Init.call(this.DT={I:
this},0);this.__proto__=C.Anc;this.Ahl.H(AXp);this.Td.H(AXq);this.Td.A6(0x11);this.
Td.R(A.aaR(A.acf.Afu));this.HU.H(AXr);this.HU.A6(0x11);this.HU.R(A.aaR(A.acf.Afu
));this.DT.H(AXs);this.J(this.Ahl,0);this.J(this.Td,0);this.J(this.HU,0);this.J(
this.DT,0);this.Ahl.Ax(A.aaL(A.ach.AQ_));this.Td.S(A.aaL(A.fl.Ag));this.HU.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.BS;this.Ahl._Done();this.Td._Done(
);this.HU._Done();this.DT._Done();C.BS._Done.call(this);},_ReInit:function(){C.BS.
_ReInit.call(this);this.Ahl._ReInit();this.Td._ReInit();this.HU._ReInit();this.DT.
_ReInit();this.Td.R(A.aaR(A.acf.Afu));this.HU.R(A.aaR(A.acf.Afu));this.Td.S(A.aaL(
A.fl.Ag));this.HU.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BS._Mark.call(this
,D);if((B=this.Ahl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Td)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.HU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::HeaderIds"};C.ADO={Init:function(
aArg){var B;A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.Helper).W,B.ArW,B.S1
],0);A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.Helper).W,B.A9S,B.AnR],0);
A.zV([this,this.NH],A._GetAutoObject(A.Device.Helper).W,0);A.zX([this,this.NH],[
B=A._GetAutoObject(A.Device.Helper).W,B.P9,B.EF],0);A.zX([this,this.NH],[B=A._GetAutoObject(
A.Device.Helper).W,B.A_t,B.AxC],0);A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.
Helper).W,B.A9J,B.Afh],0);A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.Helper
).W,B.A9K,B.UG],0);A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.Helper).W,B.
A9N,B.Afk],0);A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.Helper).W,B.A9R,B.
Afm],0);A.pe([this,this.NH],this);},Dh:function(E){C.Anc.Dh.call(this,E);this.DT.
Dh(E);},DY:function(G){if(A._GetAutoObject(A.Device.Helper).W.Arf()){this.Acl(A.
_GetAutoObject(A.Device.Helper).W.LocationId);this.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.VisualId);}else{this.Acl(-1);this.OnSetAnimalId(-1);}this.DT.
EF(A._GetAutoObject(A.Device.Helper).W.AnimalType);this.DT.AFy(A._GetAutoObject(
A.Device.Helper).W.WorstAssessment);this.DT.Afh(A._GetAutoObject(A.Device.Helper
).W.IsAlarm);this.DT.UG(A._GetAutoObject(A.Device.Helper).W.IsFever);this.DT.Afk(
A._GetAutoObject(A.Device.Helper).W.IsWatch);this.DT.Afm(A._GetAutoObject(A.Device.
Helper).W.LastTemperature);},_Init:function(aArg){C.Anc._Init.call(this,aArg);this.
__proto__=C.ADO;this.Init(aArg);},_className:"Application::HeaderSelectedAnimalIds"
};C.Kt={Ah1:A.abi(3,A.jV,null),BK:A.abi(3,0,{0:7,1:30,2:90}),Anz:3,Dx:function(){
if(this.Anz<3)return this.Anz;else return 3;},C9:function(aIndex){if((aIndex>=3)||(
aIndex>=this.Anz))return-1;return this.BK.Get(aIndex);},Ge:function(aIndex){if((
aIndex>=3)||(aIndex>=this.Anz))return AXt;return this.Ah1.Get(aIndex);},D0:function(
A8){var O=0;while((O<3)&&(O<=this.Anz)){if(this.BK.Get(O)===A8)return O;O=O+1;}return-
1;},H8:function(){var O=0;var max=-1;while((O<3)&&(O<=this.Anz)){if(this.BK.Get(
O)>max)max=this.BK.Get(O);O=O+1;}return max;},_Init:function(aArg){C.AC._Init.call(
this,aArg);(this.Ah1=[]).__proto__=C.Kt.Ah1;(this.BK=[]).__proto__=C.Kt.BK;this.
__proto__=C.Kt;this.Ah1.Set(0,A.aaR(A.acf.A8t));this.Ah1.Set(1,A.aaR(A.acf.A8r));
this.Ah1.Set(2,A.aaR(A.acf.A8s));},_ReInit:function(){C.AC._ReInit.call(this);this.
Ah1.Set(0,A.aaR(A.acf.A8t));this.Ah1.Set(1,A.aaR(A.acf.A8r));this.Ah1.Set(2,A.aaR(
A.acf.A8s));},_className:"Application::Days"};C.AVz={AmM:null,BX:null,Rl:null,QV:
null,BaV:A.jV,Init:function(aArg){var B;this.V.R(A.aaR(A.acf.Undertemperature));
A.zX([this,this.BCr],[B=A._GetAutoObject(A.Device.Device),B.ArV,B.AtG],0);},Bl:function(
aSize){},Aj:function(Ae){var B;var F;C.Dv.Aj.call(this,Ae);var Fz=((Ae&0x20)===0x20
);var GH=this.Bo.Bw;this.BX.L(A.jb.Bm);if(!!this.Q)this.BX.R(((AXu+A._GetAutoObject(
A.Device.Converter).Alc((F=this.Q,F[1].call(F[0]))))+CK)+A._GetAutoObject(A.acj.
Temperature).Al0());this.H9.Y((this.AM<A._GetAutoObject(A.Device.Helper).A7P())&&(
Fz||GH));},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));
},Kk:function(G){var F;var BQ=this.AM;C.Dv.Kk.call(this,G);if(this.AM<A._GetAutoObject(
A.Device.Helper).A7P()){this.By(this.AM+10);if(this.AM!==BQ){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}},Kf:function(G){var F;var BQ=this.
AM;C.Dv.Kf.call(this,G);this.By(this.AM-10);if(this.AM!==BQ){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},A$K:function(E){if(this.BaV===E)return;
this.BaV=E;this.An();},BCr:function(G){this.An();},_Init:function(aArg){C.Dv._Init.
call(this,aArg);A.acg.AL._Init.call(this.AmM={I:this},0);C.CG._Init.call(this.BX={
I:this},0);A.acg.AL._Init.call(this.Rl={I:this},0);A.acg.Ap._Init.call(this.QV={
I:this},0);this.__proto__=C.AVz;this.H(Va);this.Background.H(Va);this.V.H(Atp);this.
V.L(A.jb.Bm);this.AmM.H(AXv);this.AmM.L(A.jb.AfL);this.Hz.H(AXw);this.BX.H(AXx);
this.BX.A6(0x12);this.BX.L(A.jb.Text);this.H9.H(AXy);this.Rl.H(AXz);this.Rl.L(A.
jb.E5);this.QV.H(AXA);this.J(this.AmM,-2);this.J(this.BX,-1);this.J(this.Rl,0);this.
J(this.QV,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.BX.S(A.aaL(
A.fl.EM));this.BX.AZ(A.aaL(A.fl.Ag));this.QV.Ax(A.aaL(A.ach.AD4));this.Init(aArg
);},_Done:function(){this.__proto__=C.Dv;this.AmM._Done();this.BX._Done();this.Rl.
_Done();this.QV._Done();C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.
call(this);this.AmM._ReInit();this.BX._ReInit();this.Rl._ReInit();this.QV._ReInit(
);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.BX.S(A.aaL(A.fl.EM));this.
BX.AZ(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.
AmM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BX)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Rl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.QV)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::SettingsItemUndertemperature"};C.An6={Q:null
,Ajd:null,Init:function(aArg){var B;A.zX([this,this.BcF],[B=A._GetAutoObject(A.Device.
Device),B.AE1,B.Bb2],0);A.pe([this,this.BcF],this);},Au:function(E){if(A.aaZ(this.
Q,E))return;this.Q=E;},Acr:function(AlD){A._GetAutoObject(A.Device.Device).ZD(AlD
);},AK8:function(G){if(this.K&&this.K.AK8)return this.K.AK8.apply(this,arguments
);else return C.An6.BcM.apply(this,arguments);},BcM:function(G){var F;if(!this.Q
){A.ab5("%s",AXB);return;}var Bz=null;if(this.Ajd.Contains(A._GetAutoObject(A.Device.
Device).In)){Bz=this.Ajd.A$0();while(!!Bz&&(Bz.Aoj!==A._GetAutoObject(A.Device.Device
).In))Bz=this.Ajd.A$0();}if(!Bz)Bz=this.BA2(A._GetAutoObject(A.Device.Device).In
);(F=this.Q,F[2].call(F[0],Bz));},BcF:function(s){this.AK8(s);},BA2:function(AlD
){var Bz=null;switch(AlD){case 0:case 1:Bz=A._NewObject(C.AVI,0);break;case 2:Bz=
A._NewObject(C.Yf,0);break;case 3:Bz=A._NewObject(C.AvS,0);break;case 53:Bz=A._NewObject(
C.AWn,0);break;case 77:Bz=A._NewObject(C.NewMenu,0);break;case 27:Bz=A._NewObject(
C.ASK,0);break;case 6:Bz=A._NewObject(C.ASj,0);break;case 16:Bz=A._NewObject(C.AOj
,0);break;case 22:Bz=A._NewObject(C.AWi,0);break;case 17:Bz=A._NewObject(C.AVZ,0
);break;case 42:Bz=A._NewObject(C.AOg,0);break;case 87:Bz=A._NewObject(C.AU$,0);
break;case 88:Bz=A._NewObject(C.AU_,0);break;case 89:Bz=A._NewObject(C.AWd,0);break;
case 95:Bz=A._NewObject(C.AWg,0);break;case 23:Bz=A._NewObject(C.AWH,0);break;case
18:Bz=A._NewObject(C.AOw,0);break;case 19:Bz=A._NewObject(C.AVa,0);break;case 37:
Bz=A._NewObject(C.ARK,0);break;case 76:Bz=A._NewObject(C.AUQ,0);break;case 63:Bz=
A._NewObject(C.AOu,0);break;case 64:Bz=A._NewObject(C.AOv,0);break;case 82:Bz=A.
_NewObject(C.AOt,0);break;case 83:Bz=A._NewObject(C.AOr,0);break;case 92:Bz=A._NewObject(
C.AOp,0);break;case 93:Bz=A._NewObject(C.AOs,0);break;case 65:Bz=A._NewObject(C.
AOq,0);break;case 5:Bz=A._NewObject(C.AVS,0);break;case 4:Bz=A._NewObject(C.Aeo,
0);break;case 39:Bz=A._NewObject(C.ANQ,0);break;case 38:Bz=A._NewObject(C.AN9,0);
break;case 28:Bz=A._NewObject(C.WO,0);break;case 7:Bz=A._NewObject(C.Aq0,0);break;
case 81:Bz=A._NewObject(C.AOD,0);break;case 31:Bz=A._NewObject(C.ArO,0);break;case
78:Bz=A._NewObject(C.ASI,0);break;case 34:Bz=A._NewObject(C.AMx,0);break;case 35:
Bz=A._NewObject(C.ManualActionScanScreen,0);break;case 32:Bz=A._NewObject(C.SetTransponderScreen
,0);break;case 45:Bz=A._NewObject(C.SetSaveTransponderScreen,0);break;case 49:Bz=
A._NewObject(C.NewAnimalSetTransponderScreen,0);break;case 55:Bz=A._NewObject(C.
NewAnimalsSetTransponderScreen,0);break;case 79:Bz=A._NewObject(C.MotherScanScreen
,0);break;case 80:Bz=A._NewObject(C.SetSaveNaisIdScreen,0);break;case 8:Bz=A._NewObject(
C.GM,0);break;case 9:Bz=A._NewObject(C.Jc,0);break;case 24:Bz=A._NewObject(C.AMO
,0);break;case 10:Bz=A._NewObject(C.AmI,0);break;case 21:Bz=A._NewObject(C.AMS,0
);break;case 11:Bz=A._NewObject(C.AMR,0);break;case 29:Bz=A._NewObject(C.Au5,0);
break;case 48:Bz=A._NewObject(C.AMQ,0);break;case 30:Bz=A._NewObject(C.AMP,0);break;
case 12:Bz=A._NewObject(C.AMN,0);break;case 40:Bz=A._NewObject(C.AMM,0);break;case
14:Bz=A._NewObject(C.AN7,0);break;case 13:Bz=A._NewObject(C.AN8,0);break;case 20:
Bz=A._NewObject(C.AWy,0);break;case 41:Bz=A._NewObject(C.AWx,0);break;case 43:Bz=
A._NewObject(C.APe,0);break;case 44:Bz=A._NewObject(C.APd,0);break;case 61:Bz=A.
_NewObject(C.AOC,0);break;case 62:Bz=A._NewObject(C.AOB,0);break;case 46:Bz=A._NewObject(
C.ASX,0);break;case 47:Bz=A._NewObject(C.ASW,0);break;case 85:Bz=A._NewObject(C.
AWN,0);break;case 86:Bz=A._NewObject(C.AWM,0);break;case 71:Bz=A._NewObject(C.ASS
,0);break;case 72:Bz=A._NewObject(C.ASR,0);break;case 74:Bz=A._NewObject(C.ANv,0
);break;case 90:Bz=A._NewObject(C.AUT,0);break;case 73:Bz=A._NewObject(C.AVb,0);
break;case 51:Bz=A._NewObject(C.AMB,0);break;case 52:Bz=A._NewObject(C.AMA,0);break;
case 15:Bz=A._NewObject(C.AU0,0);break;case 60:Bz=A._NewObject(C.AVY,0);break;case
69:Bz=A._NewObject(C.ASh,0);break;case 70:Bz=A._NewObject(C.ASg,0);break;case 26:
Bz=A._NewObject(C.ASL,0);break;case 54:Bz=A._NewObject(C.ASH,0);break;case 25:Bz=
A._NewObject(C.AOQ,0);break;case 66:Bz=A._NewObject(C.AOR,0);break;case 59:Bz=A.
_NewObject(C.AOP,0);break;case 58:Bz=A._NewObject(C.AOS,0);break;case 56:Bz=A._NewObject(
C.AOT,0);break;case 57:Bz=A._NewObject(C.Aq3,0);break;case 68:Bz=A._NewObject(C.
AOU,0);break;case 67:Bz=A._NewObject(C.AON,0);break;case 84:Bz=A._NewObject(C.AMU
,0);break;case 33:Bz=A._NewObject(C.WeightListScreen,0);break;case 36:Bz=A._NewObject(
C.AnimalSingleInfoScreen,0);break;case 50:Bz=A._NewObject(C.AnimalMultiInfoScreen
,0);break;case 75:Bz=A._NewObject(C.AM7,0);break;case 91:Bz=A._NewObject(C.AV3,0
);break;case 94:Bz=A._NewObject(C.Aqv,0);break;default:throw new Error(AXC);}if(
!!Bz)Bz.Aoj=AlD;return Bz;},Cc:function(AlD){var F;if(!(F=this.Q,F[1].call(F[0])
))A.ab5("%s",AXD);else this.Ajd.Bpq((F=this.Q,F[1].call(F[0])));A._GetAutoObject(
A.Device.Device).ZD(AlD);},FD:function(){var BgW=3;var BgV=this.Ajd.Bpf();if(!!BgV
)BgW=BgV.Aoj;else A.ab5("%s",AXE);A._GetAutoObject(A.Device.Device).ZD(BgW);},_Init:
function(aArg){C.Bak._Init.call(this.Ajd={I:this},0);this.__proto__=C.An6;this.Init(
aArg);var Kc=this._variants();if(Kc){this.K={};Kc._Init.call(this,aArg);}A.h7++;
},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=null;this.Ajd.
_Done();A.h7--;},_ReInit:function(){this.Ajd._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ajd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:function(){return A.
aco.An6._variants();},K:null,I:null,_cycle:0,_observers:null,_className:"Application::ScreenLoaderClass"
};C.A7={_Init:function(){C.An6._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AGL={Ia:null,YK:null,Afv:null,Aa2:null,MT:
null,AzW:1,RatingMode:0,RatedAttribute:0,CS:function(){this.YK.R(this.Beo(this.RatedAttribute
));this.ALc(this);},Aj:function(Ae){this.MT.R(A._GetAutoObject(A.Device.Helper).
MX(A.aaR(A.acf.ASy),Pn,this.AzW.toFixed()));if(this.RatingMode===1)this.MT.Y(true
);else this.MT.Y(false);},CC:function(G){var B;C.AB.CC.call(this,G);if(A._GetAutoObject(
A.Device.Device).Bt.Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(
A.Device.Device).Bt.HN().toFixed(),0,null);this.Ia.Gu();this.Ia.OnSetAnimalId(A.
_GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.Helper).AxS(this.
Ia,5);A.zX([this,this.ALc],[B=A._GetAutoObject(A.Device.Device),B.ATr,B.A1f],0);
A.zX([this,this.ALc],[B=A._GetAutoObject(A.Device.Helper).W,B.P9,B.EF],0);A.pe([
this,this.ALc],this);},AsW:function(G){var a=this.AKR(this.RatedAttribute);this.
Bha();this.AzW=this.AzW-1;this.An();if(!a)this.ASF();else this.S0(a);},W$:function(
G){var a=this.Bew(this.RatedAttribute);this.Bha();this.AzW=this.AzW+1;this.An();
if(!a)this.A8R();else this.S0(a);},AKR:function(NJ){if(!this.RatingMode)return 0;
else if(this.RatingMode===1)switch(NJ){case 1:return 2;case 4:return 1;case 3:return 4;
default:return 0;}else throw new Error(AH$);},Bew:function(NJ){if(!this.RatingMode
)return 0;else if(this.RatingMode===1)switch(NJ){case 2:return 1;case 1:return 4;
case 4:return 3;default:return 0;}else throw new Error(AH$);},S0:function(E){if(
this.RatedAttribute===E)return;this.RatedAttribute=E;this.YK.R(this.Beo(E));this.
DL(E);this.Afv.AnW(this.Ia.Bj9(E));if(!this.AKR(E)){if(this.ART())this.N.Cu(A.aaL(
A.ach.AeT));else this.N.Cu(null);}else this.N.Cu(A.aaL(A.ach.AeQ));},Beo:function(
NJ){return this.Aa2.BT(NJ);},BA1:function(NJ){if(!!NJ){var a=this.AKR(NJ);if(!a)
return A.jV;else return this.Bep(a);}else return A.jV;},BA0:function(NJ){if(!!NJ
){var a=this.Bew(NJ);if(!a)return A.jV;else return this.Bep(a);}else return A.jV;
},ASF:function(){},A8R:function(){},A7Q:function(){return null;},Bep:function(NJ
){return this.Aa2.LI(NJ);},Bha:function(){if(!!this.RatedAttribute)this.Ia.Bp2(this.
RatedAttribute,this.Afv.A4);},ALc:function(G){if(this.ART())this.RatingMode=A._GetAutoObject(
A.Device.Device).RatingMode;else this.RatingMode=0;this.S0(2);this.DL(this.RatedAttribute
);this.An();},AdK:function(G){A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(
4);},Ak9:function(G){var a=this.AKR(this.RatedAttribute);if(!a){if(this.ART())this.
AdK(this);}else this.ASF();},DL:function(NJ){this.N.HA(this.BA1(NJ));if(!!this.N.
Aod){this.N.C5(null);this.N.O5(true);}else{this.N.C5(A.aaL(A.ach.AeQ));this.N.O5(
false);}this.N.CT(this.BA0(NJ));if(!!this.N.Aof){this.N.C6(null);this.N.O6(true);
}else{this.N.C6(this.A7Q());this.N.O6(false);}},ART:function(){switch(A._GetAutoObject(
A.Device.Helper).W.AnimalType){case 0:case 2:return true;case 1:return false;default:
A.ab5("%s%e",Alq,A._GetAutoObject(A.Device.Helper).W.AnimalType);}return false;}
,_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.Text._Init.call(this.YK={
I:this},0);C.Rating._Init.call(this.Afv={I:this},0);A.Device.RatedAttributeToString.
_Init.call(this.Aa2={I:this},0);A.acg.Text._Init.call(this.MT={I:this},0);this.__proto__=
C.AGL;this.Background.L(A.jb.CM);this.N.Y(true);this.Du(C.IU);this.YK.H(AXF);this.
YK.LB(true);this.YK.L(A.jb.Text);this.Afv.H(AXG);this.MT.H(AXH);this.MT.A6(0x14);
this.MT.R(A.aaR(A.acf.ASy));this.MT.L(A.jb.Text);this.J(this.YK,0);this.J(this.Afv
,0);this.J(this.MT,0);this.Bb(this.Afv);this.N.CE=[this,this.AsW];this.N.Cf=[this
,this.Ak9];this.N.Ce=[this,this.W$];this.YK.S(A.aaL(A.fl.Ag));this.Afv.AQ=[this,
this.W$];this.MT.S(A.aaL(A.fl.Ag));this.Ia=A._NewObject(A.Device.Rating,0);},_Done:
function(){this.__proto__=C.AB;this.YK._Done();this.Afv._Done();this.Aa2._Done();
this.MT._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.YK._ReInit();this.Afv._ReInit();this.Aa2._ReInit();this.MT._ReInit();this.
MT.R(A.aaR(A.acf.ASy));this.YK.S(A.aaL(A.fl.Ag));this.MT.S(A.aaL(A.fl.Ag));this.
CS();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Ia)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.YK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Afv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aa2)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.MT)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RateScreen"
};C.H3={Z:null,Gender:null,AnimalType:null,Breed:null,Jr:null,PF:null,Atb:null,B1:
null,Dc:null,Da:null,CJ:null,Gq:null,Jh:null,Ay:null,D5:null,KV:0,Init:function(
aArg){A.zX([this,this.BcG],this.B1.Q,0);A.pe([this,this.BcG],this);A.pe([this,this.
ABC],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);A._GetAutoObject(A.Device.Helper
).AN4(this.Z);},DG:function(G){var B;var Fm=0;var X=this.AV;switch(this.Cs.CR){case
6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.
QY(X,Fm,0x415);if(!!X)this.Bb(X);if(!!X&&((X.U&0x400)===0x400))this.Z.HL(X,true,
null,null);this.ABC(this);},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1))[3
]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},Afc:function(
E){if(this.KV===E)return;this.KV=E;A.abo([this,this.Awq,this.Afc],0);},ABC:function(
G){var B;var G2=(C.Cn.isPrototypeOf(B=this.AV)?B:null);this.N.HA(A.jV);this.N.C5(
A.aaL(A.ach.E6));this.N.CE=[this,this.AJu];if(!!G2&&!!G2.AmE){this.N.E8(A.jV);this.
N.JI.C0(255);this.N.Ar7(G2.Aq9);this.N.Cu(G2.Av0);this.N.Cf=G2.AmE;}else{this.N.
E8(A.jV);this.N.Cu(null);this.N.Cf=null;}if(!!G2&&!!G2.AgL){this.N.CT(G2.Ax_);this.
N.GZ.C0(G2.AxF);this.N.AnN(G2.Am8);this.N.C6(G2.Arp);this.N.Ce=G2.AgL;}else this.
AuG();},Agw:function(G){A.ab5("%s",AyF);},Azg:function(s){this.Agw(s);},Ey:function(
G){A.ab5("%s",AyF);},AJu:function(s){this.Ey(s);},AuG:function(){A.ab5("%s",Alr);
},Amd:function(G){A.ab5("%s",AyF);},Ac$:function(s){this.Amd(s);},JS:function(Ah
){this.Bb(Ah);this.Z.HL(Ah,true,null,null);this.Z.VP(null,null);},ApX:function(G
){var F;this.Da.AhI(A._GetAutoObject(A.Device.Helper).AbK((F=this.B1.Q,F[1].call(
F[0]))));},BcG:function(s){this.ApX(s);},Awq:function(){return this.KV;},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Gender.
_Init.call(this.Gender={I:this},0);C.AnimalType._Init.call(this.AnimalType={I:this
},0);C.Breed._Init.call(this.Breed={I:this},0);C.U5._Init.call(this.Jr={I:this},
0);A.Device.Nh._Init.call(this.PF={I:this},0);A.Device.K7._Init.call(this.Atb={I:
this},0);C.BW._Init.call(this.B1={I:this},0);C.BW._Init.call(this.Dc={I:this},0);
C.Ak7._Init.call(this.Da={I:this},0);C.AxV._Init.call(this.CJ={I:this},0);C.AsR.
_Init.call(this.Gq={I:this},0);C.Z1._Init.call(this.Jh={I:this},0);C.Ay._Init.call(
this.Ay={I:this},0);C.D5._Init.call(this.D5={I:this},0);this.__proto__=C.H3;var B;
this.N.Y(true);this.Du(C.IU);this.Z.H(Fi);this.Z.J5(1);this.KV=A._GetAutoObject(
A.Device.Helper).AbK(this.AnimalType.Q);this.B1.H(Als);this.B1.Af(true);this.B1.
T(A.aaR(A.acf.AfK));this.Dc.H(AyG);this.Dc.Af(true);this.Dc.T(A.aaR(A.acf.AfF));
this.Da.H(AoB);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KV));this.Da.Gh(1000);this.
Da.EY(99000);this.Da.AhI(A._GetAutoObject(A.Device.Helper).AbK(this.AnimalType.Q
));this.CJ.H(Aia);this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.Gq.H(AXI);
this.Gq.Af(true);this.Gq.T(A.aaR(A.acf.Jr));this.Jh.H(AIa);this.Jh.Af(true);this.
Jh.T(A.aaR(A.acf.AGI));this.Ay.H(AyH);this.J(this.Z,0);this.J(this.B1,0);this.J(
this.Dc,0);this.J(this.Da,0);this.J(this.CJ,0);this.J(this.Gq,0);this.J(this.Jh,
0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.Gender.Mc(A._GetAutoObject(A.
Device.Helper).W);this.AnimalType.Mc(A._GetAutoObject(A.Device.Helper).W);this.Breed.
Mc(A._GetAutoObject(A.Device.Helper).W);this.Jr.Mc(A._GetAutoObject(A.Device.Helper
).W);this.B1.Au([B=this.AnimalType,B.Cb,B.Cd]);this.B1.CI(this.AnimalType);this.
Dc.Au([B=this.Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.Da.Au([this,this.Awq
,this.Afc]);this.CJ.FU([this,this.D2,this.Gv]);this.CJ.Ly([B=this.CJ,B.F0]);this.
CJ.KD(A.aaL(A.ach.Edit));this.CJ.Au([B=this.Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed
);this.CJ.AnM(this.PF);this.Gq.FU([this,this.D2,this.Gv]);this.Gq.Ly([B=this.Gq,
B.F0]);this.Gq.KD(A.aaL(A.ach.Edit));this.Gq.Au([B=this.Jr,B.Cb,B.Cd]);this.Gq.CI(
this.Jr);this.Gq.AnM(this.Atb);this.Jh.FU([this,this.D2,this.Gv]);this.Jh.KD(A.aaL(
A.ach.Edit));this.Jh.CI(this.D5);this.Jh.Afo([B=A._GetAutoObject(A.Device.Helper
).W,B.AwA,B.O4]);this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.Z._Done(
);this.Gender._Done();this.AnimalType._Done();this.Breed._Done();this.Jr._Done();
this.PF._Done();this.Atb._Done();this.B1._Done();this.Dc._Done();this.Da._Done();
this.CJ._Done();this.Gq._Done();this.Jh._Done();this.Ay._Done();this.D5._Done();
C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Z._ReInit(
);this.Gender._ReInit();this.AnimalType._ReInit();this.Breed._ReInit();this.Jr._ReInit(
);this.PF._ReInit();this.Atb._ReInit();this.B1._ReInit();this.Dc._ReInit();this.
Da._ReInit();this.CJ._ReInit();this.Gq._ReInit();this.Jh._ReInit();this.Ay._ReInit(
);this.D5._ReInit();this.B1.T(A.aaR(A.acf.AfK));this.Dc.T(A.aaR(A.acf.AfF));this.
Da.T(A.aaR(A.acf.KV));this.CJ.T(A.aaR(A.acf.Breed));this.Gq.T(A.aaR(A.acf.Jr));this.
Jh.T(A.aaR(A.acf.AGI));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Jr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PF
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Atb)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Da)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Gq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Jh)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.D5
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalDataScreen"};C.
WO={Azv:false,L3:function(G){if(A._GetAutoObject(A.Device.Device).Am.Lq())A._GetAutoObject(
A.Device.Device).AW(41,true,A._GetAutoObject(A.Device.Device).Am.HN().toFixed(),
0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(A.Device.Helper
).Aqy(A._GetAutoObject(A.Device.Helper).W);},AuG:function(){this.N.CT(A.jV);this.
N.C6(A.aaL(A.ach.AD8));this.N.Ce=[this,this.Azg];},CC:function(G){if(!this.Azv){
this.Azv=true;A.pe([this,this.Ac$],this);}else C.ArO.CC.call(this,G);},Amd:function(
G){A._GetAutoObject(C.A7).Cc(49);},_Init:function(aArg){C.ArO._Init.call(this,aArg
);this.__proto__=C.WO;this.Iw(this.Ay,-1);},_className:"Application::NewAnimalManualDataScreen"
};C.IU={_Init:function(aArg){C.ADO._Init.call(this,aArg);this.__proto__=C.IU;this.
A_7(false);},_className:"Application::HeaderSelectedAnimalId"};C.Jc={Filter:null
,Gender:null,AnimalType:null,Transponder:null,Ep:null,Z:null,NF:null,Pf:null,Me:
null,Pg:null,LJ:null,OK:null,R7:null,OL:null,R8:null,NX:null,JY:null,Ip:null,JJ:
null,KC:null,Sz:null,Ph:null,OM:null,Qc:null,Ay:null,Ayl:0,Ayk:0,Au3:0,Au2:0,ArN:
0,As3:0,AvD:0,AvE:0,AmH:false,Aop:false,Init:function(aArg){A.zX([this,this.AvJ]
,this.JY.Q,0);A.zX([this,this.Au8],this.Ip.Q,0);A.zX([this,this.Brc],this.JJ.Q,0
);A.zX([this,this.Bls],this.KC.Q,0);A.zX([this,this.BrG],this.LJ.Q,0);A.zX([this
,this.BrF],this.Me.Q,0);A.zX([this,this.Bif],this.NX.Q,0);A.zX([this,this.Bie],this.
OL.Q,0);this.Bb(this.NF);},DG:function(G){var Fm=0;var X=this.AV;switch(this.Cs.
CR){case 6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;
}X=this.QY(X,Fm,0x414);if(!!X)this.Bb(X);this.M8(this);},CC:function(G){if(!!A._GetAutoObject(
A.Device.Device).Am.Filter)this.Bk(A._GetAutoObject(A.Device.Device).Am.Filter.Fc(
));else this.Bk(A._NewObject(A.Device.Filter,0));},Ey:function(G){A._GetAutoObject(
C.A7).FD();},AK7:function(G){var El=(C.AeG.isPrototypeOf(G)?G:null);if(!El)return;
var Av=this.Filter.DN(El.Eg,El.Operator);if(!!Av){this.Filter.ND(Av);A.abo([this
,this.Ff,this.Fj],0);}else{if(El.Eg===11){Av=A._NewObject(A.Device.BoolFilterCriterion
,0);Av.EC=El.Eg;Av.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Av)?Av:null).A4=true;}else if(El.Eg===12){Av=A._NewObject(A.Device.BoolFilterCriterion
,0);Av.EC=El.Eg;Av.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Av)?Av:null).A4=true;}else if(El.Eg===8){Av=A._NewObject(A.Device.BoolFilterCriterion
,0);Av.EC=El.Eg;Av.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Av)?Av:null).A4=true;}else if(El.Eg===37){Av=A._NewObject(A.Device.BoolFilterCriterion
,0);Av.EC=El.Eg;Av.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Av)?Av:null).A4=true;}else A.ab5("%s",AIb+El.Eg.toFixed());if(!!Av){this.Filter.
CX(Av);A.abo([this,this.Ff,this.Fj],0);}}},BBD:function(G){A._GetAutoObject(A.Device.
Device).Am.Bk(this.Filter);A._GetAutoObject(C.A7).FD();},AAW:function(G){var El=(
C.Anb.isPrototypeOf(G)?G:null);if(!El)return;var Av=this.Filter.DN(El.Eg,El.Operator
);if(!!Av){this.Filter.ND(Av);A.abo([this,this.Ff,this.Fj],0);}else{if(El.Eg===7
){Av=A._NewObject(A.Device.GenderFilterCriterion,0);Av.EC=El.Eg;Av.Operator=El.Operator;
}else if(El.Eg===14){Av=A._NewObject(A.Device.AnimalTypeFilterCriterion,0);Av.EC=
El.Eg;Av.Operator=El.Operator;}else if((El.Eg===22)||(El.Eg===26)){var A1X=A._NewObject(
A.Device.UInt64FilterCriterion,0);A1X.EC=El.Eg;A1X.Operator=0;Av=A1X;}else A.ab5(
"%s",AIb+El.Eg.toFixed());if(!!Av){this.Filter.CX(Av);A.abo([this,this.Ff,this.Fj
],0);}}},A_2:function(E){if(this.AvD===E)return;this.AvD=E;A.abo([this,this.Bl8,
this.A_2],0);},A_3:function(E){if(this.AvE===E)return;this.AvE=E;A.abo([this,this.
Bl9,this.A_3],0);},AvJ:function(G){var F;this.A_3((F=this.JY.Q,F[1].call(F[0])));
var Av=this.Filter.DN(7,0);if(!!Av){var AAd=(A.Device.GenderFilterCriterion.isPrototypeOf(
Av)?Av:null);if(!!AAd)AAd.A4=this.AvE;else A.ab5("%s",AfW);}},Au8:function(G){var
F;this.A_2((F=this.Ip.Q,F[1].call(F[0])));var Av=this.Filter.DN(14,0);if(!!Av){var
Vl=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(Av)?Av:null);if(!!Vl)Vl.A4=
this.AvD;else A.ab5("%s",AfW);}},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1
))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},A$J:function(
E){if(this.As3===E)return;this.As3=E;A.abo([this,this.BmJ,this.A$J],0);},Brc:function(
G){var F;this.A$J((F=this.JJ.Q,F[1].call(F[0])));var Av=this.Filter.DN(22,1);if(
!!Av){var Ajn=(A.Device.UInt64FilterCriterion.isPrototypeOf(Av)?Av:null);if(!!Ajn
)switch(this.As3){case 1:Ajn.Operator=5;break;case 0:Ajn.Operator=0;break;default:
A.ab5("%s%e",AIc,this.As3);}else A.ab5("%s",AfW);}},A$e:function(E){if(this.ArN===
E)return;this.ArN=E;A.abo([this,this.Bml,this.A$e],0);},Bls:function(G){var F;this.
A$e((F=this.KC.Q,F[1].call(F[0])));var Av=this.Filter.DN(26,1);if(!!Av){var Auk=(
A.Device.UInt64FilterCriterion.isPrototypeOf(Av)?Av:null);if(!!Auk)switch(this.ArN
){case 1:Auk.Operator=5;break;case 0:Auk.Operator=0;break;default:A.ab5("%s%e",AIc
,this.ArN);}else A.ab5("%s",AfW);}},Bk:function(E){var B;if(this.Filter===E)return;
this.Filter=E;if(!this.Filter)return;this.NF.Bk([this,this.Ff,this.Fj]);this.Pf.
Bk([this,this.Ff,this.Fj]);this.Me.Bk([this,this.Ff,this.Fj]);this.Pg.Bk([this,this.
Ff,this.Fj]);this.LJ.Bk([this,this.Ff,this.Fj]);this.OK.Bk([this,this.Ff,this.Fj
]);this.R7.Bk([this,this.Ff,this.Fj]);this.OL.Bk([this,this.Ff,this.Fj]);this.R8.
Bk([this,this.Ff,this.Fj]);this.NX.Bk([this,this.Ff,this.Fj]);this.JY.Bk([this,this.
Ff,this.Fj]);this.Ip.Bk([this,this.Ff,this.Fj]);this.JJ.Bk([this,this.Ff,this.Fj
]);this.KC.Bk([this,this.Ff,this.Fj]);this.Sz.Bk([this,this.Ff,this.Fj]);this.Ph.
Bk([this,this.Ff,this.Fj]);this.OM.Bk([this,this.Ff,this.Fj]);this.Qc.Bk([this,this.
Ff,this.Fj]);this.Asq(false);A.pe([this,this.A5z],this);var Be$=(A.Device.Int32FilterCriterion.
isPrototypeOf(B=this.Filter.DN(1,2))?B:null);if(!!Be$){this.Asq(true);this.AGr(Be$.
A4);}var BeC=(A.Device.Int32FilterCriterion.isPrototypeOf(B=this.Filter.DN(1,3))?
B:null);if(!!BeC){this.Asq(true);this.AGs(BeC.A4);}this.Ar3(false);A.pe([this,this.
A5s],this);var Be_=(A.Device.UInt32FilterCriterion.isPrototypeOf(B=this.Filter.DN(
4,3))?B:null);if(!!Be_){this.Ar3(true);this.AFi(A._GetAutoObject(A.Device.Helper
).Mn(Be_.A4,A._GetAutoObject(A.Device.Helper).Dt()));}var BeB=(A.Device.UInt32FilterCriterion.
isPrototypeOf(B=this.Filter.DN(4,2))?B:null);if(!!BeB){this.Ar3(true);this.AFk(A.
_GetAutoObject(A.Device.Helper).Mn(BeB.A4,A._GetAutoObject(A.Device.Helper).Dt()
)+1);}var AAd=(A.Device.GenderFilterCriterion.isPrototypeOf(B=this.Filter.DN(7,0
))?B:null);if(!!AAd)this.JY.By(this.Gender.D0(AAd.A4));var Vl=(A.Device.AnimalTypeFilterCriterion.
isPrototypeOf(B=this.Filter.DN(14,0))?B:null);if(!!Vl)this.Ip.By(this.AnimalType.
D0(Vl.A4));var Ajn=this.Filter.DN(22,1);if(!!Ajn){if(!Ajn.Operator)this.JJ.By(0);
else this.JJ.By(1);}var Auk=this.Filter.DN(26,1);if(!!Auk){if(!Auk.Operator)this.
KC.By(0);else this.KC.By(1);}},Fj:function(Ar){this.Bk(Ar);},AGs:function(E){if(
this.Ayl===E)return;this.Ayl=E;A.abo([this,this.A_l,this.AGs],0);},AGr:function(
E){if(this.Ayk===E)return;this.Ayk=E;A.abo([this,this.A_k,this.AGr],0);},BrG:function(
G){var F;this.AGs((F=this.LJ.Q,F[1].call(F[0])));var Av=this.Filter.DN(1,3);if(!
!Av){var AB0=(A.Device.Int32FilterCriterion.isPrototypeOf(Av)?Av:null);if(!!AB0)
AB0.A4=this.Ayl;else A.ab5("%s",AfW);}},BrF:function(G){var F;this.AGr((F=this.Me.
Q,F[1].call(F[0])));var Av=this.Filter.DN(1,2);if(!!Av){var AB0=(A.Device.Int32FilterCriterion.
isPrototypeOf(Av)?Av:null);if(!!AB0)AB0.A4=this.Ayk;else A.ab5("%s",AfW);}},BfF:
function(G){var El=(C.AjU.isPrototypeOf(G)?G:null);if(!El)return;var Av=this.Filter.
DN(El.Eg,El.Operator);if(!!Av){this.Filter.ND(Av);A.abo([this,this.Ff,this.Fj],0
);}else{if(El===this.Pf){Av=A._NewObject(A.Device.Int32FilterCriterion,0);Av.EC=
El.Eg;Av.Operator=El.Operator;(A.Device.Int32FilterCriterion.isPrototypeOf(Av)?Av:
null).A4=this.Ayk;this.Bb(this.Me);}else if(El===this.Pg){Av=A._NewObject(A.Device.
Int32FilterCriterion,0);Av.EC=El.Eg;Av.Operator=El.Operator;(A.Device.Int32FilterCriterion.
isPrototypeOf(Av)?Av:null).A4=this.Ayl;this.Bb(this.LJ);}if(!!Av){this.Filter.CX(
Av);A.abo([this,this.Ff,this.Fj],0);}}A.pe([this,this.A5z],this);},A5z:function(
G){var A3H=!!this.Filter.DN(this.Me.Eg,this.Me.Operator);var A5A=!!this.Filter.DN(
this.LJ.Eg,this.LJ.Operator);A._GetAutoObject(A.Device.Helper).JH(this.Pf,this.Aop
);A._GetAutoObject(A.Device.Helper).JH(this.Pg,this.Aop);A._GetAutoObject(A.Device.
Helper).JH(this.Me,A3H);A._GetAutoObject(A.Device.Helper).JH(this.LJ,A5A);},M8:function(
G){var B;this.Z.VP(null,null);if(!!this.AV&&((this.AV.U&0x400)===0x400))this.Z.HL(
this.AV,true,null,null);},BCy:function(G){A.pe([this,this.Fo],this);A.pe([this,this.
M8],this);},BBA:function(G){this.Asq(!this.Aop);if(this.Aop===false){var Av=this.
Filter.DN(this.NF.Eg,this.NF.Operator);while(!!Av){this.Filter.ND(Av);Av=this.Filter.
DN(this.NF.Eg,this.NF.Operator);}A.abo([this,this.Ff,this.Fj],0);}},Asq:function(
E){if(this.Aop===E)return;this.Aop=E;A.abo([this,this.A_j,this.Asq],0);A.pe([this
,this.A5z],this);},AFk:function(E){if(this.Au3===E)return;this.Au3=E;A.abo([this
,this.A9o,this.AFk],0);},AFi:function(E){if(this.Au2===E)return;this.Au2=E;A.abo([
this,this.A9m,this.AFi],0);},Bif:function(G){var F;this.AFk((F=this.NX.Q,F[1].call(
F[0])));var Av=this.Filter.DN(4,2);if(!!Av){var Af9=(A.Device.UInt32FilterCriterion.
isPrototypeOf(Av)?Av:null);if(!!Af9){var Aa7=A._GetAutoObject(A.Device.Helper).Z7(
this.Au3-1);Af9.A4=Aa7;}else A.ab5("%s",AfW);}},Bie:function(G){var F;this.AFi((
F=this.OL.Q,F[1].call(F[0])));var Av=this.Filter.DN(4,3);if(!!Av){var Af9=(A.Device.
UInt32FilterCriterion.isPrototypeOf(Av)?Av:null);if(!!Af9){var Aa7=A._GetAutoObject(
A.Device.Helper).Z7(this.Au2);Af9.A4=Aa7;}else A.ab5("%s",AfW);}},A5s:function(G
){var A3H=!!this.Filter.DN(this.OL.Eg,this.OL.Operator);var A5A=!!this.Filter.DN(
this.NX.Eg,this.NX.Operator);A._GetAutoObject(A.Device.Helper).JH(this.OK,true);
A._GetAutoObject(A.Device.Helper).JH(this.R7,this.AmH);A._GetAutoObject(A.Device.
Helper).JH(this.R8,this.AmH);A._GetAutoObject(A.Device.Helper).JH(this.OL,A3H);A.
_GetAutoObject(A.Device.Helper).JH(this.NX,A5A);},Ar3:function(E){if(this.AmH===
E)return;this.AmH=E;A.abo([this,this.A9l,this.Ar3],0);A.pe([this,this.A5s],this);
},BfE:function(G){var El=(C.AjU.isPrototypeOf(G)?G:null);if(!El)return;var Av=this.
Filter.DN(El.Eg,El.Operator);if(!!Av){this.Filter.ND(Av);A.abo([this,this.Ff,this.
Fj],0);}else{if(El===this.R7){Av=A._NewObject(A.Device.UInt32FilterCriterion,0);
Av.EC=El.Eg;Av.Operator=El.Operator;(A.Device.UInt32FilterCriterion.isPrototypeOf(
Av)?Av:null).A4=A._GetAutoObject(A.Device.Helper).Z7(this.Au2);this.Bb(this.OL);
}else if(El===this.R8){Av=A._NewObject(A.Device.UInt32FilterCriterion,0);Av.EC=El.
Eg;Av.Operator=El.Operator;(A.Device.UInt32FilterCriterion.isPrototypeOf(Av)?Av:
null).A4=A._GetAutoObject(A.Device.Helper).Z7(this.Au3-1);this.Bb(this.NX);}if(!
!Av){this.Filter.CX(Av);A.abo([this,this.Ff,this.Fj],0);}}A.pe([this,this.A5s],this
);},BBz:function(G){this.Ar3(!this.AmH);if(this.AmH===false){var Av=this.Filter.
DN(this.OK.Eg,this.OK.Operator);while(!!Av){this.Filter.ND(Av);Av=this.Filter.DN(
this.OK.Eg,this.OK.Operator);}A.abo([this,this.Ff,this.Fj],0);}},Ff:function(){return this.
Filter;},Bl9:function(){return this.AvE;},Bl8:function(){return this.AvD;},BmJ:function(
){return this.As3;},Bml:function(){return this.ArN;},A_l:function(){return this.
Ayl;},A_k:function(){return this.Ayk;},A_j:function(){return this.Aop;},A9o:function(
){return this.Au3;},A9m:function(){return this.Au2;},A9l:function(){return this.
AmH;},_Init:function(aArg){C.AB._Init.call(this,aArg);C.Gender._Init.call(this.Gender={
I:this},0);C.AnimalType._Init.call(this.AnimalType={I:this},0);C.ACh._Init.call(
this.Transponder={I:this},0);C.ACh._Init.call(this.Ep={I:this},0);A.Core.Z._Init.
call(this.Z={I:this},0);C.ACt._Init.call(this.NF={I:this},0);C.AjU._Init.call(this.
Pf={I:this},0);C.AbJ._Init.call(this.Me={I:this},0);C.AjU._Init.call(this.Pg={I:
this},0);C.AbJ._Init.call(this.LJ={I:this},0);C.ACt._Init.call(this.OK={I:this},
0);C.AjU._Init.call(this.R7={I:this},0);C.ADg._Init.call(this.OL={I:this},0);C.AjU.
_Init.call(this.R8={I:this},0);C.ADg._Init.call(this.NX={I:this},0);C.Anb._Init.
call(this.JY={I:this},0);C.Anb._Init.call(this.Ip={I:this},0);C.Anb._Init.call(this.
JJ={I:this},0);C.Anb._Init.call(this.KC={I:this},0);C.PE._Init.call(this.Sz={I:this
},0);C.PE._Init.call(this.Ph={I:this},0);C.PE._Init.call(this.OM={I:this},0);C.PE.
_Init.call(this.Qc={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.Jc;var B;this.N.Y(true);this.N.CT(A.aaR(A.acf.A5$));this.Du(C.AP9);this.Gender.
Au(this.AvE);this.AnimalType.Au(this.AvD);this.Transponder.Au(this.As3);this.Ep.
Au(this.ArN);this.Z.H(Fi);this.Z.J5(1);this.NF.H(IA);this.NF.Af(true);this.NF.T(
A._GetAutoObject(A.Device.Helper).Am$(0,1));this.NF.MP(1);this.Pf.H(Qt);this.Pf.
Af(true);this.Pf.T(A.aaR(A.acf.AEF));this.Pf.MP(1);this.Pf.Of(2);this.Me.H(Aaw);
this.Me.MP(1);this.Me.Of(2);this.Me.AGk(A.aaR(A.acf.GS));this.Pg.H(Alt);this.Pg.
Af(true);this.Pg.T(A.aaR(A.acf.AHD));this.Pg.MP(1);this.Pg.Of(3);this.LJ.H(AoC);
this.LJ.Af(true);this.LJ.MP(1);this.LJ.Of(3);this.LJ.AGk(A.aaR(A.acf.GS));this.OK.
H(AXJ);this.OK.Af(true);this.OK.T(A.aaR(A.acf.R6));this.OK.MP(4);this.R7.H(AXK);
this.R7.Af(true);this.R7.T(A.aaR(A.acf.AEF));this.R7.MP(4);this.R7.Of(3);this.OL.
H(AXL);this.OL.MP(4);this.OL.Of(3);this.OL.A$j(2);this.R8.H(AXM);this.R8.Af(true
);this.R8.T(A.aaR(A.acf.AHD));this.R8.MP(4);this.R8.Of(2);this.NX.H(AXN);this.NX.
Af(true);this.NX.MP(4);this.NX.Of(2);this.NX.A$j(3);this.JY.H(AoD);this.JY.Af(true
);this.JY.MP(7);this.JY.Afq(0);this.JY.Of(0);this.Ip.H(Vc);this.Ip.Af(true);this.
Ip.MP(14);this.Ip.Afq(0);this.Ip.Of(0);this.JJ.H(Vc);this.JJ.Af(true);this.JJ.MP(
22);this.JJ.Afq(0);this.JJ.Of(1);this.KC.H(Vc);this.KC.Af(true);this.KC.MP(26);this.
KC.Afq(0);this.KC.Of(1);this.Sz.H(Vc);this.Sz.Af(true);this.Sz.MP(11);this.Sz.Afq(
0);this.Sz.Of(0);this.Ph.H(Vc);this.Ph.Af(true);this.Ph.MP(12);this.Ph.Afq(0);this.
Ph.Of(0);this.OM.H(Vc);this.OM.Af(true);this.OM.MP(8);this.OM.Afq(0);this.OM.Of(
0);this.Qc.H(Vc);this.Qc.Aq(false);this.Qc.Af(false);this.Qc.Y(false);this.Qc.MP(
37);this.Qc.Afq(0);this.Qc.Of(0);this.Ay.H(Iz);this.J(this.Z,0);this.J(this.NF,0
);this.J(this.Pf,0);this.J(this.Me,0);this.J(this.Pg,0);this.J(this.LJ,0);this.J(
this.OK,0);this.J(this.R7,0);this.J(this.OL,0);this.J(this.R8,0);this.J(this.NX,
0);this.J(this.JY,0);this.J(this.Ip,0);this.J(this.JJ,0);this.J(this.KC,0);this.
J(this.Sz,0);this.J(this.Ph,0);this.J(this.OM,0);this.J(this.Qc,0);this.J(this.Ay
,0);this.N.CE=[this,this.Ey];this.N.Ce=[this,this.BBD];this.N.C5(A.aaL(A.ach.E6)
);this.Z.Eq=[this,this.BCy];this.NF.AQ=[this,this.BBA];this.NF.Au([this,this.A_j
,this.Asq]);this.Pf.AQ=[this,this.BfF];this.Me.FU([this,this.D2,this.Gv]);this.Me.
Au([this,this.A_k,this.AGr]);this.Pg.AQ=[this,this.BfF];this.LJ.FU([this,this.D2
,this.Gv]);this.LJ.Au([this,this.A_l,this.AGs]);this.OK.AQ=[this,this.BBz];this.
OK.Au([this,this.A9l,this.Ar3]);this.R7.AQ=[this,this.BfE];this.OL.FU([this,this.
D2,this.Gv]);this.OL.Au([this,this.A9m,this.AFi]);this.R8.AQ=[this,this.BfE];this.
NX.FU([this,this.D2,this.Gv]);this.NX.Au([this,this.A9o,this.AFk]);this.JY.AQ=[this
,this.AAW];this.JY.Au([B=this.Gender,B.Cb,B.Cd]);this.JY.CI(this.Gender);this.Ip.
AQ=[this,this.AAW];this.Ip.Au([B=this.AnimalType,B.Cb,B.Cd]);this.Ip.CI(this.AnimalType
);this.JJ.AQ=[this,this.AAW];this.JJ.Au([B=this.Transponder,B.Cb,B.Cd]);this.JJ.
CI(this.Transponder);this.KC.AQ=[this,this.AAW];this.KC.Au([B=this.Ep,B.Cb,B.Cd]
);this.KC.CI(this.Ep);this.Sz.AQ=[this,this.AK7];this.Ph.AQ=[this,this.AK7];this.
OM.AQ=[this,this.AK7];this.Qc.AQ=[this,this.AK7];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Gender._Done();this.AnimalType._Done();this.Transponder.
_Done();this.Ep._Done();this.Z._Done();this.NF._Done();this.Pf._Done();this.Me._Done(
);this.Pg._Done();this.LJ._Done();this.OK._Done();this.R7._Done();this.OL._Done(
);this.R8._Done();this.NX._Done();this.JY._Done();this.Ip._Done();this.JJ._Done(
);this.KC._Done();this.Sz._Done();this.Ph._Done();this.OM._Done();this.Qc._Done(
);this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.Gender._ReInit();this.AnimalType._ReInit();this.Transponder._ReInit();this.
Ep._ReInit();this.Z._ReInit();this.NF._ReInit();this.Pf._ReInit();this.Me._ReInit(
);this.Pg._ReInit();this.LJ._ReInit();this.OK._ReInit();this.R7._ReInit();this.OL.
_ReInit();this.R8._ReInit();this.NX._ReInit();this.JY._ReInit();this.Ip._ReInit(
);this.JJ._ReInit();this.KC._ReInit();this.Sz._ReInit();this.Ph._ReInit();this.OM.
_ReInit();this.Qc._ReInit();this.Ay._ReInit();this.N.CT(A.aaR(A.acf.A5$));this.Pf.
T(A.aaR(A.acf.AEF));this.Me.AGk(A.aaR(A.acf.GS));this.Pg.T(A.aaR(A.acf.AHD));this.
LJ.AGk(A.aaR(A.acf.GS));this.OK.T(A.aaR(A.acf.R6));this.R7.T(A.aaR(A.acf.AEF));this.
R8.T(A.aaR(A.acf.AHD));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Filter)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Gender)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Transponder
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ep)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.NF)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Pf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Me)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Pg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LJ)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.OK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.R7
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.OL)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.R8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.NX)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.JY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ip)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.JJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KC)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Sz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ph
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.OM)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Qc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalListFilterScreen"};C.Bak={Z8:null,Bpq:function(
By0){var EI=A._NewObject(C.Baj,0);EI.AB=By0;EI.MM=this.Z8;this.Z8=EI;},A$0:function(
){var VD=null;if(!!this.Z8){VD=this.Z8.AB;this.Z8=this.Z8.MM;}return VD;},Contains:
function(AlD){var EI=this.Z8;while(!!EI){if(EI.AB.Aoj===AlD)return true;EI=EI.MM;
}return false;},Bpf:function(){if(!!this.Z8)return this.Z8.AB;else return null;}
,_Init:function(aArg){this.__proto__=C.Bak;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Z8)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Application::ScreenStack"};C.Baj={AB:null,
MM:null,_Init:function(aArg){this.__proto__=C.Baj;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
AB)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.MM)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::ScreenNode"};C.AMR={ASF:function(){A._GetAutoObject(
A.Device.Helper).AxS(this.Ia,0);A._GetAutoObject(C.A7).FD();},A8R:function(){this.
Ia.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();},A7Q:function(
){return A.aaL(A.ach.Anf);},_Init:function(aArg){C.AGL._Init.call(this,aArg);this.
__proto__=C.AMR;this.Du(C.IU);},_className:"Application::AnimalActionRateScreen"
};C.AMN={WU:function(G){this.AgM();this.Ja(A.aaR(A.acf.AV8),[this,this.AUu],5);this.
Ja(A.aaR(A.acf.A6E),[this,this.Bm9],4);this.Ja(A.aaR(A.acf.AGK),[this,this.AUf],
3);this.Ja(A.aaR(A.acf.Aoc),[this,this.Axe],2);this.Ja(A.aaR(A.acf.Ad_),[this,this.
AFn],1);this.Ja(A.aaR(A.acf.AuY),[this,this.AFh],0);A._GetAutoObject(C.B4).F$();
A._GetAutoObject(C.B4).NW(A.aaR(A.acf.ArI)+A.aaR(A.acf.Colon));A._GetAutoObject(
A.Device.Device).Dq(6);},DG:function(G){},AbM:function(){return C.ANG;},AbN:function(
){return C.ADQ;},Rn:function(G){var Be=A._GetAutoObject(A.Device.Helper).MJ();var
Azt=A._NewObject(A.Device.BoolFilterCriterion,0);Azt.Initialize(8,0,true,true);Be.
CX(Azt);A._GetAutoObject(A.Device.Device).Am.Bk(Be);},HT:function(G){var F;C.GM.
HT.call(this,G);if(this.Aks()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjC((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.Aaz];this.N.E8(A.jV);}this.
N.O5(false);this.N.O6(false);},Agy:function(){A._GetAutoObject(C.A7).Cc(40);},_Init:
function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AMN;var B;this.Du(C.APy
);this.Dm(A.aaR(A.acf.A8X));this.Aw$([B=A._GetAutoObject(A.Device.Device),B.A9p,
B.Bb4]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A8X));}
,_className:"Application::AlarmListScreen"};C.AN7={DG:function(G){},Agv:function(
G){if(!!this.Bg)A.ab5("%i",this.Bg.AD.Gw);var Aa=(C.ACA.isPrototypeOf(G)?G:null);
if(!!Aa){A._GetAutoObject(A.Device.Helper).GW(Aa.Hu);A._GetAutoObject(C.A7).Cc(13
);}},Rn:function(G){var Be=A._GetAutoObject(A.Device.Helper).MJ();var AzN=A._NewObject(
A.Device.BoolFilterCriterion,0);AzN.Initialize(9,0,true,true);Be.CX(AzN);A._GetAutoObject(
A.Device.Device).Am.Bk(Be);},HT:function(G){C.GM.HT.call(this,G);this.N.O5(false
);this.N.O6(false);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=
C.AN7;this.Du(C.APA);this.Dm(A.aaR(A.acf.A8Y));},_ReInit:function(){C.GM._ReInit.
call(this);this.Dm(A.aaR(A.acf.A8Y));},_className:"Application::ControlListScreen"
};C.AeG={Filter:null,Eg:0,Jm:10,TableId:0,Operator:1,CS:function(){var F;this.TH((
F=this.Filter,F[1].call(F[0])).DN(this.Eg,this.Operator));},Bl:function(aSize){C.
Cn.Bl.call(this,aSize);this.V.H(A.abK(this.V.M,[aSize[0]-(2*this.Jm),aSize[1]]));
},Bk:function(E){if(A.aaZ(this.Filter,E))return;if(!!this.Filter)A.z$([this,this.
Mr],this.Filter,0);this.Filter=E;if(!!E)A.zX([this,this.Mr],E,0);A.pe([this,this.
Mr],this);},Mr:function(G){var F;if(!!this.Filter&&!!(F=this.Filter,F[1].call(F[
0])))this.TH((F=this.Filter,F[1].call(F[0])).DN(this.Eg,this.Operator));else this.
TH(null);},Afq:function(E){if(this.TableId===E)return;this.TableId=E;A.pe([this,
this.Mr],this);},MP:function(E){if(this.Eg===E)return;this.Eg=E;A.pe([this,this.
Mr],this);},TH:function(AI){if(!!AI)this.T(A._GetAutoObject(A.Device.Helper).A7J(
this.TableId,AI));else this.T(A._GetAutoObject(A.Device.Helper).Am$(this.TableId
,this.Eg));},Of:function(E){if(this.Operator===E)return;this.Operator=E;A.pe([this
,this.Mr],this);},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=
C.AeG;this.V.H(AId);this.V.A6(0x11);},_ReInit:function(){C.Cn._ReInit.call(this);
this.CS();},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.Filter)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::FilterItem"};C.
PE={H$:null,Bl:function(aSize){var B;C.AeG.Bl.call(this,aSize);this.H$.H([(aSize[
0]-((B=this.H$.M)[2]-B[0]))-10,0,aSize[0]-10,aSize[1]]);this.V.H([this.Jm,0,this.
H$.M[0]-this.Jm,aSize[1]]);},TH:function(AI){this.T(A._GetAutoObject(A.Device.Helper
).Am$(this.TableId,this.Eg));var Av=(A.Device.BoolFilterCriterion.isPrototypeOf(
AI)?AI:null);if(!!Av&&Av.A4)this.H$.Cx(1);else this.H$.Cx(0);},_Init:function(aArg
){C.AeG._Init.call(this,aArg);A.acg.Ap._Init.call(this.H$={I:this},0);this.__proto__=
C.PE;this.H$.H(AIe);this.H$.Cx(0);this.J(this.H$,0);this.H$.Ax(A.aaL(A.ach.Aq7));
},_Done:function(){this.__proto__=C.AeG;this.H$._Done();C.AeG._Done.call(this);}
,_ReInit:function(){C.AeG._ReInit.call(this);this.H$._ReInit();},_Mark:function(
D){var B;C.AeG._Mark.call(this,D);if((B=this.H$)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::BoolFilterItem"};C.AP9={Ap:null,Text:null,Dh:function(
E){C.BS.Dh.call(this,E);this.Text.L(E);this.Ap.L(E);},_Init:function(aArg){C.BS.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={I:this},0);A.acg.Text._Init.call(
this.Text={I:this},0);this.__proto__=C.AP9;this.Ap.H(AXO);this.Text.H(AXP);this.
Text.A6(0x11);this.Text.R(A.aaR(A.acf.Filter));this.J(this.Ap,0);this.J(this.Text
,0);this.Ap.Ax(A.aaL(A.ach.AeS));this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=C.BS;this.Ap._Done();this.Text._Done();C.BS._Done.call(this);},_ReInit:
function(){C.BS._ReInit.call(this);this.Ap._ReInit();this.Text._ReInit();this.Text.
R(A.aaR(A.acf.Filter));this.Text.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BS.
_Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Text).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSetFilter"};C.Aj3={
AX:null,Ui:null,Gy:null,D4:null,A$:null,Init:function(aArg){var B;A.zV([this,this.
DY],A._GetAutoObject(A.Device.Device).Am,0);A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);A.pe([this,this.DY],this);},Bl:function(aSize){
var B;C.BS.Bl.call(this,aSize);this.Ui.H(A.abJ(this.Ui.M,A.abe(this.AX.M.slice(0
,2),AXQ)));this.Ui.H(A.abK(this.Ui.M,A.abf([(B=this.AX.M)[2]-B[0],B[3]-B[1]],AXR
)));},Aj:function(Ae){var B;C.BS.Aj.call(this,Ae);var IL=((Ae&0x40)===0x40)&&(this.
AV===this.AX);if(IL)this.Ui.L(A.jb.AV);else this.Ui.L(A.jb.Ang);},Dh:function(E){
C.BS.Dh.call(this,E);this.Gy.L(E);this.D4.ZH(E);},WW:function(E){C.BS.WW.call(this
,E);this.D4.CW(E);},Akz:function(){return this.AX.Akz();},Awy:function(){return this.
AX.Awy();},DY:function(G){this.D4.T(A._GetAutoObject(A.Device.Device).Am.B8().toFixed(
));},_Init:function(aArg){C.BS._Init.call(this,aArg);C.AX._Init.call(this.AX={I:
this},0);A.acg.BY._Init.call(this.Ui={I:this},0);A.acg.Ap._Init.call(this.Gy={I:
this},0);C.D4._Init.call(this.D4={I:this},0);A.acg.C_._Init.call(this.A$={I:this
},0);this.__proto__=C.Aj3;this.AX.H(AXS);this.Ui.H(AXT);this.Ui.NB(2);this.Gy.H(
AXU);this.Gy.L(A.jb.CV);this.D4.A1(0x14);this.D4.H(AXV);this.D4.ZH(A.jb.Bm);this.
D4.CW(A.jb.Rx);this.D4.Hp(2);this.A$.DE(AXW);this.A$.DO(AXX);this.A$.L(A.jb.Bc);
this.J(this.AX,0);this.J(this.Ui,0);this.J(this.Gy,0);this.J(this.D4,0);this.J(this.
A$,0);this.Bb(this.AX);this.Gy.Ax(A.aaL(A.ach.Gy));this.D4.S(A.aaL(A.fl.Bh));this.
Init(aArg);},_Done:function(){this.__proto__=C.BS;this.AX._Done();this.Ui._Done(
);this.Gy._Done();this.D4._Done();this.A$._Done();C.BS._Done.call(this);},_ReInit:
function(){C.BS._ReInit.call(this);this.AX._ReInit();this.Ui._ReInit();this.Gy._ReInit(
);this.D4._ReInit();this.A$._ReInit();this.D4.S(A.aaL(A.fl.Bh));},_Mark:function(
D){var B;C.BS._Mark.call(this,D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ui)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderSearch"};C.DH={Dl:null,Iu:null,It:null
,Agu:function(G){if(this.EB<0)this.Md(1);else if(this.EB===9)this.Md(0);else this.
Md(this.EB+1);A.pe(this.Dl,this);},Aj:function(Ae){var B;C.EB.Aj.call(this,Ae);var
Hg=((Ae&0x10)===0x10);var IL=((Ae&0x40)===0x40);if(IL){this.Background.L(A.jb.AV
);this.Text.L(A.jb.Bm);this.C0(256);}else if(Hg){this.Background.L(this.Ng);this.
Text.L(A.jb.Text);this.C0(256);}else{this.Background.L(this.Ng);this.Text.L(A.jb.
Text);this.C0(128);}},Agt:function(G){if(this.EB<=0)this.Md(9);else this.Md(this.
EB-1);A.pe(this.Dl,this);},_Init:function(aArg){C.EB._Init.call(this,aArg);A.Core.
BG._Init.call(this.Iu={I:this},0);A.Core.BG._Init.call(this.It={I:this},0);this.
__proto__=C.DH;this.Iu.Filter=4;this.It.Filter=5;this.Iu.BH=[this,this.Agu];this.
Iu.D3=[this,this.Agu];this.It.BH=[this,this.Agt];this.It.D3=[this,this.Agt];},_Done:
function(){this.__proto__=C.EB;this.Iu._Done();this.It._Done();C.EB._Done.call(this
);},_ReInit:function(){C.EB._ReInit.call(this);this.Iu._ReInit();this.It._ReInit(
);},_Mark:function(D){var B;C.EB._Mark.call(this,D);if((B=this.Dl)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Iu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
It)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputDigit"};C.AX={
Dl:null,Cw:null,CY:null,DB:null,Et:null,Gc:null,EV:null,Fq:null,Fe:null,Nl:0,ARU:
false,AqJ:false,Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);if(((Ae&0x40)===
0x40)&&this.AqJ)this.EV.Afd(true);else this.EV.Afd(false);},Aw7:function(E){var B;
if(E===this.Akz())return;var Ago=E;var DW=this.EV;while(!!DW){if(Ago>0){DW.Md(Ago
%10);Ago=(Ago/10)|0;}else DW.Md(-1);DW=(C.DH.isPrototypeOf(B=this.QY(DW,2,0x11))?
B:null);}},Akz:function(){return A.wz(this.Awy(),-1,10);},OD:function(G){if(this.
Gc.EB>=0)this.Bhm(7);},Nb:function(G){if(((this.Akz()>0)||this.ARU)&&(this.Cw.EB<
0))this.Bhm(2);else if(this.Akz()<=0)this.Fe.MF=true;},AdJ:function(G){A.pe(this.
Dl,this);},Bhm:function(GD){var B;var AL7=0;var DW=null;switch(GD){case 2:{DW=this.
Cw;AL7=7;}break;case 7:{DW=this.EV;AL7=2;}break;default:throw new Error(AXY);}while(
!!DW){var A3T=(C.DH.isPrototypeOf(B=this.QY(DW,AL7,0x11))?B:null);if(!!A3T)DW.Md(
A3T.EB);else if(AL7===7)DW.Md(0);else DW.Md(-1);DW=A3T;}A.pe([this,this.AdJ],this
);},Afd:function(E){if(this.AqJ===E)return;this.AqJ=E;this.An();},Bn7:function(E
){if(this.ARU===E)return;this.ARU=E;},ATV:function(E){var B;if(E===this.Awy())return;
var Ago=E;var DW=this.EV;while(!!DW){if(Ago.length>0){DW.Md(A.wz(A.ab2(Ago,1),-1
,10));Ago=A.abV(Ago,Ago.length-1);}else DW.Md(-1);DW=(C.DH.isPrototypeOf(B=this.
QY(DW,2,0x11))?B:null);}},Awy:function(){var B;var IJ=A.jV;var O=0;var B9=this.Cw;
for(;O<6;O=O+1){if(!!B9&&(B9.EB>=0))IJ=IJ+B9.EB.toFixed();B9=(C.DH.isPrototypeOf(
B=this.T5(B9,0x11))?B:null);}return IJ;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);C.DH._Init.call(this.Cw={I:this},0);C.DH._Init.call(this.CY={I:this},
0);C.DH._Init.call(this.DB={I:this},0);C.DH._Init.call(this.Et={I:this},0);C.DH.
_Init.call(this.Gc={I:this},0);C.DH._Init.call(this.EV={I:this},0);A.Core.BG._Init.
call(this.Fq={I:this},0);A.Core.BG._Init.call(this.Fe={I:this},0);this.__proto__=
C.AX;this.H(AyI);this.Cw.A1(0x3);this.Cw.H(AIf);this.CY.A1(0x3);this.CY.H(AIg);this.
DB.A1(0x3);this.DB.H(AIh);this.Et.A1(0x3);this.Et.H(AIi);this.Gc.A1(0x3);this.Gc.
H(AIj);this.EV.A1(0x3);this.EV.H(AIk);this.EV.Md(0);this.Fq.Filter=6;this.Fe.Filter=
7;this.Nl=A.jb.CM;this.J(this.Cw,0);this.J(this.CY,0);this.J(this.DB,0);this.J(this.
Et,0);this.J(this.Gc,0);this.J(this.EV,0);this.Bb(this.EV);this.Cw.Dl=[this,this.
AdJ];this.CY.Dl=[this,this.AdJ];this.DB.Dl=[this,this.AdJ];this.Et.Dl=[this,this.
AdJ];this.Gc.Dl=[this,this.AdJ];this.EV.Dl=[this,this.AdJ];this.Fq.BH=[this,this.
OD];this.Fe.BH=[this,this.Nb];},_Done:function(){this.__proto__=A.Core.P;this.Cw.
_Done();this.CY._Done();this.DB._Done();this.Et._Done();this.Gc._Done();this.EV.
_Done();this.Fq._Done();this.Fe._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Cw._ReInit();this.CY._ReInit();this.DB._ReInit(
);this.Et._ReInit();this.Gc._ReInit();this.EV._ReInit();this.Fq._ReInit();this.Fe.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Dl)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.CY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Et)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gc)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.EV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fq
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputID"};C.BiR="undefined";C.BD_={Undefined:0,BFd:1,BEq:2};C.AkV={
TF:null,Ai7:null,Lk:null,AOb:null,Aom:null,push:function(M3){if(!this.TF){M3.AhL=
null;M3.MM=null;this.TF=M3;this.Ai7=this.TF;}else{M3.AhL=this.Ai7;M3.MM=null;this.
Ai7.MM=M3;this.Ai7=M3;}},BC8:function(M3){var QB=this.TF;while(!!QB){if(QB.JX.Id===
M3.Id)return QB;QB=QB.MM;}return QB;},BCR:function(M3){if(M3===this.TF)this.pop(
);else if(M3===this.Ai7){M3=M3.AhL;if(!!M3)M3.MM=null;this.Ai7=M3;}else{M3.AhL.MM=
M3.MM;M3.MM.AhL=M3.AhL;}},AhE:function(E){var F;if(this.Lk===E)return;this.Lk=E;
if(!!this.Lk)this.Lk.Ag1(2);(F=this.AOb,F[2].call(F[0],this.Lk));},VA:function(G
){var QB=(C.AUJ.isPrototypeOf(G)?G:null);if(!!QB){if(!QB.JX.PopupState){if(!this.
Lk)this.AhE(this.top());}else if(QB.JX.PopupState===4){this.pop();this.AhE(this.
top());}else if(QB.JX.PopupState===5){this.pop();this.AhE(this.top());}else if(QB.
JX.PopupState===7){this.pop();this.AhE(this.top());}else if(QB.JX.PopupState===8
){this.pop();this.AhE(this.top());}else if(QB.JX.PopupState===6){if(QB===this.Lk
){this.pop();this.AhE(this.top());}else this.BCR(QB);}else if(QB.JX.PopupState===
3){this.pop();this.AhE(this.top());}}},pop:function(){var ALs=null;if(!!this.TF){
ALs=this.TF;if(this.TF===this.Ai7){this.TF=null;this.Ai7=null;}else{this.TF=this.
TF.MM;if(!this.TF)throw new Error(AXZ);this.TF.AhL=null;}ALs.AhL=null;ALs.MM=null;
}return ALs;},top:function(){return this.TF;},BCz:function(G){var B;var Aul=(A.Device.
PopupContext.isPrototypeOf(B=this.Aom.JX)?B:null);if(!!Aul){var A46=this.BC8(Aul
);if(!!A46){A46.A_R(Aul);if(!Aul.Show)A46.Ag1(6);}else if(Aul.Show){var AK5=A._NewObject(
C.AUJ,0);AK5.A_R(Aul);AK5.ATC=[this,this.VA];this.push(AK5);AK5.Ag1(0);}}},_Init:
function(aArg){A.Core.BaJ._Init.call(this.Aom={I:this},0);this.__proto__=C.AkV;this.
Aom.AS4=[this,this.BCz];this.Aom.Bnq(A._GetAutoObject(A.Device.Device).An1);A.h7++;
},_Done:function(){this.__proto__=null;this.Aom._Done();A.h7--;},_ReInit:function(
){this.Aom._ReInit();},_Mark:function(D){var B;if((B=this.TF)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ai7)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Lk)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AOb)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Aom)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::PopupQueue"
};C.AUJ={RA:null,MM:null,AhL:null,JX:null,ATC:null,PopupIdToString:null,Agd:function(
Bx8,ByF,ByZ,ByQ,ByS,ByP,Byp){var VC=A._NewObject(C.AUI,0);VC.Boy(this.JX.Id);VC.
A$B(Bx8);VC.ATD=ByP;VC.A$D(this.JX.Ale);VC.A$o(this.JX.AkT);VC.BR=A._NewObject(C.
N,0);VC.Lw().Ce=ByS;VC.Lw().Cf=null;VC.Lw().CE=ByQ;VC.Lw().CT(ByZ);VC.Lw().Cu(null
);VC.Lw().HA(ByF);VC.Lw().AFN(Byp);return VC;},AkA:function(){if(!this.RA){var AgF=
this.PopupIdToString.BT(this.JX.Id);switch(this.JX.Id){case 91:case 92:this.RA=this.
Agd(AgF,A.jV,A.jV,null,null,[this,this.Agq],0);break;case 39:this.RA=this.Agd(AgF
,A.aaR(A.acf.AmP),A.aaR(A.acf.Ok),[this,this.A35],[this,this.A36],[this,this.Agq
],3);break;case 13:this.RA=this.Agd(AgF,A.aaR(A.acf.AmP),A.aaR(A.acf.BpC),[this,
this.A34],[this,this.AK$],[this,this.Agq],3);break;case 25:this.RA=this.Agd(AgF,
A.aaR(A.acf.AmP),A.aaR(A.acf.Ok),[this,this.A34],[this,this.AK$],[this,this.Agq]
,3);break;case 16:case 24:case 49:case 74:this.RA=this.Agd(AgF,A.aaR(A.acf.AmP),
A.jV,[this,this.A34],null,[this,this.Agq],1);break;case 0:case 1:case 2:case 5:case
27:case 64:case 28:case 30:case 42:case 41:case 50:case 51:case 57:case 52:case 53:
case 56:case 45:case 77:case 78:case 79:case 3:case 10:case 8:case 116:case 34:case
82:case 83:case 80:case 81:case 76:case 40:case 75:case 11:case 12:case 36:case 117:
case 14:case 15:case 35:case 21:case 22:case 43:case 85:case 26:case 23:case 69:
case 17:case 19:case 54:case 18:case 20:case 55:case 62:case 96:case 60:case 98:
case 65:case 66:case 61:case 104:case 31:case 67:case 106:case 86:case 68:case 70:
case 71:case 113:case 100:case 114:case 97:case 121:case 120:case 88:case 89:case
84:case 93:case 94:case 87:case 109:case 102:case 101:case 103:this.RA=this.Agd(
AgF,A.jV,A.aaR(A.acf.Ok),null,[this,this.AK$],[this,this.Agq],3);break;case 58:case
9:case 6:case 29:case 107:case 32:case 47:case 48:case 59:case 72:case 99:case 119:
case 90:case 73:case 118:case 105:this.RA=this.Agd(AgF,A.aaR(A.acf.No),A.aaR(A.acf.
Yes),[this,this.A35],[this,this.A36],[this,this.Agq],3);break;case 110:this.RA=this.
Agd(AgF,A.jV,A.jV,null,null,[this,this.Agq],1);break;case 46:case 111:this.RA=this.
Agd(AgF,A.jV,A.aaR(A.acf.Ok),null,[this,this.AK$],[this,this.Agq],1);break;case 4:
case 7:case 33:case 115:case 44:case 37:case 38:case 63:case 95:case 108:case 112:
this.RA=this.Agd(AgF,A.aaR(A.acf.No),A.aaR(A.acf.Yes),[this,this.A35],[this,this.
A36],[this,this.Agq],1);break;default:A.ab5("%s",(AX0+this.JX.Id.toFixed())+AX1);
}}switch(this.JX.Id){case 16:case 49:this.RA.A$R(true);break;case 91:case 92:this.
RA.A$R(false);break;default:;}return this.RA;},AK$:function(G){this.Ag1(4);},A34:
function(G){this.Ag1(5);},A36:function(G){this.Ag1(7);},A35:function(G){this.Ag1(
8);},Agq:function(G){this.Ag1(3);},A_R:function(E){if(this.JX===E)return;this.JX=
E;if(!!this.RA){this.AkA().A$D(this.JX.Ale);this.AkA().A$o(this.JX.AkT);}},Ag1:function(
ByV){var B;this.JX.Boz(ByV);(B=this.ATC)?B[1].call(B[0],this):null;},BB7:function(
G){this.Ag1(9);},_Init:function(aArg){A.Device.PopupIdToString._Init.call(this.PopupIdToString={
I:this},0);this.__proto__=C.AUJ;A.h7++;},_Done:function(){this.__proto__=null;this.
PopupIdToString._Done();A.h7--;},_ReInit:function(){this.PopupIdToString._ReInit(
);},_Mark:function(D){var B;if((B=this.RA)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.MM)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AhL)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.JX)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ATC)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.PopupIdToString)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::PopupEntry"};C.D5={BooleanToYesNo:null,Dx:function(
){return 2;},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;
},Ge:function(aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.BooleanToYesNo.
BT(aIndex);},D0:function(A8){return A8;},H8:function(){return 1;},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.BooleanToYesNo._Init.call(this.BooleanToYesNo={
I:this},0);this.__proto__=C.D5;},_Done:function(){this.__proto__=C.AC;this.BooleanToYesNo.
_Done();C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.
BooleanToYesNo._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=
this.BooleanToYesNo)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::YesNo"
};C.Z1={UJ:null,Kk:function(G){var F;var BQ=this.AM;this.By(this.AM+1);if(this.AM
!==BQ){if(!!this.UJ&&!!this.AC)switch(this.AC.C9(this.AM)){case 0:(F=this.UJ,F[2
].call(F[0],false));break;case 1:(F=this.UJ,F[2].call(F[0],true));break;default:;
}A.abo(this.UJ,0);}},Kf:function(G){var F;var BQ=this.AM;this.By(this.AM-1);if(this.
AM!==BQ){if(!!this.UJ&&!!this.AC)switch(this.AC.C9(this.AM)){case 0:(F=this.UJ,F[
2].call(F[0],false));break;case 1:(F=this.UJ,F[2].call(F[0],true));break;default:;
}A.abo(this.UJ,0);}},Afo:function(E){if(A.aaZ(this.UJ,E))return;if(!!this.Q)A.z$([
this,this.A4H],this.UJ,0);this.UJ=E;if(!!E)A.zX([this,this.A4H],E,0);if(!!E)A.pe([
this,this.A4H],this);},A4H:function(G){var F;if(!!this.UJ){if((F=this.UJ,F[1].call(
F[0])))this.By(1);else this.By(0);}},_Init:function(aArg){C.BW._Init.call(this,aArg
);this.__proto__=C.Z1;this.Iw(this.V,-1);},_Mark:function(D){var B;C.BW._Mark.call(
this,D);if((B=this.UJ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::SettingsItemBoolValue"
};C.AU0={Jq:null,O$:null,I4:null,Gp:null,AL:null,AbB:null,Ag6:null,T1:null,Sq:null
,AcW:null,Xj:null,Hl:null,ABZ:true,Init:function(aArg){var B;A.zX([this,this.Ami
],[B=A._GetAutoObject(A.Device.Device),B.ATs,B.A1g],0);A.pe([this,this.Ami],this
);},Aj:function(Ae){var F;C.AB.Aj.call(this,Ae);if(this.ABZ)this.N.C6(A.aaL(A.ach.
ARy));else this.N.C6(A.aaL(A.ach.ARz));if(A._GetAutoObject(A.Device.Device).ScanState===
4){this.O$.L(A.jb.Bm);this.Sq.Y(false);this.T1.Y(false);this.I4.Y(true);this.Gp.
Aq(false);(F=this.Gp.Q,F[2].call(F[0],this.Gp.B5));this.Background.L(A.jb.Gn);}else
if(this.AbB.Bw){this.O$.L(A.jb.Text);this.Sq.Y(true);this.T1.Y(true);this.I4.Y(false
);this.Gp.Aq(false);(F=this.Gp.Q,F[2].call(F[0],this.Gp.B5));this.Background.L(A.
jb.E5);}else{this.O$.L(A.jb.Text);this.Sq.Y(false);this.T1.Y(false);this.I4.Y(true
);this.Gp.Aq(true);this.Background.L(A.jb.CM);}if(this.Ag6.Bw)this.Xj.Y(true);else
this.Xj.Y(false);},CC:function(G){A._GetAutoObject(A.Device.Device).AhX();},E7:function(
G){A._GetAutoObject(A.Device.Device).Aob();A._GetAutoObject(A.Device.Device).Afr(
false);A._GetAutoObject(A.Device.Device).UI(false);},Ami:function(G){var B;this.
An();switch(A._GetAutoObject(A.Device.Device).ScanState){case 2:A.pe([this,this.
BBN],this);break;case 3:{A.pe([this,this.Bgd],this);A.pe([B=this.AbB,B.Ax6],this
);A.pe(this.AbB.MS,this);}break;case 4:A.ab5("%s",AX2);break;default:;}},Ey:function(
G){A._GetAutoObject(C.A7).FD();},BCB:function(G){this.Bo2(!this.ABZ);},Bo2:function(
E){if(this.ABZ===E)return;this.ABZ=E;if(!E)A._GetAutoObject(A.Device.Device).Afr(
false);this.An();},BBN:function(G){var B;this.Bgd(this);if(this.ABZ)A._GetAutoObject(
A.Device.Device).Afr(true);A._GetAutoObject(A.Device.Device).WY(65280);A._GetAutoObject(
A.Device.Device).UI(true);A.pe([B=this.AbB,B.StartTimer],this);A.pe([B=this.Ag6,
B.StartTimer],this);this.An();},BBO:function(G){A._GetAutoObject(A.Device.Device
).Afr(false);A._GetAutoObject(A.Device.Device).UI(false);this.An();},BBQ:function(
G){this.An();},Bgd:function(G){A._GetAutoObject(A.Device.Device).AhX();},_Init:function(
aArg){C.AB._Init.call(this,aArg);C.Jq._Init.call(this.Jq={I:this},0);C.CG._Init.
call(this.O$={I:this},0);A.acg.Ap._Init.call(this.I4={I:this},0);A.acl.Gp._Init.
call(this.Gp={I:this},0);A.acg.AL._Init.call(this.AL={I:this},0);A.Core.Timer._Init.
call(this.AbB={I:this},0);A.Core.Timer._Init.call(this.Ag6={I:this},0);A.acg.Ap.
_Init.call(this.T1={I:this},0);A.acg.Ap._Init.call(this.Sq={I:this},0);A.acg.Text.
_Init.call(this.AcW={I:this},0);C.Xj._Init.call(this.Xj={I:this},0);C.CG._Init.call(
this.Hl={I:this},0);this.__proto__=C.AU0;var B;this.Background.L(A.jb.CM);this.N.
Y(true);this.Jq.H(AX3);this.Jq.AkQ(0);this.O$.H(AX4);this.O$.R(A.aaR(A.acf.BaO));
this.O$.L(A.jb.Text);this.I4.H(AX5);this.I4.L(A.jb.AV);this.I4.ZF(true);this.Gp.
Fu(1750);this.Gp.UF(750);this.Gp.AkM(0);this.Gp.Aq(true);this.Gp.B5=3;this.AL.H(
AyJ);this.AbB.P$(-1);this.AbB.WX(1000);this.Ag6.P$(-1);this.Ag6.WX(5000);this.T1.
H(AIl);this.Sq.H(AIl);this.Sq.L(A.jb.E5);this.AcW.H(AyJ);this.AcW.R(A.aaR(A.acf.
Bal));this.AcW.L(A.jb.Text);this.Xj.H(AyJ);this.Hl.H(AX6);this.Hl.Aq(false);this.
Hl.R(A.aaR(A.acf.RangeTest));this.Hl.L(A.jb.Text);this.J(this.Jq,0);this.J(this.
O$,0);this.J(this.I4,0);this.J(this.AL,0);this.J(this.T1,0);this.J(this.Sq,0);this.
J(this.AcW,0);this.J(this.Xj,0);this.J(this.Hl,0);this.N.CE=[this,this.Ey];this.
N.Ce=[this,this.BCB];this.N.C5(A.aaL(A.ach.E6));this.O$.S(A.aaL(A.fl.Ag));this.O$.
AZ(A.aaL(A.fl.Ak));this.O$.Co(A.aaL(A.fl.Bh));this.I4.Ax(A.aaL(A.ach.AEe));this.
Gp.Q=[B=this.I4,B.ATe,B.Cx];this.AbB.MS=[this,this.BBO];this.Ag6.MS=[this,this.BBQ
];this.T1.Ax(A.aaL(A.ach.T1));this.Sq.Ax(A.aaL(A.ach.Sq));this.AcW.S(A.aaL(A.fl.
Ag));this.Xj.Au([B=A._GetAutoObject(A.Device.Device),B.ATt,B.A1h]);this.Hl.S(A.aaL(
A.fl.Kw));this.Hl.AZ(A.aaL(A.fl.HM));this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Jq._Done();this.O$._Done();this.I4._Done();this.Gp._Done();this.AL._Done(
);this.AbB._Done();this.Ag6._Done();this.T1._Done();this.Sq._Done();this.AcW._Done(
);this.Xj._Done();this.Hl._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.Jq._ReInit();this.O$._ReInit();this.I4._ReInit();this.Gp.
_ReInit();this.AL._ReInit();this.AbB._ReInit();this.Ag6._ReInit();this.T1._ReInit(
);this.Sq._ReInit();this.AcW._ReInit();this.Xj._ReInit();this.Hl._ReInit();this.
O$.R(A.aaR(A.acf.BaO));this.AcW.R(A.aaR(A.acf.Bal));this.Hl.R(A.aaR(A.acf.RangeTest
));this.O$.S(A.aaL(A.fl.Ag));this.O$.AZ(A.aaL(A.fl.Ak));this.O$.Co(A.aaL(A.fl.Bh
));this.AcW.S(A.aaL(A.fl.Ag));this.Hl.S(A.aaL(A.fl.Kw));this.Hl.AZ(A.aaL(A.fl.HM
));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Jq)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.O$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I4)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Gp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbB)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ag6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T1)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Sq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcW)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Xj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hl).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RangeTestScreen"};C.Aca={
ScreenType:0,Ny:function(E){if(this.ScreenType===E)return;this.ScreenType=E;},NC:
function(G){A._GetAutoObject(C.A7).Cc(this.ScreenType);},_Init:function(aArg){C.
Cn._Init.call(this,aArg);this.__proto__=C.Aca;},_className:"Application::MenuItemScreen"
};C.Ur={Aen:null,MD:null,AmQ:false,Init:function(aArg){},Aj:function(Ae){C.Cn.Aj.
call(this,Ae);if(this.AmQ){this.MD.Cx(1);this.MD.L(A.jb.Ib);}else{this.MD.Cx(0);
if(this.KS)this.MD.L(A.jb.Bm);else if(this.Hn)this.MD.L(A.jb.Text);else this.MD.
L(A.jb.Bm);}},H1:function(G){var F,Cv;if(!!this.Aen){(Cv=this.Aen,Cv[2].call(Cv[
0],!(F=this.Aen,F[1].call(F[0]))));this.AFv((F=this.Aen,F[1].call(F[0])));A.pe([
this,this.DL],this);}},A3_:function(G){this.KS=true;this.DL(this);},AFv:function(
E){if(this.AmQ===E)return;this.AmQ=E;this.DL(this);this.An();},A4A:function(G){var
F;this.AFv((F=this.Aen,F[1].call(F[0])));},A1B:function(s){this.A4A(s);},DL:function(
G){var F;if(!this.N||!this.KS)return;if(this.AmQ){(F=this.N,F[1].call(F[0])).CT(
A.aaR(A.acf.Off));(F=this.N,F[1].call(F[0])).GZ.S(A.aaL(A.fl.Ak));}else{(F=this.
N,F[1].call(F[0])).CT(A.aaR(A.acf.A9a));(F=this.N,F[1].call(F[0])).GZ.S(A.aaL(A.
fl.Ak));}(F=this.N,F[1].call(F[0])).An();},ATJ:function(E){if(A.aaZ(this.Aen,E))
return;if(!!this.Aen)A.z$([this,this.A1B],this.Aen,0);this.Aen=E;if(!!E)A.zX([this
,this.A1B],E,0);if(!!E)A.pe([this,this.A1B],this);},_Init:function(aArg){C.Cn._Init.
call(this,aArg);A.acg.Ap._Init.call(this.MD={I:this},0);this.__proto__=C.Ur;this.
V.L(A.jb.Ib);this.MD.H(AIm);this.MD.Cx(0);this.J(this.MD,0);this.MD.Ax(A.aaL(A.ach.
Aq7));this.Init(aArg);},_Done:function(){this.__proto__=C.Cn;this.MD._Done();C.Cn.
_Done.call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.MD._ReInit();
},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.Aen)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.MD)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MenuItemCheckBox"};C.AOj={H_:null,IY:null,_Init:function(aArg){C.Ch.
_Init.call(this,aArg);C.S9._Init.call(this.H_={I:this},0);C.AG9._Init.call(this.
IY={I:this},0);this.__proto__=C.AOj;var B;this.Jk(A.aaR(A.acf.AC0));this.H_.H(Aib
);this.H_.Af(true);this.H_.T(A.aaR(A.acf.Date));this.H_.Bi(true);this.IY.H(Vd);this.
IY.Af(true);this.IY.T(A.aaR(A.acf.Bq));this.J(this.H_,-1);this.J(this.IY,-1);this.
H_.Aci([B=this.H_,B.F0]);this.H_.FU([this,this.D2,this.Gv]);this.H_.AkL(A.aaL(A.
ach.Edit));this.H_.Aco([B=A._GetAutoObject(A.Device.Helper),B.Vf,B.Vi]);this.IY.
Aci([B=this.IY,B.F0]);this.IY.FU([this,this.D2,this.Gv]);this.IY.AkL(A.aaL(A.ach.
Edit));this.IY.Aco([B=A._GetAutoObject(A.Device.Helper),B.Vf,B.Vi]);},_Done:function(
){this.__proto__=C.Ch;this.H_._Done();this.IY._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.H_._ReInit();this.IY._ReInit();this.Jk(A.
aaR(A.acf.AC0));this.H_.T(A.aaR(A.acf.Date));this.IY.T(A.aaR(A.acf.Bq));},_Mark:
function(D){var B;C.Ch._Mark.call(this,D);if((B=this.H_)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.IY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DateTimeSettingsScreen"
};C.AVZ={Ru:null,FP:null,B1:null,OZ:null,Y1:null,Abk:null,_Init:function(aArg){C.
Ch._Init.call(this,aArg);C.Ru._Init.call(this.Ru={I:this},0);C.ANb._Init.call(this.
FP={I:this},0);C.AVx._Init.call(this.B1={I:this},0);C.AVz._Init.call(this.OZ={I:
this},0);C.Z1._Init.call(this.Y1={I:this},0);C.Abk._Init.call(this.Abk={I:this},
0);this.__proto__=C.AVZ;var B;this.Jk(A.aaR(A.acf.Temperature));this.FP.Au(A._GetAutoObject(
A.Device.Device).AnimalType);this.B1.H(AX7);this.B1.Af(true);this.B1.T(A.aaR(A.acf.
ArK));this.B1.Bi(false);this.OZ.H(Aax);this.OZ.Af(true);this.OZ.T(A.aaR(A.acf.Undertemperature
));this.OZ.Bi(true);this.OZ.By(3800);this.OZ.Gh(3000);this.OZ.EY(5000);this.OZ.A$K(
A.aaR(A.acf.AHk));this.Y1.H(AX8);this.Y1.Af(true);this.Y1.Y(true);this.Y1.T(A.aaR(
A.acf.A59));this.J(this.B1,0);this.J(this.OZ,0);this.J(this.Y1,0);this.B1.Aci([B=
this.B1,B.F0]);this.B1.FU([this,this.D2,this.Gv]);this.B1.AkL(A.aaL(A.ach.Edit));
this.B1.Ly([B=this.B1,B.Azh]);this.B1.KD(A.aaL(A.ach.An4));this.B1.Au([B=this.FP
,B.Cb,B.Cd]);this.B1.CI(this.FP);this.B1.A$m([B=this.FP,B.ATB,B.A1o]);this.B1.A$l([
B=this.FP,B.ATA,B.A1n]);this.OZ.Ly([B=this.B1,B.Azh]);this.OZ.KD(A.aaL(A.ach.An4
));this.OZ.Au([B=A._GetAutoObject(A.Device.Device),B.A_h,B.Bct]);this.Y1.CI(this.
Abk);this.Y1.Afo([B=A._GetAutoObject(A.Device.Device),B.A9D,B.Bcc]);},_Done:function(
){this.__proto__=C.Ch;this.Ru._Done();this.FP._Done();this.B1._Done();this.OZ._Done(
);this.Y1._Done();this.Abk._Done();C.Ch._Done.call(this);},_ReInit:function(){C.
Ch._ReInit.call(this);this.Ru._ReInit();this.FP._ReInit();this.B1._ReInit();this.
OZ._ReInit();this.Y1._ReInit();this.Abk._ReInit();this.Jk(A.aaR(A.acf.Temperature
));this.B1.T(A.aaR(A.acf.ArK));this.OZ.T(A.aaR(A.acf.Undertemperature));this.OZ.
A$K(A.aaR(A.acf.AHk));this.Y1.T(A.aaR(A.acf.A59));},_Mark:function(D){var B;C.Ch.
_Mark.call(this,D);if((B=this.Ru)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FP)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
OZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y1)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Abk)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureSettingsScreen"
};C.AOw={P1:null,P2:null,SM:null,Wj:null,SO:null,SN:null,D5:null,AcK:null,Init:function(
aArg){A.zX([this,this.Bqn],this.P2.Q,0);},Bqn:function(G){var F;A._GetAutoObject(
A.Device.Device).Axq((F=this.P2.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch.
_Init.call(this,aArg);C.Ix._Init.call(this.P1={I:this},0);C.BW._Init.call(this.P2={
I:this},0);C.Z1._Init.call(this.SM={I:this},0);C.Ix._Init.call(this.Wj={I:this},
0);C.Z1._Init.call(this.SO={I:this},0);C.Z1._Init.call(this.SN={I:this},0);C.D5.
_Init.call(this.D5={I:this},0);C.AcK._Init.call(this.AcK={I:this},0);this.__proto__=
C.AOw;var B;this.N.H(Vc);this.Jk(A.aaR(A.acf.Device));this.P1.H(Aib);this.P1.Af(
true);this.P1.T(A.aaR(A.acf.Baw));this.P1.Bi(false);this.P1.Gh(2);this.P1.EY(60);
this.P1.I1(A.aaR(A.acf.AHA));this.P1.Jl(A.aaR(A.acf.AHA));this.P2.H(AX9);this.P2.
Af(true);this.P2.T(A.aaR(A.acf.BaD));this.P2.Bi(true);this.P2.By(0);this.P2.Gh(-
1);this.P2.EY(1);this.SM.H(Aax);this.SM.Af(true);this.SM.T(A.aaR(A.acf.HI));this.
SM.Bi(false);this.SM.By(0);this.SM.Gh(-1);this.SM.EY(1);this.Wj.H(Alu);this.Wj.Af(
true);this.Wj.T(A.aaR(A.acf.A6v));this.Wj.Bi(true);this.Wj.I1(AfX);this.Wj.Jl(AfX
);this.SO.H(Ac8);this.SO.Af(true);this.SO.T(A.aaR(A.acf.As9));this.SO.Bi(false);
this.SO.By(1);this.SO.Gh(-1);this.SO.EY(1);this.SN.H(AoE);this.SN.Af(true);this.
SN.T(A.aaR(A.acf.AsL));this.SN.Bi(true);this.SN.By(0);this.SN.Gh(-1);this.SN.EY(
1);this.AcK.Au(A._GetAutoObject(A.Device.Device).Ax5);this.J(this.P1,0);this.J(this.
P2,0);this.J(this.SM,0);this.J(this.Wj,0);this.J(this.SO,0);this.J(this.SN,0);this.
P1.Au([B=A._GetAutoObject(A.Device.Device),B.A9$,B.Bcp]);this.P2.Au([B=this.AcK,
B.Cb,B.Cd]);this.P2.CI(this.AcK);this.SM.CI(this.D5);this.SM.Afo([B=A._GetAutoObject(
A.Device.Device),B.AE6,B.AJm]);this.Wj.Au([B=A._GetAutoObject(A.Device.Device),B.
A9y,B.Bb_]);this.SO.CI(this.D5);this.SO.Afo([B=A._GetAutoObject(A.Device.Device)
,B.A_i,B.Bcu]);this.SN.CI(this.D5);this.SN.Afo([B=A._GetAutoObject(A.Device.Device
),B.ATi,B.A0$]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.P1._Done(
);this.P2._Done();this.SM._Done();this.Wj._Done();this.SO._Done();this.SN._Done(
);this.D5._Done();this.AcK._Done();C.Ch._Done.call(this);},_ReInit:function(){C.
Ch._ReInit.call(this);this.P1._ReInit();this.P2._ReInit();this.SM._ReInit();this.
Wj._ReInit();this.SO._ReInit();this.SN._ReInit();this.D5._ReInit();this.AcK._ReInit(
);this.Jk(A.aaR(A.acf.Device));this.P1.T(A.aaR(A.acf.Baw));this.P1.I1(A.aaR(A.acf.
AHA));this.P1.Jl(A.aaR(A.acf.AHA));this.P2.T(A.aaR(A.acf.BaD));this.SM.T(A.aaR(A.
acf.HI));this.Wj.T(A.aaR(A.acf.A6v));this.SO.T(A.aaR(A.acf.As9));this.SN.T(A.aaR(
A.acf.AsL));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.P1)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.P2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
SM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Wj)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.SO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SN)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcK)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::DeviceSettingsScreen"};C.AVa={Wn:null,Wm:
null,Q4:null,EartagNrAssignmentMode:null,Init:function(aArg){A.zX([this,this.BjD
],this.Q4.Q,0);},BjD:function(G){var F;A._GetAutoObject(A.Device.Device).AkG((F=
this.Q4.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch._Init.call(this,aArg);C.
Nw._Init.call(this.Wn={I:this},0);C.Nw._Init.call(this.Wm={I:this},0);C.AVt._Init.
call(this.Q4={I:this},0);C.EartagNrAssignmentMode._Init.call(this.EartagNrAssignmentMode={
I:this},0);this.__proto__=C.AVa;var B;this.Jk(A.aaR(A.acf.AsF));this.Wn.H(IA);this.
Wn.Af(true);this.Wn.T(A.aaR(A.acf.AjR));this.Wn.Bi(false);this.Wn.Ny(87);this.Wm.
H(AX_);this.Wm.Af(true);this.Wm.T(A.aaR(A.acf.AqC));this.Wm.Bi(true);this.Wm.Ny(
88);this.Q4.H(Vd);this.Q4.Af(true);this.Q4.T(A.aaR(A.acf.A6c));this.Q4.Bi(false);
this.Q4.Gh(-1);this.Q4.EY(1);this.EartagNrAssignmentMode.Au(A._GetAutoObject(A.Device.
Device).EartagNrAssignmentMode);this.J(this.Wn,0);this.J(this.Wm,0);this.J(this.
Q4,0);this.Wn.AQ=[B=this.Wn,B.NC];this.Wm.AQ=[B=this.Wm,B.NC];this.Q4.Au([B=this.
EartagNrAssignmentMode,B.Cb,B.Cd]);this.Q4.CI(this.EartagNrAssignmentMode);this.
Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.Wn._Done();this.Wm._Done(
);this.Q4._Done();this.EartagNrAssignmentMode._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.Wn._ReInit();this.Wm._ReInit();this.Q4._ReInit(
);this.EartagNrAssignmentMode._ReInit();this.Jk(A.aaR(A.acf.AsF));this.Wn.T(A.aaR(
A.acf.AjR));this.Wm.T(A.aaR(A.acf.AqC));this.Q4.T(A.aaR(A.acf.A6c));},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.Wn)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Wm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EartagNrAssignmentMode)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RegistrationSettingsScreen"};C.Xj={Q:null,TransponderProtocolToString:
null,ApF:null,Background:null,Z:null,SF:null,GS:null,P6:null,O1:null,PK:null,BU:
null,EH:null,S4:null,Oh:null,CountryToString:null,Au:function(E){if(A.aaZ(this.Q
,E))return;if(!!this.Q)A.z$([this,this.Hh],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.Hh],E,0);if(!!E)A.pe([this,this.Hh],this);},Hh:function(G){var B;var F;if(!
!this.Q&&((F=this.Q,F[1].call(F[0])).Id>0)){this.GS.R((F=this.Q,F[1].call(F[0])).
Id.toFixed());var BJ=(F=this.Q,F[1].call(F[0])).Bkb();if(BJ<900){var IH=A._GetAutoObject(
A.Device.Converter).AN_(BJ);if(!!IH)this.BU.R(((this.CountryToString.LI(IH)+Aav)+
BJ.toFixed())+Po);else this.BU.R(BJ.toFixed());if(IH===10){var AKO=this.A75((F=this.
Q,F[1].call(F[0])).Id);this.BU.R(this.BU.String+((((AIn+this.ApF.Bq_(AKO))+Aav)+
A.abl(this.ApF.Bq9(AKO),2,10))+Po));}this.BU.Y(true);this.PK.Y(true);this.O1.Y(false
);this.P6.Y(false);}else{this.O1.R(((A._GetAutoObject(A.Device.Converter).BiU(BJ
)+Aav)+BJ.toFixed())+Po);this.O1.Y(true);this.P6.Y(true);this.BU.Y(false);this.PK.
Y(false);}if(BJ===276){this.EH.R(this.ApF.BT(this.A75((F=this.Q,F[1].call(F[0])).
Id)));this.EH.Y(true);}else this.EH.Y(false);this.Oh.R(this.TransponderProtocolToString.
BT((F=this.Q,F[1].call(F[0])).TransponderProtocol));}else{this.GS.R(A.jV);this.O1.
R(A.jV);this.EH.R(A.jV);this.BU.R(A.jV);this.Oh.R(A.jV);}},A75:function(ID){var QP=
0;var IH=A._GetAutoObject(A.Device.Converter).Ti(ID);switch(IH){case 10:{var Gm=
A._GetAutoObject(A.Device.Converter).AWe(ID);QP=A._GetAutoObject(A.Device.Converter
).ADo(Gm);}break;default:;}return QP;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Device.TransponderProtocolToString._Init.call(this.TransponderProtocolToString={
I:this},0);A.Device.GermanStateToString._Init.call(this.ApF={I:this},0);A.acg.AL.
_Init.call(this.Background={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.
CG._Init.call(this.SF={I:this},0);C.CG._Init.call(this.GS={I:this},0);C.CG._Init.
call(this.P6={I:this},0);C.CG._Init.call(this.O1={I:this},0);C.CG._Init.call(this.
PK={I:this},0);C.CG._Init.call(this.BU={I:this},0);C.CG._Init.call(this.EH={I:this
},0);C.CG._Init.call(this.S4={I:this},0);C.CG._Init.call(this.Oh={I:this},0);A.Device.
CountryToString._Init.call(this.CountryToString={I:this},0);this.__proto__=C.Xj;
this.H(Ac7);this.Background.A1(0x3F);this.Background.H(Ac7);this.Background.L(A.
jb.CV);this.Z.A1(0x3F);this.Z.H(Ac7);this.Z.J5(9);this.SF.H(AIo);this.SF.Af(true
);this.SF.R(A.aaR(A.acf.GS)+A.aaR(A.acf.Colon));this.SF.A6(0x11);this.SF.L(A.jb.
Text);this.GS.H(AX$);this.GS.Af(true);this.GS.R(AIp);this.GS.A6(0x14);this.GS.L(
A.jb.Text);this.P6.H(AIq);this.P6.Af(true);this.P6.R(A.aaR(A.acf.A$1)+A.aaR(A.acf.
Colon));this.P6.A6(0x11);this.P6.L(A.jb.Text);this.O1.H(AIr);this.O1.Af(true);this.
O1.R(AYa);this.O1.A6(0x14);this.O1.L(A.jb.Text);this.PK.H(AIq);this.PK.Af(true);
this.PK.R(A.aaR(A.acf.BU)+A.aaR(A.acf.Colon));this.PK.A6(0x11);this.PK.L(A.jb.Text
);this.BU.H(AIr);this.BU.Af(true);this.BU.R(AYb);this.BU.A6(0x14);this.BU.L(A.jb.
Text);this.EH.H(AYc);this.EH.Af(true);this.EH.R(AYd);this.EH.A6(0x14);this.EH.L(
A.jb.Text);this.S4.H(AYe);this.S4.Af(true);this.S4.R(A.aaR(A.acf.Oh)+A.aaR(A.acf.
Colon));this.S4.A6(0x11);this.S4.L(A.jb.Text);this.Oh.H(AYf);this.Oh.Af(true);this.
Oh.R(AYg);this.Oh.A6(0x14);this.Oh.L(A.jb.Text);this.J(this.Background,0);this.J(
this.Z,0);this.J(this.SF,0);this.J(this.GS,0);this.J(this.P6,0);this.J(this.O1,0
);this.J(this.PK,0);this.J(this.BU,0);this.J(this.EH,0);this.J(this.S4,0);this.J(
this.Oh,0);this.SF.S(A.aaL(A.fl.Ak));this.SF.AZ(A.aaL(A.fl.Bh));this.GS.S(A.aaL(
A.fl.Ak));this.GS.AZ(A.aaL(A.fl.Bh));this.P6.S(A.aaL(A.fl.Ak));this.P6.AZ(A.aaL(
A.fl.Bh));this.O1.S(A.aaL(A.fl.Ak));this.O1.AZ(A.aaL(A.fl.Bh));this.PK.S(A.aaL(A.
fl.Ak));this.PK.AZ(A.aaL(A.fl.Bh));this.BU.S(A.aaL(A.fl.Ak));this.BU.AZ(A.aaL(A.
fl.Bh));this.EH.S(A.aaL(A.fl.Ak));this.EH.AZ(A.aaL(A.fl.Bh));this.S4.S(A.aaL(A.fl.
Ak));this.S4.AZ(A.aaL(A.fl.Bh));this.Oh.S(A.aaL(A.fl.Ak));this.Oh.AZ(A.aaL(A.fl.
Bh));},_Done:function(){this.__proto__=A.Core.P;this.TransponderProtocolToString.
_Done();this.ApF._Done();this.Background._Done();this.Z._Done();this.SF._Done();
this.GS._Done();this.P6._Done();this.O1._Done();this.PK._Done();this.BU._Done();
this.EH._Done();this.S4._Done();this.Oh._Done();this.CountryToString._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.TransponderProtocolToString.
_ReInit();this.ApF._ReInit();this.Background._ReInit();this.Z._ReInit();this.SF.
_ReInit();this.GS._ReInit();this.P6._ReInit();this.O1._ReInit();this.PK._ReInit(
);this.BU._ReInit();this.EH._ReInit();this.S4._ReInit();this.Oh._ReInit();this.CountryToString.
_ReInit();this.SF.R(A.aaR(A.acf.GS)+A.aaR(A.acf.Colon));this.P6.R(A.aaR(A.acf.A$1
)+A.aaR(A.acf.Colon));this.PK.R(A.aaR(A.acf.BU)+A.aaR(A.acf.Colon));this.S4.R(A.
aaR(A.acf.Oh)+A.aaR(A.acf.Colon));this.SF.S(A.aaL(A.fl.Ak));this.SF.AZ(A.aaL(A.fl.
Bh));this.GS.S(A.aaL(A.fl.Ak));this.GS.AZ(A.aaL(A.fl.Bh));this.P6.S(A.aaL(A.fl.Ak
));this.P6.AZ(A.aaL(A.fl.Bh));this.O1.S(A.aaL(A.fl.Ak));this.O1.AZ(A.aaL(A.fl.Bh
));this.PK.S(A.aaL(A.fl.Ak));this.PK.AZ(A.aaL(A.fl.Bh));this.BU.S(A.aaL(A.fl.Ak)
);this.BU.AZ(A.aaL(A.fl.Bh));this.EH.S(A.aaL(A.fl.Ak));this.EH.AZ(A.aaL(A.fl.Bh)
);this.S4.S(A.aaL(A.fl.Ak));this.S4.AZ(A.aaL(A.fl.Bh));this.Oh.S(A.aaL(A.fl.Ak));
this.Oh.AZ(A.aaL(A.fl.Bh));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);
if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.TransponderProtocolToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ApF)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.SF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GS)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.P6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.O1
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PK)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.BU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EH)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.S4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Oh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::TransponderInfo"};C.Ra={D4:null,Bae:A.jV,Aj:function(Ae){C.Fs.Aj.call(
this,Ae);if(this.MI.Ft())this.D4.CW(A.jb.AV);else this.D4.CW(this.Background.AR);
this.D4.ZH(this.G$.AR);},ZM:function(E){if(this.Bae===E)return;this.Bae=E;this.D4.
Text.R(E);this.D4.Y(E!==A.jV);},_Init:function(aArg){C.Fs._Init.call(this,aArg);
C.D4._Init.call(this.D4={I:this},0);this.__proto__=C.Ra;this.Background.H(AYh);this.
MI.H(Xo);this.OU.H(AIs);this.Rg.H(AIs);this.D4.H(AYi);this.D4.Y(false);this.J(this.
D4,0);this.G$.S(A.aaL(A.fl.Ag));this.G$.AZ(A.aaL(A.fl.Ak));this.G$.Co(A.aaL(A.fl.
Bh));},_Done:function(){this.__proto__=C.Fs;this.D4._Done();C.Fs._Done.call(this
);},_ReInit:function(){C.Fs._ReInit.call(this);this.D4._ReInit();this.G$.S(A.aaL(
A.fl.Ag));this.G$.AZ(A.aaL(A.fl.Ak));this.G$.Co(A.aaL(A.fl.Bh));},_Mark:function(
D){var B;C.Fs._Mark.call(this,D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::ListsMenuItem"};C.D4={B_:null,AeV:null,Ap:null,Text:null
,DM:A.jV,Am4:0,Ng:0,Jm:0,A6A:0x14,Init:function(aArg){},T:function(E){if(this.DM===
E)return;this.DM=E;this.Text.R(E);},BDO:function(G){this.Ap.H(this.Text.M);this.
AeV.H(this.Text.M);},ZH:function(E){if(this.Am4===E)return;this.Am4=E;this.AeV.L(
E);this.Text.L(E);},CW:function(E){if(this.Ng===E)return;this.Ng=E;this.Ap.L(E);
},S:function(E){if(this.B_===E)return;this.B_=E;this.Text.S(E);},Hp:function(E){
if(this.Jm===E)return;this.Jm=E;this.Text.Hp(E);},Bm7:function(E){if(this.A6A===
E)return;this.A6A=E;this.Text.A6(E);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.N7._Init.call(this.AeV={I:this},0);A.acg.N7._Init.call(this.Ap={I:this
},0);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.D4;this.H(AIt);
this.AeV.A1(0x8);this.AeV.L(A.jb.Text);this.Ap.A1(0x8);this.Ap.L(A.jb.CV);this.Text.
A1(0xD);this.Text.H(AIt);this.Text.Hp(5);this.Text.Jj(true);this.Text.A6(0x14);this.
Text.L(A.jb.Text);this.J(this.AeV,0);this.J(this.Ap,0);this.J(this.Text,0);this.
AeV.Ax(A.aaL(A.ach.AQw));this.Ap.Ax(A.aaL(A.ach.AQv));this.Text.Rk([this,this.BDO
]);this.Text.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.AeV._Done();this.Ap._Done();this.Text._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.AeV._ReInit();this.Ap.
_ReInit();this.Text._ReInit();this.Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.AeV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RowsCountInfo"
};C.Um={DZ:null,Z:null,Ay:null,DG:function(G){var B;C.AB.DG.call(this,G);if(!!this.
AV&&((this.AV.U&0x400)===0x400))this.Z.HL(this.AV,true,null,null);},CC:function(
G){C.AB.CC.call(this,G);this.ALW(this);A._GetAutoObject(A.Device.Device).Am.Bk(null
);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(A.Device.Helper
).Ak1();A._GetAutoObject(A.Device.Helper).AsI();},Il:function(G){},Ada:function(
s){this.Il(s);},A4p:function(G){A._GetAutoObject(C.A7).FD();},Fo:function(G){var
B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.
MQ(-this.Z.Bs[1]);},ALW:function(G){},BHY:function(s){this.ALW(s);},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.
Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.Um;this.Background.L(A.jb.CV);this.N.Y(true);this.N.CT(A.jV);this.Du(C.Arh);this.
DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(Fi);this.Z.J5(9);this.Ay.H(
Iz);this.J(this.DZ,0);this.J(this.Z,0);this.J(this.Ay,0);this.N.CE=[this,this.A4p
];this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo];},_Done:function(){this.__proto__=
C.AB;this.DZ._Done();this.Z._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.DZ._ReInit();this.Z._ReInit();this.Ay._ReInit(
);},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::ListsScreen"};C.AWy={WU:function(
G){this.AgM();this.Ja(A.aaR(A.acf.AV6),[this,this.AUt],7);this.Ja(A.aaR(A.acf.BpH
),[this,this.Bm_],6);this.Ja(A.aaR(A.acf.AGK),[this,this.AUf],3);this.Ja(A.aaR(A.
acf.Aoc),[this,this.Axe],2);this.Ja(A.aaR(A.acf.Ad_),[this,this.AFn],1);this.Ja(
A.aaR(A.acf.AuY),[this,this.AFh],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NW(A.aaR(A.acf.ArI)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dq(6);},DG:function(G){},AbM:function(){return C.ANL;},AbN:function(){return C.AQc;
},Rn:function(G){var Be=A._GetAutoObject(A.Device.Helper).MJ();var AB1=A._NewObject(
A.Device.BoolFilterCriterion,0);AB1.Initialize(12,0,true,true);Be.CX(AB1);A._GetAutoObject(
A.Device.Device).Am.Bk(Be);},HT:function(G){var F;C.GM.HT.call(this,G);if(this.Aks(
)===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjC((F=this.Fr,F[1].call(
F[0]))));this.N.Cf=[this,this.Aaz];this.N.E8(A.jV);}this.N.O5(false);this.N.O6(false
);},Agy:function(){A._GetAutoObject(C.A7).Cc(41);},_Init:function(aArg){C.GM._Init.
call(this,aArg);this.__proto__=C.AWy;var B;this.Du(C.AP_);this.Dm(A.aaR(A.acf.A8Z
));this.Aw$([B=A._GetAutoObject(A.Device.Device),B.A_m,B.Bcv]);},_ReInit:function(
){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A8Z));},_className:"Application::WatchListScreen"
};C.AMS={DG:function(G){var B;var JM=(A.Core.BG.isPrototypeOf(G)?G:null);if(((JM.
CR===4)||(JM.CR===5))===false){C.Ayn.DG.call(this,G);return;}if(A._GetAutoObject(
A.Device.Device).MeasureState!==1)return;var BdY=A._GetAutoObject(A.Device.Device
).K6;var Ty;if(JM.CR===5)Ty=5;else Ty=4;var ABF=A._GetAutoObject(A.acj.DV).Bez(BdY
,Ty);var FO=(((BdY+((ABF/2)|0))/ABF)|0)*ABF;if(JM.CR===4)FO+=ABF;else if(JM.CR===
5)FO-=ABF;if(FO>999900)FO=999900;if(FO<100)FO=100;A._GetAutoObject(A.Device.Device
).UpdateWeightValue(FO);},AsW:function(G){var B;if(A._GetAutoObject(A.Device.Device
).MeasureState===3)A.pe([B=this.Pj,B.CE],this);else A._GetAutoObject(C.A7).FD();
},W$:function(G){if(A._GetAutoObject(A.Device.Device).MeasureState===1){A._GetAutoObject(
A.Device.Device).AsY();A._GetAutoObject(A.Device.Device).UpdateMeasureState(3);if(
this.Bau()===false){this.Ia.OnSetBodyWeight(A._GetAutoObject(A.Device.Device).K6
);this.Ia.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();}
}else if(A._GetAutoObject(A.Device.Device).MeasureState===3){this.Ia.OnSetBodyWeight(
A._GetAutoObject(A.Device.Device).K6);this.Ia.Cj(A._GetAutoObject(A.Device.Device
).Bt);A._GetAutoObject(C.A7).FD();}},Ak9:function(G){var B;if(A._GetAutoObject(A.
Device.Device).MeasureState===3)A.pe([B=this.Pj,B.Ce],this);},Bey:function(){var
AL_=A._GetAutoObject(A.Device.Helper).W.Ah7(1);if(AL_>=100000)AL_=(Math.round(AL_
/1000)|0)*1000;return AL_;},_Init:function(aArg){C.Ayn._Init.call(this,aArg);this.
__proto__=C.AMS;},_className:"Application::AnimalActionWeighingScreen"};C.AWi={Wr:
null,Y3:null,Ru:null,Ae6:null,_Init:function(aArg){C.Ch._Init.call(this,aArg);C.
BW._Init.call(this.Wr={I:this},0);C.BW._Init.call(this.Y3={I:this},0);C.Ru._Init.
call(this.Ru={I:this},0);C.Ae6._Init.call(this.Ae6={I:this},0);this.__proto__=C.
AWi;var B;this.Jk(A.aaR(A.acf.AHB));this.Wr.H(Aib);this.Wr.Af(true);this.Wr.T(A.
aaR(A.acf.BaX));this.Wr.Bi(true);this.Wr.By(0);this.Y3.H(Vd);this.Y3.Af(true);this.
Y3.T(A.aaR(A.acf.BaW));this.Y3.Bi(false);this.J(this.Wr,0);this.J(this.Y3,0);this.
Wr.Au([B=this.Ru,B.Cb,B.Cd]);this.Wr.CI(this.Ru);this.Y3.Au([B=this.Ae6,B.Cb,B.Cd
]);this.Y3.CI(this.Ae6);},_Done:function(){this.__proto__=C.Ch;this.Wr._Done();this.
Y3._Done();this.Ru._Done();this.Ae6._Done();C.Ch._Done.call(this);},_ReInit:function(
){C.Ch._ReInit.call(this);this.Wr._ReInit();this.Y3._ReInit();this.Ru._ReInit();
this.Ae6._ReInit();this.Jk(A.aaR(A.acf.AHB));this.Wr.T(A.aaR(A.acf.BaX));this.Y3.
T(A.aaR(A.acf.BaW));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.
Wr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y3)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ru)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae6)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::UnitsSettingsScreen"};C.Ae6={MassUnitToString:null
,Dx:function(){return 2;},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-
1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.
MassUnitToString.BT(aIndex);},D0:function(A8){return A8;},H8:function(){return 1;
},Au:function(E){C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axa(E);}
,Init:function(aArg){var B;A.zX([this,this.Bfd],[B=A._GetAutoObject(A.Device.Device
),B.ATh,B.A0_],0);A.pe([this,this.Bfd],this);},Bfd:function(G){this.Q=A._GetAutoObject(
A.Device.Device).MassUnit;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){
C.AC._Init.call(this,aArg);A.Device.MassUnitToString._Init.call(this.MassUnitToString={
I:this},0);this.__proto__=C.Ae6;this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.MassUnitToString._Done();C.AC._Done.call(this);},_ReInit:function(){C.
AC._ReInit.call(this);this.MassUnitToString._ReInit();},_Mark:function(D){var B;
C.AC._Mark.call(this,D);if((B=this.MassUnitToString)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::MassUnits"};C.Ayn={Ia:null,AjI:null,MassUnit:null,
K6:null,VS:null,An0:null,AcY:null,Aae:null,Pj:null,YS:null,Init:function(aArg){var
B;this.MassUnit.R(A._GetAutoObject(A.acj.DV).Agj());A.zX([this,this.ALb],[B=A._GetAutoObject(
A.Device.Device),B.AE9,B.AJp],0);A.zX([this,this.BCC],[B=A._GetAutoObject(A.Device.
Device),B.AFd,B.AJt],0);A.zX([this,this.BCD],[B=this.Pj,B.ArT,B.JG],0);},Aj:function(
Ae){C.AB.Aj.call(this,Ae);this.Ayg();this.Aag();},H1:function(G){this.W$(this);}
,CC:function(G){C.AB.CC.call(this,G);if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode
)A._GetAutoObject(A.Device.Device).AsY();else A._GetAutoObject(A.Device.Device).
UpdateMeasureState(0);if(A._GetAutoObject(A.Device.Device).Bt.Lq())A._GetAutoObject(
A.Device.Device).AW(50,true,A._GetAutoObject(A.Device.Device).Bt.HN().toFixed(),
0,null);this.Ia.Gu();this.Ia.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id
);if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode)A._GetAutoObject(A.Device.
Device).AHg();else{var BD3=this.Bey();this.Aae.Y(true);this.AcY.Y(true);A._GetAutoObject(
A.Device.Device).UpdateWeightValue(BD3);A._GetAutoObject(A.Device.Device).UpdateMeasureState(
1);}},E7:function(G){if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode)A.
_GetAutoObject(A.Device.Device).AsY();else A._GetAutoObject(A.Device.Device).Ah0(
);},Ayg:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
break;case 1:this.Bh1();break;case 3:{this.Bh1();this.Aae.Y(false);this.AcY.Y(false
);if(this.Bau()){this.VS.Y(false);this.K6.H(A.abO(this.K6.M,42));this.MassUnit.H(
A.abO(this.MassUnit.M,55));this.Pj.Aq(true);this.Pj.Y(true);this.Bb(this.Pj);}}break;
case 4:this.K6.R(A.aaR(A.acu.Akv));break;default:A.ab5("%s%e",AIu,A._GetAutoObject(
A.Device.Device).MeasureState);}},Aag:function(){switch(A._GetAutoObject(A.Device.
Device).MeasureState){case 0:case 1:{this.N.C5(A.aaL(A.ach.AeQ));this.N.Cu(null);
this.YS.Y(false);this.N.C6(A.aaL(A.ach.Anf));this.N.CT(A.jV);}break;case 3:{if(this.
Pj.A0<=1){this.N.C5(null);this.N.Cu(null);this.YS.Y(false);this.N.C6(null);}else{
this.N.C5(A.aaL(A.ach.Ane));this.N.Cu(A.aaL(A.ach.AeR));this.YS.Y(true);this.N.C6(
null);}this.N.CT(A.aaR(A.acf.Ok));}break;case 4:{this.N.C6(A.aaL(A.ach.Av5));this.
N.Ce=[this,this.BmX];this.N.Cu(null);this.YS.Y(false);this.N.CT(A.jV);}break;default:;
}},AsW:function(G){},BxN:function(s){this.AsW(s);},W$:function(G){},A1r:function(
s){this.W$(s);},BmX:function(G){this.CC(this);},BCC:function(G){this.An();},ALb:
function(G){this.An();},Bau:function(){var AuP=A._GetAutoObject(A.Device.Helper).
W.TimestampFirstWeighing;return(AuP>0)&&!A._GetAutoObject(A.Device.Helper).Bq7(AuP
,this.Ia.Timestamp);},Ak9:function(G){},A1q:function(s){this.Ak9(s);},BCD:function(
G){this.An();},Bh1:function(){this.K6.R(A._GetAutoObject(A.Device.Converter).Alj(
A._GetAutoObject(A.Device.Device).K6));},Bey:function(){return A._GetAutoObject(
A.Device.Helper).W.Ah7(1);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.
AL._Init.call(this.AjI={I:this},0);A.acg.Text._Init.call(this.MassUnit={I:this},
0);A.acg.Text._Init.call(this.K6={I:this},0);A.acg.Text._Init.call(this.VS={I:this
},0);C.Ayf._Init.call(this.An0={I:this},0);A.acg.AeF._Init.call(this.AcY={I:this
},0);A.acg.AeF._Init.call(this.Aae={I:this},0);C.AWD._Init.call(this.Pj={I:this}
,0);A.acg.Ap._Init.call(this.YS={I:this},0);this.__proto__=C.Ayn;this.Background.
L(A.jb.CM);this.N.Y(true);this.Du(C.IU);this.AjI.A1(0x3F);this.AjI.H(AyK);this.AjI.
L(A.jb.CM);this.MassUnit.H(AYj);this.MassUnit.A6(0x9);this.MassUnit.R(A.aaR(A.acf.
AAz));this.MassUnit.L(A.jb.Text);this.K6.H(AYk);this.K6.A6(0x14);this.K6.R(A.aaR(
A.acu.Akv));this.K6.L(A.jb.Text);this.VS.H(AYl);this.VS.R(A.aaR(A.acf.Ba8));this.
VS.L(A.jb.Text);this.VS.Y(true);this.An0.H(AYm);this.AcY.H(AYn);this.AcY.L(A.jb.
Aeq);this.AcY.Y(false);this.Aae.H(AYo);this.Aae.L(A.jb.Aeq);this.Aae.BnK(true);this.
Aae.Y(false);this.Pj.A1(0x3F);this.Pj.H(AyK);this.Pj.Aq(false);this.Pj.Y(false);
this.YS.H(AYp);this.YS.L(A.jb.Bm);this.J(this.AjI,0);this.J(this.MassUnit,0);this.
J(this.K6,0);this.J(this.VS,0);this.J(this.AcY,0);this.J(this.Aae,0);this.J(this.
Pj,0);this.J(this.YS,0);this.N.CE=[this,this.BxN];this.N.Cf=[this,this.A1q];this.
N.Ce=[this,this.A1r];this.MassUnit.S(A.aaL(A.fl.EM));this.K6.S(A.aaL(A.fl.AeJ));
this.VS.S(A.aaL(A.fl.EM));this.AcY.ZL(this.An0);this.Aae.ZL(this.An0);this.Ia=A.
_NewObject(A.Device.Rating,0);this.Pj.Mc(A._GetAutoObject(A.Device.Helper).W);this.
Pj.AkO(this.Ia);this.YS.Ax(A.aaL(A.ach.ARs));this.Init(aArg);},_Done:function(){
this.__proto__=C.AB;this.AjI._Done();this.MassUnit._Done();this.K6._Done();this.
VS._Done();this.An0._Done();this.AcY._Done();this.Aae._Done();this.Pj._Done();this.
YS._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.
AjI._ReInit();this.MassUnit._ReInit();this.K6._ReInit();this.VS._ReInit();this.An0.
_ReInit();this.AcY._ReInit();this.Aae._ReInit();this.Pj._ReInit();this.YS._ReInit(
);this.MassUnit.R(A.aaR(A.acf.AAz));this.K6.R(A.aaR(A.acu.Akv));this.VS.R(A.aaR(
A.acf.Ba8));this.MassUnit.S(A.aaL(A.fl.EM));this.K6.S(A.aaL(A.fl.AeJ));this.VS.S(
A.aaL(A.fl.EM));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Ia)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AjI)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.MassUnit)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K6)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.VS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.An0)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AcY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aae
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pj)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.YS)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeighingScreen"
};C.AWH={FP:null,O2:null,Nt:null,Da:null,L$:null,Uj:null,Init:function(aArg){var
B;A.zX([this,this.GK],[B=this.FP,B.Cb,B.Cd],0);A.pe([this,this.GK],this);},CC:function(
G){C.Ch.CC.call(this,G);A.pe([this,this.GK],this);},BlI:function(G){var F;this.L$.
BX.L(this.L$.V.AR);if(!!this.L$.Q)this.L$.BX.R((A._GetAutoObject(A.Device.Converter
).Tm((F=this.L$.Q,F[1].call(F[0])),2,true)+CK)+A._GetAutoObject(A.acj.DV).AaN());
},GK:function(G){var AJ6=true;if(this.FP.Q===1)AJ6=false;this.Da.Af(AJ6);this.Da.
Aq(AJ6);this.Da.Y(AJ6);A._GetAutoObject(A.Device.Helper).AN4(this.Z);},_Init:function(
aArg){C.Ch._Init.call(this,aArg);C.ANc._Init.call(this.FP={I:this},0);C.AHM._Init.
call(this.O2={I:this},0);C.AVy._Init.call(this.Nt={I:this},0);C.Ak7._Init.call(this.
Da={I:this},0);C.Ix._Init.call(this.L$={I:this},0);C.BW._Init.call(this.Uj={I:this
},0);this.__proto__=C.AWH;var B;this.Jk(A.aaR(A.acf.Settings));this.Hl.R(A.aaR(A.
acf.Ata));this.FP.Au(A._GetAutoObject(A.Device.Device).AnimalType);this.O2.Au(A.
_GetAutoObject(A.Device.Device).O2);this.Nt.H(AYq);this.Nt.Af(true);this.Da.H(AoF
);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KV));this.Da.Bi(true);this.Da.Gh(1000);
this.Da.EY(99000);this.L$.H(Atq);this.L$.Af(true);this.L$.T(A.aaR(A.acf.A6g));this.
L$.Gh(50);this.L$.EY(2000);this.L$.ATX(A._GetAutoObject(A.acj.DV).AAf());this.Uj.
H(Ac8);this.Uj.Af(true);this.Uj.T(A.aaR(A.acf.A8H));this.Uj.Gh(-1);this.Uj.EY(1);
this.Iw(this.Z,-1);this.Iw(this.Ay,-1);this.J(this.Nt,0);this.J(this.Da,0);this.
J(this.L$,0);this.J(this.Uj,0);this.Nt.Aci([B=this.Nt,B.F0]);this.Nt.FU([this,this.
D2,this.Gv]);this.Nt.AkL(A.aaL(A.ach.Edit));this.Nt.Ly([B=this.Nt,B.Azh]);this.Nt.
KD(A.aaL(A.ach.An4));this.Nt.Au([B=this.FP,B.Cb,B.Cd]);this.Nt.CI(this.FP);this.
Nt.A$m([B=this.FP,B.ATB,B.A1o]);this.Nt.A$l([B=this.FP,B.ATA,B.A1n]);this.Da.FU([
this,this.D2,this.Gv]);this.Da.Ly([B=this.Nt,B.Azh]);this.Da.KD(A.aaL(A.ach.An4)
);this.Da.Au([B=this.FP,B.A9w,B.ATI]);this.L$.FU([this,this.D2,this.Gv]);this.L$.
Ly([B=this.Nt,B.Azh]);this.L$.KD(A.aaL(A.ach.An4));this.L$.Au([B=this.FP,B.A9u,B.
ATG]);this.L$.A$z([this,this.BlI]);this.Uj.FU([this,this.D2,this.Gv]);this.Uj.Au([
B=this.O2,B.Cb,B.Cd]);this.Uj.CI(this.O2);this.Init(aArg);},_Done:function(){this.
__proto__=C.Ch;this.FP._Done();this.O2._Done();this.Nt._Done();this.Da._Done();this.
L$._Done();this.Uj._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.
call(this);this.FP._ReInit();this.O2._ReInit();this.Nt._ReInit();this.Da._ReInit(
);this.L$._ReInit();this.Uj._ReInit();this.Jk(A.aaR(A.acf.Settings));this.Hl.R(A.
aaR(A.acf.Ata));this.Da.T(A.aaR(A.acf.KV));this.L$.T(A.aaR(A.acf.A6g));this.Uj.T(
A.aaR(A.acf.A8H));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.FP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.O2)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Nt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Da)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.L$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Uj)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::WeightRecordingSettingsScreen"};C.AVy={Zd:
null,Init:function(aArg){var B;A.zX([this,this.AfY],[B=A._GetAutoObject(A.Device.
Device),B.ATh,B.A0_],0);A.pe([this,this.AfY],this);},A4T:function(G){A._GetAutoObject(
A.Device.Device).AW(37,true,A.jV,0,[this,this.BcK]);},A2H:function(G){var F;if(this.
A_===1){var BQ=this.D_;this.D_=this.D_-A._GetAutoObject(A.acj.DV).AAf();if(this.
D_<this.Al7)this.D_=this.Al7;if(this.DX!==BQ){if(!!this.J9)(F=this.J9,F[2].call(
F[0],this.D_));A.abo(this.J9,0);}}if(this.A_===2){var BQ=this.DX;this.DX=this.DX-
A._GetAutoObject(A.acj.DV).AAf();if(this.DX<this.D_)this.DX=this.D_;if(this.DX!==
BQ){if(!!this.J8)(F=this.J8,F[2].call(F[0],this.DX));A.abo(this.J8,0);}}this.DL(
this);this.An();},A3h:function(G){var F;if(this.A_===1){var BQ=this.D_;this.D_=this.
D_+A._GetAutoObject(A.acj.DV).AAf();if(this.D_>this.DX)this.D_=this.DX;if(this.D_
!==BQ){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.D_));A.abo(this.J9,0);}}if(this.
A_===2){var BQ=this.DX;this.DX=this.DX+A._GetAutoObject(A.acj.DV).AAf();if(this.
DX>this.Al2)this.DX=this.Al2;if(this.DX!==BQ){if(!!this.J8)(F=this.J8,F[2].call(
F[0],this.DX));A.abo(this.J8,0);}}this.DL(this);this.An();},GK:function(G){this.
P4.R(AIv+A._GetAutoObject(A.Device.Converter).Tm(this.D_,2,true));this.P3.R(AIv+
A._GetAutoObject(A.Device.Converter).Tm(this.DX,2,true));this.SQ.R(A._GetAutoObject(
A.acj.DV).AaN());this.Zd.R(this.SQ.String);},A4s:function(G){var B;var As=(A.Device.
PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===7))A._GetAutoObject(
A.Device.Device).AsK(this);},A3a:function(AtM){if(AtM===1)return this.P4;else if(
AtM===2)return this.P3;else return null;},_Init:function(aArg){C.AcI._Init.call(
this,aArg);A.acg.Text._Init.call(this.Zd={I:this},0);this.__proto__=C.AVy;this.T(
A.aaR(A.acf.ACV));this.Al2=2000;this.Al7=20;this.Background.H(KL);this.V.H(BC);this.
V.R(A.aaR(A.acf.ACV)+A.aaR(A.acf.Colon));this.V.A6(0x12);this.AkY.H(AYr);this.AkZ.
H(AYs);this.Rl.H(AYt);this.QV.H(AYu);this.P3.H(AYv);this.P4.H(AIw);this.SQ.H(AYw
);this.Zd.H(AYx);this.Zd.Jj(false);this.Zd.A6(0x12);this.Zd.L(0xFF000000);this.Iw(
this.H9,-8);this.J(this.Zd,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));
this.Zd.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.AcI;
this.Zd._Done();C.AcI._Done.call(this);},_ReInit:function(){C.AcI._ReInit.call(this
);this.Zd._ReInit();this.T(A.aaR(A.acf.ACV));this.V.R(A.aaR(A.acf.ACV)+A.aaR(A.acf.
Colon));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.Zd.S(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.AcI._Mark.call(this,D);if((B=this.Zd)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::SettingsItemThresholdsWeightGain"
};C.AB6={M:Pl,A8g:function(){},H:function(E){if(A.aaY(this.M,E))return;this.M=E;
this.A8g();},_Init:function(aArg){A.Graphics.HB._Init.call(this,aArg);this.__proto__=
C.AB6;},_className:"Application::AbstractPath"};C.Aqv={DR:null,DZ:null,Ry:null,Ad6:
null,Qj:null,Ad5:null,AuX:1,A5N:0,BdF:false,AAb:true,CS:function(){this.BhX(this
);},Init:function(aArg){var B;this.Bb(this.Ad6);A.zX([this,this.BhX],[B=this.Ad6
,B.A9E,B.Bcd],0);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.Ad5.R(String.fromCharCode(
A._GetAutoObject(A.Device.Converter).Bjd(this.AuX+this.A5N)));if(this.AuX===1)this.
Qj.R(A.aaR(A.acf.ANS));else this.Qj.R(A.aaR(A.acf.BiN));},CC:function(G){if(this.
AAb)this.AAb=false;else if(this.DR.BdP()===false)A.pe([this,this.A32],this);else
if(this.DR.AAr())this.DR.Adn();A.zV([this,this.AaX],A._GetAutoObject(A.Device.Device
).Am,0);},E7:function(G){A.z9([this,this.AaX],A._GetAutoObject(A.Device.Device).
Am,0);},A32:function(G){this.BdF=true;A._GetAutoObject(C.A7).FD();},BhX:function(
G){var B;var Bef=(C.WE.isPrototypeOf(B=this.Ad6.AV)?B:null);if(!!Bef){var Azw=A.
_NewObject(A.Device.ActionToString,0);this.Ry.R(Azw.LI(Bef.Action));}},Il:function(
G){var Cz=(C.WE.isPrototypeOf(G)?G:null);if(!Cz)return;this.DR.QF(Cz.Action);this.
Bm0(this.AuX+1);},BB6:function(G){if(A._GetAutoObject(C.PC).ML(2048))A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(8);else A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(
3);},Bm0:function(E){if(this.AuX===E)return;this.AuX=E;this.An();},AaX:function(
G){if((this.BdF===false)&&(this.DR.BdP()===false))A.pe([this,this.A32],this);},_Init:
function(aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0
);C.CG._Init.call(this.Ry={I:this},0);C.ASn._Init.call(this.Ad6={I:this},0);C.CG.
_Init.call(this.Qj={I:this},0);A.acg.Text._Init.call(this.Ad5={I:this},0);this.__proto__=
C.Aqv;this.Background.L(A.jb.CV);this.N.H(Vc);this.N.Y(true);this.Du(C.IU);this.
DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Ry.H(AYy);this.Ry.L(A.jb.Text);
this.Ad6.H(AYz);this.Qj.H(AYA);this.Qj.R(A.aaR(A.acf.ANS));this.Qj.L(A.jb.Text);
this.Ad5.H(AYB);this.Ad5.R(AYC);this.Ad5.L(A.jb.Text);this.J(this.DZ,0);this.J(this.
Ry,0);this.J(this.Ad6,0);this.J(this.Qj,0);this.J(this.Ad5,0);this.N.CE=[this,this.
A32];this.N.Cf=[this,this.BB6];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.
AeT));this.Ry.S(A.aaL(A.fl.EM));this.Ry.AZ(A.aaL(A.fl.Ag));this.Ry.Co(A.aaL(A.fl.
Ak));this.Ad6.A4q=[this,this.Il];this.Qj.S(A.aaL(A.fl.EM));this.Qj.AZ(A.aaL(A.fl.
Ag));this.Qj.Co(A.aaL(A.fl.Ak));this.Ad5.S(A.aaL(A.fl.H6));this.DR=A._GetAutoObject(
C.DR);this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.
Ry._Done();this.Ad6._Done();this.Qj._Done();this.Ad5._Done();C.AB._Done.call(this
);},_ReInit:function(){C.AB._ReInit.call(this);this.DZ._ReInit();this.Ry._ReInit(
);this.Ad6._ReInit();this.Qj._ReInit();this.Ad5._ReInit();this.Qj.R(A.aaR(A.acf.
ANS));this.Ry.S(A.aaL(A.fl.EM));this.Ry.AZ(A.aaL(A.fl.Ag));this.Ry.Co(A.aaL(A.fl.
Ak));this.Qj.S(A.aaL(A.fl.EM));this.Qj.AZ(A.aaL(A.fl.Ag));this.Qj.Co(A.aaL(A.fl.
Ak));this.CS();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.DR)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ry)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad6)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Qj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad5)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::ActionScreen"};C.ASn={Ig:null,A4q:null,Cs:
null,Z:null,Ay:null,A48:0,Init:function(aArg){A.zV([this,this.ABV],this.Ig,0);A.
zV([this,this.BhU],A._GetAutoObject(A.Device.Helper).W,0);A.zV([this,this.AuU],A.
_GetAutoObject(A.Device.Helper).W,0);A.pe([this,this.ABV],this);},Bb:function(E){
var A3Z=this.AV;A.Core.P.Bb.call(this,E);if(this.AV!==A3Z)A.abo([this,this.A9E,this.
Bcd],0);},DG:function(G){var B;var Fm=0;var X=this.AV;switch(this.Cs.CR){case 6:
Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.
QY(X,Fm,0x415);if((Fm===5)&&!X){var ALN=this.AV;while(!X){ALN=this.QY(ALN,2,0x415
);if(!!ALN)X=this.QY(ALN,Fm,0x415);else break;}}if(!!X)this.Bb(X);var G2=(C.WE.isPrototypeOf(
B=this.AV)?B:null);if(!!G2)this.A48=(C.WE.isPrototypeOf(B=this.AV)?B:null).Action;
else this.A48=0;A.pe([this,this.M8],this);},A2A:function(Ek){var ES=A._GetAutoObject(
C.DR).BdX(Ek,this.A4q);this.J(ES,0);},Apg:function(){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){var Ad1=X;X=X.Ai;if(((Ad1.U&0x400)===0x400))this.HS(
Ad1);}},ABV:function(G){this.Apg();var O;var CB=A._GetAutoObject(C.PC).Nn();for(
O=0;O<CB;O=O+1){var Tv=A._GetAutoObject(C.PC).OV(O);this.A2A(Tv);}A.pe([this,this.
BhU],this);A.pe([this,this.Brr],this);A.pe([this,this.AuU],this);},Brr:function(
G){var B;var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400
)){var Aa=(C.WE.isPrototypeOf(X)?X:null);if(!!Aa&&(Aa.Action!==1))Aa.Aq(!!A._GetAutoObject(
A.Device.Helper).W.Id);}X=X.Ai;}},AuU:function(G){var B;var X=this.Z.Ai;while(!!
X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WE.isPrototypeOf(
X)?X:null);if(!!Aa){if(Aa.Action===8)Aa.AUo(A._GetAutoObject(A.Device.Helper).W.
IsWatch);else if(Aa.Action===4)Aa.AUo(A._GetAutoObject(A.Device.Helper).W.IsAlarm
);else if(Aa.Action===8192)Aa.AUo(A._GetAutoObject(A.Device.Helper).W.IsDry);}}X=
X.Ai;}},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((
B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},BhU:function(G){var B;var X=this.
Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WE.isPrototypeOf(
X)?X:null);if(!!Aa){if(A._GetAutoObject(C.PC).ML(Aa.Action)&&A._GetAutoObject(C.
DR).A5M(A._GetAutoObject(A.Device.Helper).W,Aa.Action)){Aa.Aq(true);Aa.Y(true);if(
this.A48===Aa.Action)this.Bb(Aa);}else{Aa.Aq(false);Aa.Y(false);}}}X=X.Ai;}A.pe([
this,this.M8],this);},M8:function(G){var B;this.Z.VP(null,null);if(!!this.AV&&((
this.AV.U&0x400)===0x400))this.Z.HL(this.AV,true,null,null);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.Core.BG._Init.call(this.Cs={I:this},0);A.Core.
Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.ASn;this.H(AYD);this.Cs.Filter=147;this.Z.A1(0xB);this.Z.H(AIx);this.Z.J5(9);this.
Ay.A1(0xA);this.Ay.H(AYE);this.J(this.Z,0);this.J(this.Ay,0);this.Cs.BH=[this,this.
DG];this.Cs.D3=[this,this.DG];this.Z.Eq=[this,this.Fo];this.Ig=A._GetAutoObject(
C.PC);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.Cs._Done();
this.Z._Done();this.Ay._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Cs._ReInit();this.Z._ReInit();this.Ay._ReInit();}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ig)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.A4q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ManualActionScreenGrid"
};C.Fv={Eo:null,AL:null,Text:null,Ap:null,_Init:function(aArg){C.OverlayMenu._Init.
call(this,aArg);C.Eo._Init.call(this.Eo={I:this},0);A.acg.AL._Init.call(this.AL={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.Ap._Init.call(this.
Ap={I:this},0);this.__proto__=C.Fv;this.N.Aq(false);this.Eo.H(BC);this.Eo.Aq(false
);this.AL.H(Fi);this.AL.L(A.jb.Aeq);this.Text.H(BC);this.Text.R(AYF);this.Text.L(
0xFF000000);this.Ap.H(Pl);this.Ap.L(A.jb.Text);this.J(this.Eo,0);this.J(this.AL,
0);this.J(this.Text,0);this.J(this.Ap,0);this.N.Cu(A.aaL(A.ach.AeT));this.Text.S(
A.aaL(A.fl.Ak));this.Ap.Ax(A.aaL(A.ach.ADJ));},_Done:function(){this.__proto__=C.
OverlayMenu;this.Eo._Done();this.AL._Done();this.Text._Done();this.Ap._Done();C.
OverlayMenu._Done.call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this
);this.Eo._ReInit();this.AL._ReInit();this.Text._ReInit();this.Ap._ReInit();this.
Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D
);if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AL)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::ScreenOverlayMenu"};C.Aba={Init:
function(aArg){this.V.S(A.aaL(A.fl.Ak));},H1:function(G){},Aj:function(Ae){C.BW.
Aj.call(this,Ae);var FX=A.jb.Aeq;var G1=A.jb.CV;if(this.Hn){FX=A.jb.Text;G1=A.jb.
Bm;}if(!this.LW){this.Background.L(A.jb.CV);this.V.L(A.jb.CM);}else if(this.QL){
this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else if(this.KS){this.Background.L(
A.jb.AV);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.Hz.L(A.
jb.CV);this.H9.L(A.jb.CV);},Ho:function(G){var B;var Gk=this.DC.G8;var CA=(C.CG.
isPrototypeOf(B=this.DC.Ck)?B:null);if(!CA)return;CA.S(A.aaL(A.fl.Ak));CA.AZ(A.aaL(
A.fl.Bh));CA.L(this.V.AR);if(!!this.AC)CA.R(this.AC.Ge(Gk));else CA.R(Xw);CA.H(A.
abK(CA.M,[this.DC.Wt,(B=this.DC.M)[3]-B[1]]));},_Init:function(aArg){C.BW._Init.
call(this,aArg);this.__proto__=C.Aba;this.DC.AFO(170);this.DC.Oe(C.CG);this.Init(
aArg);},_className:"Application::ActionSettingsItemGroup"};C.Ajv={C$:null,Init:function(
aArg){this.V.Text.A6(0x11);this.V.Text.Hp(10);this.V.S(A.aaL(A.fl.Ak));},Aj:function(
Ae){C.Cn.Aj.call(this,Ae);var FX=A.jb.Aeq;var G1=A.jb.CV;if(this.Hn){FX=A.jb.Text;
G1=A.jb.Bm;}if(!this.LW){this.Background.L(A.jb.CV);this.V.L(A.jb.CM);}else if(this.
QL){this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else if(this.KS){this.Background.
L(A.jb.AV);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}},_Init:function(
aArg){C.Cn._Init.call(this,aArg);A.acg.Ap._Init.call(this.C$={I:this},0);this.__proto__=
C.Ajv;this.C$.H(AYG);this.C$.Cx(1);this.J(this.C$,0);this.C$.Ax(A.aaL(A.ach.AjF)
);this.Init(aArg);},_Done:function(){this.__proto__=C.Cn;this.C$._Done();C.Cn._Done.
call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.C$._ReInit();},_Mark:
function(D){var B;C.Cn._Mark.call(this,D);if((B=this.C$)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::ActionsSettingsItem"};C.AMz={Z:null,R4:null,TJ:null
,TK:null,TL:null,Ad4:null,X3:null,VJ:null,VK:null,Aa$:null,Ay:null,Init:function(
aArg){this.Bb(this.R4);},DG:function(G){C.Fv.DG.call(this,G);this.M8(this);},H1:
function(G){this.Bg$(this);},Lw:function(){if(!this.BR){this.BR=A._NewObject(C.N
,0);this.BR.CE=[this,this.Bg$];this.BR.Cf=null;this.BR.Ce=null;this.BR.CT(A.jV);
this.BR.Cu(null);this.BR.C5(A.aaL(A.ach.YO));}return this.BR;},ABy:function(){A.
_GetAutoObject(C.AutoActions).Clear();if(!!this.X3.Q&&!A._GetAutoObject(C.AutoActions
).Contains(this.X3.Q))A._GetAutoObject(C.AutoActions).J(this.X3.Q);if(!!this.VJ.
Q&&!A._GetAutoObject(C.AutoActions).Contains(this.VJ.Q))A._GetAutoObject(C.AutoActions
).J(this.VJ.Q);if(!!this.VK.Q&&!A._GetAutoObject(C.AutoActions).Contains(this.VK.
Q))A._GetAutoObject(C.AutoActions).J(this.VK.Q);if(!!this.Aa$.Q&&!A._GetAutoObject(
C.AutoActions).Contains(this.Aa$.Q))A._GetAutoObject(C.AutoActions).J(this.Aa$.Q
);A._GetAutoObject(C.AutoActions).Cj();},Bg$:function(G){if(this.BBc()===true){this.
ABy();this.AaZ(this);}else A._GetAutoObject(A.Device.Device).AW(27,true,A.jV,0,null
);},BBc:function(){return(!!this.X3.C9(this.X3.Q)||!!this.VJ.C9(this.VJ.Q))||!!this.
VK.C9(this.VK.Q);},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.
Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},M8:function(G){var B;this.
Z.VP(null,null);if(!!this.AV&&((this.AV.U&0x400)===0x400))this.Z.HL(this.AV,true
,null,null);},BCi:function(G){var B;A._GetAutoObject(A.Device.Device).ResetAutoActions(
this);this.X3.AtT(this);this.VJ.AtT(this);this.VK.AtT(this);this.Aa$.AtT(this);}
,_Init:function(aArg){C.Fv._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this
},0);C.Aba._Init.call(this.R4={I:this},0);C.Aba._Init.call(this.TJ={I:this},0);C.
Aba._Init.call(this.TK={I:this},0);C.Aba._Init.call(this.TL={I:this},0);C.Avq._Init.
call(this.Ad4={I:this},0);C.AutoAction._Init.call(this.X3={I:this},0);C.AutoAction.
_Init.call(this.VJ={I:this},0);C.AutoAction._Init.call(this.VK={I:this},0);C.AutoAction.
_Init.call(this.Aa$={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.AMz;var B;this.H(Qs);this.Text.R(A.aaR(A.acf.TM));this.Z.H(LK);this.Z.J5(1);this.
R4.H(Aib);this.R4.Aq(true);this.R4.Af(true);this.R4.T(A._GetAutoObject(A.Device.
Helper).MX(A.aaR(A.acf.Aju),Pn,AIy));this.TJ.H(Vd);this.TJ.Aq(true);this.TJ.Af(true
);this.TJ.T(A._GetAutoObject(A.Device.Helper).MX(A.aaR(A.acf.Aju),Pn,AIz));this.
TK.H(Aax);this.TK.Aq(true);this.TK.Af(true);this.TK.T(A._GetAutoObject(A.Device.
Helper).MX(A.aaR(A.acf.Aju),Pn,AIA));this.TL.H(Alu);this.TL.Aq(true);this.TL.Af(
true);this.TL.T(A._GetAutoObject(A.Device.Helper).MX(A.aaR(A.acf.Aju),Pn,AIB));this.
Ad4.H(AyL);this.Ad4.Af(true);this.Ad4.T(A.aaR(A.acf.Bab));this.VJ.Index=1;this.VK.
Index=2;this.Aa$.Index=3;this.Ay.H(Iz);this.J(this.Z,0);this.J(this.R4,0);this.J(
this.TJ,0);this.J(this.TK,0);this.J(this.TL,0);this.J(this.Ad4,0);this.J(this.Ay
,0);this.Z.Eq=[this,this.Fo];this.R4.ZI(A.aaL(A.fl.H6));this.R4.ZJ(A.aaL(A.fl.H6
));this.R4.Au([B=this.X3,B.Cb,B.Cd]);this.R4.CI(this.X3);this.TJ.ZI(A.aaL(A.fl.H6
));this.TJ.ZJ(A.aaL(A.fl.H6));this.TJ.Au([B=this.VJ,B.Cb,B.Cd]);this.TJ.CI(this.
VJ);this.TK.ZI(A.aaL(A.fl.H6));this.TK.ZJ(A.aaL(A.fl.H6));this.TK.Au([B=this.VK,
B.Cb,B.Cd]);this.TK.CI(this.VK);this.TL.ZI(A.aaL(A.fl.H6));this.TL.ZJ(A.aaL(A.fl.
H6));this.TL.Au([B=this.Aa$,B.Cb,B.Cd]);this.TL.CI(this.Aa$);this.Ad4.AQ=[this,this.
BCi];this.Init(aArg);},_Done:function(){this.__proto__=C.Fv;this.Z._Done();this.
R4._Done();this.TJ._Done();this.TK._Done();this.TL._Done();this.Ad4._Done();this.
X3._Done();this.VJ._Done();this.VK._Done();this.Aa$._Done();this.Ay._Done();C.Fv.
_Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.Z._ReInit();this.
R4._ReInit();this.TJ._ReInit();this.TK._ReInit();this.TL._ReInit();this.Ad4._ReInit(
);this.X3._ReInit();this.VJ._ReInit();this.VK._ReInit();this.Aa$._ReInit();this.
Ay._ReInit();this.Text.R(A.aaR(A.acf.TM));this.R4.T(A._GetAutoObject(A.Device.Helper
).MX(A.aaR(A.acf.Aju),Pn,AIy));this.TJ.T(A._GetAutoObject(A.Device.Helper).MX(A.
aaR(A.acf.Aju),Pn,AIz));this.TK.T(A._GetAutoObject(A.Device.Helper).MX(A.aaR(A.acf.
Aju),Pn,AIA));this.TL.T(A._GetAutoObject(A.Device.Helper).MX(A.aaR(A.acf.Aju),Pn
,AIB));this.Ad4.T(A.aaR(A.acf.Bab));},_Mark:function(D){var B;C.Fv._Mark.call(this
,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.R4)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.TJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TK)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.TL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad4
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X3)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.VJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.VK)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aa$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::ActionChainSettingsOverlayMenu"};C.Cp={BK:
A.abi(27,0,null),Dx:function(){return 16;},C9:function(aIndex){if(aIndex>=27)return-
1;return this.BK.Get(aIndex);},D0:function(A8){var O=0;while(O<27){if(this.BK.Get(
O)===A8)return O;O=O+1;}return-1;},H8:function(){var O=0;var max=-1;while(O<27){
if(this.BK.Get(O)>max)max=this.BK.Get(O);O=O+1;}return max;},_Init:function(aArg
){C.AC._Init.call(this,aArg);(this.BK=[]).__proto__=C.Cp.BK;this.__proto__=C.Cp;
},_className:"Application::ArraySelection"};C.AutoAction={Ig:null,Adn:null,ActionToString:
null,Index:0,Init:function(aArg){A.zV([this,this.AtT],this.Adn,0);A.pe([this,this.
AtT],this);},Dx:function(){return this.Ig.Nn();},C9:function(aIndex){if(aIndex>=
this.Dx())return-1;return this.Ig.OV(aIndex);},Ge:function(aIndex){return this.ActionToString.
BT(this.C9(aIndex));},D0:function(A8){var O=0;while(O<this.Dx()){if(this.Ig.OV(O
)===A8)return O;O=O+1;}return-1;},H8:function(){var O=0;var max=-1;while(O<this.
Dx()){if(this.Ig.OV(O)>max)max=this.Ig.OV(O);O=O+1;}return max;},AtT:function(G){
this.Q=this.Adn.OV(this.Index);A.abo([this,this.Cb,this.Cd],0);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.ActionToString._Init.call(this.ActionToString={
I:this},0);this.__proto__=C.AutoAction;this.Ig=A._GetAutoObject(C.Avb);this.Adn=
A._GetAutoObject(C.AutoActions);this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.ActionToString._Done();C.AC._Done.call(this);},_ReInit:function(){C.AC.
_ReInit.call(this);this.ActionToString._ReInit();},_Mark:function(D){var B;C.AC.
_Mark.call(this,D);if((B=this.Ig)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Adn)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ActionToString)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AutoAction"};C.AMF={AtQ:0,Init:function(aArg
){var B;A.zX([this,this.BfG],[B=A._GetAutoObject(A.Device.Device),B.A9i,B.BbZ],0
);A.zX([this,this.BfD],[B=A._GetAutoObject(A.Device.Device),B.AS6,B.A05],0);A.pe([
this,this.BfG],this);A.pe([this,this.BfD],this);},Clear:function(){C.VO.Clear.call(
this);this.AtQ=0;},Cj:function(){A._GetAutoObject(A.Device.Device).ArY(this.AtQ);
A._GetAutoObject(A.Device.Device).ArZ(this.toString());},BfG:function(G){this.AtQ=
A._GetAutoObject(A.Device.Device).PC;A.we(this,0);},BfD:function(G){this.EX(A._GetAutoObject(
A.Device.Device).AuZ);A.we(this,0);},ML:function(Ek){if((this.AtQ&(((B=Ek)<0)?B+
0x100000000:B))===(((B=Ek)<0)?B+0x100000000:B))return true;return false;},AVo:function(
Ek){this.AtQ=this.AtQ|(((B=Ek)<0)?B+0x100000000:B);},_Init:function(aArg){C.VO._Init.
call(this,aArg);this.__proto__=C.AMF;this.Init(aArg);},_className:"Application::ActiveActionsClass"
};C.PC={_Init:function(){C.AMF._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AMG={VM:null,Ay:null,Z:null,J1:null,CS:function(
){this.AiV(this);},Init:function(aArg){A.zV([this,this.AiV],this.VM,0);A.pe([this
,this.AiV],this);},DG:function(G){C.Fv.DG.call(this,G);this.M8(this);},Lw:function(
){if(!this.BR){this.BR=A._NewObject(C.N,0);this.BR.CE=[this,this.Ey];this.BR.Cf=[
this,this.A39];this.BR.Ce=[this,this.A4C];this.BR.C6(A.aaL(A.ach.Arw));this.BR.Cu(
A.aaL(A.ach.Aro));this.BR.C5(A.aaL(A.ach.YO));}return this.BR;},Ey:function(G){if(
this.BzY()>0){this.ABy();this.AaZ(this);}else A._GetAutoObject(A.Device.Device).
AW(28,true,A.jV,0,null);},AiV:function(G){this.Apg();var O;for(O=0;O<this.VM.Nn(
);O=O+1){var Tv=A._GetAutoObject(C.PC).OV(O);this.A2c(Tv);}this.J(this.J1,0);A.aaS([
this,this.M8],this);},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]
);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},M8:function(G){var
B;this.Z.VP(null,null);if(!!this.AV&&((this.AV.U&0x400)===0x400))this.Z.HL(this.
AV,true,null,null);},A2c:function(Hb){var Azw=A._NewObject(A.Device.ActionToString
,0);var Aa=A._NewObject(C.Sw,0);Aa.T(Azw.BT(Hb));Aa.Af(true);Aa.G8=Hb;Aa.A__(this.
VM.ML(Hb));this.J(Aa,0);this.ZT(Aa);},Apg:function(){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){var Ad1=X;X=X.Ai;if(((Ad1.U&0x400)===0x400))this.HS(
Ad1);}},ABy:function(){var B;this.VM.Clear();var X=this.Z.Ai;while(!!X&&!((X.U&0x200
)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.J1)){var Aa=(C.Sw.isPrototypeOf(
X)?X:null);if(!!Aa){this.VM.J(Aa.G8);if(Aa.ATf())this.VM.AVo(Aa.G8);}else A.ab5(
"%s",AyM);}X=X.Ai;}this.VM.Cj();},BzY:function(){var B;var A49=0;var X=this.Z.Ai;
while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.J1)){var
Aa=(C.Sw.isPrototypeOf(X)?X:null);if(!!Aa){if(Aa.ATf())A49=A49+1;}else A.ab5("%s"
,AyM);}X=X.Ai;}return A49;},A39:function(G){var B;var Aa=(C.Sw.isPrototypeOf(B=this.
AV)?B:null);if(!!Aa){var AAP=(C.Sw.isPrototypeOf(B=Aa.Ai)?B:null);if(!!AAP){this.
AhQ(AAP,Aa);A.pe([this,this.M8],this);}}},A4C:function(G){var B;var Aa=(C.Sw.isPrototypeOf(
B=this.AV)?B:null);if(!!Aa){var ABk=(C.Sw.isPrototypeOf(B=Aa.AJ)?B:null);if(!!ABk
){this.AhQ(Aa,ABk);A.pe([this,this.M8],this);}}},Aq1:function(G){var B;A._GetAutoObject(
A.Device.Device).ResetActiveActions(this);A.pe([this,this.AiV],this);},_Init:function(
aArg){C.Fv._Init.call(this,aArg);C.Ay._Init.call(this.Ay={I:this},0);A.Core.Z._Init.
call(this.Z={I:this},0);C.Avq._Init.call(this.J1={I:this},0);this.__proto__=C.AMG;
this.H(Qs);this.Text.R(A.aaR(A.acf.AEK));this.Ay.H(Iz);this.Z.H(LK);this.Z.J5(1);
this.J1.H(AyN);this.J1.Af(true);this.J1.T(A.aaR(A.acf.Aq1));this.J(this.Ay,0);this.
J(this.Z,0);this.J(this.J1,0);this.Z.Eq=[this,this.Fo];this.J1.AQ=[this,this.Aq1
];this.VM=A._GetAutoObject(C.PC);this.Init(aArg);},_Done:function(){this.__proto__=
C.Fv;this.Ay._Done();this.Z._Done();this.J1._Done();C.Fv._Done.call(this);},_ReInit:
function(){C.Fv._ReInit.call(this);this.Ay._ReInit();this.Z._ReInit();this.J1._ReInit(
);this.Text.R(A.aaR(A.acf.AEK));this.J1.T(A.aaR(A.acf.Aq1));this.CS();},_Mark:function(
D){var B;C.Fv._Mark.call(this,D);if((B=this.VM)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.J1)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActiveActionsSettingsMenu"
};C.Sw={G8:0,Init:function(aArg){this.V.S(A.aaL(A.fl.Ak));this.V.Text.A6(0x11);this.
V.Text.Hp(10);},Bl:function(aSize){C.Ur.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,this.MD.M[0]));},Aj:function(Ae){var B;C.Ur.Aj.call(this,Ae);var Hg=((Ae&0x10
)===0x10);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;var FX=A.jb.Aeq;var G1=A.jb.
Bm;if(this.Hn){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hg){this.Background.L(FX);this.V.L(A.
jb.CM);}else if(GH){this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else if(Fz){this.
Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);
}this.LW=Hg;this.KS=Fz;this.QL=GH;},H1:function(G){this.A4A(this);},A4A:function(
G){this.AFv(!this.AmQ);},A__:function(E){this.AFv(E);},ATf:function(){return this.
AmQ;},_Init:function(aArg){C.Ur._Init.call(this,aArg);this.__proto__=C.Sw;this.MD.
H(AYH);this.Init(aArg);},_className:"Application::EnumItemCheckBox"};C.VO={CB:0,
Ig:A.abi(17,0,null),OV:function(HC){return this.Ig.Get(HC);},Nn:function(){return this.
CB;},Clear:function(){var O;for(O=0;O<17;O=O+1)this.Ig.Set(O,0);this.CB=0;},J:function(
Ek){if(this.CB>=17)A.ab5("%s",Atr);else{this.Ig.Set(this.CB,Ek);this.CB=this.CB+
1;}},Cj:function(){},EX:function(Adc){var AJT=Adc.indexOf(String.fromCharCode(0x2C
),0);var A2B=A.jV;var O=0;this.CB=0;while(O<17)if(Adc===A.jV){this.Ig.Set(O,0);O++;
}else{if(AJT===-1){A2B=Adc;Adc=A.jV;}else{A2B=A.abV(Adc,AJT);Adc=A.ab1(Adc,0,AJT+
1);}var Tv=A.abZ(A2B,0,10)|0;if(this.AEn(Tv)){this.Ig.Set(this.CB,Tv);this.CB=this.
CB+1;O++;}AJT=Adc.indexOf(String.fromCharCode(0x2C),0);}if(Adc!==A.jV)A.ab5("%s"
,AIC);},toString:function(){var A3Q=(((B=this.Ig.Get(0))<0)?B+0x100000000:B).toFixed(
);var O;for(O=1;O<this.CB;O=O+1)A3Q=(A3Q+AID)+(((B=this.Ig.Get(O))<0)?B+0x100000000:
B).toFixed();return A3Q;},AxT:function(HC,Ek){if(HC>=this.CB){A.ab5("%s",((((AYI+
HC.toFixed())+AYJ)+this.CB.toFixed())+AYK)+AYL);return;}this.Ig.Set(HC,Ek);},Contains:
function(Ek){var O;for(O=0;O<this.CB;O=O+1)if(this.Ig.Get(O)===Ek)return true;return false;
},AEn:function(Ek){return true;},D0:function(Ek){var O;for(O=0;O<this.CB;O=O+1)if(
this.Ig.Get(O)===Ek)return O;return-1;},_Init:function(aArg){(this.Ig=[]).__proto__=
C.VO.Ig;this.__proto__=C.VO;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::ActionsList"
};C.ANm={Init:function(aArg){var B;A.zX([this,this.BfQ],[B=A._GetAutoObject(A.Device.
Device),B.A9t,B.Bb7],0);A.pe([this,this.BfQ],this);},Cj:function(){A._GetAutoObject(
A.Device.Device).AkE(this.toString());},AEn:function(Ek){switch(Ek){case 2048:case
8192:case 1024:case 16384:case 131072:return false;default:return true;}},BfQ:function(
G){this.EX(A._GetAutoObject(A.Device.Device).AutoActions);A.we(this,0);},_Init:function(
aArg){C.VO._Init.call(this,aArg);this.__proto__=C.ANm;this.Init(aArg);},_className:
"Application::AutoActionsClass"};C.AutoActions={_Init:function(){C.ANm._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.
WE={VL:null,KH:null,A8f:A.jV,Action:0,A5O:false,A$Y:false,BaH:false,Bl:function(
aSize){C.Fs.Bl.call(this,aSize);this.Rg.H(this.MI.M);this.OU.H(this.Rg.M);},Aj:function(
Ae){C.Fs.Aj.call(this,Ae);if(!this.LW){this.KH.Uc.L(A.jb.Ang);this.KH.Q0.Y(true);
this.KH.Q0.L(A.jb.ARJ);}else if(this.QL){this.KH.Uc.L(A.jb.Bm);this.KH.Q0.Y(false
);}else if(this.KS){this.KH.Uc.L(A.jb.Bm);this.KH.Q0.Y(false);}else{this.KH.Uc.L(
A.jb.Text);this.KH.Q0.Y(true);this.KH.Q0.L(A.jb.CV);}},BmZ:function(E){if(this.Action===
E)return;this.Action=E;},Bn5:function(E){if(this.A8f===E)return;this.A8f=E;this.
VL.Text.R(E);},AUo:function(E){if(this.BaH===E)return;this.BaH=E;this.KH.BoQ(!this.
KH.AVO);},AF5:function(E){if(this.A$Y===E)return;this.A$Y=E;this.KH.Y(!this.KH.Ft(
));},A_z:function(E){if(this.A5O===E)return;this.A5O=E;this.VL.Y(E);},_Init:function(
aArg){C.Fs._Init.call(this,aArg);C.VL._Init.call(this.VL={I:this},0);C.KH._Init.
call(this.KH={I:this},0);this.__proto__=C.WE;this.H(AYM);this.Background.H(AYN);
this.G$.Aq(false);this.G$.Y(false);this.VL.H(AYO);this.VL.Y(false);this.KH.H(AYP
);this.KH.Y(false);this.J(this.VL,0);this.J(this.KH,0);this.MI.Ax(A.aaL(A.ach.ANT
));},_Done:function(){this.__proto__=C.Fs;this.VL._Done();this.KH._Done();C.Fs._Done.
call(this);},_ReInit:function(){C.Fs._ReInit.call(this);this.VL._ReInit();this.KH.
_ReInit();},_Mark:function(D){var B;C.Fs._Mark.call(this,D);if((B=this.VL)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.KH)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MenuItemActionScreen"};C.VL={AL:null,Text:null,BY:null,Init:function(
aArg){this.Text.H(this.M);this.BY.H(this.M);this.AL.H(this.M);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);A.acg.Text.
_Init.call(this.Text={I:this},0);A.acg.BY._Init.call(this.BY={I:this},0);this.__proto__=
C.VL;this.AL.H(AYQ);this.AL.L(A.jb.BkH);this.H(AYR);this.Text.H(AYS);this.Text.L(
A.jb.Text);this.BY.H(AYT);this.BY.NB(1);this.BY.L(A.jb.Text);this.J(this.AL,0);this.
J(this.Text,0);this.J(this.BY,0);this.Text.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:
function(){this.__proto__=A.Core.P;this.AL._Done();this.Text._Done();this.BY._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
AL._ReInit();this.Text._ReInit();this.BY._ReInit();this.Text.S(A.aaL(A.fl.Ak));}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AL)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionInfo"};C.KH={Q0:null
,Uc:null,AVO:false,BoQ:function(E){if(this.AVO===E)return;this.AVO=E;if(E){this.
Uc.Ax(A.aaL(A.ach.AC2));this.Q0.Ax(A.aaL(A.ach.AC2));}else{this.Uc.Ax(A.aaL(A.ach.
AqV));this.Q0.Ax(A.aaL(A.ach.AqV));}},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.Ap._Init.call(this.Q0={I:this},0);A.acg.Ap._Init.call(this.Uc={I:this
},0);this.__proto__=C.KH;this.H(AyO);this.Q0.H(AyO);this.Q0.Cx(1);this.Uc.H(AyO);
this.Uc.Cx(0);this.J(this.Q0,0);this.J(this.Uc,0);this.Q0.Ax(A.aaL(A.ach.AqV));this.
Uc.Ax(A.aaL(A.ach.AqV));},_Done:function(){this.__proto__=A.Core.P;this.Q0._Done(
);this.Uc._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Q0._ReInit();this.Uc._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Q0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Uc).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PlusMinusAction"};C.ASL={
FI:null,Bx:null,Dr:null,Dk:null,KA:null,Zz:10,Ark:0,AEV:0,ASZ:0,Azv:false,L_:false
,BdO:false,Init:function(aArg){var B;if(A._GetAutoObject(A.Device.Device).Am.Lq(
))A._GetAutoObject(A.Device.Device).AW(41,true,A._GetAutoObject(A.Device.Device).
Am.HN().toFixed(),0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(
A.Device.Helper).Aqy(A._GetAutoObject(A.Device.Helper).W);A.zX([this,this.AA3],this.
Dc.Q,0);A.zX([this,this.BB3],this.Dr.Q,0);A.zX([this,this.ABT],this.Dk.Q,0);A.zX([
this,this.ABT],this.Dk.HK.Q,0);A.zX([this,this.ABT],[this,this.ATm,this.AF3],0);
A.zX([this,this.GK],[B=A._GetAutoObject(A.Device.Device),B.A_r,B.BcA],0);A.zX([this
,this.Bgm],this.Bx.Q,0);A.pe([this,this.AA3],this);A.pe([this,this.GK],this);A.pe([
this,this.ABT],this);A.pe([this,this.Bgm],this);},CC:function(G){if(!this.Azv){this.
Azv=true;A.pe([this,this.Ac$],this);}else C.H3.CC.call(this,G);},Agw:function(G){
this.ASZ=this.Zz;this.BdW(this);},Ey:function(G){A._GetAutoObject(A.Device.Helper
).W.E9();A._GetAutoObject(C.A7).FD();},AuG:function(){this.N.CT(A.jV);this.N.C6(
A.aaL(A.ach.AD8));this.N.Ce=[this,this.Azg];},Amd:function(G){A._GetAutoObject(C.
A7).Cc(55);},AF3:function(E){if(this.Zz===E)return;this.Zz=E;A.abo([this,this.ATm
,this.AF3],0);},BdW:function(G){var F;if(!this.Zz||(this.BdO===true)){A._GetAutoObject(
A.Device.Device).AW(24,false,CK,0,null);if(this.AEV===1)A._GetAutoObject(A.Device.
Device).AW(26,true,A.jV,2000,null);else A._GetAutoObject(A.Device.Device).AW(23,
true,this.AEV.toFixed(),2000,null);this.Ey(this);return;}this.FI.Gu();this.FI.EF(
A._GetAutoObject(A.Device.Helper).W.AnimalType);this.FI.Od(A._GetAutoObject(A.Device.
Helper).W.Breed);this.FI.Rj(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);this.
FI.J6(A._GetAutoObject(A.Device.Helper).W.Gender);this.FI.O4(A._GetAutoObject(A.
Device.Helper).W.IsRegistrationNoticePending);this.FI.Nx(A._GetAutoObject(A.Device.
Helper).W.NaisId);this.FI.Nz(A._GetAutoObject(A.Device.Helper).W.TransponderId);
this.FI.S1(A._GetAutoObject(A.Device.Helper).W.VisualId);var AlH=A._GetAutoObject(
A.Device.Helper).A2v(this.FI,(F=this.Dk.H4.Hw,F[1].call(F[0])),A._GetAutoObject(
A.Device.Device).Am);if(!AlH)this.Aja();else{A._GetAutoObject(A.Device.Helper).AKU(
this.FI,AlH,(F=this.Dk.H4.Hw,F[1].call(F[0])),this.Zz-1,[this,this.ApW]);A._GetAutoObject(
A.Device.Device).AW(24,false,CK,0,null);}},GK:function(G){var B;if(A._GetAutoObject(
A.Device.Helper).Anh())this.Da.Y(true);else this.Da.Y(false);if(this.L_){this.Dr.
Y(false);this.Bx.T(A.aaR(A.acf.AC9));this.Bx.AFx(A.aaL(A.ach.Acv));}else{this.Dr.
Y(true);this.Bx.T(A.aaR(A.acf.AcV));this.Bx.AFx(null);}if((this.Z.Bkg(this.AV)>=
0)&&(((this.AV.U&0x1)===0x1)===false))this.JS(this.Z.T5(this.AV,0x1));this.An();
},ATU:function(E){if(this.Ark===E)return;this.Ark=E;A.abo([this,this.A9I,this.ATU
],0);},ABT:function(G){var F;var AKG=(F=this.Dk.Q,F[1].call(F[0]));var AAF=-1;switch((
F=this.Dk.H4.Hw,F[1].call(F[0]))){case 0:AAF=AKG+((F=A._GetAutoObject(A.Device.Helper
).Bev(A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,A._GetAutoObject(
A.Device.Helper).W.Gender),F[1].call(F[0]))*(this.Zz-1));break;case 1:AAF=(AKG+this.
Zz)-1;break;case 3:case 2:case 5:case 4:switch(this.Dk.HK.AC.Q){case 0:AAF=(AKG+
this.Zz)-1;break;case 1:AAF=(AKG-this.Zz)+1;break;default:throw new Error(AYU+this.
Dk.HK.AC.Q.toFixed());}break;default:throw new Error(AYV+this.Dk.HK.AC.Q.toFixed(
));}this.ATU(AAF);},BB3:function(G){A.pe([this,this.GK],this);A.pe([this,this.Aup
],this);},AA3:function(G){A._GetAutoObject(A.Device.Helper).AWk(A._GetAutoObject(
A.Device.Helper).W,A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,this.
L_);A.pe([this,this.ABT],this);},ApW:function(G){var F;var As=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!As)return;switch(As.Id){case 22:case 21:case 48:if((
As.Id===48)&&(As.PopupState===7))this.ApQ();else switch((F=this.Dk.H4.Hw,F[1].call(
F[0]))){case 3:case 2:case 5:case 4:this.JS(this.Dk);break;case 0:this.JS(this.Dr
);break;case 1:this.JS(this.Bx);break;default:throw new Error(AyP+(F=this.Dk.H4.
Hw,F[1].call(F[0])).toFixed());}break;case 25:this.JS(this.Bx);break;case 47:if(
As.PopupState===7)this.ApQ();else{this.JS(this.Dk);this.JS(this.Bx);}break;case 43:{
this.JS(this.Dk);this.JS(this.Dr);}break;case 42:{this.JS(this.Dk);this.JS(this.
Bx);}break;case 41:break;default:A.ab5("%s%e",Ats,As.Id);}},Aja:function(){this.
FI.Cj(A._GetAutoObject(A.Device.Device).Am);this.AEV=this.AEV+1;if(A._GetAutoObject(
A.Device.Helper).Anh()){if(A._GetAutoObject(A.Device.Device).Bt.Lq()){A._GetAutoObject(
A.Device.Device).AW(24,false,Ve,0,null);A._GetAutoObject(A.Device.Device).AW(50,
true,A._GetAutoObject(A.Device.Device).Bt.HN().toFixed(),0,null);}else{var Ml=A.
_GetAutoObject(A.Device.Device).Am.L8(0,this.FI.Id);A._GetAutoObject(A.Device.Device
).S8(Ml);var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(this.FI.
Id);B3.OnSetBodyWeight(this.KV);B3.OnSetTimestamp(this.FI.DateOfBirth);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}this.ApQ();},ApQ:function(){var B;var F,Cv;if(!!(F=this.Bx.
Q,F[1].call(F[0]))){(F=this.Bx.Q,F[2].call(F[0],F[1].call(F[0])+1));if(this.L_)(
Cv=this.Dr.Q,Cv[2].call(Cv[0],(F=this.Bx.Q,F[1].call(F[0]))));}if(!this.L_)(Cv=this.
Dr.Q,Cv[2].call(Cv[0],A._GetAutoObject(A.Device.Helper).BaZ(A._GetAutoObject(A.Device.
Device).EartagNrAssignmentMode,this.Gender.Animal.Gender,(F=this.Dr.Q,F[1].call(
F[0])),this.Dr.AjY(),this.Dr.Aj0())));var I7=null;switch((F=this.Dk.H4.Hw,F[1].call(
F[0]))){case 3:I7=[B=A._GetAutoObject(A.Device.Device),B.Aww,B.Ay_];break;case 2:
I7=[B=A._GetAutoObject(A.Device.Device),B.Awx,B.Ay$];break;case 4:case 5:I7=[B=A.
_GetAutoObject(A.Device.Device),B.AnF,B.AoO];break;default:;}if(!!I7){switch((F=
this.Dk.Ku.V_,F[1].call(F[0]))){case 1:I7[2].call(I7[0],A._GetAutoObject(A.Device.
Helper).W.VisualId-1);break;case 0:I7[2].call(I7[0],A._GetAutoObject(A.Device.Helper
).W.VisualId+1);break;default:;}(F=this.Dk.Q,F[2].call(F[0],I7[1].call(I7[0])));
}var XZ=100-((this.Zz/this.ASZ)*100);A._GetAutoObject(A.Device.Device).AW(24,true
,(((this.ASZ.toFixed()+Att)+(XZ|0).toFixed())+Att)+(F=this.Dk.Q,F[1].call(F[0])).
toFixed(),0,[this,this.BCb]);this.AF3(this.Zz-1);A.aaS([this,this.BdW],null);},BCb:
function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.
PopupState===5))this.BdO=true;},ApX:function(G){var F;C.H3.ApX.call(this,G);var Ao$=
0;switch((F=this.B1.Q,F[1].call(F[0]))){case 0:case 2:Ao$=A._GetAutoObject(A.Device.
Device).Ad8;break;case 1:Ao$=730;break;default:A.ab5("%s%e",Alq,(F=this.B1.Q,F[1
].call(F[0])));}A._GetAutoObject(A.Device.Helper).W.Rj(A._GetAutoObject(A.Device.
Helper).Dt()-A._GetAutoObject(A.Device.Helper).AmX(Ao$));(F=this.Da.Q,F[2].call(
F[0],this.Da.An$));switch(this.B1.AC.Q){case 0:{this.KA.Jl(A.aaR(A.acf.ANO));this.
KA.I1(A.aaR(A.acf.ANP));}break;case 1:{this.KA.Jl(A.aaR(A.acf.BiX));this.KA.I1(A.
aaR(A.acf.BiY));}break;case 2:{this.KA.Jl(A.aaR(A.acf.Bk5));this.KA.I1(A.aaR(A.acf.
Bk6));}break;default:throw new Error(Alq);}},Afi:function(E){if(this.L_===E)return;
this.L_=E;A.abo([this,this.Awz,this.Afi],0);},Aup:function(G){var F,Cv,Tr;this.Afi(((
F=this.Bx.Q,F[1].call(F[0]))===(Cv=this.Dr.Q,Cv[1].call(Cv[0])))&&!!(Tr=this.Bx.
Q,Tr[1].call(Tr[0])));A.pe([this,this.GK],this);},Bgm:function(G){A.pe([this,this.
Aup],this);},ATm:function(){return this.Zz;},A9I:function(){return this.Ark;},Awz:
function(){return this.L_;},_Init:function(aArg){C.H3._Init.call(this,aArg);C.ArL.
_Init.call(this.Bx={I:this},0);C.Rq._Init.call(this.Dr={I:this},0);C.AG8._Init.call(
this.Dk={I:this},0);C.AVA._Init.call(this.KA={I:this},0);this.__proto__=C.ASL;var
B;this.Du(C.ADL);this.Bx.H(AoB);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.AcV));this.
Bx.AkI(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ak3));this.Bx.AkJ(A.
aaR(A.acf.Afa));this.Dr.H(AYW);this.Dr.Af(true);this.Dr.T(A.aaR(A.acf.Ux));this.
Dr.Asi(false);this.Dk.H(AYX);this.Dk.Af(true);this.Dk.T(A.aaR(A.acf.A74));this.Dk.
By(0);this.KA.H(AYY);this.KA.Af(true);this.KA.T(A.aaR(A.acf.A8$));this.KA.Gh(1);
this.KA.EY(500);this.KA.I1(A.aaR(A.acf.ANP));this.KA.Jl(A.aaR(A.acf.ANO));this.KA.
A_1(A.aaR(A.acf.Ark)+A.aaR(A.acf.Colon));this.Iw(this.Ay,-1);this.J(this.Bx,-1);
this.J(this.Dr,-1);this.J(this.Dk,-1);this.J(this.KA,-1);this.FI=A._NewObject(A.
Device.Animal,0);this.Bx.AQ=[this,this.Ac$];this.Bx.Ly([this,this.Ac$]);this.Bx.
KD(A.aaL(A.ach.Acv));this.Bx.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnI,B.Nz
]);this.Bx.O3([B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg]);this.Bx.P_([B=A._GetAutoObject(
A.Device.Device),B.UA,B.Vh]);this.Bx.UC([B=A._GetAutoObject(A.Device.Device),B.AnC
,B.AoN]);this.Bx.Afi([this,this.Awz,this.Afi]);this.Dr.FU([this,this.D2,this.Gv]
);this.Dr.Ly([this,this.Ac$]);this.Dr.KD(A.aaL(A.ach.Acv));this.Dr.UE([B=this.Gender.
Animal,B.WT,B.J6]);this.Dr.O3([B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg]);this.
Dr.P_([B=A._GetAutoObject(A.Device.Device),B.UA,B.Vh]);this.Dr.UC([B=A._GetAutoObject(
A.Device.Device),B.AnC,B.AoN]);this.Dr.Au([B=A._GetAutoObject(A.Device.Helper).W
,B.AnG,B.Nx]);this.Dr.AnJ([B=this.AnimalType.Animal,B.P9,B.EF]);this.Dk.FU([this
,this.D2,this.Gv]);this.Dk.Ly([B=this.Dk,B.F0]);this.Dk.KD(A.aaL(A.ach.Edit));this.
Dk.Au([B=A._GetAutoObject(A.Device.Helper).W,B.ArW,B.S1]);this.Dk.A_A(A._GetAutoObject(
A.Device.Helper).W);this.KA.Au([this,this.ATm,this.AF3]);this.KA.Bnr([this,this.
A9I,this.ATU]);this.Init(aArg);},_Done:function(){this.__proto__=C.H3;this.Bx._Done(
);this.Dr._Done();this.Dk._Done();this.KA._Done();C.H3._Done.call(this);},_ReInit:
function(){C.H3._ReInit.call(this);this.Bx._ReInit();this.Dr._ReInit();this.Dk._ReInit(
);this.KA._ReInit();this.Bx.T(A.aaR(A.acf.AcV));this.Bx.AkI(((A.aaR(A.acf.Ok)+A.
aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ak3));this.Bx.AkJ(A.aaR(A.acf.Afa));this.Dr.T(
A.aaR(A.acf.Ux));this.Dk.T(A.aaR(A.acf.A74));this.KA.T(A.aaR(A.acf.A8$));this.KA.
I1(A.aaR(A.acf.ANP));this.KA.Jl(A.aaR(A.acf.ANO));this.KA.A_1(A.aaR(A.acf.Ark)+A.
aaR(A.acf.Colon));},_Mark:function(D){var B;C.H3._Mark.call(this,D);if((B=this.FI
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Dr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dk)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.KA)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalsScreen"
};C.AU3={BW:null,RatingMode:null,Lw:function(){if(!this.BR){this.BR=A._NewObject(
C.N,0);this.BR.Ce=null;this.BR.Cf=null;this.BR.CE=[this,this.AaZ];this.BR.CT(A.jV
);this.BR.Cu(null);this.BR.C5(A.aaL(A.ach.YO));}return this.BR;},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);C.BW._Init.call(this.BW={I:this},0);C.
RatingMode._Init.call(this.RatingMode={I:this},0);this.__proto__=C.AU3;var B;this.
H(Qs);this.BW.H(AoF);this.BW.T(A.aaR(A.acf.BaR));this.J(this.BW,0);this.BW.Au([B=
this.RatingMode,B.Cb,B.Cd]);this.BW.CI(this.RatingMode);},_Done:function(){this.
__proto__=C.OverlayMenu;this.BW._Done();this.RatingMode._Done();C.OverlayMenu._Done.
call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.BW._ReInit(
);this.RatingMode._ReInit();this.BW.T(A.aaR(A.acf.BaR));},_Mark:function(D){var B;
C.OverlayMenu._Mark.call(this,D);if((B=this.BW)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.RatingMode)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingOverlay"
};C.RatingMode={RatingModeToString:null,Init:function(aArg){var B;A.zX([this,this.
BgZ],[B=A._GetAutoObject(A.Device.Device),B.ATr,B.A1f],0);A.pe([this,this.BgZ],this
);},Dx:function(){return 2;},Ge:function(aIndex){return this.RatingModeToString.
BT(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).Axn(E);},BgZ:function(G){this.Q=A._GetAutoObject(A.Device.Device).RatingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.RatingModeToString._Init.call(this.RatingModeToString={I:this},0);this.
__proto__=C.RatingMode;this.BK.Set(0,0);this.BK.Set(1,1);this.Init(aArg);},_Done:
function(){this.__proto__=C.Cp;this.RatingModeToString._Done();C.Cp._Done.call(this
);},_ReInit:function(){C.Cp._ReInit.call(this);this.RatingModeToString._ReInit();
},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=this.RatingModeToString).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingMode"};C.AN8={W$:
function(G){C.AmI.W$.call(this,G);if(A._GetAutoObject(A.Device.Helper).W.Arf()){
A._GetAutoObject(A.Device.Helper).W.AkN(false);A._GetAutoObject(A.Device.Helper).
W.Cj(A._GetAutoObject(A.Device.Device).Am);}},_Init:function(aArg){C.AmI._Init.call(
this,aArg);this.__proto__=C.AN8;},_className:"Application::ControlMeasureTemperatureScreen"
};C.Hk={DM:A.jV,T:function(E){if(this.DM===E)return;this.DM=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);this.__proto__=C.Hk;},_className:"Application::BaseItem"
};C.AWA={BW:null,WeightRecordingMode:null,Lw:function(){if(!this.BR){this.BR=A._NewObject(
C.N,0);this.BR.Ce=null;this.BR.Cf=null;this.BR.CE=[this,this.AaZ];this.BR.CT(A.jV
);this.BR.Cu(null);this.BR.C5(A.aaL(A.ach.YO));}return this.BR;},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);C.BW._Init.call(this.BW={I:this},0);C.
WeightRecordingMode._Init.call(this.WeightRecordingMode={I:this},0);this.__proto__=
C.AWA;var B;this.H(Qs);this.BW.H(AoF);this.BW.T(A.aaR(A.acf.Ata));this.BW.EY(1);
this.J(this.BW,0);this.BW.Au([B=this.WeightRecordingMode,B.Cb,B.Cd]);this.BW.CI(
this.WeightRecordingMode);},_Done:function(){this.__proto__=C.OverlayMenu;this.BW.
_Done();this.WeightRecordingMode._Done();C.OverlayMenu._Done.call(this);},_ReInit:
function(){C.OverlayMenu._ReInit.call(this);this.BW._ReInit();this.WeightRecordingMode.
_ReInit();this.BW.T(A.aaR(A.acf.Ata));},_Mark:function(D){var B;C.OverlayMenu._Mark.
call(this,D);if((B=this.BW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WeightRecordingMode
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeighingOverlay"};C.WeightRecordingMode={
WeightRecordingModeToString:null,Dx:function(){return 2;},Ge:function(aIndex){return this.
WeightRecordingModeToString.BT(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this
,E);A._GetAutoObject(A.Device.Device).AxA(E);},Init:function(aArg){var B;A.zX([this
,this.Bh6],[B=A._GetAutoObject(A.Device.Device),B.A_q,B.Bcz],0);A.pe([this,this.
Bh6],this);},Bh6:function(G){this.Q=A._GetAutoObject(A.Device.Device).WeightRecordingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.WeightRecordingModeToString._Init.call(this.WeightRecordingModeToString={
I:this},0);this.__proto__=C.WeightRecordingMode;this.BK.Set(0,0);this.BK.Set(1,1
);this.Init(aArg);},_Done:function(){this.__proto__=C.Cp;this.WeightRecordingModeToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
WeightRecordingModeToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(
this,D);if((B=this.WeightRecordingModeToString)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::WeightRecordingMode"};C.Abk={BooleanToAutoOnOff:null,Ge:
function(aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.BooleanToAutoOnOff.
BT(aIndex);},_Init:function(aArg){C.D5._Init.call(this,aArg);A.Device.BooleanToAutoOnOff.
_Init.call(this.BooleanToAutoOnOff={I:this},0);this.__proto__=C.Abk;},_Done:function(
){this.__proto__=C.D5;this.BooleanToAutoOnOff._Done();C.D5._Done.call(this);},_ReInit:
function(){C.D5._ReInit.call(this);this.BooleanToAutoOnOff._ReInit();},_Mark:function(
D){var B;C.D5._Mark.call(this,D);if((B=this.BooleanToAutoOnOff)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AutoOnOff"};C.Ayf={A8g:function(){var B;this.
AxU(1);this.JC(0,3);this.VZ(0,0,(B=this.M)[3]-B[1]);this.A5S(0,(((B=this.M)[2]-B[
0])/2)|0,0);this.A5S(0,(B=this.M)[2]-B[0],(B=this.M)[3]-B[1]);this.V7(0);},_Init:
function(aArg){C.AB6._Init.call(this,aArg);this.__proto__=C.Ayf;},_className:"Application::Triangle"
};C.AUD={Z:null,Init:function(aArg){this.Bzj(this);},Bzi:function(Qu){var Aa=A._NewObject(
C.AOf,0);Aa.H(BC);Aa.T(Qu);Aa.Af(true);Aa.Aq(false);Aa.Bi(true);this.J(Aa,0);this.
AtS(this);},AtS:function(G){var B;var AlP=1;var A3G=0;var X=this.Z.Ai;var Cz=null;
var Ld=null;while(!!X&&!((X.U&0x200)===0x200)){Cz=(C.Pa.isPrototypeOf(X)?X:null);
if(((X.U&0x400)===0x400)&&!!Cz){var ALQ=(B=Cz.V.B_.A7V(Cz.V.String,0,-1))[2]-B[0
];if(!!(C.Ll.isPrototypeOf(X)?X:null))ALQ=ALQ+20;if(A3G<ALQ)A3G=ALQ;Cz.H(A.abL(Cz.
M,120));Cz.H(A.abI(Cz.M,28));Cz.H(A.abM(Cz.M,this.M[0]));Cz.H(A.abO(Cz.M,((B=this.
M)[3]-B[1])-(AlP*28)));AlP=AlP+1;}else{Ld=(A.acg.C_.isPrototypeOf(X)?X:null);if(((
X.U&0x400)===0x400)&&!!Ld){var Dj=((B=this.M)[3]-B[1])-((AlP-1)*28);Ld.DO([this.
M[0],Ld.Ev[1]]);Ld.DO([Ld.Ev[0],Dj]);Ld.DE([this.M[0]+120,Ld.EG[1]]);Ld.DE([Ld.EG[
0],Dj]);}}X=X.Ai;}this.BCV(A3G,28);},BCV:function(aWidth,Bys){var B;var X=this.Z.
Ai;var Cz=null;var Ld=null;aWidth=aWidth+20;if(aWidth>(C.AsO[0]-10))aWidth=C.AsO[
0]-10;while(!!X&&!((X.U&0x200)===0x200)){Cz=(C.Pa.isPrototypeOf(X)?X:null);if(((
X.U&0x400)===0x400)&&!!Cz){Cz.V.Text.A6(0x14);Cz.V.Text.Hp(10);Cz.H(A.abL(Cz.M,aWidth
));Cz.H(A.abI(Cz.M,Bys));Cz.H(A.abM(Cz.M,this.M[2]-((B=Cz.M)[2]-B[0])));}else{Ld=(
A.acg.C_.isPrototypeOf(X)?X:null);if(((X.U&0x400)===0x400)&&!!Ld){Ld.DO([this.M[
2]-aWidth,Ld.Ev[1]]);Ld.DE([this.M[2],Ld.EG[1]]);}}X=X.Ai;}},Bzj:function(G){var
Aa=A._GetAutoObject(C.B4).Aq6;while(!!Aa){if(!!(C.AxH.isPrototypeOf(Aa)?Aa:null)
){var EI=(C.AxH.isPrototypeOf(Aa)?Aa:null);this.Bzh(EI.DM,EI.AQ,EI.Bw,EI.ARR);}else
if(!!(C.AxJ.isPrototypeOf(Aa)?Aa:null)){var EI=(C.AxJ.isPrototypeOf(Aa)?Aa:null);
this.Bzo(EI.DM,EI.AQ,EI.Bw,EI.WS,EI.Xb);}else if(!!(C.ZP.isPrototypeOf(Aa)?Aa:null
)){var EI=(C.ZP.isPrototypeOf(Aa)?Aa:null);this.Bzg(EI.DM,EI.AQ,EI.Bw);}else if(
!!(C.AkS.isPrototypeOf(Aa)?Aa:null)){var EI=(C.AkS.isPrototypeOf(Aa)?Aa:null);this.
Bzi(EI.DM);}else if(!!(C.AGA.isPrototypeOf(Aa)?Aa:null))this.Bzp();Aa=Aa.MM;}A._GetAutoObject(
C.B4).Clear();A.pe([this,this.AtS],this);},Bzg:function(Qu,Adi,Aif){var Aa=A._NewObject(
C.Ll,0);Aa.H(BC);Aa.T(Qu);Aa.AQ=Adi;Aa.Af(true);Aa.Aq(Aif);Aa.Bi(true);this.J(Aa
,0);this.AtS(this);},Bzp:function(){var Ld=A._NewObject(A.acg.C_,0);Ld.L(A.jb.Bm
);Ld.Af(true);Ld.NB(3);this.J(Ld,0);this.AtS(this);},Bzh:function(Qu,Adi,Aif,A1P
){var Aa=A._NewObject(C.AmV,0);Aa.H(BC);Aa.T(Qu);Aa.AQ=Adi;Aa.Af(true);Aa.Aq(Aif
);Aa.Bi(true);Aa.Au(A1P);this.J(Aa,0);this.AtS(this);},Bzo:function(Qu,Adi,Aif,A3Y
,AgG){var Aa=A._NewObject(C.AOe,0);Aa.H(BC);Aa.T(Qu);Aa.AQ=Adi;Aa.Af(true);Aa.Aq(
Aif);Aa.Bi(true);Aa.Boq(A3Y);Aa.AGf(AgG);this.J(Aa,0);this.AtS(this);},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);
this.__proto__=C.AUD;this.H(Qs);this.Z.H(Qs);this.J(this.Z,0);this.Init(aArg);},
_Done:function(){this.__proto__=C.OverlayMenu;this.Z._Done();C.OverlayMenu._Done.
call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Z._ReInit(
);},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Z)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayMenu"};C.Afz={_Init:
function(){A.acl.Afz._Init.call(this,0);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.A$U={Aq6:null,AhA:null,NW:function(Qu){var EI=A._NewObject(
C.AkS,0);EI.DM=Qu;this.J(EI);},Clear:function(){this.Aq6=null;this.AhA=null;},F$:
function(){var Ld=A._NewObject(C.AGA,0);this.J(Ld);},J:function(Bdb){if(!this.Aq6
){this.Aq6=Bdb;this.AhA=this.Aq6;}else{this.AhA.MM=Bdb;this.AhA=this.AhA.MM;}},TN:
function(Qu,Adi){var EI=A._NewObject(C.ZP,0);EI.DM=Qu;EI.AQ=Adi;this.J(EI);},Bid:
function(Qu,Adi,A1P){var EI=A._NewObject(C.AxH,0);EI.DM=Qu;EI.AQ=Adi;EI.ARR=A1P;
this.J(EI);},Abb:function(Qu){var EI=A._NewObject(C.ZP,0);EI.DM=Qu;EI.Bw=false;this.
J(EI);},AB_:function(Qu,Adi,A3Y,AgG){var EI=A._NewObject(C.AxJ,0);EI.DM=Qu;EI.AQ=
Adi;EI.WS=A3Y;EI.Xb=AgG;this.J(EI);},_Init:function(aArg){this.__proto__=C.A$U;A.
h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.Aq6)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AhA)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Application::OptionsOverlayManagerClass"
};C.B4={_Init:function(){C.A$U._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AxI={MM:null,_Init:function(aArg){this.__proto__=
C.AxI;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.MM)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::OptionsOverlayItem"};C.APb={AmG:null,Ar0:function(E){if(this.AmG===
E)return;if(!!this.Ab)this.Ab.ZT(this);if(!!this.AmG)this.AqX(this.AmG,A._GetAutoObject(
C.AsS),null,null,null,null,false);this.AmG=E;if(!!this.AmG)this.AkX(this.AmG,A._GetAutoObject(
C.AsS),null,null,null,null,null,null,null,false);},_Init:function(aArg){A.Core.P.
_Init.call(this,aArg);this.__proto__=C.APb;this.H(BC);},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.AmG)&&(B._cycle!=D))B._Mark(B._cycle=D);}
,_className:"Application::FooterContainer"};C.W0={_Init:function(){C.APb._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.
Og={Init:function(aArg){var C4=A._NewObject(C.AUE,0);C4.H(this.M);this.AkX(C4,A.
_GetAutoObject(C.An9),null,A._GetAutoObject(C.An9),A._GetAutoObject(C.An9),null,
null,null,null,false);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.
__proto__=C.Og;this.H(Qs);this.Init(aArg);},_className:"Application::OverlayContainer"
};C.AsS={_Init:function(){C.AVC._Init.call(this,0);this.AC7=200;},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.AUE={AL:null,_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);this.
__proto__=C.AUE;this.H(AIE);this.C0(0);this.AL.A1(0x3F);this.AL.H(AIE);this.AL.L(
0xAAFFFFFF);this.J(this.AL,0);},_Done:function(){this.__proto__=A.Core.P;this.AL.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.AL._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AL)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::OverlayShade"};
C.AVB={Ss:function(){var B;var Ao=(A.acl.Afs.isPrototypeOf(B=A.acl.AeC.Ss.call(this
))?B:null);if(!Ao)throw new Error(Ato);Ao.Cr.Cy=255;Ao.Cr.B5=0;return Ao;},Sr:function(
){var B;var Ao=(A.acl.AxG.isPrototypeOf(B=A.acl.AeC.Sr.call(this))?B:null);if(!Ao
)throw new Error(Ato);Ao.E4.Cy=0;Ao.E4.B5=255;Ao.Dw=true;return Ao;},_Init:function(
aArg){A.acl.AeC._Init.call(this,aArg);this.__proto__=C.AVB;},_className:"Application::ShadeOverlayTransition"
};C.An9={_Init:function(){C.AVB._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.Ak7={An$:0,A21:false,Init:function(aArg){
},Aj:function(Ae){var F;C.Ix.Aj.call(this,Ae);this.BX.L(this.V.AR);if(!!this.Q){
var BD4=(F=this.Q,F[1].call(F[0]));if((F=this.Q,F[1].call(F[0]))>0)this.BX.R((A.
_GetAutoObject(A.Device.Converter).Alj(BD4)+CK)+A._GetAutoObject(A.acj.DV).Agj()
);else this.BX.R(A.aaR(A.acf.Afa));}},Kk:function(G){var B;var Bh3=(this.A21===false
)&&(this.AM<=this.Gt);if(Bh3)this.By(this.An$);this.A5w(this.AM,4);if(Bh3){this.
By(this.AM-this.Akd);this.A21=true;}C.Ix.Kk.call(this,G);},Kf:function(G){this.A5w(
this.AM,5);C.Ix.Kf.call(this,G);},By:function(E){this.A5w(E,4);E=(((E+((this.Akd
/2)|0))/this.Akd)|0)*this.Akd;if(!E)this.A21=false;C.Ix.By.call(this,E);},AhI:function(
E){if(this.An$===E)return;this.An$=E;},A5w:function(Bx$,GD){this.ATX(A._GetAutoObject(
A.acj.DV).Bez(Bx$,GD));},_Init:function(aArg){C.Ix._Init.call(this,aArg);this.__proto__=
C.Ak7;this.H(KL);this.An$=this.Gt;this.Iw(this.H9,-1);this.Init(aArg);},_className:
"Application::SettingsItemWeight"};C.BFt={None:0,Left:1,BF3:2,Right:3};C.AmK={XG:
null,FG:null,Eo:null,Background:null,Anu:null,Gj:null,KY:A.jV,AED:null,Init:function(
aArg){var B;A.zV([this,this.AaX],A._GetAutoObject(A.Device.Device).Am,0);A.zX([this
,this.A4D],[B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj],0);A.pe([this,this.
L3],this);A.pe([this,this.A4D],this);this.Bb(this.Eo);},Aj:function(Ae){C.OverlayMenu.
Aj.call(this,Ae);this.DL(this);},Lw:function(){if(!this.BR)this.BR=A._NewObject(
C.N,0);return this.BR;},E7:function(G){C.OverlayMenu.E7.call(this,G);A._GetAutoObject(
A.Device.Device).Am.Bk(this.XG);},CC:function(G){C.OverlayMenu.CC.call(this,G);this.
ALq();},Agv:function(G){var Aa=(C.ACD.isPrototypeOf(G)?G:null);var Hu;if(!!Aa)Hu=
Aa.Hu;else Hu=this.Gj.FS();if(Hu>=A._GetAutoObject(A.Device.Device).Am.B8())return;
A._GetAutoObject(A.Device.Helper).GW(Hu);A.pe([this,this.AaZ],this);},ALq:function(
){},AaX:function(G){this.An();},A4u:function(G){if(this.Gj.FS()<(A._GetAutoObject(
A.Device.Device).Am.B8()-1))this.Gj.GX(this.Gj.FS()+1);},A4v:function(G){if(this.
Gj.FS()>0)this.Gj.GX(this.Gj.FS()-1);},DL:function(G){var Gl=A._GetAutoObject(A.
Device.Device).Am.B8();var M_=this.BR;if(!M_)return;M_.C5(A.aaL(A.ach.AeQ));M_.CE=[
this,this.AaZ];if(Gl<=0){M_.Cu(null);M_.C6(null);M_.Cf=null;M_.Ce=null;M_.W3=false;
M_.ZS=false;}else if(Gl===1){M_.Cu(null);M_.C6(A.aaL(A.ach.AeR));M_.Cf=null;M_.Ce=[
this,this.Agv];M_.W3=false;M_.ZS=false;}else{M_.Cu(A.aaL(A.ach.Aro));M_.C6(A.aaL(
A.ach.Arw));M_.Cf=[this,this.A4u];M_.Ce=[this,this.A4v];M_.W3=true;M_.ZS=true;}}
,L3:function(G){this.Bhn(this);this.XG=A._GetAutoObject(A.Device.Device).Am.Filter;
this.ALq();},Boi:function(E){if(this.AED===E)return;this.AED=E;A.pe([this,this.BB0
],this);},BB0:function(G){this.Bhn(this);},Bhn:function(G){var B;if(!!this.FG)this.
HS(this.FG);this.FG=(C.EE.isPrototypeOf(B=A._NewObject(this.AED,0))?B:null);if(!
!this.FG){this.FG.H(AYZ);this.J(this.FG,0);}},A4D:function(G){if(!!A._GetAutoObject(
A.Device.Device).Am.Filter&&!!A._GetAutoObject(A.Device.Device).Am.Filter.DN(1,4
))this.Gj.Dm(A.aaR(A.acf.AST));else this.Gj.Dm(this.KY);},Dm:function(E){if(this.
KY===E)return;this.KY=E;A.pe([this,this.A4D],this);},_Init:function(aArg){C.OverlayMenu.
_Init.call(this,aArg);C.Eo._Init.call(this.Eo={I:this},0);A.acg.AL._Init.call(this.
Background={I:this},0);A.acg.AL._Init.call(this.Anu={I:this},0);C.Gj._Init.call(
this.Gj={I:this},0);this.__proto__=C.AmK;this.H(Qs);this.Eo.H(BC);this.Eo.A_4(A.
jb.CV);this.Eo.A_5(A.jb.Text);this.Background.H(Fi);this.Background.L(A.jb.BpZ);
this.Anu.H(AIF);this.Anu.L(A.jb.CV);this.Gj.H(AIF);this.Gj.Oe(C.ACD);this.AED=C.
AQg;this.KY=A.aaR(A.acf.Awk);this.J(this.Eo,0);this.J(this.Background,0);this.J(
this.Anu,0);this.J(this.Gj,0);this.Eo.AQ=[this,this.Agv];this.Eo.Ack(A._NewObject(
C.YJ,0));this.Gj.ZG(A._GetAutoObject(A.Device.Device).Am);this.Gj.ZK([this,this.
Agv]);this.Init(aArg);},_Done:function(){this.__proto__=C.OverlayMenu;this.Eo._Done(
);this.Background._Done();this.Anu._Done();this.Gj._Done();C.OverlayMenu._Done.call(
this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Eo._ReInit();this.
Background._ReInit();this.Anu._ReInit();this.Gj._ReInit();this.Dm(A.aaR(A.acf.Awk
));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.XG)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.FG)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Anu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gj)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalSearchOverlay"};C.ACD={
AP:null,DT:null,Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,((aSize[0]*65)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);
this.DT.H([this.V.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this
,Ae);this.DT.Dh(this.V.AR);},Init:function(aArg){},Ci:function(Ad){if(!this.AY)return;
this.Hu=Ad;if(!!this.AY){this.T(this.AY.CH(Ad,1).toFixed());this.DT.EF(this.AY.Am_(
Ad,14));this.DT.AFy(this.AY.Je(Ad,13));this.DT.Afh(this.AY.H7(Ad,8));this.DT.UG(
this.AY.H7(Ad,11));this.DT.Afk(this.AY.H7(Ad,12));this.DT.Afm(this.AY.CH(Ad,5));
this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.AP={I:this},0);C.DT._Init.call(this.DT={I:this},0);this.__proto__=C.ACD;this.
H(Or);this.AP.L(A.jb.Bc);this.DT.H(AY0);this.J(this.AP,0);this.J(this.DT,0);this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.DT._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit(
);this.DT._ReInit();},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.
AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::CalfListSmallItem"};C.YJ={Q:null,Init:function(aArg){var
B;this.ABs(this);this.Au([B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj]);},AFf:
function(G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q&&!!(F=this.Q,
F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(A.Device.
Int32FilterCriterion.isPrototypeOf(B=Filter.DN(1,4))?B:null);}else{Filter=A._NewObject(
A.Device.Filter,0);FilterCriterion=null;}if(!!FilterCriterion)Filter.ND(FilterCriterion
);var Aje=this.Akz();if(Aje>0){FilterCriterion=A._NewObject(A.Device.Int32FilterCriterion
,0);FilterCriterion.Initialize(1,4,Aje,false);Filter.CX(FilterCriterion);}if(!!this.
Q)(F=this.Q,F[2].call(F[0],Filter));this.AX.Afd(false);},Bxy:function(s){this.AFf(
s);},ABs:function(G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q&&!!(
F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(
A.Device.Int32FilterCriterion.isPrototypeOf(B=Filter.DN(1,4))?B:null);if(!!FilterCriterion
)Filter.ND(FilterCriterion);(F=this.Q,F[2].call(F[0],Filter));}},BHV:function(s){
this.ABs(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.
Adb],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Adb],E,0);if(!!E)A.pe([this,this.
Adb],this);},C7:function(G){var B;var F;if(!(F=this.Q,F[1].call(F[0]))){this.AX.
Aw7(-1);return;}var Azr=(A.Device.Int32FilterCriterion.isPrototypeOf(B=(F=this.Q
,F[1].call(F[0])).DN(1,4))?B:null);if(!Azr){this.AX.Aw7(0);this.AX.Afd(true);}else
this.AX.Aw7(Azr.A4);},Adb:function(s){this.C7(s);},_Init:function(aArg){C.Aj3._Init.
call(this,aArg);this.__proto__=C.YJ;this.AX.Aw7(0);this.AX.Dl=[this,this.Bxy];this.
Init(aArg);},_Mark:function(D){var B;C.Aj3._Mark.call(this,D);if((B=this.Q)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::HeaderSearchAnimal"
};C.Aq0={BirthType:null,EaseOfDelivery:null,Bx:null,Ei:null,Ab1:null,G9:null,Cq:
null,AbZ:null,ANw:false,Init:function(aArg){this.ANw=A._GetAutoObject(A.Device.Helper
).W.Arz();if(this.ANw)this.Afc(A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight
);else this.Afc(0);if(!A._GetAutoObject(A.Device.Helper).W.TransponderId){this.Bx.
Ly([this,this.Ac$]);this.Bx.KD(A.aaL(A.ach.Acv));this.Bx.AQ=[this,this.Ac$];}this.
Ei.Asi(!!A._GetAutoObject(A.Device.Helper).W.NaisId);A.zX([this,this.GK],this.Ei.
Q,0);A.zX([this,this.GK],this.Bx.Q,0);A.pe([this,this.GK],this);},Agw:function(G
){if(((this.Ei.AsD===false)&&!!A._GetAutoObject(A.Device.Helper).W.NaisId)&&A._GetAutoObject(
A.Device.Helper).ARV(A._GetAutoObject(A.Device.Helper).W.NaisId)){A._GetAutoObject(
A.Device.Device).AW(21,true,A._GetAutoObject(A.Device.Converter).Acc(A._GetAutoObject(
A.Device.Helper).W.NaisId),0,null);return;}A._GetAutoObject(A.Device.Helper).W.Cj(
A._GetAutoObject(A.Device.Device).Am);if(this.KV>0){if(this.ANw){var Ad=A._GetAutoObject(
A.Device.Device).Bt.L8(0,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeightId);
if(Ad>=0){var B3=A._NewObject(A.Device.Rating,0);B3.EX(Ad,A._GetAutoObject(A.Device.
Device).Bt);B3.OnSetBodyWeight(this.KV);B3.OnSetTimestamp(A._GetAutoObject(A.Device.
Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}else A.ab5("%s%i"
,AY1,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeightId);}else if(A._GetAutoObject(
A.Device.Device).Bt.Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(
A.Device.Device).Bt.HN().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.KV);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);B3.Cj(
A._GetAutoObject(A.Device.Device).Bt);}}A._GetAutoObject(C.A7).FD();},Ey:function(
G){A._GetAutoObject(A.Device.Helper).W.EX(A._GetAutoObject(A.Device.Helper).W.CN
,A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(C.A7).FD();},AuG:function(
){this.N.CT(A.jV);this.N.C6(A.aaL(A.ach.Anf));this.N.Ce=[this,this.Azg];},Amd:function(
G){A._GetAutoObject(C.A7).Cc(32);},GK:function(G){var F;var Kl=(F=this.Ei.Q,F[1].
call(F[0]));var ABQ=(F=this.Bx.Q,F[1].call(F[0]));var A5q=true;if(!!Kl&&(ABQ===Kl
))A5q=false;A._GetAutoObject(A.Device.Helper).JH(this.Bx,A5q);this.Ei.Bnj(!A5q);
},_Init:function(aArg){C.H3._Init.call(this,aArg);C.BirthType._Init.call(this.BirthType={
I:this},0);C.EaseOfDelivery._Init.call(this.EaseOfDelivery={I:this},0);C.ArL._Init.
call(this.Bx={I:this},0);C.Rq._Init.call(this.Ei={I:this},0);C.AcH._Init.call(this.
Ab1={I:this},0);C.BW._Init.call(this.G9={I:this},0);C.S9._Init.call(this.Cq={I:this
},0);C.BW._Init.call(this.AbZ={I:this},0);this.__proto__=C.Aq0;var B;this.Bx.H(Aia
);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.AcV));this.Bx.AkI(((A.aaR(A.acf.Ok)+A.aaR(
A.acf.Colon))+CK)+A.aaR(A.acf.Ak3));this.Bx.AkJ(A.aaR(A.acf.Afa));this.Ei.H(Aia);
this.Ei.Af(true);this.Ei.T(A.aaR(A.acf.Ux));this.Ab1.H(AIa);this.Ab1.Af(true);this.
Ab1.T(A.aaR(A.acf.GS));this.G9.H(Aia);this.G9.Af(true);this.G9.T(A.aaR(A.acf.ArM
));this.Cq.H(Aia);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.Aev));this.Cq.AF9(true);
this.AbZ.H(Aia);this.AbZ.Af(true);this.AbZ.T(A.aaR(A.acf.AgZ));this.Iw(this.Ay,-
1);this.J(this.Bx,-1);this.J(this.Ei,-1);this.J(this.Ab1,-1);this.J(this.G9,-1);
this.J(this.Cq,-1);this.J(this.AbZ,-1);this.BirthType.Mc(A._GetAutoObject(A.Device.
Helper).W);this.EaseOfDelivery.Mc(A._GetAutoObject(A.Device.Helper).W);this.Bx.Au([
B=A._GetAutoObject(A.Device.Helper).W,B.AnI,B.Nz]);this.Ei.FU([this,this.D2,this.
Gv]);this.Ei.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnG,B.Nx]);this.Ab1.FU([
this,this.D2,this.Gv]);this.Ab1.Au([B=A._GetAutoObject(A.Device.Helper).W,B.ArW,
B.S1]);this.G9.Au([B=this.BirthType,B.Cb,B.Cd]);this.G9.CI(this.BirthType);this.
Cq.FU([this,this.D2,this.Gv]);this.Cq.Ly([B=this.Cq,B.F0]);this.Cq.KD(A.aaL(A.ach.
Edit));this.Cq.Aco([B=A._GetAutoObject(A.Device.Helper).W,B.Awt,B.Rj]);this.AbZ.
Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.AbZ.CI(this.EaseOfDelivery);this.Init(
aArg);},_Done:function(){this.__proto__=C.H3;this.BirthType._Done();this.EaseOfDelivery.
_Done();this.Bx._Done();this.Ei._Done();this.Ab1._Done();this.G9._Done();this.Cq.
_Done();this.AbZ._Done();C.H3._Done.call(this);},_ReInit:function(){C.H3._ReInit.
call(this);this.BirthType._ReInit();this.EaseOfDelivery._ReInit();this.Bx._ReInit(
);this.Ei._ReInit();this.Ab1._ReInit();this.G9._ReInit();this.Cq._ReInit();this.
AbZ._ReInit();this.Bx.T(A.aaR(A.acf.AcV));this.Bx.AkI(((A.aaR(A.acf.Ok)+A.aaR(A.
acf.Colon))+CK)+A.aaR(A.acf.Ak3));this.Bx.AkJ(A.aaR(A.acf.Afa));this.Ei.T(A.aaR(
A.acf.Ux));this.Ab1.T(A.aaR(A.acf.GS));this.G9.T(A.aaR(A.acf.ArM));this.Cq.T(A.aaR(
A.acf.Aev));this.AbZ.T(A.aaR(A.acf.AgZ));},_Mark:function(D){var B;C.H3._Mark.call(
this,D);if((B=this.BirthType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EaseOfDelivery
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ei)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab1)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.G9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cq)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AbZ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EditAnimalDataScreen"
};C.AcH={FQ:null,AX:null,A_:0,H1:function(G){C.Dv.H1.call(this,G);if(!this.A_)this.
F0(this);else this.Hf(this);},Aj:function(Ae){C.Dv.Aj.call(this,Ae);this.Hz.Y(false
);this.H9.Y(false);if(this.A_===1){this.Bb(this.AX);if(this.Hn){this.AX.FT(A.jb.
CM);this.Background.L(A.jb.CV);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CV);this.
Background.L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Hn)this.AX.FT(A.jb.CM);
else this.AX.FT(A.jb.CV);this.Bb(null);}},By:function(E){var F;var BQ=this.AM;C.
Dv.By.call(this,E);if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM
));A.abo(this.Q,0);}A.abo([this,this.Uy,this.Bca],0);},DL:function(G){var F;if(!
this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.
E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.
Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Ak2((F=
this.N,F[1].call(F[0])));}},F0:function(G){this.Ez(1);},Hf:function(G){this.Ez(0
);},Ez:function(EP){var F;if(!this.A_)this.FQ.AjM((F=this.N,F[1].call(F[0])));this.
A_=EP;if(this.A_<0)this.A_=0;else if(this.A_>1)this.A_=1;if(this.A_===1)this.AX.
S7(7);this.DL(this);this.An();},_Init:function(aArg){C.Dv._Init.call(this,aArg);
C.ARP._Init.call(this.AX={I:this},0);this.__proto__=C.AcH;this.H(Va);this.EY(999999
);this.V.R(Atu);this.V.L(A.jb.Bm);this.Hz.Y(false);this.H9.Y(false);this.AX.H(AY2
);this.AX.AT5(6);this.J(this.AX,0);this.AX.Au([this,this.Uy,this.Bca]);this.FQ=A.
_NewObject(C.AeK,0);},_Done:function(){this.__proto__=C.Dv;this.AX._Done();C.Dv.
_Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.AX._ReInit();
},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))
B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemID"
};C.WeightRecordingScope={WeightRecordingScopeToString:null,Dx:function(){return 4;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=4))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=4))return A.jV;return this.WeightRecordingScopeToString.
BT(aIndex);},D0:function(A8){return A8;},H8:function(){return 3;},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.WeightRecordingScopeToString._Init.call(
this.WeightRecordingScopeToString={I:this},0);this.__proto__=C.WeightRecordingScope;
},_Done:function(){this.__proto__=C.AC;this.WeightRecordingScopeToString._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.WeightRecordingScopeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.WeightRecordingScopeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightRecordingScope"
};C.Au5={Z:null,Q6:null,Oa:null,Eh:null,P0:null,PX:null,PY:null,Ay:null,D5:null,
ReasonOfLeaving:null,AhO:null,Nj:0,AmZ:false,ACH:true,AO6:false,Asy:false,Init:function(
aArg){A.zX([this,this.A_x],[this,this.A90,this.AT8],0);this.AhF(A._GetAutoObject(
A.Device.Helper).W.Ah7(2));this.ReasonOfLeaving.Au(this.ReasonOfLeaving.D0(A._GetAutoObject(
A.Device.Helper).W.ReasonOfLeaving));A.pe([this,this.A_x],this);},DG:function(G){
var B;var Fm=0;var X=this.AV;switch(this.Cs.CR){case 6:Fm=2;break;case 7:Fm=7;break;
case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.QY(X,Fm,0x414);if(!!X)this.
Bb(X);if(!!X&&((X.U&0x400)===0x400))this.Z.HL(X,true,null,null);},Amf:function(G
){A._GetAutoObject(C.A7).FD();},Ap1:function(G){var F;if(A._GetAutoObject(A.Device.
Device).Bt.Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(A.
Device.Device).Bt.HN().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.Nj);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).Dt());B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}if(this.AmZ){A._GetAutoObject(A.Device.Helper).W.Afj(false
);if(!A._GetAutoObject(A.Device.Helper).W.AnimalType)A._GetAutoObject(A.Device.Helper
).A7X(A._GetAutoObject(A.Device.Helper).Dt(),this.Asy);}A._GetAutoObject(A.Device.
Helper).W.AF8(this.ReasonOfLeaving.C9((F=this.Oa.Q,F[1].call(F[0]))));if(this.ACH
)A._GetAutoObject(A.Device.Helper).W.Nz(0);if(this.Asy)A._GetAutoObject(A.Device.
Helper).W.Aw9(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);this.Bat();},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[
1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},AhF:function(E){
if(this.Nj===E)return;this.Nj=E;},AnD:function(){return this.Nj;},Bgo:function(G
){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!As)return;if((As.PopupState===
4)||(As.PopupState===3)){A._GetAutoObject(C.A7).FD();A._GetAutoObject(A.Device.Helper
).AsI();}},A_x:function(G){switch(this.Asy){case false:this.Eh.T(A.aaR(A.acf.AWC
));break;case true:this.Eh.T(A.aaR(A.acf.Br1));break;default:;}},AT8:function(E){
if(this.Asy===E)return;this.Asy=E;},A90:function(){return this.Asy;},Bat:function(
){A._GetAutoObject(A.Device.Device).AW(15,true,A._GetAutoObject(A.Device.Helper).
W.VisualId.toFixed(),2000,[this,this.Bgo]);},BnJ:function(E){if(this.AO6===E)return;
this.AO6=E;},Bl6:function(){return this.AO6;},Bm$:function(E){if(this.ACH===E)return;
this.ACH=E;},BlV:function(){return this.ACH;},Bnh:function(E){if(this.AmZ===E)return;
this.AmZ=E;},Bl2:function(){return this.AmZ;},_Init:function(aArg){C.AB._Init.call(
this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Z1._Init.call(this.Q6={I:this
},0);C.AsR._Init.call(this.Oa={I:this},0);C.Ak7._Init.call(this.Eh={I:this},0);C.
Z1._Init.call(this.P0={I:this},0);C.Z1._Init.call(this.PX={I:this},0);C.Z1._Init.
call(this.PY={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.D5._Init.call(this.
D5={I:this},0);C.ReasonOfLeaving._Init.call(this.ReasonOfLeaving={I:this},0);A.Device.
AhO._Init.call(this.AhO={I:this},0);this.__proto__=C.Au5;var B;this.N.Y(true);this.
N.CT(A.aaR(A.acf.Unregister));this.Du(C.IU);this.Z.H(Fi);this.Z.J5(1);this.Q6.H(
Aax);this.Q6.Af(true);this.Q6.T(A.aaR(A.acf.AmZ));this.Q6.Bi(true);this.Q6.ZN(false
);this.Q6.Gh(-1);this.Q6.EY(1);this.Oa.H(Vd);this.Oa.Af(true);this.Oa.T(A.aaR(A.
acf.ReasonOfLeaving));this.Oa.Bi(true);this.Oa.ZN(false);this.Eh.H(Als);this.Eh.
Af(true);this.Eh.T(A.aaR(A.acf.AWC));this.Eh.Bi(false);this.Eh.Gh(1000);this.Eh.
EY(999000);this.P0.H(Vd);this.P0.Af(true);this.P0.T(A.aaR(A.acf.A55));this.P0.Bi(
true);this.P0.ZN(false);this.P0.By(1);this.P0.Gh(-1);this.P0.EY(1);this.PX.H(Aax
);this.PX.Af(true);this.PX.T(A.aaR(A.acf.A56));this.PX.Bi(true);this.PX.ZN(false
);this.PX.By(1);this.PX.Gh(-1);this.PX.EY(1);this.PY.H(Vd);this.PY.Af(true);this.
PY.T(A.aaR(A.acf.A6I));this.PY.Bi(true);this.PY.ZN(false);this.PY.By(1);this.PY.
Gh(-1);this.PY.EY(1);this.Ay.H(AyH);this.D5.Au(0);this.J(this.Z,0);this.J(this.Q6
,0);this.J(this.Oa,0);this.J(this.Eh,0);this.J(this.P0,0);this.J(this.PX,0);this.
J(this.PY,0);this.J(this.Ay,0);this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo
];this.Q6.Au([B=this.D5,B.Cb,B.Cd]);this.Q6.CI(this.D5);this.Q6.Afo([this,this.Bl2
,this.Bnh]);this.Oa.FU([this,this.D2,this.Gv]);this.Oa.Ly([B=this.Oa,B.F0]);this.
Oa.KD(A.aaL(A.ach.Edit));this.Oa.Au([B=this.ReasonOfLeaving,B.Cb,B.Cd]);this.Oa.
CI(this.ReasonOfLeaving);this.Oa.AnM(this.AhO);this.Eh.Au([this,this.AnD,this.AhF
]);this.P0.Au([B=this.D5,B.Cb,B.Cd]);this.P0.CI(this.D5);this.P0.Afo([this,this.
Bl6,this.BnJ]);this.PX.Au([B=this.D5,B.Cb,B.Cd]);this.PX.CI(this.D5);this.PX.Afo([
this,this.A90,this.AT8]);this.PY.Au([B=this.D5,B.Cb,B.Cd]);this.PY.CI(this.D5);this.
PY.Afo([this,this.BlV,this.Bm$]);this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Z._Done();this.Q6._Done();this.Oa._Done();this.Eh._Done();this.P0._Done(
);this.PX._Done();this.PY._Done();this.Ay._Done();this.D5._Done();this.ReasonOfLeaving.
_Done();this.AhO._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.Z._ReInit();this.Q6._ReInit();this.Oa._ReInit();this.Eh._ReInit(
);this.P0._ReInit();this.PX._ReInit();this.PY._ReInit();this.Ay._ReInit();this.D5.
_ReInit();this.ReasonOfLeaving._ReInit();this.AhO._ReInit();this.N.CT(A.aaR(A.acf.
Unregister));this.Q6.T(A.aaR(A.acf.AmZ));this.Oa.T(A.aaR(A.acf.ReasonOfLeaving));
this.Eh.T(A.aaR(A.acf.AWC));this.P0.T(A.aaR(A.acf.A55));this.PX.T(A.aaR(A.acf.A56
));this.PY.T(A.aaR(A.acf.A6I));},_Mark:function(D){var B;C.AB._Mark.call(this,D);
if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q6)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Oa)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.P0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PX)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.PY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.ReasonOfLeaving)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhO)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::AnimalActionUnregisterScreen"};C.
AVA={AjW:null,PP:null,Avr:AY3,Bl:function(aSize){C.Ix.Bl.call(this,aSize);this.V.
H([0,0,aSize[0],40]);this.BX.H([0,40,aSize[0],80]);this.Hz.H([0,this.BX.M[1],40,
this.BX.M[3]]);this.H9.H([aSize[0]-40,this.BX.M[1],aSize[0],this.BX.M[3]]);},Aj:
function(Ae){var F;C.Ix.Aj.call(this,Ae);this.PP.L(this.V.AR);if(!!this.AjW){if((
F=this.AjW,F[1].call(F[0]))===-1)this.PP.R(this.Avr+AIG);else this.PP.R((this.Avr+
CK)+(F=this.AjW,F[1].call(F[0])).toFixed());}else this.PP.R(this.Avr);},A4b:function(
G){this.An();},Bnr:function(E){if(A.aaZ(this.AjW,E))return;if(!!this.AjW)A.z$([this
,this.A4b],this.AjW,0);this.AjW=E;if(!!E)A.zX([this,this.A4b],E,0);if(!!E)A.pe([
this,this.A4b],this);},A_1:function(E){if(this.Avr===E)return;this.Avr=E;this.An(
);},_Init:function(aArg){C.Ix._Init.call(this,aArg);C.CG._Init.call(this.PP={I:this
},0);this.__proto__=C.AVA;this.H(AY4);this.V.H(AY5);this.V.A6(0x12);this.PP.H(AY6
);this.PP.A6(0x12);this.PP.L(A.jb.Bm);this.J(this.PP,0);this.PP.S(A.aaL(A.fl.Ag)
);this.PP.AZ(A.aaL(A.fl.Ak));this.PP.Co(null);},_Done:function(){this.__proto__=
C.Ix;this.PP._Done();C.Ix._Done.call(this);},_ReInit:function(){C.Ix._ReInit.call(
this);this.PP._ReInit();this.PP.S(A.aaL(A.fl.Ag));this.PP.AZ(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.Ix._Mark.call(this,D);if((B=this.AjW)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);if((B=this.PP)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemValueExtra"
};C.AMP={Z:null,J0:null,SL:null,Ay:null,AqO:2500,AN5:24,DG:function(G){var B;var
Fm=0;var X=this.AV;switch(this.Cs.CR){case 6:Fm=2;break;case 7:Fm=7;break;case 4:
Fm=4;break;case 5:Fm=5;break;default:;}X=this.QY(X,Fm,0x414);if(!!X)this.Bb(X);if(
!!X&&((X.U&0x400)===0x400))this.Z.HL(X,true,null,null);},Amf:function(G){A._GetAutoObject(
C.A7).FD();},Ap1:function(G){},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1)
)[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},Bnc:function(
E){if(this.AqO===E)return;this.AqO=E;},BlX:function(){return this.AqO;},Bnd:function(
E){if(this.AN5===E)return;this.AN5=E;},BlY:function(){return this.AN5;},BlL:function(
G){var F,Cv;this.J0.BX.L(this.J0.V.AR);if(!!this.J0.Q)this.J0.BX.R((((String.fromCharCode(((
F=this.J0.Q,F[1].call(F[0]))+10000).toFixed().charCodeAt(1)||0)+AfT)+String.fromCharCode(((
Cv=this.J0.Q,Cv[1].call(Cv[0]))+10000).toFixed().charCodeAt(2)||0))+CK)+this.J0.
AHz);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);C.Ix._Init.call(this.J0={I:this},0);C.Ix._Init.call(this.SL={I:this
},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.AMP;this.N.Y(true);this.
Du(C.IU);this.Z.H(Fi);this.Z.J5(1);this.J0.H(Als);this.J0.Af(true);this.J0.T(A.aaR(
A.acf.AqO));this.J0.Bi(false);this.J0.Gh(0);this.J0.EY(5000);this.J0.I1(A.aaR(A.
acf.Agm));this.J0.Jl(A.aaR(A.acf.Agm));this.J0.ATX(100);this.SL.H(Vd);this.SL.Af(
true);this.SL.T(A.aaR(A.acf.A$4));this.SL.Bi(true);this.SL.By(24);this.SL.Gh(10);
this.SL.EY(33);this.SL.I1(AY7);this.Ay.H(AyH);this.J(this.Z,0);this.J(this.J0,0);
this.J(this.SL,0);this.J(this.Ay,0);this.N.C5(A.aaL(A.ach.YO));this.Z.Eq=[this,this.
Fo];this.J0.Au([this,this.BlX,this.Bnc]);this.J0.A$z([this,this.BlL]);this.SL.Au([
this,this.BlY,this.Bnd]);},_Done:function(){this.__proto__=C.AB;this.Z._Done();this.
J0._Done();this.SL._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(
){C.AB._ReInit.call(this);this.Z._ReInit();this.J0._ReInit();this.SL._ReInit();this.
Ay._ReInit();this.J0.T(A.aaR(A.acf.AqO));this.J0.I1(A.aaR(A.acf.Agm));this.J0.Jl(
A.aaR(A.acf.Agm));this.SL.T(A.aaR(A.acf.A$4));},_Mark:function(D){var B;C.AB._Mark.
call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.J0)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.SL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalActionNewbornCareScreen"
};C.ArO={EaseOfDelivery:null,BirthType:null,Bx:null,Dr:null,Dk:null,Cq:null,Eh:null
,G9:null,Lr:null,Nj:0,L_:false,Init:function(aArg){A.zX([this,this.GK],this.Bx.Q
,0);A.zX([this,this.GK],this.Dr.Q,0);A.zX([this,this.AA3],this.Dc.Q,0);A.zX([this
,this.BfY],this.Cq.Dn,0);A.zX([this,this.BfS],this.Da.Q,0);A.zX([this,this.Aup],
this.Bx.Q,0);A.zX([this,this.Aup],this.Dr.Q,0);A.pe([this,this.AA3],this);A.pe([
this,this.GK],this);A.pe([this,this.BfY],this);A.pe([this,this.BfS],this);A.pe([
this,this.Aup],this);},Ey:function(G){A._GetAutoObject(A.Device.Helper).W.E9();A.
_GetAutoObject(C.A7).FD();},Agw:function(G){var F;A._GetAutoObject(A.Device.Helper
).W.EF((F=this.B1.Q,F[1].call(F[0])));if(!!A._GetAutoObject(A.Device.Helper).AhT
){var Al1=A._GetAutoObject(A.Device.Helper).AhT.APs();A._GetAutoObject(A.Device.
Helper).W.Acl(Al1);A._GetAutoObject(A.Device.Helper).W.AnR(Al1);}var AlH=A._GetAutoObject(
A.Device.Helper).A2v(A._GetAutoObject(A.Device.Helper).W,(F=this.Dk.H4.Hw,F[1].call(
F[0])),A._GetAutoObject(A.Device.Device).Am);if(!AlH){this.Aja();A.pe([this,this.
BxX],this);}else A._GetAutoObject(A.Device.Helper).AKU(A._GetAutoObject(A.Device.
Helper).W,AlH,(F=this.Dk.H4.Hw,F[1].call(F[0])),0,[this,this.ApW]);},AuG:function(
){this.N.CT(A.jV);this.N.C6(A.aaL(A.ach.AEg));this.N.Ce=[this,this.Azg];},Amd:function(
G){A._GetAutoObject(C.A7).Cc(49);},Aja:function(){var B;var F;A._GetAutoObject(A.
Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var Ml=A._GetAutoObject(
A.Device.Device).Am.L8(0,A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(
A.Device.Device).S8(Ml);var BeQ=false;if(A._GetAutoObject(A.Device.Helper).Anh()
){if(A._GetAutoObject(A.Device.Device).Bt.Lq()){BeQ=true;A._GetAutoObject(A.Device.
Device).AW(50,true,A._GetAutoObject(A.Device.Device).Bt.HN().toFixed(),0,null);}
else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.Id);B3.OnSetBodyWeight(this.KV);B3.OnSetTimestamp(A._GetAutoObject(
A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}if(
A._GetAutoObject(A.Device.Helper).A8m()&&(BeQ===false)){if(A._GetAutoObject(A.Device.
Device).Bt.Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(A.
Device.Device).Bt.HN().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.Nj);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}var I7=null;switch((F=this.
Dk.H4.Hw,F[1].call(F[0]))){case 3:I7=[B=A._GetAutoObject(A.Device.Device),B.Aww,
B.Ay_];break;case 2:I7=[B=A._GetAutoObject(A.Device.Device),B.Awx,B.Ay$];break;case
4:case 5:I7=[B=A._GetAutoObject(A.Device.Device),B.AnF,B.AoO];break;default:;}if(
!!I7)switch((F=this.Dk.Ku.V_,F[1].call(F[0]))){case 1:I7[2].call(I7[0],A._GetAutoObject(
A.Device.Helper).W.VisualId-1);break;case 0:I7[2].call(I7[0],A._GetAutoObject(A.
Device.Helper).W.VisualId+1);break;default:;}A._GetAutoObject(A.Device.Helper).BaZ(
A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,this.Gender.Animal.Gender
,(F=this.Dr.Q,F[1].call(F[0])),this.Dr.AjY(),this.Dr.Aj0());},Aqi:function(G){A.
_GetAutoObject(C.A7).FD();},BxX:function(s){this.Aqi(s);},AhF:function(E){if(this.
Nj===E)return;this.Nj=E;A.abo([this,this.AnD,this.AhF],0);},GK:function(G){if(A.
_GetAutoObject(A.Device.Helper).Anh())this.Da.Y(true);else this.Da.Y(false);if(A.
_GetAutoObject(A.Device.Helper).A8m())this.Eh.Y(true);else this.Eh.Y(false);if(this.
L_){this.Dr.Y(false);this.Bx.T(A.aaR(A.acf.AC9));this.Bx.AFx(A.aaL(A.ach.Acv));}
else{this.Dr.Y(true);this.Bx.T(A.aaR(A.acf.AcV));this.Bx.AFx(null);}},AA3:function(
G){A._GetAutoObject(A.Device.Helper).AWk(A._GetAutoObject(A.Device.Helper).W,A._GetAutoObject(
A.Device.Device).EartagNrAssignmentMode,this.L_);},BfY:function(G){A.pe([this,this.
BhS],this);},BfS:function(G){A.pe([this,this.BhS],this);},BhS:function(G){var F,
Cv,Tr;switch(A._GetAutoObject(A.Device.Device).WeightRecordingScope){case 0:this.
Eh.AhI(A._GetAutoObject(A.Device.Helper).Ah7(A._GetAutoObject(A.Device.Helper).AbK((
F=this.B1.Q,F[1].call(F[0]))),(Cv=this.Cq.Dn,Cv[1].call(Cv[0])),2,(Tr=this.B1.Q,
Tr[1].call(Tr[0]))));break;case 2:this.Eh.AhI(A._GetAutoObject(A.Device.Helper).
Ah7(this.KV,(F=this.Cq.Dn,F[1].call(F[0])),2,(Cv=this.B1.Q,Cv[1].call(Cv[0]))));
break;default:;}},ApW:function(G){var F;var As=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!As)return;switch(As.Id){case 22:case 21:switch((F=this.Dk.H4.Hw,F[
1].call(F[0]))){case 3:case 2:case 5:case 4:this.JS(this.Dk);break;case 0:this.JS(
this.Dr);break;case 1:this.JS(this.Bx);break;default:throw new Error(AyP+(F=this.
Dk.H4.Hw,F[1].call(F[0])).toFixed());}break;case 43:{this.JS(this.Dk);this.JS(this.
Dr);}break;case 25:case 42:{this.JS(this.Dk);this.JS(this.Bx);}break;case 41:break;
default:A.ab5("%s%e",Ats,As.Id);}},ApX:function(G){var F;C.H3.ApX.call(this,G);var
Ao$=0;switch((F=this.B1.Q,F[1].call(F[0]))){case 0:case 2:Ao$=A._GetAutoObject(A.
Device.Device).Ad8;break;case 1:Ao$=730;break;default:A.ab5("%s%e",Alq,(F=this.B1.
Q,F[1].call(F[0])));}(F=this.Cq.Dn,F[2].call(F[0],A._GetAutoObject(A.Device.Helper
).Dt()-A._GetAutoObject(A.Device.Helper).AmX(Ao$)));(F=this.Da.Q,F[2].call(F[0],
this.Da.An$));this.Eh.AhI(A._GetAutoObject(A.Device.Helper).W.Ah7(1));},Afi:function(
E){if(this.L_===E)return;this.L_=E;A.abo([this,this.Awz,this.Afi],0);},Aup:function(
G){var F,Cv,Tr;this.Afi(((F=this.Bx.Q,F[1].call(F[0]))===(Cv=this.Dr.Q,Cv[1].call(
Cv[0])))&&!!(Tr=this.Bx.Q,Tr[1].call(Tr[0])));A.pe([this,this.GK],this);},AnD:function(
){return this.Nj;},Awz:function(){return this.L_;},_Init:function(aArg){C.H3._Init.
call(this,aArg);C.EaseOfDelivery._Init.call(this.EaseOfDelivery={I:this},0);C.BirthType.
_Init.call(this.BirthType={I:this},0);C.ArL._Init.call(this.Bx={I:this},0);C.Rq.
_Init.call(this.Dr={I:this},0);C.AG8._Init.call(this.Dk={I:this},0);C.S9._Init.call(
this.Cq={I:this},0);C.Ak7._Init.call(this.Eh={I:this},0);C.BW._Init.call(this.G9={
I:this},0);C.BW._Init.call(this.Lr={I:this},0);this.__proto__=C.ArO;var B;this.Du(
C.ADK);this.CJ.H(Ac9);this.Bx.H(AoB);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.AcV)
);this.Bx.AkI(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ak3));this.Bx.
AkJ(A.aaR(A.acf.Afa));this.Dr.H(AoB);this.Dr.Af(true);this.Dr.T(A.aaR(A.acf.Ux));
this.Dr.Asi(false);this.Dk.H(AY8);this.Dk.Af(true);this.Dk.T(A.aaR(A.acf.GS));this.
Dk.By(0);this.Cq.H(Ac9);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.Aev));this.Cq.AF9(
true);this.Eh.H(Ac9);this.Eh.Af(true);this.Eh.T(A.aaR(A.acf.Nj));this.Eh.Gh(1000
);this.Eh.EY(999000);this.G9.H(Ac9);this.G9.Af(true);this.G9.T(A.aaR(A.acf.ArM));
this.Lr.H(Ac9);this.Lr.Af(true);this.Lr.T(A.aaR(A.acf.AgZ));this.J(this.Bx,-2);this.
J(this.Dr,-2);this.J(this.Dk,-2);this.J(this.Cq,-2);this.J(this.Eh,-2);this.Iw(this.
Ay,-1);this.J(this.G9,-1);this.J(this.Lr,-1);this.EaseOfDelivery.Mc(A._GetAutoObject(
A.Device.Helper).W);this.BirthType.Mc(A._GetAutoObject(A.Device.Helper).W);this.
Bx.AQ=[this,this.Ac$];this.Bx.Ly([this,this.Ac$]);this.Bx.KD(A.aaL(A.ach.Acv));this.
Bx.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnI,B.Nz]);this.Bx.O3([B=A._GetAutoObject(
A.Device.Device),B.Uz,B.Vg]);this.Bx.P_([B=A._GetAutoObject(A.Device.Device),B.UA
,B.Vh]);this.Bx.UC([B=A._GetAutoObject(A.Device.Device),B.AnC,B.AoN]);this.Bx.Afi([
this,this.Awz,this.Afi]);this.Dr.FU([this,this.D2,this.Gv]);this.Dr.Ly([this,this.
Ac$]);this.Dr.KD(A.aaL(A.ach.Acv));this.Dr.UE([B=this.Gender.Animal,B.WT,B.J6]);
this.Dr.O3([B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg]);this.Dr.P_([B=A._GetAutoObject(
A.Device.Device),B.UA,B.Vh]);this.Dr.UC([B=A._GetAutoObject(A.Device.Device),B.AnC
,B.AoN]);this.Dr.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnG,B.Nx]);this.Dr.
AnJ([B=this.AnimalType.Animal,B.P9,B.EF]);this.Dk.FU([this,this.D2,this.Gv]);this.
Dk.Ly([B=this.Dk,B.F0]);this.Dk.KD(A.aaL(A.ach.Edit));this.Dk.Au([B=A._GetAutoObject(
A.Device.Helper).W,B.ArW,B.S1]);this.Dk.A_A(A._GetAutoObject(A.Device.Helper).W);
this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Ly([B=this.Cq,B.F0]);this.Cq.KD(A.aaL(
A.ach.Edit));this.Cq.Aco([B=A._GetAutoObject(A.Device.Helper).W,B.Awt,B.Rj]);this.
Eh.Au([this,this.AnD,this.AhF]);this.G9.Au([B=this.BirthType,B.Cb,B.Cd]);this.G9.
CI(this.BirthType);this.Lr.Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.Lr.CI(this.
EaseOfDelivery);this.Init(aArg);},_Done:function(){this.__proto__=C.H3;this.EaseOfDelivery.
_Done();this.BirthType._Done();this.Bx._Done();this.Dr._Done();this.Dk._Done();this.
Cq._Done();this.Eh._Done();this.G9._Done();this.Lr._Done();C.H3._Done.call(this);
},_ReInit:function(){C.H3._ReInit.call(this);this.EaseOfDelivery._ReInit();this.
BirthType._ReInit();this.Bx._ReInit();this.Dr._ReInit();this.Dk._ReInit();this.Cq.
_ReInit();this.Eh._ReInit();this.G9._ReInit();this.Lr._ReInit();this.Bx.T(A.aaR(
A.acf.AcV));this.Bx.AkI(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ak3
));this.Bx.AkJ(A.aaR(A.acf.Afa));this.Dr.T(A.aaR(A.acf.Ux));this.Dk.T(A.aaR(A.acf.
GS));this.Cq.T(A.aaR(A.acf.Aev));this.Eh.T(A.aaR(A.acf.Nj));this.G9.T(A.aaR(A.acf.
ArM));this.Lr.T(A.aaR(A.acf.AgZ));},_Mark:function(D){var B;C.H3._Mark.call(this
,D);if((B=this.EaseOfDelivery)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BirthType
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Dr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dk)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Cq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.G9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Lr)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalTransponderDataScreen"
};C.AHH={Ia:null,AhY:null,Ag9:null,AhZ:null,Ag_:null,AnimalType:null,Background:
null,Ob:null,Rz:null,V:null,T9:null,YR:null,AbW:null,P8:null,DM:A.jV,AG_:true,CS:
function(){this.An();},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Aok();this.
Ayg();},Aok:function(){var F,Cv;var LT=0;var Amu=0;var AlU=0;var Ih=0;if((((!!this.
AhY&&!!this.AhZ)&&!!this.Ag9)&&!!this.Ag_)&&!!this.AnimalType){Amu=(F=this.AhY,F[
1].call(F[0]));AlU=(F=this.Ag9,F[1].call(F[0]));LT=A._GetAutoObject(A.Device.Helper
).Mn((F=this.AhZ,F[1].call(F[0])),(Cv=this.Ag_,Cv[1].call(Cv[0])));Ih=(F=this.AnimalType
,F[1].call(F[0]));}var Lf=A.jb.Text;var Azz=A.jb.CV;if(!!LT){var AL9=A._GetAutoObject(
A.acj.DV).AlO(LT,Amu,AlU);Azz=A._GetAutoObject(A.acj.DV).AAe(AL9,Ih);Lf=A._GetAutoObject(
A.acj.DV).AAg(AL9,Ih);}this.Background.L(Azz);this.T9.L(Lf);this.Rz.L(Lf);this.Ob.
L(Lf);this.AbW.L(Lf);if(Lf===A.jb.Bm)this.YR.L(Lf);else this.YR.L(A.jb.CM);this.
V.L(Lf);this.P8.L(Lf);},Ayg:function(){var F,Cv;var LT=0;var Amu=0;var AlU=0;if(((
!!this.AhY&&!!this.AhZ)&&!!this.Ag9)&&!!this.Ag_){Amu=(F=this.AhY,F[1].call(F[0]
));AlU=(F=this.Ag9,F[1].call(F[0]));LT=A._GetAutoObject(A.Device.Helper).Mn((F=this.
AhZ,F[1].call(F[0])),(Cv=this.Ag_,Cv[1].call(Cv[0])));}if(!!LT){var AL9=A._GetAutoObject(
A.acj.DV).AlO(LT,Amu,AlU);this.Rz.R(A._GetAutoObject(A.Device.Converter).Tm(AL9,
2,true));this.Ob.Y(true);this.Rz.Y(true);this.P8.Y(false);}else{this.Ob.Y(false);
this.Rz.Y(false);this.P8.Y(true);}this.T9.R(this.BAB(AlU-Amu,LT));this.AbW.Y(this.
AG_);this.YR.Y(this.AG_);this.Ob.R(A._GetAutoObject(A.acj.DV).AaN());},BAB:function(
A1$,Aig){var B;if(Aig<0){A.ab5("%s",AY9);return A.jV;}var IC=(AY_+A._GetAutoObject(
A.acj.DV).Agj())+CK;var F_=A._GetAutoObject(A.Device.Converter).Alj(A1$);if(!A1$
)F_=A.abU(F_,AY$,0);else if(A1$>0)F_=A.abU(F_,AIH,0);IC=this.Bg7(IC,AZa,F_);if(Aig===
1)IC=IC+A.aaR(A.acf.BkD);else{IC=IC+A.aaR(A.acf.BkE);IC=this.Bg7(IC,AZb,Aig.toFixed(
));}return IC;},Bg7:function(aString,Bdg,ByX){if(aString===A.jV){A.ab5("%s",AZc);
return A.jV;}var A3W=aString.indexOf(Bdg,0);if(A3W>=0){aString=A.ab1(aString,A3W
,Bdg.length);aString=A.abU(aString,ByX,A3W);}return aString;},AUm:function(E){if(
A.aaZ(this.AhY,E))return;if(!!this.AhY)A.z$([this,this.C7],this.AhY,0);this.AhY=
E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},Bno:function(
E){if(A.aaZ(this.Ag9,E))return;if(!!this.Ag9)A.z$([this,this.C7],this.Ag9,0);this.
Ag9=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},AUn:function(
E){if(A.aaZ(this.AhZ,E))return;if(!!this.AhZ)A.z$([this,this.C7],this.AhZ,0);this.
AhZ=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},Bnp:function(
E){if(A.aaZ(this.Ag_,E))return;if(!!this.Ag_)A.z$([this,this.C7],this.Ag_,0);this.
Ag_=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},C7:function(
G){this.An();},T:function(E){if(this.DM===E)return;this.DM=E;this.V.R(E);},A$y:function(
E){if(this.AG_===E)return;this.AG_=E;this.An();},EF:function(E){if(A.aaZ(this.AnimalType
,E))return;if(!!this.AnimalType)A.z$([this,this.C7],this.AnimalType,0);this.AnimalType=
E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this
},0);C.CG._Init.call(this.Ob={I:this},0);A.acg.Text._Init.call(this.Rz={I:this},
0);C.CG._Init.call(this.V={I:this},0);C.CG._Init.call(this.T9={I:this},0);A.acg.
Ap._Init.call(this.YR={I:this},0);A.acg.Ap._Init.call(this.AbW={I:this},0);C.CG.
_Init.call(this.P8={I:this},0);this.__proto__=C.AHH;this.H(AfV);this.Background.
A1(0x3F);this.Background.H(AfV);this.Ob.H(AZd);this.Ob.R(A._GetAutoObject(A.acj.
DV).AaN());this.Ob.A6(0x9);this.Ob.L(A.jb.Text);this.Rz.H(AZe);this.Rz.A6(0x14);
this.Rz.R(A.aaR(A.acu.Akv));this.Rz.L(A.jb.Text);this.V.A1(0x1D);this.V.H(AZf);this.
V.R(A.aaR(A.acf.AuV));this.V.A6(0x12);this.V.L(A.jb.Text);this.T9.H(Aaw);this.YR.
A1(0x14);this.YR.H(AII);this.YR.Cx(1);this.AbW.A1(0x14);this.AbW.H(AII);this.AbW.
Cx(0);this.P8.H(AZg);this.P8.R(A.aaR(A.acf.A5L));this.J(this.Background,0);this.
J(this.Ob,0);this.J(this.Rz,0);this.J(this.V,0);this.J(this.T9,0);this.J(this.YR
,0);this.J(this.AbW,0);this.J(this.P8,0);this.Ob.S(A.aaL(A.fl.EM));this.Ob.AZ(A.
aaL(A.fl.Ag));this.Ob.Co(A.aaL(A.fl.HM));this.Rz.S(A.aaL(A.fl.AeJ));this.V.S(A.aaL(
A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.fl.Bh));this.T9.S(A.aaL(A.
fl.Ag));this.T9.AZ(A.aaL(A.fl.Ak));this.T9.Co(A.aaL(A.fl.Bh));this.YR.Ax(A.aaL(A.
ach.ACg));this.AbW.Ax(A.aaL(A.ach.ACg));this.Ia=A._NewObject(A.Device.Rating,0);
this.P8.S(A.aaL(A.fl.Ag));this.P8.AZ(A.aaL(A.fl.Ak));this.P8.Co(A.aaL(A.fl.Bh));
},_Done:function(){this.__proto__=A.Core.P;this.Background._Done();this.Ob._Done(
);this.Rz._Done();this.V._Done();this.T9._Done();this.YR._Done();this.AbW._Done(
);this.P8._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Background._ReInit();this.Ob._ReInit();this.Rz._ReInit();this.V.
_ReInit();this.T9._ReInit();this.YR._ReInit();this.AbW._ReInit();this.P8._ReInit(
);this.Rz.R(A.aaR(A.acu.Akv));this.V.R(A.aaR(A.acf.AuV));this.P8.R(A.aaR(A.acf.A5L
));this.Ob.S(A.aaL(A.fl.EM));this.Ob.AZ(A.aaL(A.fl.Ag));this.Ob.Co(A.aaL(A.fl.HM
));this.Rz.S(A.aaL(A.fl.AeJ));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));
this.V.Co(A.aaL(A.fl.Bh));this.T9.S(A.aaL(A.fl.Ag));this.T9.AZ(A.aaL(A.fl.Ak));this.
T9.Co(A.aaL(A.fl.Bh));this.P8.S(A.aaL(A.fl.Ag));this.P8.AZ(A.aaL(A.fl.Ak));this.
P8.Co(A.aaL(A.fl.Bh));this.CS();},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Ia)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AhY)&&((B=B[0]).
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Ag9)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AhZ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ag_)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AnimalType)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ob)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Rz)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T9)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.YR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbW)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.P8)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::WeightGainItem"};C.AWD={Animal:null,Rating:null,Cs:null,AD:null,A0:
0,Ho:function(G){var B;if(!this.Animal||!this.Rating)return;var Gk=this.AD.G8;var
CA=(C.AHH.isPrototypeOf(B=this.AD.Ck)?B:null);if(!CA)return;CA.EF([B=this.Animal
,B.P9,B.EF]);CA.Bno([B=A._GetAutoObject(A.Device.Device),B.AFd,B.AJt]);CA.Bnp([B=
this.Rating,B.A_e,B.OnSetTimestamp]);switch(Gk%this.A0){case 1:{CA.AUm([B=this.Animal
,B.A9Q,B.AFP]);CA.AUn([B=this.Animal,B.A_f,B.AGh]);CA.T(A.aaR(A.acf.AuV));}break;
default:if(this.Animal.Arz()){CA.AUm([B=this.Animal,B.ATd,B.Aw4]);CA.AUn([B=this.
Animal,B.ATv,B.Axu]);CA.T(A.aaR(A.acf.AMv));}else{CA.AUm([B=this.Animal,B.ATd,B.
Aw4]);CA.AUn([B=this.Animal,B.ATv,B.Axu]);CA.T(A.aaR(A.acf.Bh_));}}if(this.A0>1)
CA.A$y(true);else CA.A$y(false);CA.H(A.abK(CA.M,[(B=this.AD.M)[2]-B[0],this.AD.GT
]));},DG:function(G){if(this.A0>0)switch(this.Cs.CR){case 6:this.CE(this);break;
case 7:this.Ce(this);break;default:this.Cs.MF=true;}},Mc:function(E){if(this.Animal===
E)return;this.Animal=E;if(!this.Animal)this.JG(0);else if(this.Animal.TimestampLastWeighing===
this.Animal.TimestampFirstWeighing)this.JG(1);else{this.JG(2);this.AD.GX(1);this.
AD.HL(this.AD.Gw,true,null,null);}if(this.A0>0)this.AD.AbY(0,this.A0-1);},AkO:function(
E){if(this.Rating===E)return;this.Rating=E;if(this.A0>0)this.AD.AbY(0,this.A0-1);
},CE:function(G){if(this.AD.Gw>0)this.AD.GX(this.AD.Gw-1);else this.AD.GX(this.A0-
1);this.AD.HL(this.AD.Gw,true,null,null);},Ce:function(G){if(this.AD.Gw<(this.A0-
1))this.AD.GX(this.AD.Gw+1);else this.AD.GX(0);this.AD.HL(this.AD.Gw,true,null,null
);},JG:function(E){if(this.A0===E)return;this.A0=E;this.AD.JG(this.A0);A.abo([this
,this.ArT,this.JG],0);},ArT:function(){return this.A0;},_Init:function(aArg){A.Core.
P._Init.call(this,aArg);A.Core.BG._Init.call(this.Cs={I:this},0);A.Core.CO._Init.
call(this.AD={I:this},0);this.__proto__=C.AWD;this.H(AfV);this.Cs.Filter=147;this.
AD.A1(0x3F);this.AD.H(AfV);this.AD.Oe(C.AHH);this.AD.Afl(160);this.AD.GX(0);this.
AD.JG(2);this.J(this.AD,0);this.Cs.BH=[this,this.DG];this.Cs.D3=[this,this.DG];this.
AD.Ho=[this,this.Ho];},_Done:function(){this.__proto__=A.Core.P;this.Cs._Done();
this.AD._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Cs._ReInit();this.AD._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Rating)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AD)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightGainScrollList"
};C.Ej={Init:function(aArg){},Bl:function(aSize){C.Cn.Bl.call(this,aSize);this.Background.
H(A.abK(this.Background.M,aSize));this.V.H([0,aSize[1]-80,aSize[0],aSize[1]-40]);
},Aj:function(Ae){var B;C.Cn.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((
Ae&0x20)===0x20);var GH=this.Bo.Bw;var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=
A.jb.CV;G1=A.jb.Text;}if(!Hg){this.Background.L(A.jb.CV);this.V.L(A.jb.CM);}else
if(GH){this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else if(Fz){this.Background.
L(A.jb.AV);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.LW=Hg;
this.KS=Fz;this.QL=GH;},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=
C.Ej;this.H(KL);this.V.H(BC);this.ZN(true);this.Init(aArg);},_className:"Application::MenuItemDoubleRow"
};C.Ae8={KW:null,GN:A.jV,Bl:function(aSize){C.Ej.Bl.call(this,aSize);this.KW.H([
0,aSize[1]-40,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);this.KW.
L(this.V.AR);},Init:function(aArg){},Ack:function(E){if(this.GN===E)return;this.
GN=E;this.KW.R(E);},_Init:function(aArg){C.Ej._Init.call(this,aArg);C.CG._Init.call(
this.KW={I:this},0);this.__proto__=C.Ae8;this.H(KL);this.Background.H(KL);this.V.
H(Ac5);this.V.R(LL);this.KW.H(IA);this.KW.R(AZh);this.J(this.KW,0);this.V.S(A.aaL(
A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(null);this.KW.S(A.aaL(A.fl.Ag));this.
KW.AZ(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.
KW._Done();C.Ej._Done.call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.
KW._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.KW.S(A.aaL(
A.fl.Ag));this.KW.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ej._Mark.call(this
,D);if((B=this.KW)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemDoubleCaption"
};C.ArL={ACL:null,Q:null,A3:null,AF:null,Io:null,L_:null,Ap:null,EO:null,AOJ:A.jV
,AOK:A.jV,Bl:function(aSize){C.Ae8.Bl.call(this,aSize);if(!this.ACL)this.KW.H([].
concat(0,this.KW.M.slice(1,4)));else this.KW.H([].concat(this.Ap.M[2],this.KW.M.
slice(1,4)));},Aj:function(Ae){var F,Cv,Tr;C.Ae8.Aj.call(this,Ae);var BdK=false;
if(!!this.Q){if(!(F=this.Q,F[1].call(F[0]))){if(this.Apw)this.Ack(this.AOJ);else
this.Ack(this.AOK);}else{this.Ack(A._GetAutoObject(A.Device.Converter).Aye((F=this.
Q,F[1].call(F[0]))));if((((!!this.Io&&!!this.A3)&&!!this.AF)&&!!this.L_)&&(((F=this.
Io,F[1].call(F[0]))===1)||(!(Cv=this.Io,Cv[1].call(Cv[0]))&&(Tr=this.L_,Tr[1].call(
Tr[0])))))BdK=true;}}this.EO.Y(BdK);this.Ap.L(this.V.AR);A.pe([this,this.Agr],this
);},C7:function(G){this.An();},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)
A.pe([this,this.C7],this);},AFx:function(E){if(this.ACL===E)return;this.ACL=E;this.
Ap.Ax(E);this.BkK();},O3:function(E){if(A.aaZ(this.A3,E))return;if(!!this.A3)A.z$([
this,this.AaY],this.A3,0);this.A3=E;if(!!E)A.zX([this,this.AaY],E,0);if(!!E)A.pe([
this,this.AaY],this);},P_:function(E){if(A.aaZ(this.AF,E))return;if(!!this.AF)A.
z$([this,this.Aa0],this.AF,0);this.AF=E;if(!!E)A.zX([this,this.Aa0],E,0);if(!!E)
A.pe([this,this.Aa0],this);},Aa0:function(G){this.An();},AaY:function(G){this.An(
);},UC:function(E){if(A.aaZ(this.Io,E))return;if(!!this.Io)A.z$([this,this.Ame],
this.Io,0);this.Io=E;if(!!E)A.zX([this,this.Ame],E,0);if(!!E)A.pe([this,this.Ame
],this);},Ame:function(G){this.An();},Agr:function(G){var F,Cv;if((!this.Io||!this.
A3)||!this.AF)return;var A3C=this.KW.Afx([(this.KW.String.length-(F=this.AF,F[1].
call(F[0])))-(Cv=this.A3,Cv[1].call(Cv[0])),0]);var A4X=this.KW.Afx([this.KW.String.
length-(F=this.AF,F[1].call(F[0])),0]);var ABJ=this.KW.De(0x0);this.EO.H([A3C[0]-
1,ABJ[1],A4X[0]+1,ABJ[3]]);},AkI:function(E){if(this.AOJ===E)return;this.AOJ=E;this.
An();},AkJ:function(E){if(this.AOK===E)return;this.AOK=E;this.An();},Afi:function(
E){if(A.aaZ(this.L_,E))return;if(!!this.L_)A.z$([this,this.A4i],this.L_,0);this.
L_=E;if(!!E)A.zX([this,this.A4i],E,0);if(!!E)A.pe([this,this.A4i],this);},A4i:function(
G){this.An();},_Init:function(aArg){C.Ae8._Init.call(this,aArg);A.acg.Ap._Init.call(
this.Ap={I:this},0);A.acg.BY._Init.call(this.EO={I:this},0);this.__proto__=C.ArL;
this.Ap.H(Ah9);this.EO.H(AZi);this.EO.NB(2);this.EO.L(A.jb.E5);this.J(this.Ap,0);
this.J(this.EO,0);this.KW.Rk([this,this.Agr]);},_Done:function(){this.__proto__=
C.Ae8;this.Ap._Done();this.EO._Done();C.Ae8._Done.call(this);},_ReInit:function(
){C.Ae8._ReInit.call(this);this.Ap._ReInit();this.EO._ReInit();},_Mark:function(
D){var B;C.Ae8._Mark.call(this,D);if((B=this.ACL)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Io)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
L_)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.EO)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemTransponderId"
};C.SetTransponderScreen={Im:0,AaW:4,BeU:false,Be2:true,Be1:false,BdR:true,BeT:false
,Ami:function(G){C.Rp.Ami.call(this,G);if(A._GetAutoObject(A.Device.Helper).BeS(
)){this.Im=A._GetAutoObject(A.Device.Helper).W5.Id;var AiK=A._GetAutoObject(A.Device.
Helper).ARY(this.Im);if(AiK)A._GetAutoObject(A.Device.Device).AW(107,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),0,[this,this.A4n]);else{this.AaW=A._GetAutoObject(
A.Device.Helper).ARZ(this.Im);var Bfm=false;if((this.AaW===3)||(this.AaW===2))Bfm=
A._GetAutoObject(A.Device.Helper).A8n(this.Im,A._GetAutoObject(A.Device.Helper).
W);if(Bfm)A._GetAutoObject(A.Device.Device).AW(21,true,A._GetAutoObject(A.Device.
Converter).Aye(this.Im),0,null);else switch(this.AaW){case 2:{var BJ=A._GetAutoObject(
A.Device.Converter).As6(this.Im);A._GetAutoObject(A.Device.Device).AW(46,true,BJ.
toFixed(),0,[this,this.A4n]);}break;case 3:case 1:case 0:case 4:this.A5b();break;
default:throw new Error(AIJ+this.AaW.toFixed());}}}},Ey:function(G){A._GetAutoObject(
C.A7).FD();},AJu:function(s){this.Ey(s);},A5b:function(){if((this.AaW===3)||(this.
AaW===2)){if((this.BdR&&(A._GetAutoObject(A.Device.Helper).W.NaisId>0))&&(A._GetAutoObject(
A.Device.Helper).W.NaisId!==this.Im)){A._GetAutoObject(A.Device.Device).AW(69,true
,A.jV,0,[this,this.A4n]);return;}else this.BC$();}if(this.BeU)A._GetAutoObject(A.
Device.Helper).BpI(this.Im);A._GetAutoObject(A.Device.Helper).W.Nz(this.Im);this.
BeT=true;this.BDb();this.Ey(this);},A4n:function(G){var As=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!!As)switch(As.Id){case 46:if(As.PopupState===4)this.
A5b();break;case 107:switch(As.PopupState){case 7:{this.BeU=true;this.A5b();}break;
case 8:this.Ey(this);break;default:;}break;case 69:if(As.PopupState===4)this.Ey(
this);break;default:A.ab5("%s%e",AIK,As.Id);}},BC$:function(){A._GetAutoObject(A.
Device.Helper).W.Nx(this.Im);if(this.Be1&&(A._GetAutoObject(A.Device.Converter).
Ti(this.Im)===10)){var Bdv=Math.trunc((this.Im%1000000000000)/10000000000);if(!Bdv&&(
A._GetAutoObject(A.Device.Helper).W.AnimalType===2))A._GetAutoObject(A.Device.Helper
).W.EF(0);else if((Bdv===1)&&(A._GetAutoObject(A.Device.Helper).W.AnimalType!==2
))A._GetAutoObject(A.Device.Helper).W.EF(2);}},BDb:function(){if(this.Be2){A._GetAutoObject(
A.Device.Helper).W.S1(A._GetAutoObject(A.Device.Helper).A54(A._GetAutoObject(A.Device.
Device).Alf,A._GetAutoObject(A.Device.Helper).W));if(A._GetAutoObject(A.Device.Device
).Alf===1)A._GetAutoObject(A.Device.Helper).Ba0();}},_Init:function(aArg){C.Rp._Init.
call(this,aArg);this.__proto__=C.SetTransponderScreen;this.N.Y(true);this.Du(C.IU
);this.Number.R(A.aaR(A.acf.O8));this.Jq.H(AZj);this.I4.H(U9);this.AkQ(1);this.N.
CE=[this,this.AJu];this.N.C5(A.aaL(A.ach.E6));},_ReInit:function(){C.Rp._ReInit.
call(this);this.Number.R(A.aaR(A.acf.O8));},_className:"Application::SetTransponderScreen"
};C.ADW={Gr:null,Lv:null,KB:null,CS:function(){this.An();},Init:function(aArg){this.
An();},Aj:function(Ae){C.EE.Aj.call(this,Ae);this.Lv.R(A._GetAutoObject(A.acj.DV
).Agj());this.KB.R(A._GetAutoObject(A.acj.DV).AaN());},_Init:function(aArg){C.EE.
_Init.call(this,aArg);A.acg.Text._Init.call(this.Gr={I:this},0);A.acg.Text._Init.
call(this.Lv={I:this},0);A.acg.Text._Init.call(this.KB={I:this},0);this.__proto__=
C.ADW;this.Background.L(A.jb.Text);this.Gr.H(AZk);this.Gr.A6(0x11);this.Gr.R(A.aaR(
A.acf.Date));this.Gr.L(A.jb.Bm);this.Lv.H(AZl);this.Lv.A6(0x11);this.Lv.L(A.jb.Bm
);this.KB.H(AZm);this.KB.L(A.jb.Bm);this.J(this.Gr,0);this.J(this.Lv,0);this.J(this.
KB,0);this.Gr.S(A.aaL(A.fl.Ag));this.Lv.S(A.aaL(A.fl.Ag));this.KB.S(A.aaL(A.fl.Ag
));this.Init(aArg);},_Done:function(){this.__proto__=C.EE;this.Gr._Done();this.Lv.
_Done();this.KB._Done();C.EE._Done.call(this);},_ReInit:function(){C.EE._ReInit.
call(this);this.Gr._ReInit();this.Lv._ReInit();this.KB._ReInit();this.Gr.R(A.aaR(
A.acf.Date));this.Gr.S(A.aaL(A.fl.Ag));this.Lv.S(A.aaL(A.fl.Ag));this.KB.S(A.aaL(
A.fl.Ag));this.CS();},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.
Gr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Lv)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.KB)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineWeights"
};C.AHL={MB:null,Hs:null,If:null,AP:null,A$:null,F_:0,Ih:0,AiY:false,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.
Background.M,((aSize[0]*65)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|
0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Hs.H([this.V.M[2],0
,((aSize[0]*65)/100)|0,aSize[1]]);this.A$.H([this.Hs.M[2]-1,0,this.Hs.M[2]+1,aSize[
1]]);this.MB.H([this.Background.M[2],0,aSize[0],aSize[1]]);this.If.H(this.MB.M);
},Aj:function(Ae){C.Ba.Aj.call(this,Ae);if(this.AiY){this.If.R(RE);this.If.L(A.jb.
Text);this.MB.L(this.Background.AR);}else{this.If.R(A._GetAutoObject(A.Device.Converter
).Tm(this.F_,2,true));this.If.L(A._GetAutoObject(A.acj.DV).AAg(this.F_,this.Ih));
this.MB.L(A._GetAutoObject(A.acj.DV).AAe(this.F_,this.Ih));}this.Hs.L(this.V.AR);
},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var AlR=this.AY.Hx(
Ad,6);var Amn=this.AY.CH(Ad,8);if(this.Hu>0){var Bz7=this.AY.Hx(this.Hu-1,6);var
BCQ=this.AY.CH(this.Hu-1,8);var LT=A._GetAutoObject(A.Device.Helper).Mn(Bz7,AlR);
if(!!LT){this.AiY=false;this.F_=A._GetAutoObject(A.acj.DV).AlO(LT,BCQ,Amn);}else{
this.AiY=true;this.F_=0;}}else{this.AiY=true;this.F_=0;}this.T(A._GetAutoObject(
A.acj.KX).ADm(AlR));this.Hs.R(A._GetAutoObject(A.Device.Converter).Alj(Amn));this.
Ih=A._GetAutoObject(A.Device.Helper).W.AnimalType;this.An();}},_Init:function(aArg
){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.MB={I:this},0);A.acg.Text.
_Init.call(this.Hs={I:this},0);A.acg.Text._Init.call(this.If={I:this},0);A.acg.AL.
_Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=
C.AHL;this.V.H(Pm);this.MB.H(Atv);this.Hs.H(AIL);this.Hs.A6(0x12);this.Hs.R(RD);
this.Hs.L(A.jb.Text);this.If.H(AIM);this.If.R(RD);this.If.L(A.jb.Text);this.AP.H(
AoG);this.AP.L(A.jb.Bc);this.A$.H(AoH);this.A$.L(A.jb.Bc);this.J(this.MB,0);this.
J(this.Hs,0);this.J(this.If,0);this.J(this.AP,0);this.J(this.A$,0);this.Hs.S(A.aaL(
A.fl.Ag));this.If.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.MB._Done();this.Hs._Done();this.If._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.MB._ReInit(
);this.Hs._ReInit();this.If._ReInit();this.AP._ReInit();this.A$._ReInit();this.Hs.
S(A.aaL(A.fl.Ag));this.If.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.MB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hs)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.If)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::WeightListItem"};C.WeightListScreen={Bg:null,Wg:null,Ah5:null,Tg:null
,KY:A.jV,CS:function(){this.An();},Aj:function(Ae){C.AB.Aj.call(this,Ae);var LT=
A._GetAutoObject(A.Device.Helper).Mn(A._GetAutoObject(A.Device.Helper).W.TimestampFirstWeighing
,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing);if(!!LT){var F_=A._GetAutoObject(
A.acj.DV).AlO(LT,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(
A.Device.Helper).W.LastBodyWeight);var Ad3=A.aaR(A.acf.Bit);Ad3=A._GetAutoObject(
A.Device.Helper).MX(Ad3,Pn,A._GetAutoObject(A.Device.Converter).Tm(F_,2,true));Ad3=
A._GetAutoObject(A.Device.Helper).MX(Ad3,AyA,A._GetAutoObject(A.acj.DV).AaN());this.
Tg.R(Ad3);this.Ah5.L(A._GetAutoObject(A.acj.DV).AAe(F_,A._GetAutoObject(A.Device.
Helper).W.AnimalType));this.Tg.L(A._GetAutoObject(A.acj.DV).AAg(F_,A._GetAutoObject(
A.Device.Helper).W.AnimalType));}else{this.Tg.R(A.aaR(A.acf.AWB));this.Ah5.L(A.jb.
ARJ);this.Tg.L(A.jb.Text);}},CC:function(G){var FB=A._NewObject(A.Device.Filter,
0);var HZ=A._NewObject(A.Device.Int32FilterCriterion,0);HZ.Initialize(1,0,A._GetAutoObject(
A.Device.Helper).W.Id,true);FB.CX(HZ);var Ado=A._NewObject(A.Device.Int32FilterCriterion
,0);Ado.Initialize(8,2,0,true);FB.CX(Ado);A._GetAutoObject(A.Device.Device).Bt.Bk(
FB);this.AxW(this);},E7:function(G){A._GetAutoObject(A.Device.Device).Bt.Bk(null
);},AxW:function(G){this.Bg=A._NewObject(C.Gj,0);this.Bg.Oe(C.AHL);this.Bg.H(AyK
);this.Bg.ZG(A._GetAutoObject(A.Device.Device).Bt);this.Bg.Dm(this.KY);this.J(this.
Bg,0);this.Bb(this.Bg);},AnB:function(G){A._GetAutoObject(C.A7).FD();},Dm:function(
E){if(this.KY===E)return;this.KY=E;if(!!this.Bg)this.Bg.Dm(E);},_Init:function(aArg
){C.AB._Init.call(this,aArg);C.ADW._Init.call(this.Wg={I:this},0);A.acg.AL._Init.
call(this.Ah5={I:this},0);A.acg.Text._Init.call(this.Tg={I:this},0);this.__proto__=
C.WeightListScreen;this.Background.H(Cg);this.N.Y(true);this.Du(C.IU);this.Wg.H(
Qt);this.KY=A.aaR(A.acf.Akw);this.Ah5.A1(0x1D);this.Ah5.H(IA);this.Tg.A1(0x1D);this.
Tg.H(IA);this.Tg.A6(0x12);this.Tg.R(RD);this.J(this.Wg,0);this.J(this.Ah5,0);this.
J(this.Tg,0);this.N.CE=[this,this.AnB];this.N.C5(A.aaL(A.ach.E6));this.Tg.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.AB;this.Wg._Done();this.Ah5._Done(
);this.Tg._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.Wg._ReInit();this.Ah5._ReInit();this.Tg._ReInit();this.Dm(A.aaR(A.acf.Akw
));this.Tg.S(A.aaL(A.fl.Ag));this.CS();},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wg)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ah5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Tg
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightListScreen"};C.
Mx={DR:null,AcR:null,ASo:11,EH:0,A52:true,ACn:false,H1:function(G){if(A._GetAutoObject(
A.Device.Device).Am.B8()>0)this.EZ(4);else A._GetAutoObject(A.Device.Device).AW(
30,true,A.jV,0,null);},CC:function(G){if(this.DR.AAr())this.DR.Adn();else if((this.
EH===2)&&A._GetAutoObject(A.Device.Helper).W.Arf())this.EZ(5);else this.EZ(1);},
E7:function(G){if(this.EH===1)this.EZ(0);},Ey:function(G){this.EZ(0);A._GetAutoObject(
C.A7).FD();},BDr:function(){A._GetAutoObject(A.Device.Device).AhX();},A5h:function(
){A._GetAutoObject(A.Device.Device).Aob();},A_D:function(E){if(this.ACn===E)return;
this.ACn=E;A.abo([this,this.BlQ,this.A_D],0);},EZ:function(E){var B;if(this.EH===
E)return;this.EH=E;switch(E){case 1:{A._GetAutoObject(A.Device.Helper).Ak1();A.zX([
this,this.AK9],[B=A._GetAutoObject(A.Device.Helper),B.ArU,B.AkP],0);A.z$([this,this.
AAV],[B=this.DR,B.SW,B.EZ],0);this.BDr();}break;case 3:{A.z$([this,this.AK9],[B=
A._GetAutoObject(A.Device.Helper),B.ArU,B.AkP],0);this.A5h();this.BBn();}break;case
2:{A._GetAutoObject(A.Device.Helper).AsI();if(!A._GetAutoObject(A.Device.Device).
AutoRegistrationMode&&this.A52)this.BDc();else this.BDf();}break;case 4:{A.z$([this
,this.AK9],[B=A._GetAutoObject(A.Device.Helper),B.ArU,B.AkP],0);this.A5h();A._GetAutoObject(
A.Device.Helper).AsI();A.zX([this,this.Bf8],[B=A._GetAutoObject(A.Device.Device)
,B.AwF,B.Azd],0);A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(this.ASo);}
break;case 5:this.Bhr();break;case 6:{A.zX([this,this.AAV],[B=this.DR,B.SW,B.EZ]
,0);this.DR.Adn();}break;case 0:{A.z$([this,this.AK9],[B=A._GetAutoObject(A.Device.
Helper),B.ArU,B.AkP],0);this.A5h();}break;default:throw new Error(AyQ);}A.abo([this
,this.SW,this.BxK],0);},BxK:function(Ar){this.EZ(Ar);},AK9:function(G){if(!!A._GetAutoObject(
A.Device.Helper).W5){if(this.EH===1)this.EZ(3);else A.ab5("%s%e",AZn,this.EH);}else
A.ab5("%s",AIN);},BDc:function(){A._GetAutoObject(A.Device.Device).AW(13,true,A.
jV,0,[this,this.BBC]);},BBC:function(G){var As=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!!As&&((As.PopupState===4)||(As.PopupState===3))){if(this.BdV(false
))A._GetAutoObject(C.A7).Cc(31);else{A._GetAutoObject(A.Device.Helper).Ak1();this.
EZ(1);}}else if(!!As&&(As.PopupState===5)){A._GetAutoObject(A.Device.Helper).Ak1(
);this.EZ(1);}},BdV:function(Aja){if(A._GetAutoObject(A.Device.Device).Am.Lq()){
A._GetAutoObject(A.Device.Device).AW(41,true,A._GetAutoObject(A.Device.Device).Am.
HN().toFixed(),0,null);return false;}A._GetAutoObject(A.Device.Helper).W.Gu();A.
_GetAutoObject(A.Device.Helper).Aqy(A._GetAutoObject(A.Device.Helper).W);A._GetAutoObject(
A.Device.Helper).W.Nz(A._GetAutoObject(A.Device.Helper).W5.Id);if(!!A._GetAutoObject(
A.Device.Helper).AhT){var Al1=A._GetAutoObject(A.Device.Helper).AhT.APs();A._GetAutoObject(
A.Device.Helper).W.Acl(Al1);A._GetAutoObject(A.Device.Helper).W.AnR(Al1);}if(A._GetAutoObject(
A.Device.Helper).ARZ(A._GetAutoObject(A.Device.Helper).W.TransponderId)===3)A._GetAutoObject(
A.Device.Helper).W.Nx(A._GetAutoObject(A.Device.Helper).W.TransponderId);A._GetAutoObject(
A.Device.Helper).W.S1(A._GetAutoObject(A.Device.Helper).Bii(A._GetAutoObject(A.Device.
Device).AgP,A._GetAutoObject(A.Device.Helper).W));if(Aja){A._GetAutoObject(A.Device.
Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var Ml=A._GetAutoObject(A.Device.
Device).Am.L8(0,A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.
Device).S8(Ml);if(A._GetAutoObject(A.Device.Helper).Anh()){if(A._GetAutoObject(A.
Device.Device).Bt.Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(
A.Device.Device).Bt.HN().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
A._GetAutoObject(A.Device.Helper).AbK(A._GetAutoObject(A.Device.Helper).W.AnimalType
));B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}if(!A._GetAutoObject(A.Device.Device).AgP)A._GetAutoObject(
A.Device.Helper).Ba0();}return true;},BBn:function(){if(!!A._GetAutoObject(A.Device.
Helper).W5){var AJY=true;if(A._GetAutoObject(A.Device.Helper).W5.Id!==A._GetAutoObject(
A.Device.Helper).W.TransponderId){AJY=A._GetAutoObject(A.Device.Helper).A8z(A._GetAutoObject(
A.Device.Helper).W5.Id);if(!AJY&&(A._GetAutoObject(A.Device.Device).AutoRegistrationMode===
1)){this.BdV(true);AJY=A._GetAutoObject(A.Device.Helper).A8z(A._GetAutoObject(A.
Device.Helper).W5.Id);}}if(AJY)this.EZ(5);else this.EZ(2);}else{A.ab5("%s",AIN);
return;}},Bf8:function(G){var B;if(A._GetAutoObject(A.Device.Device).OverlayMenu
!==this.ASo){A.z$([this,this.Bf8],[B=A._GetAutoObject(A.Device.Device),B.AwF,B.Azd
],0);if(A._GetAutoObject(A.Device.Helper).W.Arf())this.EZ(5);else this.EZ(1);}},
Bhr:function(){if(this.ACn===true)this.EZ(6);else A._GetAutoObject(C.A7).Cc(24);
},BDf:function(){A._GetAutoObject(A.Device.Device).AW(36,true,A.jV,0,[this,this.
BCv]);},BCv:function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(
!!As&&((As.PopupState===4)||(As.PopupState===3))){A._GetAutoObject(A.Device.Helper
).Ak1();this.EZ(1);}},AAV:function(G){if(!this.DR.EH)this.EZ(1);},A4a:function(G
){},BxV:function(s){this.A4a(s);},BlQ:function(){return this.ACn;},SW:function(){
return this.EH;},_Init:function(aArg){C.Rp._Init.call(this,aArg);A.acg.Text._Init.
call(this.AcR={I:this},0);this.__proto__=C.Mx;this.N.Y(true);this.Du(C.Arg);this.
Number.H(AZo);this.Number.R(A.aaR(A.acf.Bam));this.Jq.H(AZp);this.I4.H(AZq);this.
AcR.H(AZr);this.AcR.R(AZs);this.AcR.L(A.jb.Text);this.J(this.AcR,0);this.N.CE=[this
,this.Ey];this.N.Cf=[this,this.BxV];this.N.C5(A.aaL(A.ach.E6));this.Number.S(A.aaL(
A.fl.Ag));this.AcR.S(A.aaL(A.fl.H6));this.DR=A._GetAutoObject(C.DR);},_Done:function(
){this.__proto__=C.Rp;this.AcR._Done();C.Rp._Done.call(this);},_ReInit:function(
){C.Rp._ReInit.call(this);this.AcR._ReInit();this.Number.R(A.aaR(A.acf.Bam));this.
Number.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Rp._Mark.call(this,D);if((B=
this.DR)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AcR)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::ActionScanScreen"};C.A5P={AutoActions:null,
ActionToString:null,AnimalTypeToString:null,Apr:-1,EH:0,Bzk:function(){var Bg8=false;
var OA=A._GetAutoObject(A.Device.Helper).W.IsAlarm;if(A._GetAutoObject(A.Device.
Device).Bt.Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(A.
Device.Device).Bt.HN().toFixed(),0,null);else if(OA){Bg8=true;var B3=A._NewObject(
A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.
Id);A._GetAutoObject(A.Device.Helper).AxS(B3,5);B3.OnSetAppearance(3);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(
A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.Helper).AxS(B3
,5);B3.OnSetAppearance(1);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}A._GetAutoObject(
A.Device.Helper).W.EX(A._GetAutoObject(A.Device.Helper).W.CN,A._GetAutoObject(A.
Device.Device).Am);if(Bg8)A._GetAutoObject(A.Device.Helper).W.UG(false);if(OA)A.
_GetAutoObject(A.Device.Helper).W.An8(false);else A._GetAutoObject(A.Device.Helper
).W.An8(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);if(A._GetAutoObject(A.Device.Helper).W.IsAlarm)A._GetAutoObject(A.Device.Device
).AW(17,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Na]);else A._GetAutoObject(A.Device.Device).AW(18,true,A._GetAutoObject(A.Device.
Helper).W.VisualId.toFixed(),2000,[this,this.Na]);},Bzm:function(){A._GetAutoObject(
A.Device.Helper).W.AG6(!A._GetAutoObject(A.Device.Helper).W.IsWatch);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);if(A._GetAutoObject(
A.Device.Helper).W.IsWatch)A._GetAutoObject(A.Device.Device).AW(19,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Na]);else A._GetAutoObject(
A.Device.Device).AW(20,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),2000,[this,this.Na]);},QF:function(Ek){switch(Ek){case 4:this.Bzk();break;case
128:A._GetAutoObject(C.A7).Cc(7);break;case 16:A._GetAutoObject(C.A7).Cc(36);break;
case 1:A._GetAutoObject(C.A7).Cc(10);break;case 2:A._GetAutoObject(C.A7).Cc(11);
break;case 8:this.Bzm();break;case 64:A._GetAutoObject(C.A7).Cc(29);break;case 32:
A._GetAutoObject(C.A7).Cc(48);break;case 256:A._GetAutoObject(C.A7).Cc(21);break;
case 512:A._GetAutoObject(C.A7).Cc(30);break;case 1024:this.BBk();break;case 262144:
this.BDH();break;case 2048:this.Adn();break;case 4096:this.BdN(false);break;case
8192:this.Bzl();break;case 16384:this.BBj();break;case 32768:this.BzL();break;case
524288:this.BzM();break;case 65536:this.Bz$();break;case 131072:this.BC6();break;
case 0:break;default:throw new Error(AZt);}},BdX:function(Ek,ByR){var ES=A._NewObject(
C.WE,0);ES.Acj(false);ES.Af(true);ES.AQ=ByR;ES.BmZ(Ek);switch(Ek){case 1:{ES.T(A.
aaR(A.acf.Aoc));ES.DD(A.aaL(A.ach.AMl));}break;case 2:{ES.T(A.aaR(A.acf.A$8));ES.
DD(A.aaL(A.ach.AMm));}break;case 4:{ES.T(A.aaR(A.acf.Alarm));ES.DD(A.aaL(A.ach.AMn
));ES.AF5(true);}break;case 8:{ES.T(A.aaR(A.acf.Asv));ES.DD(A.aaL(A.ach.AMo));ES.
AF5(true);}break;case 16:{ES.T(A.aaR(A.acf.AMW));ES.DD(A.aaL(A.ach.AMp));}break;
case 32:{ES.T(A.aaR(A.acf.AnimalLoss));ES.DD(A.aaL(A.ach.AMq));}break;case 64:{ES.
T(A.aaR(A.acf.Unregister));ES.DD(A.aaL(A.ach.AMr));}break;case 128:{ES.T(A.aaR(A.
acf.Edit));ES.DD(A.aaL(A.ach.AMs));}break;case 256:{ES.T(A.aaR(A.acf.Weighing));
ES.DD(A._GetAutoObject(A.acj.DV).BAT());}break;case 512:{ES.T(A.aaR(A.acf.ASN));
ES.DD(A.aaL(A.ach.AMd));}break;case 1024:{ES.T(A.aaR(A.acf.LinkTransponder));ES.
DD(A.aaL(A.ach.AMe));}break;case 262144:{ES.T(A.aaR(A.acf.UnlinkTransponder));ES.
DD(A.aaL(A.ach.AMk));}break;case 2048:{ES.T(A.aaR(A.acf.TM));ES.DD(A.aaL(A.ach.AMf
));}break;case 4096:{ES.T(A.aaR(A.acf.Calving));ES.DD(A.aaL(A.ach.AMg));}break;case
8192:{ES.T(A.aaR(A.acf.DryOff));ES.DD(A.aaL(A.ach.AMh));ES.AF5(true);}break;case
16384:{ES.T(A.aaR(A.acf.BjG));ES.DD(A.aaL(A.ach.AMi));}break;case 131072:{ES.T(A.
aaR(A.acf.BpV));ES.DD(A.aaL(A.ach.AMj));}break;default:A.ab5("%s",(AZu+Ek.toFixed(
))+AZv);}return ES;},BAm:function(){this.Apr=this.Apr+1;if(this.Apr>=this.AutoActions.
Nn())this.EZ(0);else this.EZ(2);},BCU:function(){this.Apr=-1;},AAr:function(){return(
this.Apr>-1)&&!this.BBd();},BBd:function(){return this.Apr>=this.AutoActions.Nn(
);},EZ:function(E){if(this.EH===E)return;this.EH=E;switch(E){case 1:this.BAm();break;
case 2:{var Tv=this.AutoActions.OV(this.Apr);if(this.A5M(A._GetAutoObject(A.Device.
Helper).W,Tv))this.QF(Tv);else A._GetAutoObject(A.Device.Device).AW(64,true,(this.
ActionToString.LI(Tv)+Att)+this.AnimalTypeToString.LI(A._GetAutoObject(A.Device.
Helper).W.AnimalType),0,[this,this.Na]);}break;case 0:this.BCU();break;default:throw new
Error(AyQ);}A.abo([this,this.SW,this.EZ],0);},Na:function(G){var As=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!As)return;if((As.Id===63)&&(As.PopupState===7))this.
BdN(true);if((As.Id===32)&&(As.PopupState===7))A._GetAutoObject(C.A7).Cc(45);if((((
As.PopupState===4)||(As.PopupState===3))||(As.PopupState===8))&&this.AAr())this.
EZ(1);},BdP:function(){return!!A._GetAutoObject(A.Device.Helper).W&&(A._GetAutoObject(
A.Device.Device).Am.L8(0,A._GetAutoObject(A.Device.Helper).W.Id)>=0);},BBk:function(
){if(!A._GetAutoObject(A.Device.Helper).W.TransponderId)A._GetAutoObject(C.A7).Cc(
45);else A._GetAutoObject(A.Device.Device).AW(32,true,A.jV,0,[this,this.Na]);},Adn:
function(){this.EZ(1);},BCS:function(){var OA=A._GetAutoObject(A.Device.Helper).
W.IsAlarm;if(OA&&(!!A._GetAutoObject(A.Device.Helper).W.WorstAssessment&&(A._GetAutoObject(
A.Device.Helper).W.WorstAssessment!==5))){if(A._GetAutoObject(A.Device.Device).Bt.
Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(A.Device.Device
).Bt.HN().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();
B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.
Helper).AxS(B3,5);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}A._GetAutoObject(
A.Device.Helper).W.EX(A._GetAutoObject(A.Device.Helper).W.CN,A._GetAutoObject(A.
Device.Device).Am);A._GetAutoObject(A.Device.Helper).W.UG(false);if(OA)A._GetAutoObject(
A.Device.Helper).W.An8(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AW(18,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Na]);},BCT:function(){A._GetAutoObject(
A.Device.Helper).W.AG6(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AW(20,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Na]);},BdN:function(BAq){if(
!A._GetAutoObject(A.Device.Helper).W.NaisId&&(BAq===false))A._GetAutoObject(A.Device.
Device).AW(63,true,A.jV,0,[this,this.Na]);else A._GetAutoObject(C.A7).Cc(54);},Bzl:
function(){A._GetAutoObject(A.Device.Helper).W.Asb(!A._GetAutoObject(A.Device.Helper
).W.IsDry);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);if(A._GetAutoObject(A.Device.Helper).W.IsDry)A._GetAutoObject(A.Device.Device
).AW(54,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Na]);else A._GetAutoObject(A.Device.Device).AW(55,true,A._GetAutoObject(A.Device.
Helper).W.VisualId.toFixed(),2000,[this,this.Na]);},BBj:function(){if(!A._GetAutoObject(
A.Device.Helper).W.NaisId)A._GetAutoObject(C.A7).Cc(81);else A._GetAutoObject(A.
Device.Device).AW(69,true,A.jV,0,[this,this.Na]);},BzL:function(){if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){if(A._GetAutoObject(A.Device.Helper
).Akf(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)){A._GetAutoObject(A.Device.
Helper).W.Afj(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);A._GetAutoObject(A.Device.Device).AW(65,true,A.jV,2000,[this,this.Na
]);}else{A._GetAutoObject(A.Device.Helper).W.O4(false);A._GetAutoObject(A.Device.
Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(A.Device.Device
).AW(60,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Na]);}}},Bz$:function(){A._GetAutoObject(A.Device.Helper).W.Afj(false);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){if(A._GetAutoObject(A.Device.Helper
).Akf(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)){A._GetAutoObject(A.Device.
Helper).W.Afj(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);A._GetAutoObject(A.Device.Device).AW(65,true,A.jV,2000,[this,this.Na
]);}else if(!A._GetAutoObject(A.Device.Helper).W.NaisIdMother)A._GetAutoObject(A.
Device.Device).AW(104,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),2000,[this,this.Na]);else A._GetAutoObject(A.Device.Device).AW(61,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Na]);}},A5M:function(C1,Ek
){var QP=false;switch(Ek){case 32768:QP=C1.IsRegistrationNoticePending&&!!C1.NaisIdMother;
break;case 524288:QP=C1.IsRegistrationNoticePending&&!C1.NaisIdMother;break;case
4096:case 8192:switch(C1.AnimalType){case 1:QP=true;break;default:;}break;case 512:
switch(C1.AnimalType){case 0:QP=true;break;default:;}break;case 0:break;case 4:case
32:case 2048:case 65536:case 128:case 16:case 16384:case 1024:case 262144:case 2:
case 1:case 8:case 64:case 256:case 131072:QP=true;break;default:A.ab5("%s",AZw+
Ek.toFixed());}return QP;},BC6:function(){if(!A._GetAutoObject(A.Device.Helper).
W.NaisId)A._GetAutoObject(C.A7).Cc(80);else A._GetAutoObject(A.Device.Device).AW(
69,true,A.jV,0,[this,this.Na]);},BDH:function(){if(!A._GetAutoObject(A.Device.Helper
).W.TransponderId)A._GetAutoObject(A.Device.Device).AW(85,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),0,[this,this.Na]);else{A._GetAutoObject(A.
Device.Helper).W.Nz(0);A._GetAutoObject(A.Device.Helper).W.S1(A._GetAutoObject(A.
Device.Helper).A54(A._GetAutoObject(A.Device.Device).Aoh,A._GetAutoObject(A.Device.
Helper).W));A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);A._GetAutoObject(A.Device.Device).AW(86,true,A._GetAutoObject(A.Device.Helper
).W.VisualId.toFixed(),2000,[this,this.Na]);}},BzM:function(){if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){A._GetAutoObject(A.Device.Helper
).W.O4(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);A._GetAutoObject(A.Device.Device).AW(98,true,A._GetAutoObject(A.Device.Helper
).W.VisualId.toFixed(),2000,[this,this.Na]);}},SW:function(){return this.EH;},_Init:
function(aArg){A.Device.ActionToString._Init.call(this.ActionToString={I:this},0
);A.Device.AnimalTypeToString._Init.call(this.AnimalTypeToString={I:this},0);this.
__proto__=C.A5P;this.AutoActions=A._GetAutoObject(C.AutoActions);A.h7++;},_Done:
function(){this.__proto__=null;this.ActionToString._Done();this.AnimalTypeToString.
_Done();A.h7--;},_ReInit:function(){this.ActionToString._ReInit();this.AnimalTypeToString.
_ReInit();},_Mark:function(D){var B;if((B=this.AutoActions)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ActionToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AnimalTypeToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B.
_Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::ActionsHelperClass"
};C.AMx={Se:null,AqA:null,EZ:function(E){if(this.EH===E)return;C.Mx.EZ.call(this
,E);switch(E){case 1:this.Du(C.Arg);break;case 5:case 6:this.Du(C.IU);break;case
3:case 4:case 2:case 0:break;default:throw new Error(AyQ);}},A4a:function(G){A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(2);},_Init:function(aArg){C.Mx._Init.call(this
,aArg);C.CG._Init.call(this.Se={I:this},0);C.AMy._Init.call(this.AqA={I:this},0);
this.__proto__=C.AMx;this.A_D(true);this.Se.H(AZx);this.Se.R(A.aaR(A.acf.TM));this.
Se.L(A.jb.Text);this.AqA.H(AZy);this.J(this.Se,0);this.J(this.AqA,0);this.N.Cu(A.
aaL(A.ach.AeT));this.Se.S(A.aaL(A.fl.Ag));this.Se.AZ(A.aaL(A.fl.HM));this.Se.Co(
A.aaL(A.fl.Bh));},_Done:function(){this.__proto__=C.Mx;this.Se._Done();this.AqA.
_Done();C.Mx._Done.call(this);},_ReInit:function(){C.Mx._ReInit.call(this);this.
Se._ReInit();this.AqA._ReInit();this.Se.R(A.aaR(A.acf.TM));this.Se.S(A.aaL(A.fl.
Ag));this.Se.AZ(A.aaL(A.fl.HM));this.Se.Co(A.aaL(A.fl.Bh));},_Mark:function(D){var
B;C.Mx._Mark.call(this,D);if((B=this.Se)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AqA)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionChainScanScreen"
};C.ManualActionScanScreen={Ig:null,Ka:null,A4a:function(G){if(this.Ig.ML(2048))
A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(8);else A._GetAutoObject(A.Device.
Device).UpdateOverlayMenu(3);},_Init:function(aArg){C.Mx._Init.call(this,aArg);A.
acg.Text._Init.call(this.Ka={I:this},0);this.__proto__=C.ManualActionScanScreen;
this.Ka.H(AZz);this.Ka.LB(true);this.Ka.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+
CK)+A.aaR(A.acf.ACb));this.Ka.L(A.jb.Text);this.J(this.Ka,0);this.N.Cu(A.aaL(A.ach.
AeT));this.Ka.S(A.aaL(A.fl.Ag));this.Ig=A._GetAutoObject(C.PC);},_Done:function(
){this.__proto__=C.Mx;this.Ka._Done();C.Mx._Done.call(this);},_ReInit:function(){
C.Mx._ReInit.call(this);this.Ka._ReInit();this.Ka.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.
Colon))+CK)+A.aaR(A.acf.ACb));this.Ka.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.Mx._Mark.call(this,D);if((B=this.Ig)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Ka)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ManualActionScanScreen"
};C.AMy={Z:null,Init:function(aArg){var B;A.zV([this,this.ABV],A._GetAutoObject(
C.AutoActions),0);A.zV([this,this.AuU],A._GetAutoObject(A.Device.Helper).W,0);A.
pe([this,this.ABV],this);A.pe([this,this.AuU],this);this.H(A.abK(this.M,AZA));this.
Z.H(A.abK(this.Z.M,A.abe([(B=this.M)[2]-B[0],B[3]-B[1]],AZB)));},BdC:function(G){
var B;var AlP=0;var AzT=0;var BdT;var X=this.Z.Ai;var Cz=null;BdT=((((B=this.M)[
2]-B[0])-(A._GetAutoObject(C.AutoActions).Nn()*58))/2)|0;while(!!X&&!((X.U&0x200
)===0x200)){Cz=(C.WE.isPrototypeOf(X)?X:null);if(((X.U&0x400)===0x400)&&!!Cz){Cz.
H(A.abK(Cz.M,AZC));Cz.H(A.abM(Cz.M,(AzT*58)+BdT));Cz.H(A.abO(Cz.M,AlP*58));if(AzT>=
3){AlP=AlP+1;AzT=0;}else AzT=AzT+1;}X=X.Ai;}this.Bb(null);},A2A:function(Ek){var
ES=A._GetAutoObject(C.DR).BdX(Ek,null);this.J(ES,0);this.BdC(this);},Apg:function(
){var B;var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var Ad1=X;X=X.Ai;if(((
Ad1.U&0x400)===0x400))this.HS(Ad1);}},ABV:function(G){this.Apg();var O;var CB=A.
_GetAutoObject(C.AutoActions).Nn();for(O=0;O<CB;O=O+1){var Tv=A._GetAutoObject(C.
AutoActions).OV(O);this.A2A(Tv);}A.pe([this,this.BdC],this);A.pe([this,this.AuU]
,this);A.pe([this,this.BDR],this);},AuU:function(G){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WE.isPrototypeOf(
X)?X:null);Aa.AF5(false);}X=X.Ai;}},BDR:function(G){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WE.isPrototypeOf(
X)?X:null);var BzB=A._GetAutoObject(C.AutoActions).Nn();if(!!Aa){var O;Aa.A_z(false
);for(O=0;O<BzB;O=O+1)if(Aa.Action===A._GetAutoObject(C.AutoActions).OV(O)){Aa.A_z(
true);Aa.Bn5(AZD+(O+1).toFixed());}}}X=X.Ai;}},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);this.__proto__=C.AMy;this.
Z.J5(0);this.J(this.Z,0);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.
P;this.Z._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Z._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D
);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionChainScreenGrid"
};C.DR={_Init:function(){C.A5P._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AQb={Lu:null,Uk:null,Init:function(aArg){
this.Lu.R(A._GetAutoObject(A.acj.Temperature).Al0());},_Init:function(aArg){C.Df.
_Init.call(this,aArg);A.acg.Text._Init.call(this.Lu={I:this},0);C.CG._Init.call(
this.Uk={I:this},0);this.__proto__=C.AQb;this.Lu.H(AZE);this.Lu.A6(0x12);this.Lu.
L(A.jb.Text);this.Uk.H(AoI);this.Uk.R((A.aaR(A.acf.AhA)+AIO)+A.aaR(A.acf.Kt));this.
Uk.A6(0x12);this.Uk.L(A.jb.Text);this.J(this.Lu,0);this.J(this.Uk,0);this.Lu.S(A.
aaL(A.fl.Ag));this.Uk.S(A.aaL(A.fl.Ak));this.Uk.AZ(A.aaL(A.fl.Bh));this.Init(aArg
);},_Done:function(){this.__proto__=C.Df;this.Lu._Done();this.Uk._Done();C.Df._Done.
call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Lu._ReInit();this.Uk.
_ReInit();this.Uk.R((A.aaR(A.acf.AhA)+AIO)+A.aaR(A.acf.Kt));this.Lu.S(A.aaL(A.fl.
Ag));this.Uk.S(A.aaL(A.fl.Ak));this.Uk.AZ(A.aaL(A.fl.Bh));},_Mark:function(D){var
B;C.Df._Mark.call(this,D);if((B=this.Lu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Uk)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdTemperatures"
};C.ADU={JF:null,D1:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text.
_Init.call(this.JF={I:this},0);A.acg.Text._Init.call(this.D1={I:this},0);this.__proto__=
C.ADU;this.JF.H(AZF);this.JF.LB(true);this.JF.A6(0x14);this.JF.R(A.aaR(A.acf.Ah4
)+AIP);this.JF.L(A.jb.Text);this.D1.H(AoI);this.D1.LB(true);this.D1.R(A.aaR(A.acf.
AGB));this.D1.L(A.jb.Text);this.J(this.JF,0);this.J(this.D1,0);this.JF.S(A.aaL(A.
fl.Ak));this.D1.S(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=C.Df;this.JF.
_Done();this.D1._Done();C.Df._Done.call(this);},_ReInit:function(){C.Df._ReInit.
call(this);this.JF._ReInit();this.D1._ReInit();this.JF.R(A.aaR(A.acf.Ah4)+AIP);this.
D1.R(A.aaR(A.acf.AGB));this.JF.S(A.aaL(A.fl.Ak));this.D1.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.Df._Mark.call(this,D);if((B=this.JF)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdRatings"
};C.Ua={Ji:null,_Init:function(aArg){C.Df._Init.call(this,aArg);C.CG._Init.call(
this.Ji={I:this},0);this.__proto__=C.Ua;this.Ji.H(AIQ);this.Ji.R((((A.aaR(A.acf.
R6)+Ac_)+AIR)+A.aaR(A.acf.Bbc))+Po);this.Ji.A6(0x12);this.Ji.L(A.jb.Text);this.J(
this.Ji,0);this.Ji.S(A.aaL(A.fl.Ag));this.Ji.AZ(A.aaL(A.fl.Ak));this.Ji.Co(A.aaL(
A.fl.Bh));},_Done:function(){this.__proto__=C.Df;this.Ji._Done();C.Df._Done.call(
this);},_ReInit:function(){C.Df._ReInit.call(this);this.Ji._ReInit();this.Ji.R((((
A.aaR(A.acf.R6)+Ac_)+AIR)+A.aaR(A.acf.Bbc))+Po);this.Ji.S(A.aaL(A.fl.Ag));this.Ji.
AZ(A.aaL(A.fl.Ak));this.Ji.Co(A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.Df._Mark.
call(this,D);if((B=this.Ji)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdAnimalInfos"
};C.AQd={Lv:null,KB:null,CS:function(){this.Bao();},Init:function(aArg){this.Bao(
);},Bao:function(){this.Lv.R(A._GetAutoObject(A.acj.DV).Agj());this.KB.R(A._GetAutoObject(
A.acj.DV).AaN());},_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text._Init.
call(this.Lv={I:this},0);C.CG._Init.call(this.KB={I:this},0);this.__proto__=C.AQd;
this.Lv.H(AZG);this.Lv.A6(0x12);this.Lv.L(A.jb.Text);this.KB.H(AoI);this.KB.L(A.
jb.Text);this.J(this.Lv,0);this.J(this.KB,0);this.Lv.S(A.aaL(A.fl.Ag));this.KB.S(
A.aaL(A.fl.Ag));this.KB.AZ(A.aaL(A.fl.Ak));this.KB.Co(A.aaL(A.fl.Bh));this.Init(
aArg);},_Done:function(){this.__proto__=C.Df;this.Lv._Done();this.KB._Done();C.Df.
_Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Lv._ReInit();
this.KB._ReInit();this.Lv.S(A.aaL(A.fl.Ag));this.KB.S(A.aaL(A.fl.Ag));this.KB.AZ(
A.aaL(A.fl.Ak));this.KB.Co(A.aaL(A.fl.Bh));this.CS();},_Mark:function(D){var B;C.
Df._Mark.call(this,D);if((B=this.Lv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KB
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdWeights"};C.
ANM={MB:null,Hs:null,If:null,AP:null,A$:null,F_:0,AaT:0,Ih:0,AiY:false,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.
Background.M,((aSize[0]*65)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|
0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Hs.H([this.V.M[2],0
,((aSize[0]*65)/100)|0,aSize[1]]);this.A$.H([this.Hs.M[2]-1,0,this.Hs.M[2]+1,aSize[
1]]);this.MB.H([this.Background.M[2],0,aSize[0],aSize[1]]);this.If.H(this.MB.M);
},Aj:function(Ae){C.Ba.Aj.call(this,Ae);if(this.AiY){this.If.R(RE);this.If.L(A.jb.
Text);this.MB.L(this.Background.AR);}else{this.If.R(A._GetAutoObject(A.Device.Converter
).Tm(this.F_,2,true));this.If.L(A._GetAutoObject(A.acj.DV).AAg(this.F_,this.Ih));
this.MB.L(A._GetAutoObject(A.acj.DV).AAe(this.F_,this.Ih));}if(this.AaT>0)this.Hs.
R(A._GetAutoObject(A.Device.Converter).Alj(this.AaT));else this.Hs.R(RE);this.Hs.
L(this.V.AR);},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Mv=
this.AY.CH(Ad,1);var AuP=this.AY.Hx(Ad,24);var AKI=this.AY.CH(Ad,23);var AuQ=this.
AY.Hx(Ad,19);this.AaT=this.AY.CH(Ad,18);if((AuP>0)&&(AuP!==AuQ)){var LT=A._GetAutoObject(
A.Device.Helper).Mn(AuP,AuQ);if(!!LT){this.AiY=false;this.F_=A._GetAutoObject(A.
acj.DV).AlO(LT,AKI,this.AaT);}else{this.AiY=true;this.F_=0;}}else{this.AiY=true;
this.F_=0;}this.T(Mv.toFixed());this.Ih=this.AY.Am_(Ad,14);this.An();}},_Init:function(
aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.MB={I:this},0);A.acg.Text.
_Init.call(this.Hs={I:this},0);A.acg.Text._Init.call(this.If={I:this},0);A.acg.AL.
_Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=
C.ANM;this.V.H(Pm);this.MB.H(Atv);this.Hs.H(AIL);this.Hs.A6(0x12);this.Hs.R(RD);
this.Hs.L(A.jb.Text);this.If.H(AIM);this.If.R(RD);this.If.L(A.jb.Text);this.AP.H(
AoG);this.AP.L(A.jb.Bc);this.A$.H(AoH);this.A$.L(A.jb.Bc);this.J(this.MB,0);this.
J(this.Hs,0);this.J(this.If,0);this.J(this.AP,0);this.J(this.A$,0);this.Hs.S(A.aaL(
A.fl.Ag));this.If.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.MB._Done();this.Hs._Done();this.If._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.MB._ReInit(
);this.Hs._ReInit();this.If._ReInit();this.AP._ReInit();this.A$._ReInit();this.Hs.
S(A.aaL(A.fl.Ag));this.If.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.MB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hs)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.If)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::CalfListWeightItem"};C.Ni={Mz:null,AP:null,A$:null,GC:null,XF:0,Init:
function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Mz.H([0,0,((aSize[
0]*30)/100)|0,aSize[1]]);this.V.H(this.Mz.M);this.Background.H([].concat(this.Mz.
M[2],this.Background.M.slice(1,4)));this.Background.H(A.abN(this.Background.M,aSize[
0]));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.GC.H([this.V.M[2],
0,this.V.M[2]+(((aSize[0]*30)/100)|0),aSize[1]]);this.A$.H([this.GC.M[2]-1,0,this.
GC.M[2]+1,aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.GC.L(this.V.AR
);if(!!this.XF&&(this.XF!==5)){this.Mz.L(A._GetAutoObject(A.acj.Assessment).QH(this.
XF));this.V.L(A._GetAutoObject(A.acj.Assessment).XO(this.XF));}else this.Mz.L(this.
Background.AR);},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var
Mv=this.AY.CH(Ad,1);var L5=this.AY.Je(Ad,13);var AlV=this.AY.Je(Ad,17);var Al4=this.
AY.H7(Ad,11);var AzA=this.AY.Hx(Ad,4);var Af8=A._GetAutoObject(A.Device.Helper).
Mn(AzA,A._GetAutoObject(A.Device.Helper).Dt());this.XF=A._GetAutoObject(A.Device.
Helper).AMT(L5,Al4,AlV);this.T(Mv.toFixed());if(Af8<100)this.GC.R((Af8.toFixed()+
CK)+A.aaR(A.acf.AMw));else this.GC.R(A._GetAutoObject(A.acj.KX).ADn(AzA,A._GetAutoObject(
A.Device.Helper).Dt(),AIS));this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.Mz={I:this},0);A.acg.AL._Init.call(this.AP={I:this
},0);A.acg.AL._Init.call(this.A$={I:this},0);A.acg.Text._Init.call(this.GC={I:this
},0);this.__proto__=C.Ni;this.Mz.H(Atv);this.Background.H(AZH);this.V.H(Pm);this.
AP.H(AoG);this.AP.L(A.jb.Bc);this.A$.H(AoH);this.A$.L(A.jb.Bc);this.GC.H(AyR);this.
J(this.Mz,-3);this.J(this.AP,0);this.J(this.A$,0);this.J(this.GC,0);this.GC.S(A.
aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.Mz._Done(
);this.AP._Done();this.A$._Done();this.GC._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.Mz._ReInit();this.AP._ReInit();this.A$._ReInit(
);this.GC._ReInit();this.GC.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.Mz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GC
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListAnimalInfosItem"
};C.ANK={AjL:null,Op:null,AP:null,A$:null,JA:null,AK0:0,A3B:0,Init:function(aArg
){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.
M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-
1,0,this.V.M[2]+1,aSize[1]]);this.Op.H([this.V.M[2],0,((aSize[0]*65)/100)|0,aSize[
1]]);this.AjL.H(this.Op.M);this.A$.H([this.Op.M[2]-1,0,this.Op.M[2]+1,aSize[1]]);
this.JA.H([this.Op.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this
,Ae);this.JA.Dh(this.V.AR);if(this.AK0>0){this.AjL.L(A._GetAutoObject(A.acj.Assessment
).QH(this.A3B));this.Op.L(A._GetAutoObject(A.acj.Assessment).XO(this.A3B));}else{
this.AjL.L(this.Background.AR);this.Op.L(this.V.AR);}},Ci:function(Ad){if(!this.
AY)return;this.Hu=Ad;if(!!this.AY){var IJ=this.AY.CH(Ad,0);var Mv=this.AY.CH(Ad,
1);this.AK0=this.AY.CH(Ad,5);this.A3B=this.AY.Je(Ad,17);this.T(Mv.toFixed());if(
this.AK0>0)this.Op.R(A._GetAutoObject(A.Device.Converter).Alc(this.AK0));else this.
Op.R(RE);var XE=A._GetAutoObject(A.Device.Helper).Z7(6);A._GetAutoObject(A.Device.
Device).S8(Ad);var A1J=A._GetAutoObject(A.Device.Helper).Bj7(A._GetAutoObject(A.
Device.Device).Bt,9,IJ,XE,0);this.JA.A_S(A1J.Get(3));this.JA.A_U(A1J.Get(2));this.
JA.A_T(A1J.Get(1));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AjL={I:this},0);A.acg.Text._Init.call(this.Op={I:this},
0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},
0);C.JA._Init.call(this.JA={I:this},0);this.__proto__=C.ANK;this.Op.A6(0x12);this.
Op.R(RD);this.Op.L(A.jb.Text);this.AP.H(AoG);this.AP.L(A.jb.Bc);this.A$.H(AoH);this.
A$.L(A.jb.Bc);this.JA.H(AZI);this.J(this.AjL,0);this.J(this.Op,0);this.J(this.AP
,0);this.J(this.A$,0);this.J(this.JA,0);this.Op.S(A.aaL(A.fl.Ag));this.Init(aArg
);},_Done:function(){this.__proto__=C.Ba;this.AjL._Done();this.Op._Done();this.AP.
_Done();this.A$._Done();this.JA._Done();C.Ba._Done.call(this);},_ReInit:function(
){C.Ba._ReInit.call(this);this.AjL._ReInit();this.Op._ReInit();this.AP._ReInit();
this.A$._ReInit();this.JA._ReInit();this.Op.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.Ba._Mark.call(this,D);if((B=this.AjL)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Op)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JA)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListTemperatureItem"};C.JA={AfH:null,
ColoredCounterAttrSet:null,ACQ:0,ACR:0,ACP:0,K3:0,Aj:function(Ae){var B;A.Core.P.
Aj.call(this,Ae);var AKT;var AMc;var ALo;var Ama=0;if(this.ACP>0){AKT=this.ACP.toFixed(
);Ama+=AKT.length;}else{AKT=AZJ;Ama++;}if(this.ACR>0){AMc=this.ACR.toFixed();Ama+=
AMc.length;}else{AMc=AyS;Ama++;}if(this.ACQ>0){ALo=this.ACQ.toFixed();Ama+=ALo.length;
}else{ALo=AIG;Ama++;}if(Ama<=4)this.ColoredCounterAttrSet.AhG(A.aaL(A.fl.Ag));else
if(Ama<=5)this.ColoredCounterAttrSet.AhG(A.aaL(A.fl.Ak));else this.ColoredCounterAttrSet.
AhG(A.aaL(A.fl.Bh));this.AfH.R(((((AZK+AKT)+AZL)+AMc)+AZM)+ALo);},A_T:function(E
){if(this.ACQ===E)return;this.ACQ=E;this.An();},A_U:function(E){if(this.ACR===E)
return;this.ACR=E;this.An();},A_S:function(E){if(this.ACP===E)return;this.ACP=E;
this.An();},Dh:function(E){if(this.K3===E)return;this.K3=E;this.ColoredCounterAttrSet.
AhD(E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Ava._Init.call(
this.AfH={I:this},0);A.Graphics.AttrSet._Init.call(this.ColoredCounterAttrSet={I:
this},0);this.__proto__=C.JA;this.H(AIT);this.AfH.A1(0x3F);this.AfH.H(AIT);this.
AfH.R(RD);this.ColoredCounterAttrSet.Bna(A.jb.E5);this.ColoredCounterAttrSet.A_I(
A.jb.Ib);this.ColoredCounterAttrSet.A_H(A.jb.Gn);this.ColoredCounterAttrSet.AhD(
A.jb.Text);this.K3=A.jb.Text;this.J(this.AfH,0);this.AfH.A_C(this.ColoredCounterAttrSet
);this.ColoredCounterAttrSet.AhG(A.aaL(A.fl.Ag));this.ColoredCounterAttrSet.A_E(
null);},_Done:function(){this.__proto__=A.Core.P;this.AfH._Done();this.ColoredCounterAttrSet.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.AfH._ReInit();this.ColoredCounterAttrSet._ReInit();this.ColoredCounterAttrSet.
AhG(A.aaL(A.fl.Ag));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AfH)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ColoredCounterAttrSet)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::ColoredCounter"};C.ANJ={At0:null
,Acw:null,Acx:null,Acy:null,JA:null,AP:null,A$:null,Ec:null,LE:null,AcT:null,K4:
null,K5:null,AJ4:0,AJ3:0,AJ2:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(
this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[
1]]);this.Acw.H([this.V.M[2],0,((aSize[0]*42)/100)|0,aSize[1]]);this.AcT.H(this.
Acw.M);this.A$.H([this.Acw.M[2]-1,0,this.Acw.M[2]+1,aSize[1]]);this.Acx.H([this.
Acw.M[2],0,((aSize[0]*54)/100)|0,aSize[1]]);this.K4.H(this.Acx.M);this.Ec.H([this.
Acx.M[2]-1,0,this.Acx.M[2]+1,aSize[1]]);this.Acy.H([this.Acx.M[2],0,((aSize[0]*65
)/100)|0,aSize[1]]);this.K5.H(this.Acy.M);this.LE.H([this.Acy.M[2]-1,0,this.Acy.
M[2]+1,aSize[1]]);this.JA.H([this.Acy.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae
){C.Ba.Aj.call(this,Ae);this.JA.Dh(this.V.AR);this.Acw.L(A._GetAutoObject(A.acj.
Assessment).QH(this.AJ2));this.Acx.L(A._GetAutoObject(A.acj.Assessment).QH(this.
AJ3));this.Acy.L(A._GetAutoObject(A.acj.Assessment).QH(this.AJ4));this.AcT.L(A._GetAutoObject(
A.acj.Assessment).XO(this.AJ2));this.K4.L(A._GetAutoObject(A.acj.Assessment).XO(
this.AJ3));this.K5.L(A._GetAutoObject(A.acj.Assessment).XO(this.AJ4));this.AcT.Y(
!this.AJ2);this.K4.Y(!this.AJ3);this.K5.Y(!this.AJ4);this.JA.A_S(this.At0.Get(3)
);this.JA.A_U(this.At0.Get(2));this.JA.A_T(this.At0.Get(1));},Ci:function(Ad){if(
!this.AY)return;this.Hu=Ad;if(!!this.AY){var IJ=this.AY.CH(Ad,0);var Mv=this.AY.
CH(Ad,1);this.T(Mv.toFixed());A._GetAutoObject(A.Device.Device).S8(Ad);this.AJ2=
A._GetAutoObject(A.Device.Helper).A3b(A._GetAutoObject(A.Device.Device).Bt,IJ,0);
this.AJ3=A._GetAutoObject(A.Device.Helper).A3b(A._GetAutoObject(A.Device.Device).
Bt,IJ,-1);this.AJ4=A._GetAutoObject(A.Device.Helper).A3b(A._GetAutoObject(A.Device.
Device).Bt,IJ,-2);this.At0=A._GetAutoObject(A.Device.Helper).A7F(A._GetAutoObject(
A.Device.Device).Bt,IJ,0,0);this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.Acw={I:this},0);A.acg.AL._Init.call(this.Acx={I:
this},0);A.acg.AL._Init.call(this.Acy={I:this},0);C.JA._Init.call(this.JA={I:this
},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this
},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.AL._Init.call(this.LE={I:this
},0);A.acg.Text._Init.call(this.AcT={I:this},0);A.acg.Text._Init.call(this.K4={I:
this},0);A.acg.Text._Init.call(this.K5={I:this},0);this.__proto__=C.ANJ;this.AP.
L(A.jb.Bc);this.A$.L(A.jb.Bc);this.Ec.L(A.jb.Bc);this.LE.L(A.jb.Bc);this.AcT.R(AoJ
);this.K4.R(AoJ);this.K5.R(AoJ);this.J(this.Acw,0);this.J(this.Acx,0);this.J(this.
Acy,0);this.J(this.JA,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.
J(this.LE,0);this.J(this.AcT,0);this.J(this.K4,0);this.J(this.K5,0);this.AcT.S(A.
aaL(A.fl.Ag));this.K4.S(A.aaL(A.fl.Ag));this.K5.S(A.aaL(A.fl.Ag));this.At0=A._NewObject(
A.Device.Int32ArrayWrapper,0);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.Acw._Done();this.Acx._Done();this.Acy._Done();this.JA._Done();this.AP.
_Done();this.A$._Done();this.Ec._Done();this.LE._Done();this.AcT._Done();this.K4.
_Done();this.K5._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.
call(this);this.Acw._ReInit();this.Acx._ReInit();this.Acy._ReInit();this.JA._ReInit(
);this.AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.LE._ReInit();this.AcT.
_ReInit();this.K4._ReInit();this.K5._ReInit();this.AcT.S(A.aaL(A.fl.Ag));this.K4.
S(A.aaL(A.fl.Ag));this.K5.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.At0)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Acw).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Acx)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Acy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JA)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LE)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AcT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K4
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K5)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::CalfListRatingItem"};C.Anb={H$:null,XR:false,Bl:function(aSize){var
B;this.H$.H([(aSize[0]-((B=this.H$.M)[2]-B[0]))-10,0,aSize[0]-10,40]);this.V.H([
10,0,this.H$.M[0]-10,40]);C.TX.Bl.call(this,aSize);},Aj:function(Ae){C.TX.Aj.call(
this,Ae);if(this.XR)this.H$.Cx(1);else this.H$.Cx(0);},Kk:function(G){if(this.XR
)C.TX.Kk.call(this,G);},Kf:function(G){if(this.XR)C.TX.Kf.call(this,G);},TH:function(
AI){C.TX.TH.call(this,AI);if(!!AI){this.H(A.abI(this.M,80));this.XR=true;this.ZN(
true);}else{this.H(A.abI(this.M,40));this.XR=false;this.ZN(false);}},_Init:function(
aArg){C.TX._Init.call(this,aArg);A.acg.Ap._Init.call(this.H$={I:this},0);this.__proto__=
C.Anb;this.V.A6(0x11);this.H$.H(AIe);this.H$.Cx(0);this.J(this.H$,0);this.V.Co(A.
aaL(A.fl.Bh));this.H$.Ax(A.aaL(A.ach.Aq7));},_Done:function(){this.__proto__=C.TX;
this.H$._Done();C.TX._Done.call(this);},_ReInit:function(){C.TX._ReInit.call(this
);this.H$._ReInit();this.V.Co(A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.TX._Mark.
call(this,D);if((B=this.H$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::GroupFilterItem"
};C.AGA={_Init:function(aArg){C.AxI._Init.call(this,aArg);this.__proto__=C.AGA;}
,_className:"Application::OptionsOverlaySeparator"};C.AkS={DM:A.jV,Bw:true,_Init:
function(aArg){C.AxI._Init.call(this,aArg);this.__proto__=C.AkS;},_className:"Application::OptionsOverlayNode"
};C.ZP={AQ:null,_Init:function(aArg){C.AkS._Init.call(this,aArg);this.__proto__=
C.ZP;},_Mark:function(D){var B;C.AkS._Mark.call(this,D);if((B=this.AQ)&&((B=B[0]
)._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayActivabaleNode"
};C.AOf={Aj:function(Ae){C.Pa.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(
this.Hn){FX=A.jb.Text;G1=A.jb.Bm;}this.Background.L(FX);this.V.L(G1);},_Init:function(
aArg){C.Pa._Init.call(this,aArg);this.__proto__=C.AOf;},_className:"Application::DarkThemeTextItem"
};C.Pa={Background:null,BY:null,V:null,AqN:0,Hn:false,Init:function(aArg){},Bl:function(
aSize){C.Hk.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize)
);this.BY.H(A.abK(this.BY.M,aSize));this.V.H(A.abK(this.V.M,aSize));},Aj:function(
Ae){C.Hk.Aj.call(this,Ae);this.BY.L(this.AqN);},T:function(E){if(this.DM===E)return;
this.DM=E;this.V.R(E);},Bi:function(E){if(this.Hn===E)return;this.Hn=E;this.An();
},AnL:function(E){if(this.AqN===E)return;this.AqN=E;this.An();},_Init:function(aArg
){C.Hk._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);A.acg.
BY._Init.call(this.BY={I:this},0);C.CG._Init.call(this.V={I:this},0);this.__proto__=
C.Pa;this.H(BC);this.Background.H(AIU);this.BY.H(BC);this.BY.NB(2);this.BY.L(A.jb.
Rx);this.V.H(AZN);this.AqN=A.jb.Rx;this.J(this.Background,0);this.J(this.BY,0);this.
J(this.V,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.
fl.Bh));this.Init(aArg);},_Done:function(){this.__proto__=C.Hk;this.Background._Done(
);this.BY._Done();this.V._Done();C.Hk._Done.call(this);},_ReInit:function(){C.Hk.
_ReInit.call(this);this.Background._ReInit();this.BY._ReInit();this.V._ReInit();
this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.fl.Bh));},_Mark:
function(D){var B;C.Hk._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::TextItem"};C.AQg={Eu:null,IZ:null
,_Init:function(aArg){C.EE._Init.call(this,aArg);A.acg.Text._Init.call(this.Eu={
I:this},0);A.acg.Text._Init.call(this.IZ={I:this},0);this.__proto__=C.AQg;this.H(
Or);this.Background.H(Or);this.Eu.H(AIV);this.Eu.R(A.aaR(A.acf.GS));this.Eu.A6(0x11
);this.Eu.L(A.jb.Text);this.IZ.A1(0x3F);this.IZ.H(AIW);this.IZ.Hp(5);this.IZ.A6(
0x14);this.IZ.R(A.aaR(A.acf.AHh));this.IZ.L(A.jb.Text);this.J(this.Eu,0);this.J(
this.IZ,0);this.Eu.S(A.aaL(A.fl.Ag));this.IZ.S(A.aaL(A.fl.Ag));},_Done:function(
){this.__proto__=C.EE;this.Eu._Done();this.IZ._Done();C.EE._Done.call(this);},_ReInit:
function(){C.EE._ReInit.call(this);this.Eu._ReInit();this.IZ._ReInit();this.Eu.R(
A.aaR(A.acf.GS));this.IZ.R(A.aaR(A.acf.AHh));this.Eu.S(A.aaL(A.fl.Ag));this.IZ.S(
A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.Eu).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.IZ)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineStatusSmall"};C.DT={SG:null,SI:null,AeU:null,Ahj:null,Q1:null
,K3:0,LastTemperature:0,AqT:0,AnimalType:0,IsAlarm:false,IsFever:false,IsWatch:false
,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);switch(this.AnimalType){case 1:{this.
SG.Ax(A.aaL(A.ach.AvY));this.SI.Ax(A.aaL(A.ach.AvY));}break;case 2:{this.SG.Ax(A.
aaL(A.ach.Av1));this.SI.Ax(A.aaL(A.ach.Av1));}break;default:{this.SG.Ax(A.aaL(A.
ach.AeP));this.SI.Ax(A.aaL(A.ach.AeP));}}this.SG.L(A._GetAutoObject(A.acj.Assessment
).QH(this.AqT));var Ap3;if(this.IsWatch)Ap3=A.aaL(A.ach.ARk);else if(this.IsFever
){Ap3=A.aaL(A.ach.ARj);switch(A._GetAutoObject(A.Device.Converter).Ajy(this.LastTemperature
,this.AnimalType)){case 3:this.Q1.L(A.jb.Gn);break;case 2:this.Q1.L(A.jb.Ib);break;
case 1:this.Q1.L(A.jb.E5);break;case 0:this.Q1.L(A.jb.AfL);break;default:;}}else
if(this.IsAlarm){Ap3=A.aaL(A.ach.ARi);if(!this.AqT||(this.AqT===5))this.Q1.L(A.jb.
Gn);else this.Q1.L(0xFF000000);}else Ap3=null;this.AeU.Ax(Ap3);this.Ahj.Ax(Ap3);
this.Q1.Ax(Ap3);if(A._GetAutoObject(A.acj.Assessment).QH(this.AqT)===A.jb.E5)this.
SI.L(this.K3);},EF:function(E){if(this.AnimalType===E)return;this.AnimalType=E;this.
An();},AFy:function(E){if(this.AqT===E)return;this.AqT=E;this.An();},Dh:function(
E){if(this.K3===E)return;this.K3=E;this.An();},Afk:function(E){if(this.IsWatch===
E)return;this.IsWatch=E;this.An();},UG:function(E){if(this.IsFever===E)return;this.
IsFever=E;this.An();},Afh:function(E){if(this.IsAlarm===E)return;this.IsAlarm=E;
this.An();},Afm:function(E){if(this.LastTemperature===E)return;this.LastTemperature=
E;this.An();},E9:function(){this.EF(0);this.AFy(0);this.Afh(false);this.UG(false
);this.Afk(false);this.Afm(0);this.Dh(A.jb.Text);},_Init:function(aArg){A.Core.P.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.SG={I:this},0);A.acg.Ap._Init.call(
this.SI={I:this},0);A.acg.Ap._Init.call(this.AeU={I:this},0);A.acg.Ap._Init.call(
this.Ahj={I:this},0);A.acg.Ap._Init.call(this.Q1={I:this},0);this.__proto__=C.DT;
this.H(Alv);this.SG.A1(0x3F);this.SG.H(Alv);this.SG.L(A.jb.CM);this.SG.A6(0x12);
this.SG.Cx(0);this.SI.A1(0x3F);this.SI.H(Alv);this.SI.L(0xFF000000);this.SI.A6(0x12
);this.SI.Cx(1);this.AeU.A1(0x3F);this.AeU.H(Alv);this.AeU.L(0xFF000000);this.AeU.
Cx(0);this.Ahj.A1(0x3F);this.Ahj.H(Alv);this.Ahj.Cx(1);this.Q1.A1(0x3F);this.Q1.
H(Alv);this.Q1.L(A.jb.CV);this.Q1.Cx(2);this.K3=A.jb.Text;this.J(this.SG,0);this.
J(this.SI,0);this.J(this.AeU,0);this.J(this.Ahj,0);this.J(this.Q1,0);this.SG.Ax(
A.aaL(A.ach.AeP));this.SI.Ax(A.aaL(A.ach.AeP));},_Done:function(){this.__proto__=
A.Core.P;this.SG._Done();this.SI._Done();this.AeU._Done();this.Ahj._Done();this.
Q1._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(
this);this.SG._ReInit();this.SI._ReInit();this.AeU._ReInit();this.Ahj._ReInit();
this.Q1._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.
SG)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SI)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AeU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahj)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Q1)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalHeadIcon"
};C.ANG={Ci:function(Ad){C.AjN.Ci.call(this,Ad);if(!!this.AY){var BBh=this.AY.H7(
Ad,12);var Bzt=this.AY.SB(Ad,15);this.Abz.R(A._GetAutoObject(A.Device.Helper).Mn(
Bzt,A._GetAutoObject(A.Device.Helper).Dt()).toFixed());this.SJ.Y(BBh);this.An();
}},_Init:function(aArg){C.AjN._Init.call(this,aArg);this.__proto__=C.ANG;},_className:
"Application::CalfListAlarmItem"};C.ADQ={D1:null,MK:null,_Init:function(aArg){C.
Ub._Init.call(this,aArg);A.acg.Text._Init.call(this.D1={I:this},0);A.acg.Ap._Init.
call(this.MK={I:this},0);this.__proto__=C.ADQ;this.D1.H(AoI);this.D1.LB(true);this.
D1.R(A.aaR(A.acf.A6W));this.D1.L(A.jb.Text);this.MK.H(AZO);this.MK.Jj(false);this.
MK.L(A.jb.Text);this.MK.A6(0x12);this.J(this.D1,-2);this.J(this.MK,0);this.D1.S(
A.aaL(A.fl.Ak));this.MK.Ax(A.aaL(A.ach.AEd));},_Done:function(){this.__proto__=C.
Ub;this.D1._Done();this.MK._Done();C.Ub._Done.call(this);},_ReInit:function(){C.
Ub._ReInit.call(this);this.D1._ReInit();this.MK._ReInit();this.D1.R(A.aaR(A.acf.
A6W));this.D1.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ub._Mark.call(this,D
);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.MK)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeadlineIdAlarm"};C.Ks={Background:null,BY:
null,ADf:0,ACu:0,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Background.L(this.
ADf);this.BY.L(this.ACu);},Aw3:function(E){if(this.ADf===E)return;this.ADf=E;this.
An();},AFr:function(E){if(this.ACu===E)return;this.ACu=E;this.An();},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.Ap._Init.call(this.Background={I:this
},0);A.acg.Ap._Init.call(this.BY={I:this},0);this.__proto__=C.Ks;this.H(AoK);this.
Background.A1(0x3C);this.Background.H(AoK);this.Background.Cx(1);this.BY.A1(0x3C
);this.BY.H(AoK);this.ADf=A.jb.E5;this.ACu=A.jb.Text;this.J(this.Background,0);this.
J(this.BY,0);this.Background.Ax(A.aaL(A.ach.Ks));this.BY.Ax(A.aaL(A.ach.Ks));},_Done:
function(){this.__proto__=A.Core.P;this.Background._Done();this.BY._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background.
_ReInit();this.BY._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::ColoredCircle"};C.AmV={Q:null,PJ:
null,A8k:false,Bl:function(aSize){C.Ll.Bl.call(this,aSize);this.V.H([].concat(this.
PJ.M[2]-this.V.Text.Jm,this.V.M.slice(1,4)));},Aj:function(Ae){C.Ll.Aj.call(this
,Ae);this.PJ.L(this.V.AR);},Aw8:function(E){if(this.A8k===E)return;this.A8k=E;if(
E)this.PJ.R(AZP);else this.PJ.R(AIX);},Hh:function(G){var F;if(!!this.Q)this.Aw8((
F=this.Q,F[1].call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.Hh],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Hh],E,0);if(!!E)
A.pe([this,this.Hh],this);},_Init:function(aArg){C.Ll._Init.call(this,aArg);A.acg.
Text._Init.call(this.PJ={I:this},0);this.__proto__=C.AmV;this.PJ.A1(0x34);this.PJ.
H(To);this.PJ.R(AIX);this.J(this.PJ,0);this.PJ.S(A.aaL(A.fl.AO$));},_Done:function(
){this.__proto__=C.Ll;this.PJ._Done();C.Ll._Done.call(this);},_ReInit:function(){
C.Ll._ReInit.call(this);this.PJ._ReInit();},_Mark:function(D){var B;C.Ll._Mark.call(
this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.PJ)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::DarkThemeCheckedMenuItem"};C.
APy={DY:function(G){C.Ky.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aed(4));},_Init:function(aArg){C.Ky._Init.call(this,aArg);this.__proto__=C.APy;
},_className:"Application::HeaderAlarmListFilter"};C.AutoRegistrationMode={AutoRegistrationModeToString:
null,Dx:function(){return 3;},C9:function(aIndex){if((aIndex<0)||(aIndex>=3))return-
1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=3))return A.jV;return this.
AutoRegistrationModeToString.BT(aIndex);},D0:function(A8){return A8;},H8:function(
){return 2;},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.AutoRegistrationModeToString.
_Init.call(this.AutoRegistrationModeToString={I:this},0);this.__proto__=C.AutoRegistrationMode;
},_Done:function(){this.__proto__=C.AC;this.AutoRegistrationModeToString._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.AutoRegistrationModeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.AutoRegistrationModeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AutoRegistrationMode"
};C.AQh={Gr:null,Lu:null,Y8:null,Init:function(aArg){this.Lu.R(A._GetAutoObject(
A.acj.Temperature).Al0());},_Init:function(aArg){C.EE._Init.call(this,aArg);A.acg.
Text._Init.call(this.Gr={I:this},0);A.acg.Text._Init.call(this.Lu={I:this},0);A.
acg.Text._Init.call(this.Y8={I:this},0);this.__proto__=C.AQh;this.Background.L(A.
jb.Text);this.Gr.H(AIY);this.Gr.A6(0x11);this.Gr.R(A.aaR(A.acf.Date));this.Gr.L(
A.jb.Bm);this.Lu.H(AZQ);this.Lu.A6(0x12);this.Lu.L(A.jb.Bm);this.Y8.H(AZR);this.
Y8.A6(0x12);this.Y8.R(A.aaR(A.acf.Bq));this.Y8.L(A.jb.Bm);this.J(this.Gr,0);this.
J(this.Lu,0);this.J(this.Y8,0);this.Gr.S(A.aaL(A.fl.Ag));this.Lu.S(A.aaL(A.fl.Ag
));this.Y8.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.
EE;this.Gr._Done();this.Lu._Done();this.Y8._Done();C.EE._Done.call(this);},_ReInit:
function(){C.EE._ReInit.call(this);this.Gr._ReInit();this.Lu._ReInit();this.Y8._ReInit(
);this.Gr.R(A.aaR(A.acf.Date));this.Y8.R(A.aaR(A.acf.Bq));this.Gr.S(A.aaL(A.fl.Ag
));this.Lu.S(A.aaL(A.fl.Ag));this.Y8.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.EE._Mark.call(this,D);if((B=this.Gr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Lu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y8)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeadlineTemperatures"};C.TQ={Lo:null,Aj1:false,Init:function(
aArg){var B;A.zX([this,this.BcD],[B=A._GetAutoObject(A.Device.Device),B.AE2,B.AJj
],0);this.AHa(this);A.pe([this,this.AoP],this);},DG:function(G){var D8=(A.Core.BG.
isPrototypeOf(G)?G:null);switch(D8.CR){case 6:this.OD(this);break;case 7:this.Nb(
this);break;default:D8.MF=true;}},CC:function(G){var B;if(!!this.Lo)this.Lo.CC(this
);C.AB.CC.call(this,G);},E7:function(G){var B;if(!!this.Lo)this.Lo.E7(this);C.AB.
E7.call(this,G);},AnB:function(G){A._GetAutoObject(C.A7).FD();},AHa:function(G){
var B;if(!!this.Lo){this.Lo.E7(this);this.HS(this.Lo);}if(this.Aj1)switch(A._GetAutoObject(
A.Device.Device).Ea){case 0:this.Lo=A._NewObject(C.AM0,0);break;case 1:this.Lo=A.
_NewObject(C.AM1,0);break;case 3:this.Lo=A._NewObject(C.AMZ,0);break;case 2:this.
Lo=A._NewObject(C.AM2,0);break;default:throw new Error(AIZ);}else switch(A._GetAutoObject(
A.Device.Device).Ea){case 0:this.Lo=A._NewObject(C.AM3,0);break;case 1:this.Lo=A.
_NewObject(C.ANa,0);break;case 3:this.Lo=A._NewObject(C.AM6,0);break;case 2:this.
Lo=A._NewObject(C.ANf,0);break;default:throw new Error(AIZ);}this.HT(this);this.
J(this.Lo,0);this.Lo.H(Fi);this.Lo.ZK([this,this.A1v]);this.Lo.CC(this);this.Bb(
this.Lo);},BcD:function(s){this.AHa(s);},Bo3:function(G){A._GetAutoObject(A.Device.
Device).Afb(0);},AUB:function(G){A._GetAutoObject(A.Device.Device).Afb(1);},AUA:
function(G){A._GetAutoObject(A.Device.Device).Afb(3);},AUC:function(G){A._GetAutoObject(
A.Device.Device).Afb(2);},HT:function(G){this.N.C5(A.aaL(A.ach.E6));this.N.HA(A.
jV);this.N.CE=[this,this.AnB];this.N.AFE(A.aaL(A.fl.Ak));},AoP:function(s){this.
HT(s);},BnO:function(E){if(this.Aj1===E)return;this.Aj1=E;A.pe([this,this.BcD],this
);},A$T:function(G){this.BnO(!this.Aj1);},Bo6:function(G){A._GetAutoObject(A.Device.
Device).AW(31,true,A.jV,0,null);},Nb:function(G){},BHU:function(s){this.Nb(s);},
OD:function(G){},BHT:function(s){this.OD(s);},Bf6:function(G){var FW=A._GetAutoObject(
A.Device.Device).Ea;FW=FW+1;if(FW>=4)FW=0;A._GetAutoObject(A.Device.Device).Afb(
FW);},BCa:function(G){var FW=A._GetAutoObject(A.Device.Device).Ea;FW=FW-1;if(FW<
0)FW=3;A._GetAutoObject(A.Device.Device).Afb(FW);},Agp:function(G){},A1v:function(
s){this.Agp(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);this.__proto__=
C.TQ;this.Background.H(Cg);this.N.Y(true);this.N.O5(true);this.N.O6(true);this.Du(
C.AP8);this.Init(aArg);},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Lo)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::AnimalInfoScreen"
};C.Ea={AQ:null,AttrSet:null,Dp:null,CC:function(G){},AJi:function(s){this.CC(s);
},E7:function(G){A._GetAutoObject(A.Device.Device).Bt.Bk(null);},Ay6:function(s){
this.E7(s);},ZK:function(E){if(A.aa0(this.AQ,E))return;this.AQ=E;this.Dp.BH=E;},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Graphics.AttrSet._Init.call(
this.AttrSet={I:this},0);A.Core.BG._Init.call(this.Dp={I:this},0);this.__proto__=
C.Ea;this.H(Vb);this.AttrSet.A_I(A.jb.Gn);this.AttrSet.A_H(A.jb.Ib);this.AttrSet.
AhD(A.jb.Text);this.Dp.Filter=1;this.AttrSet.AhG(A.aaL(A.fl.Ak));this.AttrSet.A_E(
null);},_Done:function(){this.__proto__=A.Core.P;this.AttrSet._Done();this.Dp._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
AttrSet._ReInit();this.Dp._ReInit();this.AttrSet.AhG(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AttrSet)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoContent"};C.AM3={R9:
null,Abf:null,TP:null,TO:null,Sb:null,QT:null,Sc:null,R$:null,Sa:null,R_:null,CS:
function(){var B;this.R9.Ci(this);this.Abf.Ci(this);this.TP.Ci(this);this.TO.Ci(
this);this.Sb.Ci(this);this.QT.Ci(this);this.Sc.Ci(this);this.R$.Ci(this);this.Sa.
Ci(this);this.R_.Ci(this);},GK:function(G){C.Sd.GK.call(this,G);switch(A._GetAutoObject(
A.Device.Helper).W.AnimalType){case 0:case 2:{this.R9.Y(true);this.Abf.Y(false);
this.R$.Y(false);this.Sa.Y(false);this.R_.Y(false);this.Sb.Y(true);this.QT.Y(true
);this.Sc.Y(true);}break;case 1:{this.R9.Y(false);this.Abf.Y(true);this.R$.Y(true
);this.Sa.Y(true);this.R_.Y(true);this.Sb.Y(false);this.QT.Y(false);this.Sc.Y(false
);}break;default:A.ab5("%s%e",Alq,A._GetAutoObject(A.Device.Helper).W.AnimalType
);}A.pe([this,this.M8],this);},_Init:function(aArg){C.Sd._Init.call(this,aArg);C.
R9._Init.call(this.R9={I:this},0);C.AMY._Init.call(this.Abf={I:this},0);C.TP._Init.
call(this.TP={I:this},0);C.TO._Init.call(this.TO={I:this},0);C.Sb._Init.call(this.
Sb={I:this},0);C.QT._Init.call(this.QT={I:this},0);C.Sc._Init.call(this.Sc={I:this
},0);C.R$._Init.call(this.R$={I:this},0);C.Sa._Init.call(this.Sa={I:this},0);C.R_.
_Init.call(this.R_={I:this},0);this.__proto__=C.AM3;this.R9.H(BC);this.R9.Af(true
);this.R9.Bi(false);this.Abf.H(IA);this.Abf.Af(true);this.Abf.Bi(false);this.TP.
H(Qt);this.TP.Af(true);this.TP.Bi(true);this.TO.H(Aaw);this.TO.Af(true);this.TO.
Bi(false);this.Sb.H(Alt);this.Sb.Af(true);this.Sb.Bi(true);this.QT.H(AoC);this.QT.
Af(true);this.QT.Bi(false);this.Sc.H(AoD);this.Sc.Af(true);this.Sc.Bi(true);this.
R$.H(Vc);this.R$.Af(true);this.R$.Bi(true);this.Sa.H(AZS);this.Sa.Af(true);this.
Sa.Bi(false);this.R_.H(AZT);this.R_.Af(true);this.R_.Bi(true);this.J(this.R9,0);
this.J(this.Abf,0);this.J(this.TP,0);this.J(this.TO,0);this.J(this.Sb,0);this.J(
this.QT,0);this.J(this.Sc,0);this.J(this.R$,0);this.J(this.Sa,0);this.J(this.R_,
0);},_Done:function(){this.__proto__=C.Sd;this.R9._Done();this.Abf._Done();this.
TP._Done();this.TO._Done();this.Sb._Done();this.QT._Done();this.Sc._Done();this.
R$._Done();this.Sa._Done();this.R_._Done();C.Sd._Done.call(this);},_ReInit:function(
){C.Sd._ReInit.call(this);this.R9._ReInit();this.Abf._ReInit();this.TP._ReInit();
this.TO._ReInit();this.Sb._ReInit();this.QT._ReInit();this.Sc._ReInit();this.R$.
_ReInit();this.Sa._ReInit();this.R_._ReInit();this.CS();},_Mark:function(D){var B;
C.Sd._Mark.call(this,D);if((B=this.R9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Abf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TP)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.TO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sb)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.QT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sc)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.R$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sa).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.R_)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfos"};C.ANf={Ak6:function(Mf){if(!Mf)return;var FB=A._NewObject(
A.Device.Filter,0);var HZ=A._NewObject(A.Device.Int32FilterCriterion,0);HZ.Initialize(
1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CX(HZ);var Ado=A._NewObject(
A.Device.Int32FilterCriterion,0);Ado.Initialize(8,2,0,true);FB.CX(Ado);Mf.Bk(FB);
},AEs:function(){if(!A._GetAutoObject(A.Device.Device).Bt)return false;var Pz=A.
_GetAutoObject(A.Device.Device).Bt.B8();if(Pz<2)return false;var BDB=A._GetAutoObject(
A.Device.Device).Bt.Hx(0,6);var BDC=A._GetAutoObject(A.Device.Device).Bt.Hx(Pz-1
,6);var A22=A._NewObject(A.Core.Bq,0);A22.Initialize(BDB);var A47=A._NewObject(A.
Core.Bq,0);A47.Initialize(BDC);if((A22.Ach()!==A47.Ach())||(A22.Year!==A47.Year)
)return true;else return false;},_Init:function(aArg){C.Abh._Init.call(this,aArg
);this.__proto__=C.ANf;this.AT3(C.AHL);this.AT4(C.ADW);this.ATT(C.QT);this.Ar9(A.
aaR(A.acf.AWB));this.Dm(A.aaR(A.acf.Akw));},_ReInit:function(){C.Abh._ReInit.call(
this);this.Ar9(A.aaR(A.acf.AWB));this.Dm(A.aaR(A.acf.Akw));},_className:"Application::AnimalWeights"
};C.ANa={Ak6:function(Mf){if(!Mf)return;var FB=A._NewObject(A.Device.Filter,0);var
HZ=A._NewObject(A.Device.Int32FilterCriterion,0);HZ.Initialize(1,0,A._GetAutoObject(
A.Device.Helper).W.Id,true);FB.CX(HZ);var ABI=A._NewObject(A.Device.Int32FilterCriterion
,0);ABI.Initialize(7,2,0,true);FB.CX(ABI);Mf.Bk(FB);},AEs:function(){return A._GetAutoObject(
A.Device.Device).Bt.B8()>0;},_Init:function(aArg){C.Abh._Init.call(this,aArg);this.
__proto__=C.ANa;this.AT3(C.AVX);this.AT4(C.AQh);this.ATT(C.TP);this.Ar9(A.aaR(A.
acf.A8I));this.Dm(A.aaR(A.acf.ArP));},_ReInit:function(){C.Abh._ReInit.call(this
);this.Ar9(A.aaR(A.acf.A8I));this.Dm(A.aaR(A.acf.ArP));},_className:"Application::AnimalTemperatures"
};C.AU2={VV:null,VX:null,Yc:null,AgX:null,KJ:null,AP:null,A$:null,Ec:null,LE:null
,An7:null,K4:null,K5:null,Z4:null,Z5:null,Init:function(aArg){},Bl:function(aSize
){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.Background.M,((aSize[0]*
60)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[
2]-1,0,this.V.M[2]+1,aSize[1]]);this.KJ.H([this.V.M[2],0,this.Background.M[2],aSize[
1]]);this.A$.H([this.Background.M[2]-1,0,this.Background.M[2]+1,aSize[1]]);this.
VV.H([this.Background.M[2],0,this.Background.M[2]+22,aSize[1]]);this.Ec.H([this.
VV.M[2]-1,0,this.VV.M[2]+1,aSize[1]]);this.VX.H([this.VV.M[2],0,this.VV.M[2]+22,
aSize[1]]);this.LE.H([this.VX.M[2]-1,0,this.VX.M[2]+1,aSize[1]]);this.Yc.H([this.
VX.M[2],0,this.VX.M[2]+22,aSize[1]]);this.An7.H([this.Yc.M[2]-1,0,this.Yc.M[2]+1
,aSize[1]]);this.AgX.H([this.Yc.M[2],0,aSize[0],aSize[1]]);this.K4.H(this.VV.M);
this.K5.H(this.VX.M);this.Z4.H(this.Yc.M);this.Z5.H(this.AgX.M);},Aj:function(Ae
){C.Ba.Aj.call(this,Ae);this.KJ.L(this.V.AR);},Ci:function(Ad){if(!this.AY)return;
this.Hu=Ad;if(!!this.AY){var AlR=this.AY.Hx(Ad,6);var A2i=this.AY.Je(Ad,3);var A2Y=
this.AY.Je(Ad,2);var A2X=this.AY.Je(Ad,5);var A4V=this.AY.Je(Ad,4);this.T(A._GetAutoObject(
A.acj.KX).ADm(AlR));this.KJ.R(A._GetAutoObject(A.acj.KX).A7z(AlR));this.VV.L(A._GetAutoObject(
A.acj.Assessment).QH(A2i));this.VX.L(A._GetAutoObject(A.acj.Assessment).QH(A2Y));
this.Yc.L(A._GetAutoObject(A.acj.Assessment).QH(A2X));this.AgX.L(A._GetAutoObject(
A.acj.Assessment).QH(A4V));this.K4.L(A._GetAutoObject(A.acj.Assessment).XO(A2i));
this.K5.L(A._GetAutoObject(A.acj.Assessment).XO(A2Y));this.Z4.L(A._GetAutoObject(
A.acj.Assessment).XO(A2X));this.Z5.L(A._GetAutoObject(A.acj.Assessment).XO(A4V));
this.K4.Y(A2i===5);this.K5.Y(A2Y===5);this.Z4.Y(A2X===5);this.Z5.Y(A4V===5);this.
An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.
VV={I:this},0);A.acg.AL._Init.call(this.VX={I:this},0);A.acg.AL._Init.call(this.
Yc={I:this},0);A.acg.AL._Init.call(this.AgX={I:this},0);A.acg.Text._Init.call(this.
KJ={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.
A$={I:this},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.AL._Init.call(this.
LE={I:this},0);A.acg.AL._Init.call(this.An7={I:this},0);A.acg.Text._Init.call(this.
K4={I:this},0);A.acg.Text._Init.call(this.K5={I:this},0);A.acg.Text._Init.call(this.
Z4={I:this},0);A.acg.Text._Init.call(this.Z5={I:this},0);this.__proto__=C.AU2;this.
V.H(Pm);this.VV.H(AZU);this.VX.H(AZV);this.Yc.H(AZW);this.AgX.H(AZX);this.KJ.R(RD
);this.KJ.L(A.jb.Text);this.AP.L(A.jb.Bc);this.A$.L(A.jb.Bc);this.Ec.L(A.jb.Bc);
this.LE.L(A.jb.Bc);this.An7.L(A.jb.Bc);this.K4.H(AZY);this.K4.R(RE);this.K5.H(AZZ
);this.K5.R(RE);this.Z4.H(AZ0);this.Z4.R(RE);this.Z5.H(AZ1);this.Z5.R(RE);this.J(
this.VV,0);this.J(this.VX,0);this.J(this.Yc,0);this.J(this.AgX,0);this.J(this.KJ
,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.LE,0);this.
J(this.An7,0);this.J(this.K4,0);this.J(this.K5,0);this.J(this.Z4,0);this.J(this.
Z5,0);this.KJ.S(A.aaL(A.fl.Ag));this.K4.S(A.aaL(A.fl.Ag));this.K5.S(A.aaL(A.fl.Ag
));this.Z4.S(A.aaL(A.fl.Ag));this.Z5.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.VV._Done();this.VX._Done();this.Yc._Done();this.AgX._Done(
);this.KJ._Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.LE._Done(
);this.An7._Done();this.K4._Done();this.K5._Done();this.Z4._Done();this.Z5._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.VV._ReInit(
);this.VX._ReInit();this.Yc._ReInit();this.AgX._ReInit();this.KJ._ReInit();this.
AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.LE._ReInit();this.An7._ReInit(
);this.K4._ReInit();this.K5._ReInit();this.Z4._ReInit();this.Z5._ReInit();this.KJ.
S(A.aaL(A.fl.Ag));this.K4.S(A.aaL(A.fl.Ag));this.K5.S(A.aaL(A.fl.Ag));this.Z4.S(
A.aaL(A.fl.Ag));this.Z5.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(
this,D);if((B=this.VV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.VX)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Yc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AgX)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.KJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LE)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.An7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K4)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.K5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z4)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Z5)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RatingListItem"};C.AQf={Gr:null,Zc:null,Y_:null,Y$:null,Za:null,Zb:
null,_Init:function(aArg){C.EE._Init.call(this,aArg);A.acg.Text._Init.call(this.
Gr={I:this},0);A.acg.Text._Init.call(this.Zc={I:this},0);A.acg.Text._Init.call(this.
Y_={I:this},0);A.acg.Text._Init.call(this.Y$={I:this},0);A.acg.Text._Init.call(this.
Za={I:this},0);A.acg.Text._Init.call(this.Zb={I:this},0);this.__proto__=C.AQf;this.
Background.L(A.jb.Text);this.Gr.H(AIY);this.Gr.A6(0x11);this.Gr.R(A.aaR(A.acf.Date
));this.Gr.L(A.jb.Bm);this.Zc.H(AIQ);this.Zc.A6(0x12);this.Zc.R(A.aaR(A.acf.Bq));
this.Zc.L(A.jb.Bm);this.Y_.H(AZ2);this.Y_.A6(0x12);this.Y_.R(A.aaR(A.acf.AU4));this.
Y_.L(A.jb.Bm);this.Y$.H(AZ3);this.Y$.A6(0x12);this.Y$.R(A.aaR(A.acf.AU5));this.Y$.
L(A.jb.Bm);this.Za.H(AZ4);this.Za.A6(0x12);this.Za.R(A.aaR(A.acf.AO7));this.Za.L(
A.jb.Bm);this.Zb.H(AZ5);this.Zb.A6(0x12);this.Zb.R(A.aaR(A.acf.AN6));this.Zb.L(A.
jb.Bm);this.J(this.Gr,0);this.J(this.Zc,0);this.J(this.Y_,0);this.J(this.Y$,0);this.
J(this.Za,0);this.J(this.Zb,0);this.Gr.S(A.aaL(A.fl.Ag));this.Zc.S(A.aaL(A.fl.Ag
));this.Y_.S(A.aaL(A.fl.Ag));this.Y$.S(A.aaL(A.fl.Ag));this.Za.S(A.aaL(A.fl.Ag));
this.Zb.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.EE;this.Gr._Done();
this.Zc._Done();this.Y_._Done();this.Y$._Done();this.Za._Done();this.Zb._Done();
C.EE._Done.call(this);},_ReInit:function(){C.EE._ReInit.call(this);this.Gr._ReInit(
);this.Zc._ReInit();this.Y_._ReInit();this.Y$._ReInit();this.Za._ReInit();this.Zb.
_ReInit();this.Gr.R(A.aaR(A.acf.Date));this.Zc.R(A.aaR(A.acf.Bq));this.Y_.R(A.aaR(
A.acf.AU4));this.Y$.R(A.aaR(A.acf.AU5));this.Za.R(A.aaR(A.acf.AO7));this.Zb.R(A.
aaR(A.acf.AN6));this.Gr.S(A.aaL(A.fl.Ag));this.Zc.S(A.aaL(A.fl.Ag));this.Y_.S(A.
aaL(A.fl.Ag));this.Y$.S(A.aaL(A.fl.Ag));this.Za.S(A.aaL(A.fl.Ag));this.Zb.S(A.aaL(
A.fl.Ag));},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.Gr)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Zc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Y_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y$)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Za)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zb)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeadlineRatings"};C.AM6={Ak6:function(Mf){if(!Mf)return;
var FB=A._NewObject(A.Device.Filter,0);var HZ=A._NewObject(A.Device.Int32FilterCriterion
,0);HZ.Initialize(1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CX(HZ);var
ABp=A._NewObject(A.Device.AssessmentFilterCriterion,0);ABp.Initialize(3,5,0,true
);FB.CX(ABp);Mf.Bk(FB);},AEs:function(){if(!A._GetAutoObject(A.Device.Device).Bt
)return false;return A._GetAutoObject(A.Device.Device).Bt.B8()>0;},_Init:function(
aArg){C.Abh._Init.call(this,aArg);this.__proto__=C.AM6;this.AT3(C.AU2);this.AT4(
C.AQf);this.ATT(C.TO);this.Ar9(A.aaR(A.acf.AxN));this.Dm(A.aaR(A.acf.AnA));},_ReInit:
function(){C.Abh._ReInit.call(this);this.Ar9(A.aaR(A.acf.AxN));this.Dm(A.aaR(A.acf.
AnA));},_className:"Application::AnimalRatings"};C.IP={B_:null,Z:null,V:null,UK:
5,T:function(E){C.Jb.T.call(this,E);this.V.R(E);},Dh:function(E){C.Jb.Dh.call(this
,E);this.V.L(E);},S:function(E){if(this.B_===E)return;this.B_=E;this.V.S(this.B_
);},Avd:function(G){var B;var NS=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NS)return;
if(((B=NS.De(0x1))[2]-B[0])>((B=NS.M)[2]-B[0]))this.S(A.aaL(A.fl.HM));},KE:function(
E){if(this.UK===E)return;this.UK=E;this.Z.H([].concat(E,this.Z.M.slice(1,4)));},
ABj:function(G){A.pe([this,this.Avd],this);},_Init:function(aArg){C.Jb._Init.call(
this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);A.acg.Text._Init.call(this.V={
I:this},0);this.__proto__=C.IP;this.Z.A1(0x3F);this.Z.H(AI0);this.Z.A$A(5);this.
Z.J5(3);this.V.A1(0x34);this.V.H(Aay);this.V.Jj(true);this.V.A6(0x11);this.V.L(A.
jb.Text);this.V.Af(true);this.J(this.Z,0);this.J(this.V,0);this.Z.Eq=[this,this.
ABj];this.V.S(A.aaL(A.fl.Kw));},_Done:function(){this.__proto__=C.Jb;this.Z._Done(
);this.V._Done();C.Jb._Done.call(this);},_ReInit:function(){C.Jb._ReInit.call(this
);this.Z._ReInit();this.V._ReInit();this.V.S(A.aaL(A.fl.Kw));},_Mark:function(D){
var B;C.Jb._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoItem"};C.R9={Af8:0,Aj:function(Ae){C.FC.
Aj.call(this,Ae);this.T(A.aaR(A.acf.R6));if(this.Af8>=0)this.KG((this.Af8.toFixed(
)+CK)+A.aaR(A.acf.Kt));else this.KG(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.
Ci.call(this,G);if(!A._GetAutoObject(A.Device.Helper).W.DateOfBirth)this.Af8=-1;
else this.Af8=A._GetAutoObject(A.Device.Helper).W.R6();this.An();},_Init:function(
aArg){C.FC._Init.call(this,aArg);this.__proto__=C.R9;},_className:"Application::AnimalInfoItemAge"
};C.Sb={A5C:0,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.AfM));if(
this.A5C>0)this.KG((A._GetAutoObject(A.Device.Converter).Alj(this.A5C)+CK)+A._GetAutoObject(
A.acj.DV).Agj());else this.KG(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.Ci.call(
this,G);this.A5C=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight;this.An();},
_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Sb;},_className:
"Application::AnimalInfoItemWeight"};C.TP={Z:null,Em:null,EA:null,Fh:null,Qe:null
,Fg:null,Qf:null,Ajt:0,Py:0,CS:function(){this.An();},Aj:function(Ae){C.JV.Aj.call(
this,Ae);this.T(A.aaR(A.acf.Bi6));this.Fh.R(this.Ajt.toFixed());this.Fg.R(this.Py.
toFixed());if(!!this.Ajt||!!this.Py)this.Qf.R(AZ6+(this.Ajt+this.Py).toFixed());
else this.Qf.R(A.aaR(A.acf.ASY));},Ci:function(G){C.JV.Ci.call(this,G);var Alb;Alb=
A._GetAutoObject(A.Device.Helper).Bj8(A._GetAutoObject(A.Device.Device).Bt,9,A._GetAutoObject(
A.Device.Helper).W.Id,0,0);this.Ajt=Alb.Get(2);this.Py=Alb.Get(1);this.An();},Dh:
function(E){C.JV.Dh.call(this,E);this.Qe.L(E);this.Qf.L(E);},As7:function(G){if(
!!this.Ajt||!!this.Py){this.Fh.Y(true);this.Qe.Y(true);this.Fg.Y(true);}else{this.
Fh.Y(false);this.Qe.Y(false);this.Fg.Y(false);}this.Em.H(this.Fh.M);this.Em.Y(this.
Fh.Ft());this.EA.H(this.Fg.M);this.EA.Y(this.Fg.Ft());},Avd:function(G){var B;var
NS=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NS)return;if(((B=NS.De(0x1))[2]-B[0])>((
B=NS.M)[2]-B[0])){this.Fg.S(A.aaL(A.fl.Ak));this.Qe.S(A.aaL(A.fl.Ak));this.Fh.S(
A.aaL(A.fl.Ak));this.Qf.S(A.aaL(A.fl.Ak));}},ABj:function(G){A.pe([this,this.Avd
],this);},_Init:function(aArg){C.JV._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.acg.AL._Init.call(this.EA={
I:this},0);A.acg.Text._Init.call(this.Fh={I:this},0);A.acg.Text._Init.call(this.
Qe={I:this},0);A.acg.Text._Init.call(this.Fg={I:this},0);A.acg.Text._Init.call(this.
Qf={I:this},0);this.__proto__=C.TP;this.Z.H(AyT);this.Z.BoL(0);this.Z.J5(3);this.
Em.H(AI1);this.Em.L(A.jb.Ib);this.EA.H(AyR);this.EA.L(A.jb.Gn);this.Fh.A1(0x34);
this.Fh.H(Aay);this.Fh.Hp(2);this.Fh.Jj(true);this.Fh.R(Ve);this.Fh.L(A.jb.Text);
this.Fh.Af(true);this.Qe.A1(0x34);this.Qe.H(Aay);this.Qe.Jj(true);this.Qe.R(AIH);
this.Qe.L(A.jb.Text);this.Qe.Af(true);this.Fg.A1(0x34);this.Fg.H(Aay);this.Fg.Hp(
2);this.Fg.Jj(true);this.Fg.R(Ve);this.Fg.L(A.jb.Bm);this.Fg.Af(true);this.Qf.A1(
0x34);this.Qf.H(Aay);this.Qf.Jj(true);this.Qf.R(RD);this.Qf.L(A.jb.Text);this.Qf.
Af(true);this.J(this.Z,0);this.J(this.Em,0);this.J(this.EA,0);this.J(this.Fh,0);
this.J(this.Qe,0);this.J(this.Fg,0);this.J(this.Qf,0);this.Z.Eq=[this,this.ABj];
this.Fh.Rk([this,this.As7]);this.Fh.S(A.aaL(A.fl.Ag));this.Qe.S(A.aaL(A.fl.Ag));
this.Fg.Rk([this,this.As7]);this.Fg.S(A.aaL(A.fl.Ag));this.Qf.S(A.aaL(A.fl.Ag));
},_Done:function(){this.__proto__=C.JV;this.Z._Done();this.Em._Done();this.EA._Done(
);this.Fh._Done();this.Qe._Done();this.Fg._Done();this.Qf._Done();C.JV._Done.call(
this);},_ReInit:function(){C.JV._ReInit.call(this);this.Z._ReInit();this.Em._ReInit(
);this.EA._ReInit();this.Fh._ReInit();this.Qe._ReInit();this.Fg._ReInit();this.Qf.
_ReInit();this.Fh.S(A.aaL(A.fl.Ag));this.Qe.S(A.aaL(A.fl.Ag));this.Fg.S(A.aaL(A.
fl.Ag));this.Qf.S(A.aaL(A.fl.Ag));this.CS();},_Mark:function(D){var B;C.JV._Mark.
call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.EA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fh
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Qe)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Fg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Qf)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoItemTemperatureRatings"};C.QT={F_:0,Ih:0
,A3q:false,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(AZ7+A.aaR(A.acf.AHG));if(
this.A3q){this.KG((A._GetAutoObject(A.Device.Converter).Tm(this.F_,2,true)+CK)+A.
_GetAutoObject(A.acj.DV).AaN());this.Background.L(A._GetAutoObject(A.acj.DV).AAe(
this.F_,this.Ih));this.Dh(A._GetAutoObject(A.acj.DV).AAg(this.F_,this.Ih));}else{
this.KG(A.aaR(A.acf.Unknown));this.Background.L(A.jb.CM);this.Dh(A.jb.Text);}},Ci:
function(G){C.FC.Ci.call(this,G);var LT=A._GetAutoObject(A.Device.Helper).Mn(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing
);if(!!LT){this.A3q=true;this.F_=A._GetAutoObject(A.acj.DV).AlO(LT,A._GetAutoObject(
A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(A.Device.Helper).W.LastBodyWeight
);}else{this.A3q=false;this.F_=0;}this.Ih=A._GetAutoObject(A.Device.Helper).W.AnimalType;
this.An();},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.QT;
},_className:"Application::AnimalInfoItemAvgWeightGain"};C.TO={Z:null,Ga:null,Em:
null,EA:null,MZ:null,Fh:null,Fg:null,Pc:null,AaP:0,Ajt:0,Py:0,CS:function(){this.
An();},Aj:function(Ae){C.JV.Aj.call(this,Ae);this.T(A.aaR(A.acf.AxN));this.MZ.R(
this.AaP.toFixed());this.Fh.R(this.Ajt.toFixed());this.Fg.R(this.Py.toFixed());}
,Ci:function(G){C.JV.Ci.call(this,G);var Alb;Alb=A._GetAutoObject(A.Device.Helper
).A7F(A._GetAutoObject(A.Device.Device).Bt,A._GetAutoObject(A.Device.Helper).W.Id
,0,0);this.AaP=Alb.Get(3);this.Ajt=Alb.Get(2);this.Py=Alb.Get(1);this.An();},As7:
function(G){if((!!this.AaP||!!this.Ajt)||!!this.Py){this.MZ.Y(true);this.Fh.Y(true
);this.Fg.Y(true);this.Pc.Y(false);}else{this.MZ.Y(false);this.Fh.Y(false);this.
Fg.Y(false);this.Pc.Y(true);}this.Ga.H(this.MZ.M);this.Ga.Y(this.MZ.Ft());this.Em.
H(this.Fh.M);this.Em.Y(this.Fh.Ft());this.EA.H(this.Fg.M);this.EA.Y(this.Fg.Ft()
);},Avd:function(G){var B;var NS=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NS)return;
if(((B=NS.De(0x1))[2]-B[0])>((B=NS.M)[2]-B[0])){this.Fg.S(A.aaL(A.fl.Ak));this.Fh.
S(A.aaL(A.fl.Ak));this.MZ.S(A.aaL(A.fl.Ak));}},ABj:function(G){A.pe([this,this.Avd
],this);},_Init:function(aArg){C.JV._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);A.acg.AL._Init.call(this.Ga={I:this},0);A.acg.AL._Init.call(this.Em={
I:this},0);A.acg.AL._Init.call(this.EA={I:this},0);A.acg.Text._Init.call(this.MZ={
I:this},0);A.acg.Text._Init.call(this.Fh={I:this},0);A.acg.Text._Init.call(this.
Fg={I:this},0);A.acg.Text._Init.call(this.Pc={I:this},0);this.__proto__=C.TO;this.
Z.A1(0x3F);this.Z.H(AyT);this.Z.A$A(5);this.Z.J5(3);this.Ga.H(AI2);this.Ga.L(A.jb.
E5);this.Em.H(AZ8);this.Em.L(A.jb.Ib);this.EA.H(AZ9);this.EA.L(A.jb.Gn);this.MZ.
A1(0x3C);this.MZ.H(Aay);this.MZ.Hp(2);this.MZ.Jj(true);this.MZ.R(Ve);this.MZ.L(A.
jb.Text);this.MZ.Af(true);this.Fh.A1(0x3C);this.Fh.H(Aay);this.Fh.Hp(2);this.Fh.
Jj(true);this.Fh.R(Ve);this.Fh.L(A.jb.Text);this.Fh.Af(true);this.Fg.A1(0x3C);this.
Fg.H(Aay);this.Fg.Hp(2);this.Fg.Jj(true);this.Fg.R(Ve);this.Fg.L(A.jb.Bm);this.Fg.
Af(true);this.Pc.A1(0x34);this.Pc.H(Aay);this.Pc.Jj(true);this.Pc.A6(0x11);this.
Pc.R(A.aaR(A.acf.ASY));this.Pc.L(A.jb.Text);this.Pc.Af(true);this.Pc.Y(false);this.
J(this.Z,0);this.J(this.Ga,0);this.J(this.Em,0);this.J(this.EA,0);this.J(this.MZ
,0);this.J(this.Fh,0);this.J(this.Fg,0);this.J(this.Pc,0);this.Z.Eq=[this,this.ABj
];this.MZ.Rk([this,this.As7]);this.MZ.S(A.aaL(A.fl.Ag));this.Fh.Rk([this,this.As7
]);this.Fh.S(A.aaL(A.fl.Ag));this.Fg.Rk([this,this.As7]);this.Fg.S(A.aaL(A.fl.Ag
));this.Pc.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.JV;this.Z._Done(
);this.Ga._Done();this.Em._Done();this.EA._Done();this.MZ._Done();this.Fh._Done(
);this.Fg._Done();this.Pc._Done();C.JV._Done.call(this);},_ReInit:function(){C.JV.
_ReInit.call(this);this.Z._ReInit();this.Ga._ReInit();this.Em._ReInit();this.EA.
_ReInit();this.MZ._ReInit();this.Fh._ReInit();this.Fg._ReInit();this.Pc._ReInit(
);this.Pc.R(A.aaR(A.acf.ASY));this.MZ.S(A.aaL(A.fl.Ag));this.Fh.S(A.aaL(A.fl.Ag)
);this.Fg.S(A.aaL(A.fl.Ag));this.Pc.S(A.aaL(A.fl.Ag));this.CS();},_Mark:function(
D){var B;C.JV._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ga)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.MZ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Fh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fg)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Pc)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoItemRatings"};C.AMO={_Init:function(aArg){C.Aqv._Init.call(
this,aArg);this.__proto__=C.AMO;this.A5N=1;this.Ry.Co(A.aaL(A.fl.Ak));},_ReInit:
function(){C.Aqv._ReInit.call(this);this.Ry.Co(A.aaL(A.fl.Ak));},_className:"Application::AnimalActionActionsScreen"
};C.ARK={O0:null,I0:null,H_:null,IY:null,Gz:null,Amf:function(G){A.pe([this,this.
BBH],this);},BBH:function(G){A._GetAutoObject(C.A7).Cc(3);},_Init:function(aArg){
C.Ch._Init.call(this,aArg);C.O0._Init.call(this.O0={I:this},0);C.BW._Init.call(this.
I0={I:this},0);C.S9._Init.call(this.H_={I:this},0);C.AG9._Init.call(this.IY={I:this
},0);C.Rq._Init.call(this.Gz={I:this},0);this.__proto__=C.ARK;var B;this.Jk(A.aaR(
A.acf.BaC));this.I0.H(Aib);this.I0.Af(true);this.I0.T(A.aaR(A.acf.Language));this.
I0.A$i(100);this.H_.H(Vd);this.H_.Af(true);this.H_.T(A.aaR(A.acf.Date));this.H_.
Bi(true);this.IY.H(Aax);this.IY.Af(true);this.IY.T(A.aaR(A.acf.Bq));this.Gz.H(Aia
);this.Gz.Af(true);this.Gz.Y(true);this.Gz.T(A.aaR(A.acf.AGG));this.Gz.Bi(true);
this.Gz.Asi(false);this.Gz.A$q(true);this.Iw(this.Z,-1);this.Iw(this.Ay,-1);this.
J(this.I0,0);this.J(this.H_,0);this.J(this.IY,0);this.J(this.Gz,0);this.I0.ZI(A.
aaL(A.fl.H6));this.I0.ZJ(A.aaL(A.fl.H6));this.I0.Au([B=this.O0,B.Cb,B.Cd]);this.
I0.CI(this.O0);this.H_.Aci([B=this.H_,B.F0]);this.H_.FU([this,this.D2,this.Gv]);
this.H_.AkL(A.aaL(A.ach.Edit));this.H_.Aco([B=A._GetAutoObject(A.Device.Helper),
B.Vf,B.Vi]);this.IY.Aci([B=this.IY,B.F0]);this.IY.FU([this,this.D2,this.Gv]);this.
IY.AkL(A.aaL(A.ach.Edit));this.IY.Aco([B=A._GetAutoObject(A.Device.Helper),B.Vf,
B.Vi]);this.Gz.Aci([B=this.Gz,B.F0]);this.Gz.FU([this,this.D2,this.Gv]);this.Gz.
AkL(A.aaL(A.ach.Edit));this.Gz.Au([B=A._GetAutoObject(A.Device.Device),B.ATo,B.A1d
]);},_Done:function(){this.__proto__=C.Ch;this.O0._Done();this.I0._Done();this.H_.
_Done();this.IY._Done();this.Gz._Done();C.Ch._Done.call(this);},_ReInit:function(
){C.Ch._ReInit.call(this);this.O0._ReInit();this.I0._ReInit();this.H_._ReInit();
this.IY._ReInit();this.Gz._ReInit();this.Jk(A.aaR(A.acf.BaC));this.I0.T(A.aaR(A.
acf.Language));this.H_.T(A.aaR(A.acf.Date));this.IY.T(A.aaR(A.acf.Bq));this.Gz.T(
A.aaR(A.acf.AGG));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.O0
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I0)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.H_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IY)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gz)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InitializationSettingsScreen"
};C.Abh={Bg:null,FG:null,And:null,AmY:null,Su:null,A71:A.jV,KY:A.jV,ASd:null,ASe:
null,ADP:null,CC:function(G){var B;C.Ea.CC.call(this,G);A.zX([this,this.A30],[B=
A._GetAutoObject(A.Device.Helper).W,B.Rh,B.OnSetId],0);this.A30(this);},E7:function(
G){var B;A.z$([this,this.A30],[B=A._GetAutoObject(A.Device.Helper).W,B.Rh,B.OnSetId
],0);C.Ea.E7.call(this,G);},ZK:function(E){C.Ea.ZK.call(this,E);if(A.aa0(this.AQ
,E))return;if(!!this.Bg)this.Bg.ZK(E);},AT3:function(E){if(this.ASd===E)return;this.
ASd=E;if(!!this.Bg)this.Bg.Oe(E);},AT4:function(E){if(this.ASe===E)return;this.ASe=
E;this.Bqg(this);},ATT:function(E){if(this.ADP===E)return;this.ADP=E;A.pe([this,
this.Bqf],this);},Ar9:function(E){if(this.A71===E)return;this.A71=E;this.Su.R(E);
},Dm:function(E){if(this.KY===E)return;this.KY=E;if(!!this.Bg)this.Bg.Dm(E);},Ak6:
function(Mf){A.ab5("%s",AZ_);},AEs:function(){A.ab5("%s",Alr);return false;},AxW:
function(G){if(!!this.Bg)this.HS(this.Bg);this.Bg=A._NewObject(C.Gj,0);this.Bg.H(
Atw);this.Bg.ZG(A._GetAutoObject(A.Device.Device).Bt);this.Bg.Dm(this.KY);this.Bg.
Oe(this.ASd);this.Bg.ZK(this.AQ);this.J(this.Bg,0);this.Bb(this.Bg);},Bqg:function(
G){var B;if(!!this.FG)this.HS(this.FG);this.FG=(C.EE.isPrototypeOf(B=A._NewObject(
this.ASe,0))?B:null);this.FG.H(IA);this.J(this.FG,0);},Bqf:function(G){var B;if(
!!this.And)this.HS(this.And);if(!!this.ADP&&this.AEs()){this.And=(C.Jb.isPrototypeOf(
B=A._NewObject(this.ADP,0))?B:null);this.And.H(BC);this.And.Bi(false);this.J(this.
And,0);this.Su.Y(false);}else this.Su.Y(true);},A30:function(G){this.Ak6(A._GetAutoObject(
A.Device.Device).Bt);this.AxW(this);},_Init:function(aArg){C.Ea._Init.call(this,
aArg);A.acg.AL._Init.call(this.AmY={I:this},0);C.CG._Init.call(this.Su={I:this},
0);this.__proto__=C.Abh;this.AmY.H(BC);this.AmY.L(A.jb.CM);this.Su.H(AId);this.Su.
A6(0x11);this.Su.L(A.jb.Text);this.J(this.AmY,0);this.J(this.Su,0);this.Su.S(A.aaL(
A.fl.Kw));this.Su.AZ(A.aaL(A.fl.HM));},_Done:function(){this.__proto__=C.Ea;this.
AmY._Done();this.Su._Done();C.Ea._Done.call(this);},_ReInit:function(){C.Ea._ReInit.
call(this);this.AmY._ReInit();this.Su._ReInit();this.Su.S(A.aaL(A.fl.Kw));this.Su.
AZ(A.aaL(A.fl.HM));},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.
Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.FG)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.And)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AmY)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Su)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoTable"
};C.Kr={AnimalListContentToString:null,Init:function(aArg){var B;A.zX([this,this.
Bdz],[B=A._GetAutoObject(A.Device.Device),B.AE3,B.AJk],0);A.pe([this,this.Bdz],this
);},Dx:function(){return 5;},Ge:function(aIndex){return this.AnimalListContentToString.
BT(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).ZE(E);},Bdz:function(G){this.Q=A._GetAutoObject(A.Device.Device).WeightRecordingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.AnimalListContentToString._Init.call(this.AnimalListContentToString={
I:this},0);this.__proto__=C.Kr;this.BK.Set(0,0);this.BK.Set(1,14);this.BK.Set(2,
1);this.BK.Set(3,2);this.BK.Set(4,3);this.Init(aArg);},_Done:function(){this.__proto__=
C.Cp;this.AnimalListContentToString._Done();C.Cp._Done.call(this);},_ReInit:function(
){C.Cp._ReInit.call(this);this.AnimalListContentToString._ReInit();},_Mark:function(
D){var B;C.Cp._Mark.call(this,D);if((B=this.AnimalListContentToString)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalListContent"};C.ASj={I0:null
,Zn:null,Zw:null,Zt:null,Zx:null,Zo:null,Zr:null,Zu:null,Zv:null,Zq:null,O0:null
,_Init:function(aArg){C.Ch._Init.call(this,aArg);C.BW._Init.call(this.I0={I:this
},0);C.Nw._Init.call(this.Zn={I:this},0);C.Nw._Init.call(this.Zw={I:this},0);C.Nw.
_Init.call(this.Zt={I:this},0);C.Nw._Init.call(this.Zx={I:this},0);C.Nw._Init.call(
this.Zo={I:this},0);C.Nw._Init.call(this.Zr={I:this},0);C.Nw._Init.call(this.Zu={
I:this},0);C.Nw._Init.call(this.Zv={I:this},0);C.Nw._Init.call(this.Zq={I:this},
0);C.O0._Init.call(this.O0={I:this},0);this.__proto__=C.ASj;var B;this.Jk(A.aaR(
A.acf.Settings));this.I0.H(Aib);this.I0.Af(true);this.I0.T(A.aaR(A.acf.Language)
);this.I0.A$i(100);this.Zn.H(Atx);this.Zn.Af(true);this.Zn.T(A.aaR(A.acf.AC0));this.
Zn.Ny(16);this.Zw.H(Aty);this.Zw.Af(true);this.Zw.T(A.aaR(A.acf.AHB));this.Zw.Ny(
22);this.Zt.H(Atz);this.Zt.Af(true);this.Zt.T(A.aaR(A.acf.Temperature));this.Zt.
Ny(17);this.Zx.H(AyU);this.Zx.Af(true);this.Zx.T(A.aaR(A.acf.ACX));this.Zx.Ny(42
);this.Zo.H(AoL);this.Zo.Af(true);this.Zo.T(A.aaR(A.acf.Device));this.Zo.Ny(18);
this.Zr.H(AoL);this.Zr.Af(true);this.Zr.T(A.aaR(A.acf.AsF));this.Zr.Ny(19);this.
Zu.H(AZ$);this.Zu.Af(true);this.Zu.T(A.aaR(A.acf.LinkTransponder));this.Zu.Ny(89
);this.Zv.H(A0a);this.Zv.Af(true);this.Zv.T(A.aaR(A.acf.UnlinkTransponder));this.
Zv.Ny(95);this.Zq.H(AyL);this.Zq.Af(true);this.Zq.T(A.aaR(A.acf.ADd));this.Zq.Ny(
76);this.J(this.I0,0);this.J(this.Zn,0);this.J(this.Zw,0);this.J(this.Zt,0);this.
J(this.Zx,0);this.J(this.Zo,0);this.J(this.Zr,0);this.J(this.Zu,0);this.J(this.Zv
,0);this.J(this.Zq,0);this.I0.ZI(A.aaL(A.fl.H6));this.I0.ZJ(A.aaL(A.fl.H6));this.
I0.Au([B=this.O0,B.Cb,B.Cd]);this.I0.CI(this.O0);this.Zn.AQ=[B=this.Zn,B.NC];this.
Zw.AQ=[B=this.Zw,B.NC];this.Zt.AQ=[B=this.Zt,B.NC];this.Zx.AQ=[B=this.Zx,B.NC];this.
Zo.AQ=[B=this.Zo,B.NC];this.Zr.AQ=[B=this.Zr,B.NC];this.Zu.AQ=[B=this.Zu,B.NC];this.
Zv.AQ=[B=this.Zv,B.NC];this.Zq.AQ=[B=this.Zq,B.NC];},_Done:function(){this.__proto__=
C.Ch;this.I0._Done();this.Zn._Done();this.Zw._Done();this.Zt._Done();this.Zx._Done(
);this.Zo._Done();this.Zr._Done();this.Zu._Done();this.Zv._Done();this.Zq._Done(
);this.O0._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this
);this.I0._ReInit();this.Zn._ReInit();this.Zw._ReInit();this.Zt._ReInit();this.Zx.
_ReInit();this.Zo._ReInit();this.Zr._ReInit();this.Zu._ReInit();this.Zv._ReInit(
);this.Zq._ReInit();this.O0._ReInit();this.Jk(A.aaR(A.acf.Settings));this.I0.T(A.
aaR(A.acf.Language));this.Zn.T(A.aaR(A.acf.AC0));this.Zw.T(A.aaR(A.acf.AHB));this.
Zt.T(A.aaR(A.acf.Temperature));this.Zx.T(A.aaR(A.acf.ACX));this.Zo.T(A.aaR(A.acf.
Device));this.Zr.T(A.aaR(A.acf.AsF));this.Zu.T(A.aaR(A.acf.LinkTransponder));this.
Zv.T(A.aaR(A.acf.UnlinkTransponder));this.Zq.T(A.aaR(A.acf.ADd));},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.I0)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Zn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zw)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Zt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zx)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Zo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zr)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Zu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zv
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.O0)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MainSettingsScreen"
};C.AM1={EW:null,Init:function(aArg){this.EW.AhJ(A._NewObject(A.Core.Bq,0).Initialize(
A._GetAutoObject(A.Device.Helper).Dt()).Format(A.aaR(A.acf.Ahb)));},AU9:function(
){this.EW.Afe(this.APt());this.AaR=!this.EW.E3.A0;},Ai8:function(G){this.EW.AhJ(
A._NewObject(A.Core.Bq,0).Initialize(A._GetAutoObject(A.Device.Helper).Dt()).Format(
A.aaR(A.acf.Ahb)));this.AU9();if(A._GetAutoObject(A.Device.Helper).W.TimestampLastTemperature>
0)this.Dm(A.aaR(A.acf.A88));else this.Dm(A.aaR(A.acf.ArP));this.An();},APt:function(
){var BD=A._NewObject(C.AqL,0);var QE=A._GetAutoObject(A.Device.Helper).AOM(A._GetAutoObject(
A.Device.Helper).Dt());var Dy=A._GetAutoObject(A.Device.Helper).AqH(QE-(86400*this.
MN));BD.AnO(A0b);BD.Ri([].concat(0,BD.Go.slice(1,4)));BD.Ri(A.abN(BD.Go,(QE-Dy)|
0));BD.Ri(A.abP(BD.Go,3400));BD.Ri([].concat(BD.Go.slice(0,3),4200));var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();BD.Axb(Gl);BD.Yx();if(Gl>0){var O=0;while(O<Gl){var Ap$=
A._GetAutoObject(A.Device.Device).Bt.CH(O,7);var Aqa=A._GetAutoObject(A.Device.Device
).Bt.Hx(O,6)-Dy;if(Ap$>0)BD.Aqw(Aqa,Ap$);O=O+1;}}return BD;},_Init:function(aArg
){C.Li._Init.call(this,aArg);C.Are._Init.call(this.EW={I:this},0);this.__proto__=
C.AM1;this.EW.H(A0c);this.EW.T(A.aaR(A.acf.Temperature));this.EW.AFH(C.AHl);this.
J(this.EW,-2);this.Init(aArg);},_Done:function(){this.__proto__=C.Li;this.EW._Done(
);C.Li._Done.call(this);},_ReInit:function(){C.Li._ReInit.call(this);this.EW._ReInit(
);this.EW.T(A.aaR(A.acf.Temperature));},_Mark:function(D){var B;C.Li._Mark.call(
this,D);if((B=this.EW)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoTemperatureGraph"
};C.AM2={Aaj:null,Pi:null,Ag8:null,AaR:false,Init:function(aArg){this.Aaj.AhJ(A.
_NewObject(A.Core.Bq,0).Initialize(A._GetAutoObject(A.Device.Helper).Dt()).Format(
A.aaR(A.acf.Ahb)));},Aj:function(Ae){C.Ea.Aj.call(this,Ae);this.Ag8.Y(this.AaR);
},CC:function(G){var B;C.Ea.CC.call(this,G);A.zX([this,this.Ai8],[B=A._GetAutoObject(
A.Device.Helper),B.Vf,B.Vi],0);A.zV([this,this.Ai8],A._GetAutoObject(A.Device.Device
).Bt,0);A.zX([this,this.Ams],[B=A._GetAutoObject(A.Device.Helper).W,B.Rh,B.OnSetId
],0);A.pe([this,this.Ams],this);},E7:function(G){var B;A.z$([this,this.Ai8],[B=A.
_GetAutoObject(A.Device.Helper),B.Vf,B.Vi],0);A.z9([this,this.Ai8],A._GetAutoObject(
A.Device.Device).Bt,0);A.z$([this,this.Ams],[B=A._GetAutoObject(A.Device.Helper).
W,B.Rh,B.OnSetId],0);C.Ea.E7.call(this,G);},Ams:function(G){var FB=A._NewObject(
A.Device.Filter,0);var HZ=A._NewObject(A.Device.Int32FilterCriterion,0);HZ.Initialize(
1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CX(HZ);A._GetAutoObject(A.Device.
Device).Bt.Bk(FB);},Ai8:function(G){this.Aaj.AhJ(A._NewObject(A.Core.Bq,0).Initialize(
A._GetAutoObject(A.Device.Helper).Dt()).Format(A.aaR(A.acf.Ahb)));this.BpB();this.
An();},BpB:function(){var B;var Gl=A._GetAutoObject(A.Device.Device).Bt.B8();var
Lg=A._NewObject(C.AqL,0);var VH=A._NewObject(C.AqL,0);var QE=A._GetAutoObject(A.
Device.Helper).AOM(A._GetAutoObject(A.Device.Helper).Dt());var Dy=A._GetAutoObject(
A.Device.Helper).AqH(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);Lg.Ri([].concat(
0,Lg.Go.slice(1,4)));Lg.Ri(A.abN(Lg.Go,(QE-Dy)|0));Lg.Ri(A.abP(Lg.Go,0));Lg.Ri([
].concat(Lg.Go.slice(0,3),150000));Lg.AnO(A0d);VH.Ri([].concat(0,VH.Go.slice(1,4
)));VH.Ri(A.abN(VH.Go,(QE-Dy)|0));VH.Ri(A.abP(VH.Go,0));VH.Ri([].concat(VH.Go.slice(
0,3),1500));VH.AnO(A0e);Lg.Axb(Gl);Lg.Yx();VH.Axb(Gl);VH.Yx();if(Gl>0){var O=0;var
AaT=0;var AAH=0;var AKI=0;var A23=0;var Bed=true;while(O<Gl){var Amn=A._GetAutoObject(
A.Device.Device).Bt.CH(O,8);var Aa7=A._GetAutoObject(A.Device.Device).Bt.Hx(O,6)-
Dy;if(Amn>0){Lg.Aqw(Aa7,Amn);if(!A23){A23=Aa7;AKI=Amn;}if(AAH>0){var LT=A._GetAutoObject(
A.Device.Helper).Mn(AAH,Aa7);if(!!LT){var F_=A._GetAutoObject(A.acj.DV).AlO(LT,AaT
,Amn);if(Bed){VH.Aqw(AAH,F_);Bed=false;}VH.Aqw(Aa7,F_);}}AaT=Amn;AAH=Aa7;}O=O+1;
}var Ad3=A.acf.Bh9;var F_=A._GetAutoObject(A.Device.Helper).Bj_(A23,AAH,AKI,AaT);
Ad3=A._GetAutoObject(A.Device.Helper).MX(Ad3,Pn,F_.toFixed());Ad3=A._GetAutoObject(
A.Device.Helper).MX(Ad3,AyA,A._GetAutoObject(A.acj.DV).AaN());this.Pi.Iq.R(Ad3);
}this.AaR=!Lg.A0;if(this.AaR)this.Pi.Iq.R(A.jV);(C.Pi.isPrototypeOf(B=this.Pi.EW
)?B:null).AnJ([B=A._GetAutoObject(A.Device.Helper).W,B.P9,B.EF]);this.Aaj.Afe(Lg
);this.Pi.Afe(VH);},_Init:function(aArg){C.Ea._Init.call(this,aArg);C.Are._Init.
call(this.Aaj={I:this},0);C.Are._Init.call(this.Pi={I:this},0);C.Ak4._Init.call(
this.Ag8={I:this},0);this.__proto__=C.AM2;this.Aaj.H(A0f);this.Aaj.T(A.aaR(A.acf.
AfM));this.Aaj.AFH(C.ANx);this.Pi.H(A0g);this.Pi.T(A.aaR(A.acf.AHG));this.Pi.AFH(
C.Pi);this.Ag8.H(Vb);this.Ag8.R(A.aaR(A.acf.Akw));this.J(this.Aaj,0);this.J(this.
Pi,0);this.J(this.Ag8,0);this.Init(aArg);},_Done:function(){this.__proto__=C.Ea;
this.Aaj._Done();this.Pi._Done();this.Ag8._Done();C.Ea._Done.call(this);},_ReInit:
function(){C.Ea._ReInit.call(this);this.Aaj._ReInit();this.Pi._ReInit();this.Ag8.
_ReInit();this.Aaj.T(A.aaR(A.acf.AfM));this.Pi.T(A.aaR(A.acf.AHG));this.Ag8.R(A.
aaR(A.acf.Akw));},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Aaj
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pi)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ag8)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoWeightsGraph"
};C.AMZ={AvB:null,AvA:null,AxP:null,Au_:null,VU:null,AbH:null,AbG:null,AcF:null,
Afy:null,Init:function(aArg){this.VU.AhJ(A._NewObject(A.Core.Bq,0).Initialize(A.
_GetAutoObject(A.Device.Helper).Dt()).Format(A.aaR(A.acf.Ahb)));},A5u:function(G
){this.VU.Acp(this.Au_);this.AbH.Acp(this.AvB);this.AbG.Acp(this.AvA);this.AcF.Acp(
this.AxP);},AxO:function(){var Gl=A._GetAutoObject(A.Device.Device).Bt.B8();this.
Au_=A._NewObject(C.AjG,0);this.AvB=A._NewObject(C.AjG,0);this.AvA=A._NewObject(C.
AjG,0);this.AxP=A._NewObject(C.AjG,0);if(Gl>0){var O=Gl-1;while(O>=0){var D$=A._GetAutoObject(
A.Device.Device).Bt.Hx(O,6);this.AtR(this.Au_,O,3,D$);this.AtR(this.AvB,O,2,D$);
this.AtR(this.AvA,O,5,D$);this.AtR(this.AxP,O,4,D$);O=O-1;}}this.AaR=!(((this.Au_.
A0+this.AvA.A0)+this.AvB.A0)+this.AxP.A0);A.pe([this,this.A5u],this);},AtR:function(
A12,Ad,A11,Qy){var AlK=A._GetAutoObject(A.Device.Device).Bt.Je(Ad,A11);if(!!AlK)
A12.OJ(AlK,Qy);},Acn:function(E){if(this.MN===E)return;C.Li.Acn.call(this,E);if(
!!this.VU)this.VU.Acn(E);if(!!this.AbH)this.AbH.Acn(E);if(!!this.AbG)this.AbG.Acn(
E);if(!!this.AcF)this.AcF.Acn(E);this.Afy.Acn(E);},Ai8:function(G){this.VU.AhJ(A.
_NewObject(A.Core.Bq,0).Initialize(A._GetAutoObject(A.Device.Helper).Dt()).Format(
A.aaR(A.acf.Ahb)));this.AxO();if(A._GetAutoObject(A.Device.Helper).W.TimestampLastAssessment>
0)this.Dm(A.aaR(A.acf.Blx));else this.Dm(A.aaR(A.acf.AnA));this.An();},_Init:function(
aArg){C.Li._Init.call(this,aArg);C.AhN._Init.call(this.VU={I:this},0);C.AhN._Init.
call(this.AbH={I:this},0);C.AhN._Init.call(this.AbG={I:this},0);C.AhN._Init.call(
this.AcF={I:this},0);C.AU6._Init.call(this.Afy={I:this},0);this.__proto__=C.AMZ;
this.Dm(A.aaR(A.acf.AnA));this.VU.H(A0h);this.VU.R(A.aaR(A.acf.AGM));this.AbH.H(
A0i);this.AbH.R(A.aaR(A.acf.Feed));this.AbG.H(A0j);this.AbG.R(A.aaR(A.acf.AGO));
this.AcF.H(AI3);this.AcF.R(A.aaR(A.acf.AGP));this.Afy.H(A0k);this.J(this.VU,-1);
this.J(this.AbH,-1);this.J(this.AbG,-1);this.J(this.AcF,-1);this.J(this.Afy,-1);
this.Init(aArg);},_Done:function(){this.__proto__=C.Li;this.VU._Done();this.AbH.
_Done();this.AbG._Done();this.AcF._Done();this.Afy._Done();C.Li._Done.call(this);
},_ReInit:function(){C.Li._ReInit.call(this);this.VU._ReInit();this.AbH._ReInit(
);this.AbG._ReInit();this.AcF._ReInit();this.Afy._ReInit();this.Dm(A.aaR(A.acf.AnA
));this.VU.R(A.aaR(A.acf.AGM));this.AbH.R(A.aaR(A.acf.Feed));this.AbG.R(A.aaR(A.
acf.AGO));this.AcF.R(A.aaR(A.acf.AGP));},_Mark:function(D){var B;C.Li._Mark.call(
this,D);if((B=this.AvB)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvA)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AxP)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Au_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.VU)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AbH)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbG)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AcF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Afy)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoRatingsGraph"
};C.AM0={EW:null,W1:null,Aez:null,A3o:false,Init:function(aArg){this.W1.AhJ(A._NewObject(
A.Core.Bq,0).Initialize(A._GetAutoObject(A.Device.Helper).Dt()).Format(A.aaR(A.acf.
Ahb)));},Bl:function(aSize){C.Li.Bl.call(this,aSize);this.Aez.H(this.EW.M);},Aj:
function(Ae){C.Li.Aj.call(this,Ae);var BDd=!this.AaR&&this.A3o;if(A._GetAutoObject(
A.Device.Helper).W.TimestampLastTemperature>0)this.Aez.R(A.aaR(A.acf.A88));else this.
Aez.R(A.aaR(A.acf.ArP));if((A._GetAutoObject(A.Device.Helper).W.TimestampLastTemperature>
0)||(A._GetAutoObject(A.Device.Helper).W.TimestampLastAssessment>0))this.Dm(A.aaR(
A.acf.Bly));else this.Dm(A.aaR(A.acf.Blz));this.Aez.Y(BDd);},Ai8:function(G){this.
W1.AhJ(A._NewObject(A.Core.Bq,0).Initialize(A._GetAutoObject(A.Device.Helper).Dt(
)).Format(A.aaR(A.acf.Ahb)));this.AaR=true;this.A3o=true;this.AxO();this.AU9();this.
An();},AU9:function(){this.EW.Afe(this.APt());if(!!this.EW.E3&&(this.EW.E3.A0>0)
){this.AaR=false;this.A3o=false;}},APt:function(){var BD=A._NewObject(C.AqL,0);var
QE=A._GetAutoObject(A.Device.Helper).AOM(A._GetAutoObject(A.Device.Helper).Dt());
var Dy=A._GetAutoObject(A.Device.Helper).AqH(QE-(86400*this.MN));BD.AnO(A0l);BD.
Ri([].concat(0,BD.Go.slice(1,4)));BD.Ri(A.abN(BD.Go,(QE-Dy)|0));BD.Ri(A.abP(BD.Go
,3400));BD.Ri([].concat(BD.Go.slice(0,3),4200));var Gl=A._GetAutoObject(A.Device.
Device).Bt.B8();BD.Axb(Gl);BD.Yx();if(Gl>0){var O=0;while(O<Gl){var Ap$=A._GetAutoObject(
A.Device.Device).Bt.CH(O,7);var Aqa=A._GetAutoObject(A.Device.Device).Bt.Hx(O,6)-
Dy;if(Ap$>0)BD.Aqw(Aqa,Ap$);O=O+1;}}return BD;},Bkn:function(){var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();if(Gl>0){var Bg0=A._NewObject(C.AjG,0);var O=Gl-1;while(
O>=0){var D6=A._NewObject(A.Device.Rating,0);D6.EX(O,A._GetAutoObject(A.Device.Device
).Bt);var L5=A._GetAutoObject(A.Device.Helper).ADD(D6);if(!!L5)Bg0.OJ(L5,D6.Timestamp
);O=O-1;}return Bg0;}else return null;},AxO:function(){this.W1.Acp(this.Bkn());if(
!!this.W1.Oi&&(this.W1.Oi.A0>0))this.AaR=false;},_Init:function(aArg){C.Li._Init.
call(this,aArg);C.Are._Init.call(this.EW={I:this},0);C.AhN._Init.call(this.W1={I:
this},0);C.Ak4._Init.call(this.Aez={I:this},0);this.__proto__=C.AM0;this.EW.H(Atw
);this.EW.T(A.aaR(A.acf.Temperature));this.EW.AFH(C.AHl);this.W1.H(A0m);this.W1.
R(A.aaR(A.acf.Rating));this.Aez.H(Atw);this.J(this.EW,-2);this.J(this.W1,-2);this.
J(this.Aez,-1);this.Init(aArg);},_Done:function(){this.__proto__=C.Li;this.EW._Done(
);this.W1._Done();this.Aez._Done();C.Li._Done.call(this);},_ReInit:function(){C.
Li._ReInit.call(this);this.EW._ReInit();this.W1._ReInit();this.Aez._ReInit();this.
EW.T(A.aaR(A.acf.Temperature));this.W1.R(A.aaR(A.acf.Rating));},_Mark:function(D
){var B;C.Li._Mark.call(this,D);if((B=this.EW)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.W1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aez)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoSummaryGraph"};C.W8={Q:null,GA:null,GB:null
,Q2:null,AM:0,Gt:0,Gg:100,FM:0,Init:function(aArg){},H1:function(G){this.FM=1;C.
Ej.H1.call(this,G);},Bl:function(aSize){C.Ej.Bl.call(this,aSize);this.Q2.H([0,aSize[
1]-40,40,aSize[1]]);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);this.Q2.Y(this.Gt!==
this.Gg);this.Q2.L(this.V.AR);if((this.FM===4)||(this.FM===5))this.Q2.L(A.jb.E5);
},Amg:function(G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.Aze],this);
this.Bo.Aq(false);}this.Bo.Aq(true);},QK:function(G){if(this.FM===5)A.pe([this,this.
Aze],this);if(this.FM===4)A.pe([this,this.Azf],this);if(this.FM===1)A.pe(this.AQ
,this);this.FM=0;this.An();},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,
F[1].call(F[0])));},Adb:function(s){this.C7(s);},Au:function(E){if(A.aaZ(this.Q,
E))return;if(!!this.Q)A.z$([this,this.Adb],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.Adb],E,0);if(!!E)A.pe([this,this.Adb],this);},Amh:function(G){this.FM=4;this.
An();if(this.Bo.Bw){A.pe([this,this.Azf],this);this.Bo.Aq(false);}this.Bo.Aq(true
);},Kk:function(G){this.FM=0;},Azf:function(s){this.Kk(s);},Kf:function(G){this.
FM=0;},Aze:function(s){this.Kf(s);},By:function(E){if(E<this.Gt)E=this.Gt;if(E>this.
Gg)E=this.Gg;if(this.AM===E)return;this.AM=E;this.An();},Gh:function(E){if(this.
Gt===E)return;this.Gt=E;this.An();},EY:function(E){if(this.Gg===E)return;this.Gg=
E;this.An();},_Init:function(aArg){C.Ej._Init.call(this,aArg);A.Core.BG._Init.call(
this.GA={I:this},0);A.Core.BG._Init.call(this.GB={I:this},0);A.acg.Ap._Init.call(
this.Q2={I:this},0);this.__proto__=C.W8;this.H(KL);this.GA.Filter=5;this.GB.Filter=
4;this.Background.H(KL);this.V.H(Ac5);this.V.R(LL);this.Q2.H(AyV);this.J(this.Q2
,0);this.GA.BH=[this,this.Amg];this.GA.D3=[this,this.Amg];this.GB.BH=[this,this.
Amh];this.GB.D3=[this,this.Amh];this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak
));this.V.Co(null);this.Q2.Ax(A.aaL(A.ach.ANl));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ej;this.GA._Done();this.GB._Done();this.Q2._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.GA._ReInit();this.GB.
_ReInit();this.Q2._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));}
,_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
GB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q2)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::SettingsItemBaseVertically"};C.AVv={AC:null,CO:null,HQ:
null,Bl:function(aSize){C.W8.Bl.call(this,aSize);this.CO.H([this.Q2.M[2],this.Q2.
M[1],this.M[2],this.Q2.M[3]]);},Aj:function(Ae){C.W8.Aj.call(this,Ae);this.CO.AbY(
0,this.CO.A0-1);if(this.Gt!==this.Gg)this.Q2.Y(true);},Init:function(aArg){},C7:
function(G){var F;if(!!this.Q&&!!this.AC)this.By(this.AC.D0((F=this.Q,F[1].call(
F[0]))));},Kk:function(G){var F;var BQ=this.AM;C.W8.Kk.call(this,G);this.By(this.
AM+1);if(this.AM!==BQ){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[0],this.AC.C9(
this.AM)));A.abo(this.Q,0);}},Kf:function(G){var F;var BQ=this.AM;C.W8.Kf.call(this
,G);this.By(this.AM-1);if(this.AM!==BQ){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(
F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(E){var QQ=0;if(this.Gt
!==this.Gg){if(E<this.Gt){E=this.Gg;QQ=-this.CO.GT*this.CO.A0;}if(E>this.Gg){E=this.
Gt;QQ=this.CO.GT;}}C.W8.By.call(this,E);if(!!QQ)this.CO.Gi(QQ);this.CO.GX(this.AM
);this.CO.HL(this.CO.Gw,true,this.HQ,null);},Ho:function(G){var B;var Gk=this.CO.
G8;var CA=(C.CG.isPrototypeOf(B=this.CO.Ck)?B:null);if(!CA)return;CA.S(this.V.B_
);CA.AZ(A.aaL(A.fl.Ag));CA.L(this.V.AR);if(!!this.AC)CA.R(this.AC.Ge(Gk));else CA.
R(Xw);CA.H(A.abK(CA.M,[(B=this.CO.M)[2]-B[0],this.CO.GT]));},CI:function(E){if(this.
AC===E)return;this.AC=E;if(!!this.AC){this.Gh(0);this.EY(this.AC.Dx()-1);this.CO.
JG(this.AC.Dx());this.CO.AbY(0,this.CO.A0-1);}},_Init:function(aArg){C.W8._Init.
call(this,aArg);A.Core.CO._Init.call(this.CO={I:this},0);A.acl.Gp._Init.call(this.
HQ={I:this},0);this.__proto__=C.AVv;this.H(KL);this.Q2.H(A0n);this.CO.Afl(40);this.
CO.Oe(C.CG);this.HQ.WZ(23);this.HQ.HR(1);this.HQ.Fu(200);this.J(this.CO,0);this.
V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.CO.Ho=[this,this.Ho];this.Init(
aArg);},_Done:function(){this.__proto__=C.W8;this.CO._Done();this.HQ._Done();C.W8.
_Done.call(this);},_ReInit:function(){C.W8._ReInit.call(this);this.CO._ReInit();
this.HQ._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;C.W8._Mark.call(this,D);if((B=this.AC)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.CO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HQ)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemGroupVertically"};C.Sc={AL8:0
,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.AHG));if(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing!==A._GetAutoObject(A.Device.Helper).W.
TimestampLastWeighing)this.KG((A._GetAutoObject(A.Device.Converter).Alj(this.AL8
)+CK)+A._GetAutoObject(A.acj.DV).Agj());else this.KG(A.aaR(A.acf.Unknown));},Ci:
function(G){C.FC.Ci.call(this,G);this.AL8=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight-
A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight;this.An();},_Init:function(aArg
){C.FC._Init.call(this,aArg);this.__proto__=C.Sc;},_className:"Application::AnimalInfoItemWeightGain"
};C.AP8={Bc:null,Dg:null,Init:function(aArg){var B;A.zX([this,this.NH],[B=A._GetAutoObject(
A.Device.Device),B.AE2,B.AJj],0);},DY:function(G){C.IU.DY.call(this,G);this.Dg.Ax(
A._GetAutoObject(A.Device.Converter).Bil(A._GetAutoObject(A.Device.Device).Ea));
},_Init:function(aArg){C.IU._Init.call(this,aArg);A.acg.C_._Init.call(this.Bc={I:
this},0);A.acg.Ap._Init.call(this.Dg={I:this},0);this.__proto__=C.AP8;this.Bc.DE(
AyW);this.Bc.DO(AyX);this.Bc.L(A.jb.Bc);this.Dg.H(A0o);this.Dg.L(A.jb.Text);this.
J(this.Bc,0);this.J(this.Dg,0);this.Dg.Ax(A.aaL(A.ach.Aj6));this.Init(aArg);},_Done:
function(){this.__proto__=C.IU;this.Bc._Done();this.Dg._Done();C.IU._Done.call(this
);},_ReInit:function(){C.IU._ReInit.call(this);this.Bc._ReInit();this.Dg._ReInit(
);},_Mark:function(D){var B;C.IU._Mark.call(this,D);if((B=this.Bc)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSelectedAnimalIdInfo"
};C.AN9={Z2:null,KK:null,MC:null,Timer:null,ACO:3,Aj:function(Ae){C.AB.Aj.call(this
,Ae);this.Z2.R(A._GetAutoObject(A.Device.Helper).MX(A.aaR(A.acf.BrW),Pn,this.ACO.
toFixed()));},CC:function(G){this.Timer.Aq(true);},E7:function(G){this.Timer.Aq(
false);},BCs:function(G){if(this.ACO>1){this.ACO=this.ACO-1;this.An();}else{this.
Timer.Aq(false);A._GetAutoObject(A.Device.Device).AxX();}},_Init:function(aArg){
C.AB._Init.call(this,aArg);A.acg.Text._Init.call(this.Z2={I:this},0);A.acg.Text.
_Init.call(this.KK={I:this},0);A.acg.Ap._Init.call(this.MC={I:this},0);A.Core.Timer.
_Init.call(this.Timer={I:this},0);this.__proto__=C.AN9;this.Background.L(A.jb.CV
);this.N.Y(true);this.Z2.H(AI4);this.Z2.LB(true);this.Z2.R(A.jV);this.Z2.L(A.jb.
Text);this.KK.H(AtA);this.KK.LB(true);this.KK.R(A.aaR(A.acf.A6m));this.KK.L(A.jb.
Text);this.MC.H(AI5);this.J(this.Z2,0);this.J(this.KK,0);this.J(this.MC,0);this.
Z2.S(A.aaL(A.fl.Ag));this.KK.S(A.aaL(A.fl.Ag));this.MC.Ax(A.aaL(A.ach.ACi));this.
Timer.MS=[this,this.BCs];},_Done:function(){this.__proto__=C.AB;this.Z2._Done();
this.KK._Done();this.MC._Done();this.Timer._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.Z2._ReInit();this.KK._ReInit();this.MC._ReInit(
);this.Timer._ReInit();this.KK.R(A.aaR(A.acf.A6m));this.Z2.S(A.aaL(A.fl.Ag));this.
KK.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Z2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KK)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.MC)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Timer)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::ControlledPowerOffScreen"};C.ANQ={KK:null,AmO:null
,QU:null,CS:function(){this.An();},Aj:function(Ae){C.Aeo.Aj.call(this,Ae);if(A._GetAutoObject(
A.Device.Device).Abm<=10)this.KK.R(A.aaR(A.acf.Bix));else this.KK.R(A.aaR(A.acf.
A6n));},_Init:function(aArg){C.Aeo._Init.call(this,aArg);A.acg.Text._Init.call(this.
KK={I:this},0);A.acg.Ap._Init.call(this.AmO={I:this},0);C.CG._Init.call(this.QU={
I:this},0);this.__proto__=C.ANQ;this.S_.H(A0p);this.MC.H(A0q);this.KK.H(A0r);this.
KK.LB(true);this.KK.L(A.jb.Text);this.AmO.H(AI5);this.QU.H(A0s);this.QU.Y(true);
this.QU.R(A.aaR(A.acf.AU7));this.QU.L(A.jb.Text);this.J(this.KK,0);this.J(this.AmO
,0);this.J(this.QU,0);this.KK.S(A.aaL(A.fl.Ag));this.AmO.Ax(A.aaL(A.ach.ACi));this.
QU.S(A.aaL(A.fl.Ag));this.QU.AZ(A.aaL(A.fl.Ak));this.QU.Co(A.aaL(A.fl.Bh));},_Done:
function(){this.__proto__=C.Aeo;this.KK._Done();this.AmO._Done();this.QU._Done();
C.Aeo._Done.call(this);},_ReInit:function(){C.Aeo._ReInit.call(this);this.KK._ReInit(
);this.AmO._ReInit();this.QU._ReInit();this.QU.R(A.aaR(A.acf.AU7));this.KK.S(A.aaL(
A.fl.Ag));this.QU.S(A.aaL(A.fl.Ag));this.QU.AZ(A.aaL(A.fl.Ak));this.QU.Co(A.aaL(
A.fl.Bh));this.CS();},_Mark:function(D){var B;C.Aeo._Mark.call(this,D);if((B=this.
KK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AmO)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.QU)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ChargeWarningScreen"
};C.AMM={_Init:function(aArg){C.Jc._Init.call(this,aArg);this.__proto__=C.AMM;this.
OM.Aq(false);this.OM.Af(false);this.OM.Y(false);},_className:"Application::AlarmListFilterScreen"
};C.AWx={_Init:function(aArg){C.Jc._Init.call(this,aArg);this.__proto__=C.AWx;this.
Ph.Aq(false);this.Ph.Af(false);this.Ph.Y(false);},_className:"Application::WatchListFilterScreen"
};C.APA={DY:function(G){C.Ky.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.
Converter).Aed(5));},_Init:function(aArg){C.Ky._Init.call(this,aArg);this.__proto__=
C.APA;},_className:"Application::HeaderControlListFilter"};C.AP_={DY:function(G){
C.Ky.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aed(6));},_Init:
function(aArg){C.Ky._Init.call(this,aArg);this.__proto__=C.AP_;},_className:"Application::HeaderWatchListFilter"
};C.AQc={D1:null,Np:null,_Init:function(aArg){C.Ub._Init.call(this,aArg);C.CG._Init.
call(this.D1={I:this},0);A.acg.Ap._Init.call(this.Np={I:this},0);this.__proto__=
C.AQc;this.D1.H(AoI);this.D1.R(A.aaR(A.acf.A6X));this.D1.L(A.jb.Text);this.Np.H(
A0t);this.Np.L(A.jb.Text);this.Np.A6(0x12);this.J(this.D1,-2);this.J(this.Np,0);
this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(A.fl.Bh));this.Np.Ax(A.aaL(A.ach.AD7)
);},_Done:function(){this.__proto__=C.Ub;this.D1._Done();this.Np._Done();C.Ub._Done.
call(this);},_ReInit:function(){C.Ub._ReInit.call(this);this.D1._ReInit();this.Np.
_ReInit();this.D1.R(A.aaR(A.acf.A6X));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(
A.fl.Bh));},_Mark:function(D){var B;C.Ub._Mark.call(this,D);if((B=this.D1)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Np)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdWatch"};C.ANL={Ci:function(Ad){C.AjN.Ci.call(this,Ad);if(
!!this.AY){var OA=this.AY.H7(Ad,8);var BD1=this.AY.SB(Ad,21);this.Abz.R(A._GetAutoObject(
A.Device.Helper).Mn(BD1,A._GetAutoObject(A.Device.Helper).Dt()).toFixed());this.
SJ.Y(OA);this.An();}},_Init:function(aArg){C.AjN._Init.call(this,aArg);this.__proto__=
C.ANL;},_className:"Application::CalfListWatchItem"};C.Ub={Ahm:null,Aho:null,_Init:
function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ahm={I:this},
0);A.acg.Ap._Init.call(this.Aho={I:this},0);this.__proto__=C.Ub;this.Ahm.H(A0u);
this.Ahm.L(A.jb.Text);this.Ahm.A6(0x12);this.Aho.H(A0v);this.Aho.L(A.jb.Text);this.
Aho.A6(0x12);this.Iw(this.DT,-1);this.J(this.Ahm,0);this.J(this.Aho,0);this.Ahm.
Ax(A.aaL(A.ach.Aru));this.Aho.Ax(A.aaL(A.ach.Ahi));},_Done:function(){this.__proto__=
C.Df;this.Ahm._Done();this.Aho._Done();C.Df._Done.call(this);},_ReInit:function(
){C.Df._ReInit.call(this);this.Ahm._ReInit();this.Aho._ReInit();},_Mark:function(
D){var B;C.Df._Mark.call(this,D);if((B=this.Ahm)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aho)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdFlags"
};C.AqL={Go:A.wg,OW:A.wf,Ri:function(E){if(A.aaY(this.Go,E))return;this.Go=E;},AnO:
function(E){if(A.aaX(this.OW,E))return;this.OW=E;},_Init:function(aArg){A.acv.ACN.
_Init.call(this,aArg);this.__proto__=C.AqL;},_className:"Application::BoundCoordList"
};C.AjN={Ug:null,WQ:null,Uh:null,WR:null,SJ:null,Zy:null,Abz:null,AP:null,A$:null
,Ec:null,LE:null,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize
);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[
0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Ug.H([this.
V.M[2],0,((aSize[0]*42)/100)|0,aSize[1]]);this.WQ.H(this.Ug.M);this.A$.H([this.Ug.
M[2]-1,0,this.Ug.M[2]+1,aSize[1]]);this.Uh.H([this.Ug.M[2],0,((aSize[0]*54)/100)|
0,aSize[1]]);this.WR.H(this.Uh.M);this.Ec.H([this.Uh.M[2]-1,0,this.Uh.M[2]+1,aSize[
1]]);this.SJ.H([this.Uh.M[2],0,((aSize[0]*65)/100)|0,aSize[1]]);this.Zy.H(this.SJ.
M);this.LE.H([this.SJ.M[2]-1,0,this.SJ.M[2]+1,aSize[1]]);this.Abz.H([this.SJ.M[2
],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);var Lf=this.V.AR;
this.Ug.AFr(Lf);this.WQ.L(Lf);this.Uh.AFr(Lf);this.WR.L(Lf);this.SJ.AFr(Lf);this.
Zy.L(Lf);this.Abz.L(Lf);this.Zy.Y(!this.SJ.Ft());},Ci:function(Ad){if(!this.AY)return;
this.Hu=Ad;var Mv=this.AY.CH(Ad,1);var Ih=this.AY.Am_(Ad,14);var AuL=this.AY.CH(
Ad,5);var L5=this.AY.Je(Ad,13);this.T(Mv.toFixed());if(!!L5){this.Ug.Y(true);this.
Ug.Aw3(A._GetAutoObject(A.acj.Assessment).Ben(L5));this.WQ.Y(false);}else{this.Ug.
Y(false);this.WQ.Y(true);}if(AuL>0){this.Uh.Y(true);this.Uh.Aw3(A._GetAutoObject(
A.acj.Assessment).Ben(A._GetAutoObject(A.Device.Converter).AsZ(Ih,AuL)));this.WR.
Y(false);}else{this.Uh.Y(false);this.WR.Y(true);}this.An();},_Init:function(aArg
){C.Ba._Init.call(this,aArg);C.Ks._Init.call(this.Ug={I:this},0);A.acg.Text._Init.
call(this.WQ={I:this},0);C.Ks._Init.call(this.Uh={I:this},0);A.acg.Text._Init.call(
this.WR={I:this},0);C.Ks._Init.call(this.SJ={I:this},0);A.acg.Text._Init.call(this.
Zy={I:this},0);A.acg.Text._Init.call(this.Abz={I:this},0);A.acg.AL._Init.call(this.
AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);A.acg.AL._Init.call(this.
Ec={I:this},0);A.acg.AL._Init.call(this.LE={I:this},0);this.__proto__=C.AjN;this.
WQ.H(A0w);this.WQ.R(AoJ);this.WR.H(AoK);this.WR.R(AoJ);this.SJ.Aw3(A.jb.Rx);this.
Zy.H(AoK);this.Zy.R(RE);this.AP.L(A.jb.Bc);this.A$.L(A.jb.Bc);this.Ec.L(A.jb.Bc);
this.LE.L(A.jb.Bc);this.J(this.Ug,0);this.J(this.WQ,0);this.J(this.Uh,0);this.J(
this.WR,0);this.J(this.SJ,0);this.J(this.Zy,0);this.J(this.Abz,0);this.J(this.AP
,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.LE,0);this.WQ.S(A.aaL(A.fl.Ag
));this.WR.S(A.aaL(A.fl.Ag));this.Zy.S(A.aaL(A.fl.Ag));this.Abz.S(A.aaL(A.fl.Ag)
);this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.Ug._Done();this.WQ.
_Done();this.Uh._Done();this.WR._Done();this.SJ._Done();this.Zy._Done();this.Abz.
_Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.LE._Done();C.Ba._Done.
call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.Ug._ReInit();this.WQ.
_ReInit();this.Uh._ReInit();this.WR._ReInit();this.SJ._ReInit();this.Zy._ReInit(
);this.Abz._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.
LE._ReInit();this.WQ.S(A.aaL(A.fl.Ag));this.WR.S(A.aaL(A.fl.Ag));this.Zy.S(A.aaL(
A.fl.Ag));this.Abz.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this
,D);if((B=this.Ug)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WQ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Uh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WR)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.SJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zy
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abz)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LE)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListFlagItem"};C.DS={PN:null,Ant:null
,E3:null,DS:null,ArG:0,ArH:0,A8o:0,Am1:0,AqY:0,Init:function(aArg){this.ATO(6);this.
ATP(8);this.AT0(A.jb.AV);this.AT1(3);},Aj:function(Ae){var B;A.Core.P.Aj.call(this
,Ae);this.DS.Bne([this.DS.Abu[0],(B=this.DS.M)[3]-B[1]]);this.W2(this);},ATN:function(
E){if(this.PN===E)return;this.PN=E;this.DS.ATN(E);},AT1:function(E){if(this.ArH===
E)return;this.ArH=E;this.DS.AT1(E);},AT0:function(E){if(this.ArG===E)return;this.
ArG=E;this.DS.AT0(E);this.DS.Bni(E);},W2:function(G){var B;while(!!this.DS.Ai)this.
HS(this.DS.Ai);if(!this.E3)return;this.DS.AnO([((this.E3.OW[0]*((B=this.M)[2]-B[
0]))/(this.E3.Go[2]-this.E3.Go[0]))|0,this.DS.OW[1]]);this.DS.AnO([this.DS.OW[0]
,((this.E3.OW[1]*((B=this.M)[3]-B[1]))/(this.E3.Go[3]-this.E3.Go[1]))|0]);var O;
var Dj=this.DS.OW[1];var D$;var A5F=this.E3.Go[1];var Blw=(((B=this.DS.M)[3]-B[1
])/this.DS.OW[1])|0;for(O=0;O<Blw;O=O+1){D$=A._NewObject(A.acg.Text,0);D$.H([0,((((
B=this.M)[3]-B[1])-(O*Dj))-(this.Ant.Ascent+this.Ant.Descent))+2,((B=this.M)[2]-
B[0])-this.ArH,(((B=this.M)[3]-B[1])-(O*Dj))+2]);D$.L(this.A8o);D$.S(this.Ant);D$.
A6(0x24);if(O>0)D$.R(this.AKi(A5F));else D$.R(this.AKS());A5F=A5F+this.E3.OW[1];
this.J(D$,0);}},BHI:function(s){this.W2(s);},Bn9:function(E){if(this.Ant===E)return;
this.Ant=E;this.An();},AzO:function(A1H){var B;if(!this.E3||(this.E3.Go[3]===this.
E3.Go[1]))return 0;return(((A1H-this.E3.Go[1])*((B=this.M)[3]-B[1]))/(this.E3.Go[
3]-this.E3.Go[1]))|0;},Afe:function(E){if(this.E3===E)return;this.E3=E;if(!E)this.
DS.Afe(null);else{var BD=A._NewObject(A.acv.ACN,0);BD.Axb(this.E3.AEI);BD.Yx();var
JK=E.AlY;while(!!JK){BD.Aqw(this.BzW(JK.Qk),this.BzX(JK.Ql));JK=JK.Ai;}this.DS.Afe(
BD);this.An();}},BzW:function(Bx9){var B;if(!this.E3||(this.E3.Go[2]===this.E3.Go[
0]))return 0;return((Bx9-this.E3.Go[0])*((B=this.M)[2]-B[0]))/(this.E3.Go[2]-this.
E3.Go[0]);},BzX:function(A1H){var B;if(!this.E3||(this.E3.Go[3]===this.E3.Go[1])
)return 0;return((A1H-this.E3.Go[1])*((B=this.M)[3]-B[1]))/(this.E3.Go[3]-this.E3.
Go[1]);},AKi:function(Ao6){return Ao6.toFixed();},AKS:function(){return A.jV;},ATP:
function(E){if(this.Am1===E)return;this.Am1=E;this.DS.ATP(E);},ATO:function(E){if(
this.AqY===E)return;this.AqY=E;this.DS.ATO(E);},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acv.DS._Init.call(this.DS={I:this},0);this.__proto__=C.DS;this.
H(AI6);this.A8o=A.jb.Text;this.DS.A1(0x3F);this.DS.H(AI6);this.DS.Box(A0x);this.
DS.Bm4(A.jb.Rx);this.DS.BnR(A.jb.Bc);this.DS.BoU(A.jb.Rx);this.J(this.DS,0);this.
PN=A.aaL(A.acv.AC6);this.Ant=A.aaL(A.fl.Bh);this.Init(aArg);},_Done:function(){this.
__proto__=A.Core.P;this.DS._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.DS._ReInit();this.Bn9(A.aaL(A.fl.Bh));},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.PN)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ant)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.E3)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DS)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::Graph"};C.ANx={AKi:function(Ao6){return A._GetAutoObject(
A.Device.Converter).Ayo(Ao6,0);},AKS:function(){return A._GetAutoObject(A.acj.DV
).Agj();},_Init:function(aArg){C.DS._Init.call(this,aArg);this.__proto__=C.ANx;}
,_className:"Application::BodyWeightGraph"};C.Pi={JW:null,EA:null,Em:null,Ga:null
,IQ:null,IR:null,Init:function(aArg){this.ATN(null);},W2:function(G){var B;var F;
C.DS.W2.call(this,G);var ALn=0;var AMb=0;if(!!this.JW){ALn=this.AzO(A._GetAutoObject(
A.Device.Helper).ADC((F=this.JW,F[1].call(F[0]))));AMb=this.AzO(A._GetAutoObject(
A.Device.Helper).ADB((F=this.JW,F[1].call(F[0]))));}this.Ga.H(A.abP(this.Ga.M,0)
);this.Ga.H([].concat(this.Ga.M.slice(0,3),((B=this.M)[3]-B[1])-AMb));this.IQ.H(
A.abO(this.IQ.M,(this.Ga.M[3]-((((B=this.IQ.M)[3]-B[1])/2)|0))-2));this.Em.H(A.abP(
this.Em.M,this.Ga.M[3]));this.Em.H([].concat(this.Em.M.slice(0,3),((B=this.M)[3]-
B[1])-ALn));this.IR.H(A.abO(this.IR.M,(this.Em.M[3]-((((B=this.IR.M)[3]-B[1])/2)|
0))+2));this.EA.H(A.abP(this.EA.M,this.Em.M[3]));this.EA.H([].concat(this.EA.M.slice(
0,3),(B=this.M)[3]-B[1]));},AKi:function(Ao6){return A._GetAutoObject(A.Device.Converter
).Tm(Ao6,0,true);},AKS:function(){return A._GetAutoObject(A.acj.DV).AaN();},AnJ:
function(E){if(A.aaZ(this.JW,E))return;if(!!this.JW)A.z$([this,this.AiZ],this.JW
,0);this.JW=E;if(!!E)A.zX([this,this.AiZ],E,0);if(!!E)A.pe([this,this.AiZ],this);
},AiZ:function(G){this.An();},_Init:function(aArg){C.DS._Init.call(this,aArg);A.
acg.AL._Init.call(this.EA={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.
acg.AL._Init.call(this.Ga={I:this},0);A.acg.AL._Init.call(this.IQ={I:this},0);A.
acg.AL._Init.call(this.IR={I:this},0);this.__proto__=C.Pi;this.EA.A1(0xD);this.EA.
H(Aas);this.EA.L(A.jb.Gn);this.Em.A1(0xD);this.Em.H(Tq);this.Em.L(A.jb.Ib);this.
Ga.A1(0xD);this.Ga.H(Aar);this.Ga.L(A.jb.E5);this.IQ.A1(0xD);this.IQ.H(Qr);this.
IQ.AwP(A.jb.Ib);this.IQ.AwQ(A.jb.Ib);this.IQ.AwS(A.jb.E5);this.IQ.AwR(A.jb.E5);this.
IR.A1(0xD);this.IR.H(Xv);this.IR.AwP(A.jb.Gn);this.IR.AwQ(A.jb.Gn);this.IR.AwS(A.
jb.Ib);this.IR.AwR(A.jb.Ib);this.J(this.EA,-1);this.J(this.Em,-1);this.J(this.Ga
,-1);this.J(this.IQ,-1);this.J(this.IR,-1);this.Init(aArg);},_Done:function(){this.
__proto__=C.DS;this.EA._Done();this.Em._Done();this.Ga._Done();this.IQ._Done();this.
IR._Done();C.DS._Done.call(this);},_ReInit:function(){C.DS._ReInit.call(this);this.
EA._ReInit();this.Em._ReInit();this.Ga._ReInit();this.IQ._ReInit();this.IR._ReInit(
);},_Mark:function(D){var B;C.DS._Mark.call(this,D);if((B=this.JW)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.EA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Em)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ga)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.IQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IR)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::WeightGainGraph"};C.Are={EW:null,E3:null,Sp:null,Iq:
null,Bc:null,Ax7:A.jV,DM:A.jV,APv:null,Init:function(aArg){},Bl:function(aSize){
A.Core.P.Bl.call(this,aSize);this.Bc.H([].concat([0,aSize[1]-2],aSize));this.Sp.
H([30,0,aSize[0]-2,30]);this.Iq.H(this.Sp.M);if(!!this.EW)this.EW.H([30,this.Sp.
M[3],aSize[0],this.Bc.M[1]]);},AhJ:function(E){if(this.Ax7===E)return;this.Ax7=E;
this.Iq.R(E);},T:function(E){if(this.DM===E)return;this.DM=E;this.Sp.R(E);},AFH:
function(E){if(this.APv===E)return;this.APv=E;this.Bqd(this);},Bqd:function(G){var
B;if(!!this.EW)this.HS(this.EW);this.EW=(C.DS.isPrototypeOf(B=A._NewObject(this.
APv,0))?B:null);if(!!this.EW){this.EW.H(A0y);this.EW.Afe(this.E3);this.J(this.EW
,0);}},Afe:function(E){if(this.E3===E)return;this.E3=E;if(!!this.EW)this.EW.Afe(
E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text._Init.call(this.
Sp={I:this},0);A.acg.Text._Init.call(this.Iq={I:this},0);A.acg.AL._Init.call(this.
Bc={I:this},0);this.__proto__=C.Are;this.H(Ac7);this.Aq(false);this.Sp.H(A0z);this.
Sp.A6(0x11);this.Sp.R(LL);this.Sp.L(A.jb.Text);this.Iq.A6(0x14);this.Iq.R(A.jV);
this.Iq.L(A.jb.Text);this.Bc.H(A0A);this.Bc.L(A.jb.Bc);this.J(this.Sp,0);this.J(
this.Iq,0);this.J(this.Bc,0);this.Sp.S(A.aaL(A.fl.Ak));this.Iq.S(A.aaL(A.fl.Ak));
this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.Sp._Done();this.
Iq._Done();this.Bc._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.
P._ReInit.call(this);this.Sp._ReInit();this.Iq._ReInit();this.Bc._ReInit();this.
Sp.S(A.aaL(A.fl.Ak));this.Iq.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.EW)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
E3)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Sp)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Iq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::GraphItem"};C.AM8={AgS:null,GX:function(E
){var F;C.Gj.GX.call(this,E);if(!!this.AgS)(F=this.AgS,F[2].call(F[0],E));},A_B:
function(E){if(A.aaZ(this.AgS,E))return;if(!!this.AgS)A.z$([this,this.A31],this.
AgS,0);this.AgS=E;if(!!E)A.zX([this,this.A31],E,0);if(!!E)A.pe([this,this.A31],this
);},A31:function(G){var F;if(!this.AgS)return;(F=this.AgS,F[2].call(F[0],this.FS(
)));},_Init:function(aArg){C.Gj._Init.call(this,aArg);this.__proto__=C.AM8;},_Mark:
function(D){var B;C.Gj._Mark.call(this,D);if((B=this.AgS)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);},_className:"Application::AnimalScrollList"};C.AU6={Rv:null
,Qg:null,Ya:null,Yb:null,MN:0,CS:function(){this.An();},Bl:function(aSize){var B;
A.Core.P.Bl.call(this,aSize);this.Rv.H(A.abI(this.Rv.M,(((B=this.M)[3]-B[1])/2)|
0));this.Qg.H(A.abI(this.Qg.M,(((B=this.M)[3]-B[1])/2)|0));this.Rv.H(A.abO(this.
Rv.M,(((B=this.M)[3]-B[1])/2)|0));this.Qg.H(A.abO(this.Qg.M,(((B=this.M)[3]-B[1]
)/2)|0));},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Rv.R(A._GetAutoObject(
A.Device.Helper).MX(A.aaR(A.acf.Blq),Pn,this.MN.toFixed()));},Acn:function(E){if(
this.MN===E)return;this.MN=E;this.BC3(this);},BC3:function(G){var B;var AKr=(((B=
this.M)[2]-B[0])/this.MN)|0;this.Ya.H(A.abM(this.Ya.M,(((B=this.M)[2]-B[0])-(this.
MN*AKr))+(((AKr/2)-(((B=this.Ya.M)[2]-B[0])/2))|0)));this.Yb.H(A.abM(this.Yb.M,(((
B=this.M)[2]-B[0])-AKr)+(((AKr/2)-(((B=this.Yb.M)[2]-B[0])/2))|0)));this.An();},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text._Init.call(this.Rv={
I:this},0);A.acg.Text._Init.call(this.Qg={I:this},0);A.acg.Text._Init.call(this.
Ya={I:this},0);A.acg.Text._Init.call(this.Yb={I:this},0);this.__proto__=C.AU6;this.
H(BC);this.Rv.H(A0B);this.Rv.Hp(5);this.Rv.A6(0x11);this.Rv.L(A.jb.Text);this.Qg.
H(A0C);this.Qg.Hp(5);this.Qg.A6(0x14);this.Qg.R(A.aaR(A.acf.Ah4));this.Qg.L(A.jb.
Text);this.Ya.H(AI7);this.Ya.R(AI8);this.Ya.L(A.jb.Text);this.Yb.H(AI9);this.Yb.
R(AI8);this.Yb.L(A.jb.Text);this.J(this.Rv,0);this.J(this.Qg,0);this.J(this.Ya,0
);this.J(this.Yb,0);this.Rv.S(A.aaL(A.fl.Ak));this.Qg.S(A.aaL(A.fl.Ak));this.Ya.
S(A.aaL(A.fl.H6));this.Yb.S(A.aaL(A.fl.H6));},_Done:function(){this.__proto__=A.
Core.P;this.Rv._Done();this.Qg._Done();this.Ya._Done();this.Yb._Done();A.Core.P.
_Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Rv._ReInit(
);this.Qg._ReInit();this.Ya._ReInit();this.Yb._ReInit();this.Qg.R(A.aaR(A.acf.Ah4
));this.Rv.S(A.aaL(A.fl.Ak));this.Qg.S(A.aaL(A.fl.Ak));this.CS();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Rv)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Qg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ya)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yb)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingsGraphScale"
};C.Li={Wk:null,AjT:null,KY:A.jV,MN:0,AaR:false,Init:function(aArg){var A2G=A._NewObject(
C.Kt,0);var O;for(O=0;O<3;O=O+1)if(A._GetAutoObject(A.Device.Helper).W.R6()<A2G.
C9(O))A2G.Anz=O+1;this.Wk.CI(A2G);},Aj:function(Ae){C.Ea.Aj.call(this,Ae);this.AjT.
Y(this.AaR);if(this.AaR)this.Bb(null);else this.Bb(this.Wk);},CC:function(G){var
B;var F;C.Ea.CC.call(this,G);if(!(F=this.Wk.Q,F[1].call(F[0])))(F=this.Wk.Q,F[2].
call(F[0],this.Wk.AC.C9(0)));A.zX([this,this.AJy],[B=A._GetAutoObject(A.Device.Helper
),B.Vf,B.Vi],0);A.zV([this,this.AJy],A._GetAutoObject(A.Device.Device).Bt,0);A.zX([
this,this.Ams],[B=A._GetAutoObject(A.Device.Helper).W,B.Rh,B.OnSetId],0);A.pe([this
,this.Ams],this);},E7:function(G){var B;A.z$([this,this.AJy],[B=A._GetAutoObject(
A.Device.Helper),B.Vf,B.Vi],0);A.z9([this,this.AJy],A._GetAutoObject(A.Device.Device
).Bt,0);A.z$([this,this.Ams],[B=A._GetAutoObject(A.Device.Helper).W,B.Rh,B.OnSetId
],0);C.Ea.E7.call(this,G);},ZK:function(E){if(A.aa0(this.AQ,E))return;C.Ea.ZK.call(
this,E);this.Wk.AQ=E;},Acn:function(E){if(this.MN===E)return;this.MN=E;A.pe([this
,this.Ams],this);},BxG:function(Ar){this.Acn(Ar);},Ai8:function(G){},AJy:function(
s){this.Ai8(s);},Dm:function(E){if(this.KY===E)return;this.KY=E;this.AjT.R(E);},
Ams:function(G){var FB=A._NewObject(A.Device.Filter,0);var AzY=A._NewObject(A.Device.
UInt32FilterCriterion,0);AzY.Initialize(6,2,(A._GetAutoObject(A.Device.Converter
).Ah4()-((this.MN-1)*86400))-1,true);FB.CX(AzY);var HZ=A._NewObject(A.Device.Int32FilterCriterion
,0);HZ.Initialize(1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CX(HZ);A._GetAutoObject(
A.Device.Device).Bt.Bk(FB);},Bmm:function(){return this.MN;},_Init:function(aArg
){C.Ea._Init.call(this,aArg);C.AVv._Init.call(this.Wk={I:this},0);C.Ak4._Init.call(
this.AjT={I:this},0);this.__proto__=C.Li;this.Wk.H(BC);this.AjT.H(Vb);this.J(this.
Wk,0);this.J(this.AjT,0);this.Wk.Au([this,this.Bmm,this.BxG]);this.Init(aArg);},
_Done:function(){this.__proto__=C.Ea;this.Wk._Done();this.AjT._Done();C.Ea._Done.
call(this);},_ReInit:function(){C.Ea._ReInit.call(this);this.Wk._ReInit();this.AjT.
_ReInit();},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Wk)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AjT)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoGraph"};C.AOg={Ws:null,Y4:null,RatingMode:null,PZ:null,_Init:
function(aArg){C.Ch._Init.call(this,aArg);C.Nw._Init.call(this.Ws={I:this},0);C.
BW._Init.call(this.Y4={I:this},0);C.RatingMode._Init.call(this.RatingMode={I:this
},0);C.Ix._Init.call(this.PZ={I:this},0);this.__proto__=C.AOg;var B;this.Hl.R(A.
aaR(A.acf.ACX));this.Jk(A.aaR(A.acf.A6R));this.Ws.H(AtB);this.Ws.Af(true);this.Ws.
T(A.aaR(A.acf.Ata));this.Ws.Bi(true);this.Ws.Ny(23);this.Y4.H(A0D);this.Y4.Af(true
);this.Y4.T(A.aaR(A.acf.A$9));this.Y4.Bi(false);this.PZ.H(AI_);this.PZ.Af(true);
this.PZ.T(A.aaR(A.acf.A6N));this.PZ.Bi(true);this.PZ.Gh(3);this.PZ.EY(14);this.PZ.
I1(A.aaR(A.acf.Kt)+AtC);this.PZ.Jl(A.aaR(A.acf.GO)+AtC);this.J(this.Ws,0);this.J(
this.Y4,0);this.J(this.PZ,0);this.Ws.AQ=[B=this.Ws,B.NC];this.Y4.Au([B=this.RatingMode
,B.Cb,B.Cd]);this.Y4.CI(this.RatingMode);this.PZ.Au([B=A._GetAutoObject(A.Device.
Device),B.A9G,B.Bcf]);},_Done:function(){this.__proto__=C.Ch;this.Ws._Done();this.
Y4._Done();this.RatingMode._Done();this.PZ._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.Ws._ReInit();this.Y4._ReInit();this.RatingMode.
_ReInit();this.PZ._ReInit();this.Hl.R(A.aaR(A.acf.ACX));this.Jk(A.aaR(A.acf.A6R)
);this.Ws.T(A.aaR(A.acf.Ata));this.Y4.T(A.aaR(A.acf.A$9));this.PZ.T(A.aaR(A.acf.
A6N));this.PZ.I1(A.aaR(A.acf.Kt)+AtC);this.PZ.Jl(A.aaR(A.acf.GO)+AtC);},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.Ws)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Y4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.RatingMode)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.PZ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DataAcquisitionSettingsScreen"
};C.Avq={Init:function(aArg){this.V.Text.A6(0x11);this.V.Text.Hp(10);},Aj:function(
Ae){var B;C.Cn.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20
);var GH=this.Bo.Bw;var FX=A.jb.Aeq;var G1=A.jb.Bm;if(this.Hn){FX=A.jb.Bm;G1=A.jb.
Text;}if(!Hg){this.Background.L(FX);this.V.L(A.jb.CM);}else if(GH){this.Background.
L(A.jb.AV);this.V.L(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.AV);this.V.L(A.
jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.LW=Hg;this.KS=Fz;this.QL=GH;
},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.Avq;this.V.S(
A.aaL(A.fl.Ak));this.Init(aArg);},_ReInit:function(){C.Cn._ReInit.call(this);this.
V.S(A.aaL(A.fl.Ak));},_className:"Application::EnumItemText"};C.ADK={Ap:null,Init:
function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,
B.P9,B.EF],0);A.pe([this,this.DY],this);},Dh:function(E){C.BS.Dh.call(this,E);this.
Ap.L(E);},DY:function(G){switch(A._GetAutoObject(A.Device.Helper).W.AnimalType){
case 0:this.Ap.Ax(A.aaL(A.ach.ADH));break;case 1:this.Ap.Ax(A.aaL(A.ach.APS));break;
case 2:this.Ap.Ax(A.aaL(A.ach.APU));break;default:A.ab5("%s%e",AyY,A._GetAutoObject(
A.Device.Helper).W.AnimalType);}},_Init:function(aArg){C.BS._Init.call(this,aArg
);A.acg.Ap._Init.call(this.Ap={I:this},0);this.__proto__=C.ADK;this.Ap.H(AyZ);this.
J(this.Ap,0);this.Ap.Ax(A.aaL(A.ach.ADH));this.Init(aArg);},_Done:function(){this.
__proto__=C.BS;this.Ap._Done();C.BS._Done.call(this);},_ReInit:function(){C.BS._ReInit.
call(this);this.Ap._ReInit();},_Mark:function(D){var B;C.BS._Mark.call(this,D);if((
B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderNewAnimal"
};C.ADL={Ap:null,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Helper).W,B.P9,B.EF],0);A.pe([this,this.DY],this);},Dh:function(E){C.BS.
Dh.call(this,E);this.Ap.L(E);},DY:function(G){switch(A._GetAutoObject(A.Device.Helper
).W.AnimalType){case 0:this.Ap.Ax(A.aaL(A.ach.ADI));break;case 1:this.Ap.Ax(A.aaL(
A.ach.APT));break;case 2:this.Ap.Ax(A.aaL(A.ach.APV));break;default:A.ab5("%s%e"
,AyY,A._GetAutoObject(A.Device.Helper).W.AnimalType);}},_Init:function(aArg){C.BS.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={I:this},0);this.__proto__=C.ADL;
this.Ap.H(AyZ);this.J(this.Ap,0);this.Ap.Ax(A.aaL(A.ach.ADI));this.Init(aArg);},
_Done:function(){this.__proto__=C.BS;this.Ap._Done();C.BS._Done.call(this);},_ReInit:
function(){C.BS._ReInit.call(this);this.Ap._ReInit();},_Mark:function(D){var B;C.
BS._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeaderNewAnimals"};C.FC={BX:null,Ayj:A.jV,Dh:function(E){C.JV.Dh.call(
this,E);this.BX.L(E);},KG:function(E){if(this.Ayj===E)return;this.Ayj=E;this.BX.
R(E);},_Init:function(aArg){C.JV._Init.call(this,aArg);C.CG._Init.call(this.BX={
I:this},0);this.__proto__=C.FC;this.BX.A1(0x34);this.BX.H(AyT);this.BX.A6(0x11);
this.BX.L(A.jb.Text);this.J(this.BX,0);this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(
A.fl.Ak));this.BX.Co(A.aaL(A.fl.Bh));},_Done:function(){this.__proto__=C.JV;this.
BX._Done();C.JV._Done.call(this);},_ReInit:function(){C.JV._ReInit.call(this);this.
BX._ReInit();this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));this.BX.Co(A.aaL(
A.fl.Bh));},_Mark:function(D){var B;C.JV._Mark.call(this,D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMonochromeInfoItem"};C.
APe={WU:function(G){var B;this.AgM();this.Au0(A.aaR(A.acf.Bkz),[this,this.Bo_],[
B=A._GetAutoObject(A.Device.Device),B.A9H,B.Bcg]);A._GetAutoObject(C.B4).F$();this.
Ja(A.aaR(A.acf.AV8),[this,this.AUu],5);this.Ja(A.aaR(A.acf.AV6),[this,this.AUt],
7);this.Ja(A.aaR(A.acf.Aoc),[this,this.Axe],2);this.Ja(A.aaR(A.acf.Ad_),[this,this.
AFn],1);this.Ja(A.aaR(A.acf.AuY),[this,this.AFh],0);A._GetAutoObject(C.B4).F$();
A._GetAutoObject(C.B4).NW(A.aaR(A.acf.ArI)+A.aaR(A.acf.Colon));A._GetAutoObject(
A.Device.Device).Dq(6);},DG:function(G){},AbM:function(){return C.ACz;},AbN:function(
){return C.ADS;},Rn:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).A7L());},HT:function(G){var F;C.GM.HT.call(this,G);if(this.Aks(
)===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjC((F=this.Fr,F[1].call(
F[0]))));this.N.Cf=[this,this.Aaz];this.N.E8(A.jV);}this.N.O5(false);this.N.O6(false
);},Agy:function(){A._GetAutoObject(C.A7).Cc(44);},Bo_:function(G){A._GetAutoObject(
A.Device.Device).Aw6(!A._GetAutoObject(A.Device.Device).Aq$);this.Aol(this);},Aol:
function(G){var Be=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();var Av=Be.DN(
30,3);if(!!Av)Be.ND(Av);if(A._GetAutoObject(A.Device.Device).Aq$){var AAG=A._NewObject(
A.Device.UInt32FilterCriterion,0);var A3y=A._GetAutoObject(A.Device.Helper).Dt()-
21600;AAG.Initialize(30,3,A3y,true);Be.CX(AAG);}A._GetAutoObject(A.Device.Device
).Am.Bk(Be);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.APe;
var B;this.Du(C.APO);this.Dm(A.aaR(A.acf.A85));this.Aw$([B=A._GetAutoObject(A.Device.
Device),B.A9F,B.Bce]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(
A.acf.A85));},_className:"Application::FreshCowListScreen"};C.APd={_Init:function(
aArg){C.Jc._Init.call(this,aArg);this.__proto__=C.APd;this.JY.Aq(false);this.JY.
Af(false);this.JY.Y(false);this.Ip.Aq(false);this.Ip.Af(false);this.Ip.Y(false);
},_className:"Application::FreshCowListFilterScreen"};C.APO={DY:function(G){C.Ky.
DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aed(7));},_Init:
function(aArg){C.Ky._Init.call(this,aArg);this.__proto__=C.APO;},_className:"Application::HeaderFreshCowListFilter"
};C.ADS={JF:null,D1:null,_Init:function(aArg){C.Df._Init.call(this,aArg);C.CG._Init.
call(this.JF={I:this},0);C.CG._Init.call(this.D1={I:this},0);this.__proto__=C.ADS;
this.A_X(1);this.JF.H(A0E);this.JF.R((A.aaR(A.acf.Calving)+Ac_)+A.aaR(A.acf.BaL)
);this.JF.L(A.jb.Text);this.D1.H(A0F);this.D1.R(A.aaR(A.acf.AEA));this.D1.L(A.jb.
Text);this.J(this.JF,0);this.J(this.D1,0);this.JF.S(A.aaL(A.fl.Ak));this.JF.AZ(A.
aaL(A.fl.Bh));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(A.fl.Bh));},_Done:function(
){this.__proto__=C.Df;this.JF._Done();this.D1._Done();C.Df._Done.call(this);},_ReInit:
function(){C.Df._ReInit.call(this);this.JF._ReInit();this.D1._ReInit();this.JF.R((
A.aaR(A.acf.Calving)+Ac_)+A.aaR(A.acf.BaL));this.D1.R(A.aaR(A.acf.AEA));this.JF.
S(A.aaL(A.fl.Ak));this.JF.AZ(A.aaL(A.fl.Bh));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(
A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.JF).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdFreshCow"};C.ACz={AHm:null,K1:null,UT:null,AP:null,A$:null
,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.
H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0)
);this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.UT.H([this.V.M[2],0,((
aSize[0]*72)/100)|0,aSize[1]]);this.A$.H([this.UT.M[2]-1,0,this.UT.M[2]+1,aSize[
1]]);this.K1.H([this.UT.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(
this,Ae);this.K1.L(this.V.AR);this.UT.Dh(this.V.AR);},Ci:function(Ad){if(!this.AY
)return;this.Hu=Ad;if(!!this.AY){var IJ=this.AY.CH(Ad,0);var Mv=this.AY.CH(Ad,1);
var A3x=this.AY.CH(Ad,29);var AlQ=this.AY.Hx(Ad,28);this.T(Mv.toFixed());this.K1.
R(A3x.toFixed());this.UT.Acn(A._GetAutoObject(A.Device.Device).Aq_+1);this.UT.BoM(
AlQ);this.UT.R(A._GetAutoObject(A.acj.KX).AjX(AlQ));A._GetAutoObject(A.Device.Device
).S8(Ad);this.Aqj(IJ);this.AxO();A._GetAutoObject(A.Device.Device).Bt.Bk(null);this.
An();}},A5u:function(G){this.UT.Acp(this.AHm);},AxO:function(){var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();this.AHm=A._NewObject(C.AjG,0);if(Gl>0){var O=Gl-1;while(
O>=0){var D$=A._GetAutoObject(A.Device.Device).Bt.Hx(O,6);this.AtR(this.AHm,O,9,
D$);O=O-1;}}A.pe([this,this.A5u],this);},AtR:function(A12,Ad,A11,Qy){var AlK=A._GetAutoObject(
A.Device.Device).Bt.Je(Ad,A11);if(!!AlK)A12.OJ(AlK,Qy);},Aqj:function(Adm){var FB=
A._NewObject(A.Device.Filter,0);var AzY=A._NewObject(A.Device.UInt32FilterCriterion
,0);AzY.Initialize(6,2,A._GetAutoObject(A.Device.Helper).Z7(A._GetAutoObject(A.Device.
Device).Aq_)-1,true);FB.CX(AzY);var HZ=A._NewObject(A.Device.Int32FilterCriterion
,0);HZ.Initialize(1,0,Adm,true);FB.CX(HZ);A._GetAutoObject(A.Device.Device).Bt.Bk(
FB);},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.Text._Init.call(this.
K1={I:this},0);C.AU1._Init.call(this.UT={I:this},0);A.acg.AL._Init.call(this.AP={
I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=C.ACz;this.AP.
L(A.jb.Bc);this.A$.L(A.jb.Bc);this.J(this.K1,0);this.J(this.UT,0);this.J(this.AP
,0);this.J(this.A$,0);this.K1.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.K1._Done();this.UT._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.K1._ReInit(
);this.UT._ReInit();this.AP._ReInit();this.A$._ReInit();this.K1.S(A.aaL(A.fl.Ag)
);},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AHm)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.K1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UT
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListFreshCowItem"
};C.AU1={AVK:0,Init:function(aArg){},APl:function(){return A._GetAutoObject(A.Device.
Helper).AqH(this.AVK);},APn:function(){return this.APl()+(this.MN*86400);},BoM:function(
E){if(this.AVK===E)return;this.AVK=E;A.pe([this,this.W2],this);},_Init:function(
aArg){C.AhN._Init.call(this,aArg);this.__proto__=C.AU1;this.Bc.H(A0G);this.BoJ(true
);this.Init(aArg);},_className:"Application::RatingHistoryFixedItem"};C.FactoryResetScope={
FactoryResetScopeToString:null,Dx:function(){if(this.K&&this.K.Dx)return this.K.
Dx.apply(this,arguments);else return C.FactoryResetScope.BvD.apply(this,arguments
);},BvD:function(){return 3;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=3))return A.
jV;return this.FactoryResetScopeToString.BT(this.C9(aIndex));},_Init:function(aArg
){C.Cp._Init.call(this,aArg);A.Device.FactoryResetScopeToString._Init.call(this.
FactoryResetScopeToString={I:this},0);this.__proto__=C.FactoryResetScope;this.BK.
Set(0,0);this.BK.Set(1,1);this.BK.Set(2,2);var Kc=this._variants();if(Kc){this.K={
};Kc._Init.call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);
this.__proto__=C.Cp;this.FactoryResetScopeToString._Done();C.Cp._Done.call(this);
},_ReInit:function(){C.Cp._ReInit.call(this);this.FactoryResetScopeToString._ReInit(
);if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;C.Cp._Mark.call(
this,D);if((B=this.FactoryResetScopeToString)._cycle!=D)B._Mark(B._cycle=D);if(this.
K)this.K._Mark(D);},_variants:function(){return A.acq.FactoryResetScope._variants(
);},K:null,_className:"Application::FactoryResetScope"};C.SetSaveTransponderScreen={
BhN:false,Init:function(aArg){this.BhN=!!A._GetAutoObject(A.Device.Helper).W.TransponderId;
},Ey:function(G){if(this.BeT){A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);if(this.BhN)A._GetAutoObject(A.Device.Device).AW(106,true,A.
_GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),0,null);else A._GetAutoObject(
A.Device.Device).AW(67,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),0,null);}C.SetTransponderScreen.Ey.call(this,G);},_Init:function(aArg){C.SetTransponderScreen.
_Init.call(this,aArg);this.__proto__=C.SetSaveTransponderScreen;this.Init(aArg);
},_className:"Application::SetSaveTransponderScreen"};C.ASX={WU:function(G){this.
AgM();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.Settings),[this,this.A4y]);A._GetAutoObject(
C.B4).F$();this.AMI();A._GetAutoObject(C.B4).NW(A.aaR(A.acf.LinkTransponder));A.
_GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NW(A.aaR(A.acf.ASa)+A.aaR(A.acf.
Colon));A._GetAutoObject(A.Device.Device).Dq(6);},DG:function(G){},AbM:function(
){return C.AqM;},AbN:function(){return C.Ari;},Rn:function(G){A._GetAutoObject(A.
Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).ADu());},HT:function(G){C.
Mw.HT.call(this,G);if(this.Aks()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjC(A._GetAutoObject(A.Device.Converter).AMD(this.Ma.ADw())));this.N.Cf=[this,
this.Aaz];this.N.E8(A.jV);}this.N.O5(false);this.N.O6(false);},Agy:function(){A.
_GetAutoObject(C.A7).Cc(47);},A4y:function(G){A._GetAutoObject(A.Device.Device).
Dq(0);A._GetAutoObject(C.A7).Cc(89);},_Init:function(aArg){C.Mw._Init.call(this,
aArg);this.__proto__=C.ASX;this.Du(C.ADM);this.Dm(A.aaR(A.acf.A81));this.AT2(A._GetAutoObject(
C.Awm));},_ReInit:function(){C.Mw._ReInit.call(this);this.Dm(A.aaR(A.acf.A81));}
,_className:"Application::NoTransponderListScreen"};C.ASW={_Init:function(aArg){
C.Jc._Init.call(this,aArg);this.__proto__=C.ASW;this.JJ.Aq(false);this.JJ.Af(false
);this.JJ.Y(false);},_className:"Application::NoTransponderListFilterScreen"};C.
ADM={DY:function(G){C.Ky.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aed(8));},_Init:function(aArg){C.Ky._Init.call(this,aArg);this.__proto__=C.ADM;
},_className:"Application::HeaderNoTransponderListFilter"};C.ACh={Avc:null,Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.Avc.BT(aIndex);},_Init:
function(aArg){C.D5._Init.call(this,aArg);A.Device.BooleanToAssignedUnassignedString.
_Init.call(this.Avc={I:this},0);this.__proto__=C.ACh;},_Done:function(){this.__proto__=
C.D5;this.Avc._Done();C.D5._Done.call(this);},_ReInit:function(){C.D5._ReInit.call(
this);this.Avc._ReInit();},_Mark:function(D){var B;C.D5._Mark.call(this,D);if((B=
this.Avc)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AssignedUnassigned"
};C.AMC={Cn:null,Aeg:null,Init:function(aArg){this.Bb(this.Cn);},Lw:function(){if(
!this.BR){this.BR=A._NewObject(C.N,0);this.BR.CE=[this,this.AaZ];this.BR.Cf=null;
this.BR.Ce=[this,this.A3$];this.BR.CT(A.jV);this.BR.Cu(null);this.BR.C5(A.aaL(A.
ach.AeQ));}return this.BR;},AAX:function(G){var Aa=(C.Ajv.isPrototypeOf(G)?G:null
);if(Aa===this.Cn)A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(3);else if(
Aa===this.Aeg)A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(2);else throw new
Error(AI$);},_Init:function(aArg){C.Fv._Init.call(this,aArg);C.Ajv._Init.call(this.
Cn={I:this},0);C.Ajv._Init.call(this.Aeg={I:this},0);this.__proto__=C.AMC;this.H(
Qs);this.Text.R(A.aaR(A.acf.ActionSettings));this.Cn.H(IA);this.Cn.T(A.aaR(A.acf.
AEK));this.Aeg.H(Qt);this.Aeg.T(A.aaR(A.acf.TM));this.J(this.Cn,0);this.J(this.Aeg
,0);this.Text.S(A.aaL(A.fl.Ak));this.Cn.AQ=[this,this.AAX];this.Aeg.AQ=[this,this.
AAX];this.Init(aArg);},_Done:function(){this.__proto__=C.Fv;this.Cn._Done();this.
Aeg._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.
Cn._ReInit();this.Aeg._ReInit();this.Text.R(A.aaR(A.acf.ActionSettings));this.Cn.
T(A.aaR(A.acf.AEK));this.Aeg.T(A.aaR(A.acf.TM));this.Text.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.Fv._Mark.call(this,D);if((B=this.Cn)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aeg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionSettingsOverlayMenu"
};C.BG4={Undefined:0,BG2:1,BG3:2,IdScanned:3,BFY:4,BE3:5,BFH:6};C.AMQ={Bat:function(
){A._GetAutoObject(A.Device.Device).AW(35,true,A._GetAutoObject(A.Device.Helper).
W.VisualId.toFixed(),2000,[this,this.Bgo]);},_Init:function(aArg){C.Au5._Init.call(
this,aArg);this.__proto__=C.AMQ;this.D5.Au(1);this.AT8(true);},_className:"Application::AnimalActionPerishedScreen"
};C.AeK={Wb:null,Wc:null,Wd:null,Ahf:null,Ahg:null,Ahh:null,CE:null,Cf:null,Ce:null
,Aod:A.jV,Aoe:A.jV,Aof:A.jV,Arq:0,Arr:0,Ars:0,Ahz:0,ZS:false,W3:false,AsG:false,
AsU:false,AsT:false,AjM:function(Fk){this.CE=Fk.CE;this.Cf=Fk.Cf;this.Ce=Fk.Ce;this.
Aod=Fk.Aod;this.Aoe=Fk.Aoe;this.Aof=Fk.Aof;this.Ahz=Fk.Ahz;this.Wb=Fk.Wb;this.Wc=
Fk.Wc;this.Wd=Fk.Wd;this.Ahf=Fk.Ahf;this.Ahg=Fk.Ahg;this.Ahh=Fk.Ahh;this.AsT=Fk.
AsT;this.AsU=Fk.AsU;this.AsG=Fk.AsG;this.W3=Fk.W3;this.ZS=Fk.ZS;this.Arq=Fk.Arq;
this.Arr=Fk.Arr;this.Ars=Fk.Ars;},Ak2:function(Fk){Fk.CE=this.CE;Fk.Cf=this.Cf;Fk.
Ce=this.Ce;Fk.HA(this.Aod);Fk.E8(this.Aoe);Fk.CT(this.Aof);Fk.AFN(this.Ahz);Fk.AFE(
this.Wb);Fk.Ar7(this.Wc);Fk.AnN(this.Wd);Fk.C5(this.Ahf);Fk.Cu(this.Ahg);Fk.C6(this.
Ahh);Fk.O5(this.AsT);Fk.O6(this.AsU);Fk.AsG=this.AsG;Fk.W3=this.W3;Fk.ZS=this.ZS;
Fk.BnT(this.Arq);Fk.ATW(this.Arr);Fk.A_9(this.Ars);},_Init:function(aArg){this.__proto__=
C.AeK;this.Wb=A.aaL(A.fl.Ak);this.Wc=A.aaL(A.fl.Ak);this.Wd=A.aaL(A.fl.Ak);A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){this.Wb=A.aaL(
A.fl.Ak);this.Wc=A.aaL(A.fl.Ak);this.Wd=A.aaL(A.fl.Ak);},_Mark:function(D){var B;
if((B=this.Wb)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wc)&&(B._cycle!=D))
B._Mark(B._cycle=D);if((B=this.Wd)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ahf)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahg)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Ahh)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.CE)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cf)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ce)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::FooterState"};C.NewAnimalSetTransponderScreen={_Init:function(aArg
){C.AsQ._Init.call(this,aArg);this.__proto__=C.NewAnimalSetTransponderScreen;this.
Du(C.ADK);},_className:"Application::NewAnimalSetTransponderScreen"};C.BU={Abv:null
,CountryToString:null,Dx:function(){return 40;},C9:function(aIndex){if((aIndex<0
)||(aIndex>=40))return-1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=
40))return A.jV;return this.CountryToString.LI(aIndex);},D0:function(A8){return A8;
},H8:function(){return 39;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.
Abv)(F=this.Abv,F[2].call(F[0],E));},A2z:function(G){var F;if(!!this.Abv)this.Q=(
F=this.Abv,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb,this.Cd],0);},AwU:
function(E){if(A.aaZ(this.Abv,E))return;if(!!this.Abv)A.z$([this,this.A2z],this.
Abv,0);this.Abv=E;if(!!this.Abv)A.zX([this,this.A2z],this.Abv,0);A.pe([this,this.
A2z],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.CountryToString.
_Init.call(this.CountryToString={I:this},0);this.__proto__=C.BU;},_Done:function(
){this.__proto__=C.AC;this.CountryToString._Done();C.AC._Done.call(this);},_ReInit:
function(){C.AC._ReInit.call(this);this.CountryToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.Abv)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::Country"};C.Pe={AC:null,Q:null,Background:null,Iu:null,It:null,Ng:
0,AM:0,Gt:0,Gg:0,Agu:function(G){this.Kk(this);},Bl:function(aSize){A.Core.P.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));},Aj:function(
Ae){var B;A.Core.P.Aj.call(this,Ae);var IL=((Ae&0x40)===0x40);if(IL){this.Background.
L(A.jb.AV);this.C0(256);}else{this.Background.L(this.Ng);this.C0(256);}},Agt:function(
G){this.Kf(this);},CI:function(E){if(this.AC===E)return;if(!!this.AC)A.z9([this,
this.A4w],this.AC,0);this.AC=E;if(!!E)A.zV([this,this.A4w],E,0);if(!!E)A.pe([this
,this.A4w],this);},CW:function(E){if(this.Ng===E)return;this.Ng=E;this.An();},Kk:
function(G){var F;var BQ=this.AM;this.By(this.AM+1);if(this.AM!==BQ){if(!!this.Q&&
!!this.AC)(F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},Kf:function(
G){var F;var BQ=this.AM;this.By(this.AM-1);if(this.AM!==BQ){if(!!this.Q&&!!this.
AC)(F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(
E){if(E<this.Gt)E=this.Gg;if(E>this.Gg)E=this.Gt;if(this.AM===E)return;this.AM=E;
this.An();},Gh:function(E){if(this.Gt===E)return;this.Gt=E;this.An();},EY:function(
E){if(this.Gg===E)return;this.Gg=E;this.An();},C7:function(G){var F;if(!!this.Q)
this.By(this.AC.D0((F=this.Q,F[1].call(F[0]))));},Au:function(E){if(A.aaZ(this.Q
,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},A4w:function(G){var F;if(!!this.
AC){this.Gh(0);this.EY(this.AC.H8());if(!!this.Q)this.By(this.AC.D0((F=this.Q,F[
1].call(F[0]))));this.An();}},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.acg.AL._Init.call(this.Background={I:this},0);A.Core.BG._Init.call(this.Iu={
I:this},0);A.Core.BG._Init.call(this.It={I:this},0);this.__proto__=C.Pe;this.H(AJa
);this.Background.H(Alw);this.Iu.Filter=4;this.It.Filter=5;this.Ng=A.jb.CM;this.
J(this.Background,0);this.Iu.BH=[this,this.Agu];this.Iu.D3=[this,this.Agu];this.
It.BH=[this,this.Agt];this.It.D3=[this,this.Agt];},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Iu._Done();this.It._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit(
);this.Iu._ReInit();this.It._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.AC)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Iu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.It)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::VerticalSelector"};C.R_={A2r:A.jV,Aj:function(
Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.A6z));this.KG(this.A2r);},Ci:function(
G){C.FC.Ci.call(this,G);var AlQ=A._GetAutoObject(A.Device.Helper).W.DateOfLastCalving;
if(!AlQ)this.A2r=Xw;else this.A2r=A._GetAutoObject(A.acj.KX).AjX(AlQ);this.An();
},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.R_;},_className:
"Application::AnimalInfoItemCalvingDate"};C.R$={A3w:0,Aj:function(Ae){C.FC.Aj.call(
this,Ae);this.T(A.aaR(A.acf.AR_));if(this.A3w>0)this.KG(this.A3w.toFixed());else
this.KG(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.Ci.call(this,G);this.A3w=A._GetAutoObject(
A.Device.Helper).W.LactationNumber;this.An();},_Init:function(aArg){C.FC._Init.call(
this,aArg);this.__proto__=C.R$;},_className:"Application::AnimalInfoItemLactationNumber"
};C.EaseOfDelivery={Animal:null,EaseOfDeliveryToString:null,Dx:function(){return 5;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=5))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=5))return A.jV;return this.EaseOfDeliveryToString.
BT(aIndex);},D0:function(A8){return A8;},H8:function(){return 4;},Au:function(E){
C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.AkH(E);},A2S:function(G){if(!!
this.Animal)this.Q=this.Animal.EaseOfDelivery;else this.Q=0;A.abo([this,this.Cb,
this.Cd],0);},Mc:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.
z$([this,this.A2S],[B=this.Animal,B.ATc,B.AkH],0);this.Animal=E;if(!!this.Animal
)A.zX([this,this.A2S],[B=this.Animal,B.ATc,B.AkH],0);A.pe([this,this.A2S],this);
},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.EaseOfDeliveryToString.
_Init.call(this.EaseOfDeliveryToString={I:this},0);this.__proto__=C.EaseOfDelivery;
},_Done:function(){this.__proto__=C.AC;this.EaseOfDeliveryToString._Done();C.AC.
_Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.EaseOfDeliveryToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.EaseOfDeliveryToString)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::EaseOfDelivery"};C.Breed={Animal:null
,BreedToString:null,Dx:function(){return 99;},C9:function(aIndex){if((aIndex<0)||(
aIndex>=99))return-1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=
99))return A.jV;return this.BreedToString.BT(aIndex);},D0:function(A8){return A8;
},H8:function(){return 98;},Au:function(E){C.AC.Au.call(this,E);if(!!this.Animal
)this.Animal.Od(E);},A2p:function(G){if(!!this.Animal)this.Q=this.Animal.Breed;else
this.Q=0;A.abo([this,this.Cb,this.Cd],0);},Mc:function(E){var B;if(this.Animal===
E)return;if(!!this.Animal)A.z$([this,this.A2p],[B=this.Animal,B.Awr,B.Od],0);this.
Animal=E;if(!!this.Animal)A.zX([this,this.A2p],[B=this.Animal,B.Awr,B.Od],0);A.pe([
this,this.A2p],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
BreedToString._Init.call(this.BreedToString={I:this},0);this.__proto__=C.Breed;}
,_Done:function(){this.__proto__=C.AC;this.BreedToString._Done();C.AC._Done.call(
this);},_ReInit:function(){C.AC._ReInit.call(this);this.BreedToString._ReInit();
},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.BreedToString)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::Breed"};C.ASu={Wo:null,Y2:null,Ae3:null,Init:function(
aArg){this.Bb(this.Wo);},Vz:function(G){var Aa=(C.Cn.isPrototypeOf(G)?G:null);if(
!Aa)return;if(Aa===this.Y2)this.Bzq();else if(Aa===this.Wo)this.BCh(this);else throw new
Error(Atn);A._GetAutoObject(A.Device.Device).Dq(0);},BCh:function(G){var B;var F;
var VD=(C.AmI.isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null
);if(!VD){A.ab5("%s",A0H);return;}VD.ALd(this);},Bzq:function(){A._GetAutoObject(
A.Device.Helper).W.AG6(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AW(19,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,null);},_Init:function(aArg){C.OverlayMenu.
_Init.call(this,aArg);C.Ll._Init.call(this.Wo={I:this},0);C.Ll._Init.call(this.Y2={
I:this},0);C.V9._Init.call(this.Ae3={I:this},0);this.__proto__=C.ASu;var B;this.
H(Ac7);this.Wo.H(Qt);this.Wo.Aq(true);this.Wo.T(A.aaR(A.acf.A$$));this.Wo.Bi(true
);this.Y2.H(IA);this.Y2.Aq(true);this.Y2.T(A.aaR(A.acf.A5V));this.Y2.Bi(true);this.
Ae3.H(BC);this.Ae3.T(A.aaR(A.acf.ADi));this.Ae3.Bi(true);this.J(this.Wo,0);this.
J(this.Y2,0);this.J(this.Ae3,0);this.Wo.AQ=[this,this.Vz];this.Y2.AQ=[this,this.
Vz];this.Ae3.ATJ([B=A._GetAutoObject(A.Device.Device),B.ArS,B.AtF]);this.Init(aArg
);},_Done:function(){this.__proto__=C.OverlayMenu;this.Wo._Done();this.Y2._Done(
);this.Ae3._Done();C.OverlayMenu._Done.call(this);},_ReInit:function(){C.OverlayMenu.
_ReInit.call(this);this.Wo._ReInit();this.Y2._ReInit();this.Ae3._ReInit();this.Wo.
T(A.aaR(A.acf.A$$));this.Y2.T(A.aaR(A.acf.A5V));this.Ae3.T(A.aaR(A.acf.ADi));},_Mark:
function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Wo)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Y2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae3)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::MeasurementReadyOverlay"};C.V9={
Aj:function(Ae){C.Ur.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn
){FX=A.jb.Text;G1=A.jb.Bm;}if(!this.LW){this.Background.L(FX);this.V.L(A.jb.Ang);
}else if(this.QL){this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else if(this.KS){
this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.
L(G1);}if(this.AmQ){this.MD.Cx(1);this.MD.L(A.jb.Ib);}else{this.MD.Cx(0);this.MD.
L(A.jb.Bm);}},_Init:function(aArg){C.Ur._Init.call(this,aArg);this.__proto__=C.V9;
},_className:"Application::DarkThemeMenuItemCheckBox"};C.Awg={C$:null,A3:null,AF:
null,Akt:null,Rb:null,EO:null,ASM:LL,Bl:function(aSize){C.Cn.Bl.call(this,aSize);
var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=A.jb.Bm;G1=A.jb.Text;}this.Background.
L(FX);this.V.L(G1);this.Background.H(A.abK(this.Background.M,aSize));this.V.H([10
,aSize[1]-40,aSize[0]-10,aSize[1]]);},Aj:function(Ae){var F,Cv;C.Cn.Aj.call(this
,Ae);this.Akt.L(this.V.AR);this.Rb.L(this.V.AR);this.Rb.R(A0I);this.T(((this.ASM+
A.aaR(A.acf.Colon))+CK)+A._GetAutoObject(A.Device.Helper).Aoi(840003123456789).toFixed(
));if(!!this.A3&&!!this.AF){var A3C=this.Rb.Afx([(this.Rb.String.length-(F=this.
AF,F[1].call(F[0])))-(Cv=this.A3,Cv[1].call(Cv[0])),0]);var A4X=this.Rb.Afx([this.
Rb.String.length-(F=this.AF,F[1].call(F[0])),0]);var ABJ=this.Rb.De();this.EO.H([
A3C[0]-1,ABJ[1],A4X[0]+1,ABJ[3]]);}else this.EO.H(this.Rb.De());},DD:function(E){
if(this.C$===E)return;this.C$=E;this.Akt.Ax(E);},O3:function(E){if(A.aaZ(this.A3
,E))return;if(!!this.A3)A.z$([this,this.AaY],this.A3,0);this.A3=E;if(!!E)A.zX([this
,this.AaY],E,0);if(!!E)A.pe([this,this.AaY],this);},P_:function(E){if(A.aaZ(this.
AF,E))return;if(!!this.AF)A.z$([this,this.Aa0],this.AF,0);this.AF=E;if(!!E)A.zX([
this,this.Aa0],E,0);if(!!E)A.pe([this,this.Aa0],this);},Aa0:function(G){this.An(
);},AaY:function(G){this.An();},Ash:function(E){if(this.ASM===E)return;this.ASM=
E;this.An();},_Init:function(aArg){C.Cn._Init.call(this,aArg);A.acg.Ap._Init.call(
this.Akt={I:this},0);A.acg.Text._Init.call(this.Rb={I:this},0);A.acg.BY._Init.call(
this.EO={I:this},0);this.__proto__=C.Awg;this.H(KL);this.V.A6(0x11);this.Akt.H(Pl
);this.Rb.H(A0J);this.EO.H(A0K);this.EO.NB(2);this.EO.L(A.jb.E5);this.J(this.Akt
,0);this.J(this.Rb,0);this.J(this.EO,0);this.Rb.S(A.aaL(A.fl.Ag));},_Done:function(
){this.__proto__=C.Cn;this.Akt._Done();this.Rb._Done();this.EO._Done();C.Cn._Done.
call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.Akt._ReInit();this.
Rb._ReInit();this.EO._ReInit();this.Rb.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;C.Cn._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.A3)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Akt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Rb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EO)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::MenuItemIdPreview"};C.AnimalSingleInfoScreen={AUW:0,Init:
function(aArg){var B;A.zX([this,this.BfK],[B=A._GetAutoObject(A.Device.Device),B.
AE2,B.AJj],0);A.pe([this,this.BfK],this);},HT:function(G){C.TQ.HT.call(this,G);if(
this.Aj1)this.N.Cu(A.aaL(A.ach.AD));else this.N.Cu(A.aaL(A.ach.ANR));this.N.C6(A.
aaL(A.ach.Options));this.N.E8(A.jV);this.N.CT(A.jV);this.N.Cf=[this,this.A$T];this.
N.Ce=[this,this.WU];this.N.Ar7(A.aaL(A.fl.Ak));this.N.AnN(A.aaL(A.fl.Ak));},Nb:function(
G){this.Bf6(this);},OD:function(G){this.BCa(this);},Ad7:function(Aiq,Air,Byv){A.
_GetAutoObject(C.B4).AB_(Aiq,Air,[this,this.A91,this.AUa],Byv);},WU:function(G){
if((A._GetAutoObject(A.Device.Device).Ea===3)&&!this.Aj1){A._GetAutoObject(C.B4).
TN(A.aaR(A.acf.Bja),[this,this.Bo6]);A._GetAutoObject(C.B4).F$();}this.Ad7(A.aaR(
A.acf.Rating),[this,this.AUA],3);this.Ad7(A.aaR(A.acf.AfM),[this,this.AUC],2);this.
Ad7(A.aaR(A.acf.Temperature),[this,this.AUB],1);this.Ad7(A.aaR(A.acf.Ad_),[this,
this.Bo3],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NW(A.aaR(A.acf.Bje
));A._GetAutoObject(A.Device.Device).Dq(6);},AUa:function(E){if(this.AUW===E)return;
this.AUW=E;A.abo([this,this.A91,this.AUa],0);},BfK:function(G){this.AUa(A._GetAutoObject(
A.Device.Device).Ea);},A91:function(){return this.AUW;},_Init:function(aArg){C.TQ.
_Init.call(this,aArg);this.__proto__=C.AnimalSingleInfoScreen;this.Init(aArg);},
_className:"Application::AnimalSingleInfoScreen"};C.AnimalMultiInfoScreen={VQ:null
,Init:function(aArg){var B;A.zX([this,this.AaX],[B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj],0);A.pe([this,this.BhT],this);A.pe([this,this.Rn],this);},CC:function(
G){C.TQ.CC.call(this,G);A.pe([this,this.BhY],this);},AHa:function(G){C.TQ.AHa.call(
this,G);if(!!this.Lo)this.AhQ(this.Lo,this.VQ);},HT:function(G){C.TQ.HT.call(this
,G);this.N.Cu(A.aaL(A.ach.ARH));this.N.C6(A.aaL(A.ach.ARI));if(this.Aj1)this.N.ATW(
0);else this.N.ATW(1);this.N.A_9(A._GetAutoObject(A.Device.Converter).Bik(A._GetAutoObject(
A.Device.Device).Ea));this.N.E8(A.jV);this.N.CT(A.jV);this.N.Cf=[this,this.BmU];
this.N.Ce=[this,this.Bo8];this.N.Ar7(A.aaL(A.fl.Ak));this.N.AnN(A.aaL(A.fl.Ak));
if(!A._GetAutoObject(A.Device.Device).Am.QZ()){this.N.IX.C0(100);this.N.Cf=null;
}else this.N.IX.C0(255);if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.N.Ln.
C0(100);this.N.Ce=null;}else this.N.Ln.C0(255);if(A._GetAutoObject(A.Device.Device
).Am.B8()<=1){this.N.Ud.C0(100);this.N.Ue.C0(100);}else{this.N.Ud.C0(255);this.N.
Ue.C0(255);}},Nb:function(G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)return;
var LS=A._GetAutoObject(A.Device.Helper).W.CN;LS=LS+1;if(LS>=A._GetAutoObject(A.
Device.Device).Am.B8())LS=0;A._GetAutoObject(A.Device.Helper).GW(LS);},OD:function(
G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)return;var LS=A._GetAutoObject(
A.Device.Helper).W.CN;LS=LS-1;if(LS<0)LS=A._GetAutoObject(A.Device.Device).Am.B8(
)-1;A._GetAutoObject(A.Device.Helper).GW(LS);},Agp:function(G){if(A._GetAutoObject(
A.Device.Helper).W.Id>0)A._GetAutoObject(C.A7).Cc(94);},BmU:function(G){A._GetAutoObject(
A.Device.Device).Dq(10);},Bo8:function(G){this.Bf6(this);},Rn:function(G){A._GetAutoObject(
A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).MJ());A.pe([this,this.BhY
],this);},BhT:function(G){if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.VQ.
Y(true);if(!A._GetAutoObject(A.Device.Device).Am.QZ()||!A._GetAutoObject(A.Device.
Device).Am.Filter)this.VQ.R(A.aaR(A.acf.AES));else if(!A._GetAutoObject(A.Device.
Device).Am.Filter.DN(1,4)){if(A._GetAutoObject(A.Device.Helper).ADv(A._GetAutoObject(
A.Device.Device).Am.Filter)===1)this.VQ.R(A.aaR(A.acf.AOI));else this.VQ.R(A.aaR(
A.acf.AOH));}else this.VQ.R(A.aaR(A.acf.AST));}else this.VQ.Y(false);},BhY:function(
G){var BC_=A._GetAutoObject(A.Device.Helper).W.Id;var A40=A._GetAutoObject(A.Device.
Device).Am.L8(0,BC_);if(!A._GetAutoObject(A.Device.Device).Am.B8())A._GetAutoObject(
A.Device.Helper).GW(-1);else if(A40<0)A._GetAutoObject(A.Device.Helper).GW(0);},
AaX:function(G){this.BhT(this);this.HT(this);},_Init:function(aArg){C.TQ._Init.call(
this,aArg);C.Ak4._Init.call(this.VQ={I:this},0);this.__proto__=C.AnimalMultiInfoScreen;
this.Du(C.AP7);this.VQ.H(Fi);this.J(this.VQ,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.TQ;this.VQ._Done();C.TQ._Done.call(this);},_ReInit:function(){
C.TQ._ReInit.call(this);this.VQ._ReInit();},_Mark:function(D){var B;C.TQ._Mark.call(
this,D);if((B=this.VQ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMultiInfoScreen"
};C.AM5={Q7:null,Wp:null,Ab0:null,Y5:null,Init:function(aArg){var B;var F;this.Bb(
this.Q7);if(!!A._GetAutoObject(C.A7).Q){var VD=(C.AnimalMultiInfoScreen.isPrototypeOf(
B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VD){A.ab5("%s",Ay0);
return;}else{if(VD.Aj1)this.Q7.T(A.aaR(A.acf.Bg));else this.Q7.T(A.aaR(A.acf.EW)
);var AzU=A._GetAutoObject(A.Device.Device).Am.Filter;if(!AzU||A._GetAutoObject(
A.Device.Helper).Ary(AzU))this.Y5.Aq(false);else if(!A._GetAutoObject(A.Device.Device
).Am.B8()){this.Wp.Aq(false);this.Q7.Aq(false);}}}},Vz:function(G){var Aa=(C.Cn.
isPrototypeOf(G)?G:null);if(!Aa)return;A._GetAutoObject(A.Device.Device).Dq(0);if(
Aa===this.Ab0)A._GetAutoObject(C.A7).Cc(9);else if(Aa===this.Wp)A._GetAutoObject(
A.Device.Device).Dq(7);else if(Aa===this.Q7)this.BDD();else if(Aa===this.Y5)this.
A2x();else throw new Error(Atn);},BDD:function(){var B;var F;var VD=(C.AnimalMultiInfoScreen.
isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VD){A.
ab5("%s",Ay0);return;}VD.A$T(this);},A2x:function(){var B;var F;var VD=(C.AnimalMultiInfoScreen.
isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VD){A.
ab5("%s",Ay0);return;}VD.Rn(this);},_Init:function(aArg){C.OverlayMenu._Init.call(
this,aArg);C.Ll._Init.call(this.Q7={I:this},0);C.Ll._Init.call(this.Wp={I:this},
0);C.Ll._Init.call(this.Ab0={I:this},0);C.Ll._Init.call(this.Y5={I:this},0);this.
__proto__=C.AM5;this.H(AfV);this.Q7.H(Aaw);this.Q7.Aq(true);this.Q7.T(A.aaR(A.acf.
EW));this.Q7.Bi(true);this.Wp.H(Qt);this.Wp.Aq(true);this.Wp.T(A.aaR(A.acf.AVl));
this.Wp.Bi(true);this.Ab0.H(IA);this.Ab0.T(A.aaR(A.acf.Ak6));this.Ab0.Bi(true);this.
Y5.H(BC);this.Y5.T(A.aaR(A.acf.ACF));this.Y5.Bi(true);this.J(this.Q7,0);this.J(this.
Wp,0);this.J(this.Ab0,0);this.J(this.Y5,0);this.Q7.AQ=[this,this.Vz];this.Wp.AQ=[
this,this.Vz];this.Ab0.AQ=[this,this.Vz];this.Y5.AQ=[this,this.Vz];this.Init(aArg
);},_Done:function(){this.__proto__=C.OverlayMenu;this.Q7._Done();this.Wp._Done(
);this.Ab0._Done();this.Y5._Done();C.OverlayMenu._Done.call(this);},_ReInit:function(
){C.OverlayMenu._ReInit.call(this);this.Q7._ReInit();this.Wp._ReInit();this.Ab0.
_ReInit();this.Y5._ReInit();this.Q7.T(A.aaR(A.acf.EW));this.Wp.T(A.aaR(A.acf.AVl
));this.Ab0.T(A.aaR(A.acf.Ak6));this.Y5.T(A.aaR(A.acf.ACF));},_Mark:function(D){
var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Q7)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Wp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab0)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Y5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMultiInfoOverlayMenu"
};C.Jg={Uf:null,ED:null,YC:null,Background:null,Ap:null,Iu:null,It:null,Ng:0,AM:
0,Aj:function(Ae){var B;var F;A.Core.P.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10
);var IL=((Ae&0x40)===0x40);if(IL){this.Background.L(A.jb.AV);this.Ap.L(A.jb.Bm);
this.C0(256);}else if(Hg){this.Background.L(this.Ng);this.Ap.L(A.jb.Text);this.C0(
256);}else{this.Background.L(this.Ng);this.Ap.L(A.jb.Text);this.C0(128);}if(!this.
AM)this.Ap.Cx(0);else if(this.AM>0){if(A.aaZ(this.Uf,[B=A._GetAutoObject(A.Device.
Device),B.AwC,B.Azb]))this.Ap.Cx(2);else if(A.aaZ(this.Uf,[B=A._GetAutoObject(A.
Device.Device),B.AwB,B.Aza]))this.Ap.Cx(3);else if(!!this.YC&&((F=this.YC,F[1].call(
F[0]))===1))this.Ap.Cx(1);else this.Ap.Cx(0);}else if(A.aaZ(this.Uf,[B=A._GetAutoObject(
A.Device.Device),B.AwC,B.Azb]))this.Ap.Cx(6);else if(A.aaZ(this.Uf,[B=A._GetAutoObject(
A.Device.Device),B.AwB,B.Aza]))this.Ap.Cx(7);else if(!!this.YC&&((F=this.YC,F[1].
call(F[0]))===1))this.Ap.Cx(5);else this.Ap.Cx(4);},Agu:function(G){this.Kk(this
);},Agt:function(G){this.Kf(this);},Kk:function(G){this.By(1);},Kf:function(G){this.
By(-1);},Bn3:function(E){if(A.aaZ(this.Uf,E))return;if(!!this.Uf)A.z$([this,this.
A4e],this.Uf,0);this.Uf=E;if(!!E)A.zX([this,this.A4e],this.Uf,0);A.pe([this,this.
A4e],this);},UE:function(E){if(A.aaZ(this.ED,E))return;if(!!this.ED)A.z$([this,this.
Ags],this.ED,0);this.ED=E;if(!!E)A.zX([this,this.Ags],this.ED,0);if(!!E)A.pe([this
,this.Ags],this);},A4e:function(G){var F;if(!!this.Uf)this.By((F=this.Uf,F[1].call(
F[0])));},Ags:function(G){A.pe([this,this.BDQ],this);},CW:function(E){if(this.Ng===
E)return;this.Ng=E;this.An();},By:function(E){var F;if(this.AM===E)return;this.AM=
E;if(!!this.Uf)(F=this.Uf,F[2].call(F[0],E));this.An();A.abo([this,this.Uy,this.
By],0);},A_Z:function(E){if(A.aaZ(this.YC,E))return;if(!!this.YC)A.z$([this,this.
Ags],this.YC,0);this.YC=E;if(!!E)A.zX([this,this.Ags],this.YC,0);if(!!E)A.pe([this
,this.Ags],this);},BDQ:function(G){var F,Cv;if(!this.YC||!this.ED)return;this.Bn3(
A._GetAutoObject(A.Device.Helper).Bev((F=this.YC,F[1].call(F[0])),(Cv=this.ED,Cv[
1].call(Cv[0]))));this.An();},Uy:function(){return this.AM;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
A.acg.Ap._Init.call(this.Ap={I:this},0);A.Core.BG._Init.call(this.Iu={I:this},0);
A.Core.BG._Init.call(this.It={I:this},0);this.__proto__=C.Jg;this.H(AtD);this.Background.
A1(0x3F);this.Background.H(AtD);this.Ap.A1(0x3C);this.Ap.H(AtD);this.Iu.Filter=4;
this.It.Filter=5;this.Ng=A.jb.CM;this.J(this.Background,0);this.J(this.Ap,0);this.
Ap.Ax(A.aaL(A.ach.AVM));this.Iu.BH=[this,this.Agu];this.It.BH=[this,this.Agt];},
_Done:function(){this.__proto__=A.Core.P;this.Background._Done();this.Ap._Done();
this.Iu._Done();this.It._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Background._ReInit();this.Ap._ReInit();this.Iu._ReInit(
);this.It._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.Uf)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ED)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.YC)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Iu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.It).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::IncOrDecrementSelector"
};C.AMB={WU:function(G){var B;var F;this.AgM();if(!!A._GetAutoObject(A.Device.Helper
).APj((F=this.Fr,F[1].call(F[0])),0,true))this.Au0(A.aaR(A.acf.A72),[this,this.Bo9
],[B=A._GetAutoObject(A.Device.Device),B.A9h,B.BbY]);else A._GetAutoObject(C.B4).
Abb(A.aaR(A.acf.A72));A._GetAutoObject(C.B4).F$();this.Ja(A.aaR(A.acf.LinkTransponder
),[this,this.Boh],8);this.Ja(A.aaR(A.acf.TM),[this,this.AkE],9);this.Ja(A.aaR(A.
acf.Ba6),[this,this.BoV],10);this.Ja(A.aaR(A.acf.AGK),[this,this.AUf],3);this.Ja(
A.aaR(A.acf.Aoc),[this,this.Axe],2);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NW(A.aaR(A.acf.ArI)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dq(6);},DG:function(G){},AbM:function(){return C.AqM;},AbN:function(){return C.Ari;
},Rn:function(G){var F;A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).A7C((F=this.Fr,F[1].call(F[0]))));},HT:function(G){var F;C.GM.HT.
call(this,G);if(this.Aks()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjC((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.Aaz];this.N.E8(A.jV);}this.
N.O5(false);this.N.O6(false);},Agy:function(){A._GetAutoObject(C.A7).Cc(52);},A4j:
function(G){C.GM.A4j.call(this,G);A.pe([this,this.A1p],this);},Bo9:function(G){A.
_GetAutoObject(A.Device.Device).AwI(!A._GetAutoObject(A.Device.Device).Aqu);this.
Aol(this);},Aol:function(G){var F;var Be=A._GetAutoObject(A.Device.Device).Am.Filter.
Fc();A._GetAutoObject(A.Device.Helper).BpG(Be);if(A._GetAutoObject(A.Device.Device
).Aqu){var A3e=A._GetAutoObject(A.Device.Helper).APj((F=this.Fr,F[1].call(F[0]))
,21600,true);Be.CX(A3e);}A._GetAutoObject(A.Device.Device).Am.Bk(Be);},_Init:function(
aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AMB;var B;this.Dm(A.aaR(A.acf.
Awk));this.Aw$([B=A._GetAutoObject(A.Device.Device),B.A9g,B.BbX]);},_ReInit:function(
){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.Awk));},_className:"Application::ActionListScreen"
};C.AMA={_Init:function(aArg){C.Jc._Init.call(this,aArg);this.__proto__=C.AMA;},
_className:"Application::ActionListFilterScreen"};C.AP7={IW:null,I3:null,Bc:null
,MT:A.jV,Init:function(aArg){var B;A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.
Helper).W,B.A95,B.A$t],0);A.zX([this,this.NH],[B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj],0);},Dh:function(E){C.IU.Dh.call(this,E);this.I3.L(E);},DY:function(
G){C.IU.DY.call(this,G);var AzU=A._GetAutoObject(A.Device.Device).Am.Filter;if(!
AzU||A._GetAutoObject(A.Device.Helper).Ary(AzU))this.IW.Y(false);else this.IW.Y(
true);if(A._GetAutoObject(A.Device.Helper).W.Arf())this.Axl(((A._GetAutoObject(A.
Device.Helper).W.CN+1).toFixed()+AJb)+A._GetAutoObject(A.Device.Device).Am.B8().
toFixed());else this.Axl(AJc);},Axl:function(E){if(this.MT===E)return;this.MT=E;
this.I3.R(E);},_Init:function(aArg){C.IU._Init.call(this,aArg);A.acg.Ap._Init.call(
this.IW={I:this},0);A.acg.Text._Init.call(this.I3={I:this},0);A.acg.C_._Init.call(
this.Bc={I:this},0);this.__proto__=C.AP7;this.HU.H(A0L);this.DT.H(A0M);this.IW.H(
A0N);this.IW.L(A.jb.Text);this.I3.H(Bbf);this.I3.Hp(2);this.I3.LB(true);this.I3.
A6(0x12);this.I3.R(Bbg);this.Bc.DE(AyW);this.Bc.DO(AyX);this.Bc.L(A.jb.Bc);this.
J(this.IW,0);this.J(this.I3,0);this.J(this.Bc,0);this.IW.Ax(A.aaL(A.ach.AeS));this.
I3.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.IU;this.
IW._Done();this.I3._Done();this.Bc._Done();C.IU._Done.call(this);},_ReInit:function(
){C.IU._ReInit.call(this);this.IW._ReInit();this.I3._ReInit();this.Bc._ReInit();
this.I3.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.IU._Mark.call(this,D);if((
B=this.IW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I3)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Bc)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSelectedAnimalIdFilteredInfo"
};C.As0={Text:null,Bl:function(aSize){C.Pe.Bl.call(this,aSize);this.Text.H(A.abK(
this.Text.M,aSize));},Aj:function(Ae){var B;var F;C.Pe.Aj.call(this,Ae);if(!this.
AC||!this.Q)this.Text.R(Xw);else this.Text.R(this.AC.Ge((F=this.Q,F[1].call(F[0]
))));var IL=((Ae&0x40)===0x40);if(IL)this.Text.L(A.jb.Bm);else this.Text.L(A.jb.
Text);},_Init:function(aArg){C.Pe._Init.call(this,aArg);A.acg.Text._Init.call(this.
Text={I:this},0);this.__proto__=C.As0;this.Text.R(RE);this.J(this.Text,0);this.Text.
S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Pe;this.Text._Done();C.Pe.
_Done.call(this);},_ReInit:function(){C.Pe._ReInit.call(this);this.Text._ReInit(
);this.Text.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Pe._Mark.call(this,D);
if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TextSelector"
};C.Arv={C$:null,Bl:function(aSize){C.Pe.Bl.call(this,aSize);this.C$.H(A.abK(this.
C$.M,aSize));},Aj:function(Ae){var B;var F;C.Pe.Aj.call(this,Ae);if(!this.AC||!this.
Q)this.C$.Ax(null);else{this.C$.Ax(this.AC.ADq(this.AC.D0((F=this.Q,F[1].call(F[
0])))));this.C$.Cx(this.AC.ADs(this.AC.D0((F=this.Q,F[1].call(F[0])))));}var IL=((
Ae&0x40)===0x40);if(IL)this.C$.L(A.jb.Bm);else this.C$.L(A.jb.Text);},_Init:function(
aArg){C.Pe._Init.call(this,aArg);A.acg.Ap._Init.call(this.C$={I:this},0);this.__proto__=
C.Arv;this.H(AtD);this.C$.H(AJa);this.J(this.C$,0);},_Done:function(){this.__proto__=
C.Pe;this.C$._Done();C.Pe._Done.call(this);},_ReInit:function(){C.Pe._ReInit.call(
this);this.C$._ReInit();},_Mark:function(D){var B;C.Pe._Mark.call(this,D);if((B=
this.C$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::IconSelector"};
C.Avm={V_:null,DirectionOfCountingToString:null,Aex:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return-1;return aIndex;
},Ge:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return A.jV;return this.
DirectionOfCountingToString.BT(aIndex);},D0:function(A8){return A8;},H8:function(
){return this.Dx()-1;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.V_)(F=
this.V_,F[2].call(F[0],E));},ADq:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx(
)))return null;return this.Aex.As1(aIndex);},ADs:function(aIndex){if((aIndex<0)||(
aIndex>=this.Dx()))return-1;return this.Aex.As2(aIndex);},A2L:function(G){var F;
if(!!this.V_)this.Q=(F=this.V_,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb
,this.Cd],0);},Aff:function(E){if(A.aaZ(this.V_,E))return;if(!!this.V_)A.z$([this
,this.A2L],this.V_,0);this.V_=E;if(!!this.V_)A.zX([this,this.A2L],this.V_,0);A.pe([
this,this.A2L],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
DirectionOfCountingToString._Init.call(this.DirectionOfCountingToString={I:this}
,0);A.Device.Aex._Init.call(this.Aex={I:this},0);this.__proto__=C.Avm;},_Done:function(
){this.__proto__=C.AC;this.DirectionOfCountingToString._Done();this.Aex._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.DirectionOfCountingToString.
_ReInit();this.Aex._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((
B=this.V_)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.DirectionOfCountingToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aex)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::DirectionOfCounting"};C.AMX={Hw:null,ED:null,AnimalIdGenerationMethodToString:
null,Aec:null,Dx:function(){return 4;},C9:function(aIndex){var F;var A8=-1;if((aIndex<
0)||(aIndex>=this.Dx()))return-1;switch(aIndex){case 0:A8=0;break;case 1:A8=1;break;
case 2:A8=this.BAE((F=this.ED,F[1].call(F[0])));break;case 3:A8=5;break;default:
throw new Error(Br3+aIndex.toFixed());}return A8;},Ge:function(aIndex){if((aIndex<
0)||(aIndex>=this.Dx()))return A.jV;return this.AnimalIdGenerationMethodToString.
BT(this.C9(aIndex));},D0:function(A8){var aIndex=-1;switch(A8){case 0:aIndex=0;break;
case 1:aIndex=1;break;case 2:case 3:case 4:aIndex=2;break;case 5:aIndex=3;break;
default:throw new Error(Br4+A8.toFixed());}return aIndex;},H8:function(){return this.
Dx()-1;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.Hw)(F=this.Hw,F[2].
call(F[0],E));},ADq:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return null;
return this.Aec.As1(this.C9(aIndex));},ADs:function(aIndex){if((aIndex<0)||(aIndex>=
this.Dx()))return-1;return this.Aec.As2(this.C9(aIndex));},A2f:function(G){var F;
if(!!this.Hw)this.Q=(F=this.Hw,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb
,this.Cd],0);},Bm2:function(E){if(A.aaZ(this.Hw,E))return;if(!!this.Hw)A.z$([this
,this.A2f],this.Hw,0);this.Hw=E;if(!!this.Hw)A.zX([this,this.A2f],this.Hw,0);A.pe([
this,this.A2f],this);},UE:function(E){if(A.aaZ(this.ED,E))return;if(!!this.ED)A.
z$([this,this.Ags],this.ED,0);this.ED=E;if(!!this.ED)A.zX([this,this.Ags],this.ED
,0);A.pe([this,this.Ags],this);},Ags:function(G){A.pe([this,this.Bzs],this);},BAE:
function(Mh){var RG=0;switch(Mh){case 0:RG=2;break;case 1:RG=3;break;case 2:RG=4;
break;default:throw new Error(Br5+Mh.toFixed());}return RG;},Bzs:function(G){var
Bfw=this.C9(this.D0(this.Q));if(this.Q!==Bfw)this.Au(Bfw);A.we(this,0);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.AnimalIdGenerationMethodToString._Init.
call(this.AnimalIdGenerationMethodToString={I:this},0);A.Device.Aec._Init.call(this.
Aec={I:this},0);this.__proto__=C.AMX;},_Done:function(){this.__proto__=C.AC;this.
AnimalIdGenerationMethodToString._Done();this.Aec._Done();C.AC._Done.call(this);
},_ReInit:function(){C.AC._ReInit.call(this);this.AnimalIdGenerationMethodToString.
_ReInit();this.Aec._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((
B=this.Hw)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ED)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AnimalIdGenerationMethodToString)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Aec)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalIdGeneration"
};C.AG8={FQ:null,Abi:null,Q:null,Fq:null,Fe:null,HK:null,WM:null,AX:null,H4:null
,Ku:null,A_:0,AM:0,AlI:0,Init:function(aArg){var B;A.zX([this,this.BfJ],[B=A._GetAutoObject(
A.Device.Device),B.AnC,B.AoN],0);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);if(this.
A_===1){if(this.Hn){this.AX.FT(A.jb.CM);this.HK.CW(A.jb.CM);this.WM.CW(A.jb.CM);
this.Background.L(A.jb.CV);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CV);this.HK.
CW(A.jb.CV);this.WM.CW(A.jb.CV);this.Background.L(A.jb.CM);this.V.L(A.jb.Text);}
}else{if(this.Hn){this.AX.FT(A.jb.CM);this.HK.CW(A.jb.CM);this.WM.CW(A.jb.CM);}else{
this.AX.FT(A.jb.CV);this.HK.CW(A.jb.CV);this.WM.CW(A.jb.CV);}this.Bb(null);}},H1:
function(G){C.Ej.H1.call(this,G);if(!this.A_)this.F0(this);else this.Hf(this);},
DL:function(G){var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(
F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(
F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(
F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(
null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;
default:this.FQ.Ak2((F=this.N,F[1].call(F[0])));}},F0:function(G){this.Ez(1);},Hf:
function(G){this.Ez(0);},Ez:function(EP){var F;if(!this.A_&&!!this.N)this.FQ.AjM((
F=this.N,F[1].call(F[0])));this.A_=EP;if(this.A_<0)this.A_=0;else if(this.A_>1)this.
A_=1;switch(this.A_){case 0:this.Bb(null);break;case 1:{if(this.AX.A9C())this.Bb(
this.AX);else this.Bb(this.WM);if(!this.AM)this.AX.S7(2);else this.AX.S7(7);}break;
default:throw new Error(AtE+this.A_.toFixed());}this.DL(this);this.An();},Au:function(
E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;
if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},C7:function(G
){var F;if(!!this.Q){this.By((F=this.Q,F[1].call(F[0])));A.abo([this,this.Uy,this.
By],0);}},By:function(E){var F;if(this.AM===E)return;this.AM=E;if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));},OD:function(G){this.ABB(2);},Nb:function(G){this.ABB(
7);},ABB:function(GD){var B;var AzV=(A.Core.P.isPrototypeOf(B=this.AV)?B:null);if(
!!AzV){var AAO=(A.Core.P.isPrototypeOf(B=this.QY(AzV,GD,0x15))?B:null);if(!!AAO){
this.Bb(AAO);return true;}}return false;},Ape:function(G){A.pe([this,this.BfJ],this
);},A4$:function(G){var B;var F;if(!this.H4.Hw){this.Ku.Aff(null);return;}switch((
F=this.H4.Hw,F[1].call(F[0]))){case 0:case 1:this.Ku.Aff(null);break;case 3:this.
Ku.Aff([B=A._GetAutoObject(A.Device.Device),B.ATa,B.A07]);break;case 2:this.Ku.Aff([
B=A._GetAutoObject(A.Device.Device),B.ATb,B.A08]);break;case 4:case 5:this.Ku.Aff([
B=A._GetAutoObject(A.Device.Device),B.AE7,B.AJn]);break;default:throw new Error(
Br6+(F=this.H4.Hw,F[1].call(F[0])).toFixed());}},BfJ:function(G){var F;if(!this.
H4.Hw)return;A.pe([this,this.A4$],this);var Aui=false;switch((F=this.H4.Hw,F[1].
call(F[0]))){case 3:case 2:case 5:case 4:{Aui=true;this.AX.A$L(-1);}break;case 0:
case 1:{Aui=false;this.AX.A$L(A._GetAutoObject(A.Device.Device).A3);}break;default:
throw new Error(AyP+(F=this.H4.Hw,F[1].call(F[0])).toFixed());}this.AX.Aq(Aui);this.
HK.Aq(Aui);this.HK.Y(Aui);if(((F=this.H4.Hw,F[1].call(F[0]))!==this.AlI)||(Aui===
false)){var BQ=this.AM;this.By(A._GetAutoObject(A.Device.Helper).AMV((F=this.H4.
Hw,F[1].call(F[0])),A._GetAutoObject(A.Device.Helper).W));if(this.AM!==BQ){if(!!
this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}if(A._GetAutoObject(
A.Device.Helper).BkN((F=this.H4.Hw,F[1].call(F[0])),A._GetAutoObject(A.Device.Helper
).W))this.AX.KE(A._GetAutoObject(A.Device.Device).A3);else this.AX.KE(0);this.AlI=(
F=this.H4.Hw,F[1].call(F[0]));},A_A:function(E){var B;if(this.Abi===E)return;if(
!!this.Abi){A.z$([this,this.Ape],[B=this.Abi,B.WT,B.J6],0);A.z$([this,this.Ape],[
B=this.Abi,B.AnG,B.Nx],0);A.z$([this,this.Ape],[B=this.Abi,B.AnI,B.Nz],0);this.H4.
UE(null);}this.Abi=E;if(!!E){A.zX([this,this.Ape],[B=this.Abi,B.WT,B.J6],0);A.zX([
this,this.Ape],[B=this.Abi,B.AnG,B.Nx],0);A.zX([this,this.Ape],[B=this.Abi,B.AnI
,B.Nz],0);this.H4.UE([B=this.Abi,B.WT,B.J6]);}if(!!E)A.pe([this,this.Ape],this);
},Uy:function(){return this.AM;},_Init:function(aArg){C.Ej._Init.call(this,aArg);
A.Core.BG._Init.call(this.Fq={I:this},0);A.Core.BG._Init.call(this.Fe={I:this},0
);C.Arv._Init.call(this.HK={I:this},0);C.Arv._Init.call(this.WM={I:this},0);C.Av8.
_Init.call(this.AX={I:this},0);C.AMX._Init.call(this.H4={I:this},0);C.Avm._Init.
call(this.Ku={I:this},0);this.__proto__=C.AG8;var B;this.H(Va);this.V.Aq(false);
this.V.R(Atu);this.V.L(A.jb.Bm);this.Fq.Filter=6;this.Fe.Filter=7;this.HK.H(Br7);
this.HK.Aq(false);this.WM.H(Br8);this.AX.H(Br9);this.AX.Aq(false);this.J(this.HK
,0);this.J(this.WM,0);this.J(this.AX,0);this.FQ=A._NewObject(C.AeK,0);this.Fq.BH=[
this,this.OD];this.Fe.BH=[this,this.Nb];this.HK.CI(this.Ku);this.HK.Au([B=this.Ku
,B.Cb,B.Cd]);this.WM.CI(this.H4);this.WM.Au([B=this.H4,B.Cb,B.Cd]);this.AX.Au([this
,this.Uy,this.By]);this.H4.Bm2([B=A._GetAutoObject(A.Device.Device),B.AnC,B.AoN]
);this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.Fq._Done();this.Fe.
_Done();this.HK._Done();this.WM._Done();this.AX._Done();this.H4._Done();this.Ku.
_Done();C.Ej._Done.call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.
Fq._ReInit();this.Fe._ReInit();this.HK._ReInit();this.WM._ReInit();this.AX._ReInit(
);this.H4._ReInit();this.Ku._ReInit();},_Mark:function(D){var B;C.Ej._Mark.call(
this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Abi)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.HK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WM)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.H4).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Ku)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemIDGeneration"};C.G7={AAc:null,Fq:null,Fe:null,G4:null,
Gd:null,EO:null,Nl:0,ANz:0,ACv:0,UK:0,Ba3:-1,ANy:false,Init:function(aArg){A.pe([
this,this.A1C],this);},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.EO.Y(this.
ANy);this.EO.H(A.wC(this.YG(this.ACv).M,this.YG((this.ACv+this.ANz)-1).M));},OD:
function(G){var D8=(A.Core.BG.isPrototypeOf(G)?G:null);var A2u=this.Bhf(2);if(A2u===
false)D8.MF=true;},Nb:function(G){var D8=(A.Core.BG.isPrototypeOf(G)?G:null);var
A2u=this.Bhf(7);if(A2u===false)D8.MF=true;},Bhf:function(GD){var B;var DW=(C.DH.
isPrototypeOf(B=this.AV)?B:null);DW=this.Bex(DW,GD,true);if(!!DW){this.Bb(DW);this.
AAc=(C.DH.isPrototypeOf(B=this.AV)?B:null);return true;}return false;},AdJ:function(
G){A.ab5("%s",Alr);},G0:function(s){this.AdJ(s);},FT:function(E){if(this.Nl===E)
return;this.Nl=E;this.Gd.CW(E);this.G4.CW(E);},S7:function(GD){var B;switch(GD){
case 2:this.Bb(this.G4);break;case 7:this.Bb(this.Gd);break;default:A.ab5("%s%e"
,Br_,GD);}this.AAc=(C.DH.isPrototypeOf(B=this.AV)?B:null);},L3:function(G){},A1C:
function(s){this.L3(s);},AFs:function(E){if(this.ANy===E)return;this.ANy=E;this.
An();},A_G:function(E){if(this.ANz===E)return;this.ANz=E;this.An();},A_F:function(
E){if(this.ACv===E)return;this.ACv=E;this.An();},YG:function(HC){var B9=null;switch(
HC){case-1:case 0:B9=this.Gd;break;case 1:B9=this.G4;break;default:A.ab5("%s",Aic
);}return B9;},KE:function(E){if(this.UK===E)return;this.UK=E;this.AmB();},AmB:function(
){A.ab5("%s",Alr);},Bex:function(Adg,GD,LW){var B;if(!!Adg){var Be;if(LW)Be=0x11;
else Be=0x0;switch(GD){case 2:Adg=(C.DH.isPrototypeOf(B=this.Aq5(Adg,Be))?B:null
);break;case 7:Adg=(C.DH.isPrototypeOf(B=this.T5(Adg,Be))?B:null);break;default:
throw new Error(Br$);}}return Adg;},A$L:function(E){if(this.Ba3===E)return;this.
Ba3=E;var DW=this.Gd;var A2T;while(!!DW){A2T=!!E;DW.Aq(A2T);DW.Y(A2T);if(DW===this.
AAc)this.Bb(DW);DW=this.Bex(DW,2,false);if(E>0)E=E-1;}},_Init:function(aArg){A.Core.
P._Init.call(this,aArg);A.Core.BG._Init.call(this.Fq={I:this},0);A.Core.BG._Init.
call(this.Fe={I:this},0);C.DH._Init.call(this.G4={I:this},0);C.DH._Init.call(this.
Gd={I:this},0);A.acg.BY._Init.call(this.EO={I:this},0);this.__proto__=C.G7;this.
H(Bsa);this.Fq.Filter=6;this.Fe.Filter=7;this.Nl=A.jb.CM;this.G4.H(E_);this.Gd.H(
Bbh);this.EO.H(Bsb);this.EO.NB(2);this.EO.L(A.jb.E5);this.J(this.G4,0);this.J(this.
Gd,0);this.J(this.EO,0);this.Fq.BH=[this,this.OD];this.Fq.D3=[this,this.OD];this.
Fe.BH=[this,this.Nb];this.Fe.D3=[this,this.Nb];this.AAc=this.Gd;this.G4.Dl=[this
,this.G0];this.Gd.Dl=[this,this.G0];this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.Fq._Done();this.Fe._Done();this.G4._Done();this.Gd._Done();this.EO.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.Fq._ReInit();this.Fe._ReInit();this.G4._ReInit();this.Gd._ReInit();this.EO.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AAc)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);if((B=this.G4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EO)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::InputNumber"};C.ARN={DB:null,CY:null,Cw:null
,FT:function(E){if(this.Nl===E)return;C.HO.FT.call(this,E);this.Cw.CW(E);this.CY.
CW(E);this.DB.CW(E);},YG:function(HC){var B9=null;switch(HC){case-1:case 0:B9=this.
Gd;break;case 1:B9=this.Cw;break;case 2:B9=this.CY;break;case 3:B9=this.DB;break;
case 4:B9=this.G4;break;default:A.ab5("%s",Aic);}return B9;},_Init:function(aArg
){C.HO._Init.call(this,aArg);C.DH._Init.call(this.DB={I:this},0);C.DH._Init.call(
this.CY={I:this},0);C.DH._Init.call(this.Cw={I:this},0);this.__proto__=C.ARN;this.
H(Bsc);this.G4.H(Alw);this.DB.H(Bbi);this.CY.H(Bbj);this.Cw.H(Bbk);this.Gd.H(Bsd
);this.J(this.DB,-2);this.J(this.CY,-2);this.J(this.Cw,-2);this.DB.Dl=[this,this.
G0];this.CY.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(){this.
__proto__=C.HO;this.DB._Done();this.CY._Done();this.Cw._Done();C.HO._Done.call(this
);},_ReInit:function(){C.HO._ReInit.call(this);this.DB._ReInit();this.CY._ReInit(
);this.Cw._ReInit();},_Mark:function(D){var B;C.HO._Mark.call(this,D);if((B=this.
DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber5"
};C.AWn={Rr:null,Ac0:null,AWm:0,CC:function(G){this.Ac0.Aq(true);},E7:function(G
){this.Ac0.Aq(false);},BoT:function(E){if(this.AWm===E)return;this.AWm=E;this.Rr.
R((((A.aaR(A.acf.AWl)+Ac_)+E.toFixed())+Bse)+A.aaR(A.acf.Lm));},BmN:function(){return this.
AWm;},BCx:function(G){A._GetAutoObject(C.A7).Cc(3);A._GetAutoObject(A.Device.Device
).AnK(1);},_Init:function(aArg){C.Yf._Init.call(this,aArg);C.CG._Init.call(this.
Rr={I:this},0);A.acl.Gp._Init.call(this.Ac0={I:this},0);this.__proto__=C.AWn;this.
Ae4.H(Bsf);this.UR.R(A.jV);this.Rr.H(Bsg);this.Rr.R(A.aaR(A.acf.AWl)+Bbl);this.Rr.
L(A.jb.Text);this.Ac0.HR(1);this.Ac0.Fu(5000);this.Ac0.B5=100;this.J(this.Rr,0);
this.Rr.S(A.aaL(A.fl.Ag));this.Rr.AZ(A.aaL(A.fl.Ak));this.Rr.Co(A.aaL(A.fl.Bh));
this.Ac0.SU=[this,this.BCx];this.Ac0.Q=[this,this.BmN,this.BoT];},_Done:function(
){this.__proto__=C.Yf;this.Rr._Done();this.Ac0._Done();C.Yf._Done.call(this);},_ReInit:
function(){C.Yf._ReInit.call(this);this.Rr._ReInit();this.Ac0._ReInit();this.Rr.
R(A.aaR(A.acf.AWl)+Bbl);this.Rr.S(A.aaL(A.fl.Ag));this.Rr.AZ(A.aaL(A.fl.Ak));this.
Rr.Co(A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.Yf._Mark.call(this,D);if((B=this.
Rr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac0)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::UpdateScreen"};C.ASH={Lc:null,Lt:null,Bfk:false,Init:
function(aArg){this.Bb(this.Dc);},Ey:function(G){var B;if(!!this.Lc)this.Lc.Ey(this
);C.WO.Ey.call(this,G);},Agw:function(G){var B;if(!!this.Lc)this.Lc.Agw(this);C.
WO.Agw.call(this,G);},CC:function(G){var B;if(!this.Bfk){this.Bfk=true;A.pe([this
,this.A4E],this);}else if(!this.Lc){this.Lc=A._NewObject(C.ASJ,0);this.Lc.A_V([this
,this.ABq]);this.L3(this);this.Lc.L3(this);if(!A._GetAutoObject(A.Device.Helper).
W.NaisIdMother)this.Ey(this);else C.WO.CC.call(this,G);}else C.WO.CC.call(this,G
);},Aqi:function(G){var B;if(!!this.Lc)this.Lc.Aqi(this);},ABq:function(G){var B;
var F;this.L3(this);this.Lc.L3(this);A.pe([this,this.Ac$],this);var BeX=this.L_;
this.Afc(A._GetAutoObject(A.Device.Helper).AbK(A._GetAutoObject(A.Device.Helper).
W.AnimalType));A._GetAutoObject(A.Device.Helper).AWk(A._GetAutoObject(A.Device.Helper
).W,A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,BeX);if(BeX)A._GetAutoObject(
A.Device.Helper).W.Nz(A._GetAutoObject(A.Device.Helper).W.NaisId);A._GetAutoObject(
A.Device.Helper).W.S1(A._GetAutoObject(A.Device.Helper).AMV((F=this.Dk.H4.Hw,F[1
].call(F[0])),A._GetAutoObject(A.Device.Helper).W));this.JS(this.Dc);},A4E:function(
G){A._GetAutoObject(C.A7).Cc(79);},_Init:function(aArg){C.WO._Init.call(this,aArg
);C.Rq._Init.call(this.Lt={I:this},0);this.__proto__=C.ASH;var B;this.Lt.H(Als);
this.Lt.Af(true);this.Lt.T(A.aaR(A.acf.ACW));this.Iw(this.Gq,-1);this.J(this.Lt,-
8);this.Lt.FU([this,this.D2,this.Gv]);this.Lt.Au([B=A._GetAutoObject(A.Device.Helper
).W,B.ATk,B.AnT]);this.Init(aArg);},_Done:function(){this.__proto__=C.WO;this.Lt.
_Done();C.WO._Done.call(this);},_ReInit:function(){C.WO._ReInit.call(this);this.
Lt._ReInit();this.Lt.T(A.aaR(A.acf.ACW));},_Mark:function(D){var B;C.WO._Mark.call(
this,D);if((B=this.Lc)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Lt)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalCalvingDataScreen"};C.
AEj={Ag4:null,Ag5:null,N2:null,N1:null,EV:null,Gc:null,Et:null,DB:null,CY:null,Cw:
null,FT:function(E){if(this.Nl===E)return;C.Lp.FT.call(this,E);this.Cw.CW(E);this.
CY.CW(E);this.DB.CW(E);this.Et.CW(E);this.Gc.CW(E);this.EV.CW(E);this.N1.CW(E);this.
N2.CW(E);this.Ag5.CW(E);this.Ag4.CW(E);},YG:function(HC){var B9=null;switch(HC){
case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;case 2:B9=this.CY;break;case
3:B9=this.DB;break;case 4:B9=this.Et;break;case 5:B9=this.Gc;break;case 6:B9=this.
EV;break;case 7:B9=this.N1;break;case 8:B9=this.N2;break;case 9:B9=this.Ag5;break;
case 10:B9=this.Ag4;break;case 11:B9=this.G4;break;default:A.ab5("%s",Aic);}return B9;
},_Init:function(aArg){C.Lp._Init.call(this,aArg);C.DH._Init.call(this.Ag4={I:this
},0);C.DH._Init.call(this.Ag5={I:this},0);C.DH._Init.call(this.N2={I:this},0);C.
DH._Init.call(this.N1={I:this},0);C.DH._Init.call(this.EV={I:this},0);C.DH._Init.
call(this.Gc={I:this},0);C.DH._Init.call(this.Et={I:this},0);C.DH._Init.call(this.
DB={I:this},0);C.DH._Init.call(this.CY={I:this},0);C.DH._Init.call(this.Cw={I:this
},0);this.__proto__=C.AEj;this.H(Bsh);this.G4.H(AJd);this.Ag4.H(Ay1);this.Ag5.H(
A0O);this.N2.H(A0P);this.N1.H(A0Q);this.EV.H(A0R);this.Gc.H(A0S);this.Et.H(A0T);
this.DB.H(Bbm);this.CY.H(A0U);this.Cw.H(Bsi);this.Gd.H(Bsj);this.J(this.Ag4,-2);
this.J(this.Ag5,-2);this.J(this.N2,-2);this.J(this.N1,-2);this.J(this.EV,-2);this.
J(this.Gc,-2);this.J(this.Et,-2);this.J(this.DB,-2);this.J(this.CY,-2);this.J(this.
Cw,-2);this.Ag4.Dl=[this,this.G0];this.Ag5.Dl=[this,this.G0];this.N2.Dl=[this,this.
G0];this.N1.Dl=[this,this.G0];this.EV.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0
];this.Et.Dl=[this,this.G0];this.DB.Dl=[this,this.G0];this.CY.Dl=[this,this.G0];
this.Cw.Dl=[this,this.G0];},_Done:function(){this.__proto__=C.Lp;this.Ag4._Done(
);this.Ag5._Done();this.N2._Done();this.N1._Done();this.EV._Done();this.Gc._Done(
);this.Et._Done();this.DB._Done();this.CY._Done();this.Cw._Done();C.Lp._Done.call(
this);},_ReInit:function(){C.Lp._ReInit.call(this);this.Ag4._ReInit();this.Ag5._ReInit(
);this.N2._ReInit();this.N1._ReInit();this.EV._ReInit();this.Gc._ReInit();this.Et.
_ReInit();this.DB._ReInit();this.CY._ReInit();this.Cw._ReInit();},_Mark:function(
D){var B;C.Lp._Mark.call(this,D);if((B=this.Ag4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ag5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N2)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.N1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EV)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Gc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Et)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CY
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputNumber12"};C.HO={Q:null,AM:0,Aj:function(Ae){C.G7.Aj.call(this
,Ae);this.AmB();},AdJ:function(G){var B;var F;var IJ=A.jV;var B9=this.G4;while(!
!B9){if(B9.EB>0)IJ=IJ+B9.EB.toFixed();else IJ=IJ+String.fromCharCode(0x30);B9=(C.
DH.isPrototypeOf(B=this.T5(B9,0x11))?B:null);}var BQ=this.AM;this.By(A.wz(IJ,-1,
10));if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.
Q,0);}},L3:function(G){},AmB:function(){var B;var F;if(!!this.Q){var DW=this.Gd;
var AdR=this.UK;var A8=(F=this.Q,F[1].call(F[0]));while(!!DW){if(A8>0){DW.Md(A8%
10);A8=(A8/10)|0;}else if(AdR>0)DW.Md(0);else DW.Md(-1);DW=(C.DH.isPrototypeOf(B=
this.Aq5(DW,0x11))?B:null);AdR=AdR-1;}}},C7:function(G){var F;if(!!this.Q)this.By((
F=this.Q,F[1].call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)
A.pe([this,this.C7],this);},By:function(E){if(this.AM===E)return;this.AM=E;this.
An();},_Init:function(aArg){C.G7._Init.call(this,aArg);this.__proto__=C.HO;},_Mark:
function(D){var B;C.G7._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B.
_Mark(B._cycle=D);},_className:"Application::InputNumber2_32"};C.Lp={AM:0,Q:null
,Aj:function(Ae){C.G7.Aj.call(this,Ae);this.AmB();},AdJ:function(G){var B;var F;
var IJ=A.jV;var B9=this.G4;while(!!B9){if(B9.EB>0)IJ=IJ+B9.EB.toFixed();else IJ=
IJ+String.fromCharCode(0x30);B9=(C.DH.isPrototypeOf(B=this.T5(B9,0x11))?B:null);
}var BQ=this.AM;this.By(A.ab0(IJ,0,10));if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[
2].call(F[0],this.AM));A.abo(this.Q,0);}},L3:function(G){},AmB:function(){var B;
var F;if(!!this.Q){var DW=this.Gd;var AdR=this.UK;var A8=(F=this.Q,F[1].call(F[0
]));while(!!DW){if(A8>0){DW.Md((A8%10)|0);A8=Math.trunc(A8/10);}else if(AdR>0)DW.
Md(0);else DW.Md(-1);DW=(C.DH.isPrototypeOf(B=this.Aq5(DW,0x11))?B:null);AdR=AdR-
1;}}},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},Au:
function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);
this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},By:function(
E){if(this.AM===E)return;this.AM=E;this.An();},_Init:function(aArg){C.G7._Init.call(
this,aArg);this.__proto__=C.Lp;},_Mark:function(D){var B;C.G7._Mark.call(this,D);
if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::InputNumber2_64"
};C.EartagNrAssignmentMode={EartagNrAssignmentModeToString:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.EartagNrAssignmentModeToString.
BT(aIndex);},D0:function(A8){return A8;},H8:function(){return 1;},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.EartagNrAssignmentModeToString._Init.call(
this.EartagNrAssignmentModeToString={I:this},0);this.__proto__=C.EartagNrAssignmentMode;
},_Done:function(){this.__proto__=C.AC;this.EartagNrAssignmentModeToString._Done(
);C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.EartagNrAssignmentModeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.EartagNrAssignmentModeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EartagNrAssignmentMode"
};C.Av8={Et:null,DB:null,CY:null,Cw:null,FT:function(E){if(this.Nl===E)return;C.
HO.FT.call(this,E);this.Cw.CW(E);this.CY.CW(E);this.DB.CW(E);this.Et.CW(E);},YG:
function(HC){var B9=null;switch(HC){case-1:case 0:B9=this.Gd;break;case 1:B9=this.
Cw;break;case 2:B9=this.CY;break;case 3:B9=this.DB;break;case 4:B9=this.Et;break;
case 5:B9=this.G4;break;default:A.ab5("%s",Aic);}return B9;},_Init:function(aArg
){C.HO._Init.call(this,aArg);C.DH._Init.call(this.Et={I:this},0);C.DH._Init.call(
this.DB={I:this},0);C.DH._Init.call(this.CY={I:this},0);C.DH._Init.call(this.Cw={
I:this},0);this.__proto__=C.Av8;this.H(AyI);this.G4.H(AIf);this.Et.H(AIg);this.DB.
H(AIh);this.CY.H(AIi);this.Cw.H(AIj);this.Gd.H(AIk);this.EO.H(Bbn);this.J(this.Et
,-2);this.J(this.DB,-2);this.J(this.CY,-2);this.J(this.Cw,-2);this.Et.Dl=[this,this.
G0];this.DB.Dl=[this,this.G0];this.CY.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0
];},_Done:function(){this.__proto__=C.HO;this.Et._Done();this.DB._Done();this.CY.
_Done();this.Cw._Done();C.HO._Done.call(this);},_ReInit:function(){C.HO._ReInit.
call(this);this.Et._ReInit();this.DB._ReInit();this.CY._ReInit();this.Cw._ReInit(
);},_Mark:function(D){var B;C.HO._Mark.call(this,D);if((B=this.Et)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CY)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputNumber6"};C.AVt={AttributeSet:null,Init:function(aArg){this.AttributeSet.
Bp8(0);this.AttributeSet.Bp9(1);this.AttributeSet.Bp_(4);},Aj:function(Ae){var B;
C.BW.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);var IL=((
Ae&0x40)===0x40);var GH=this.Bo.Bw;var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=
A.jb.Bm;G1=A.jb.Text;}if(!Hg){this.Background.L(A.jb.CV);this.V.L(A.jb.CM);this.
AttributeSet.AhD(A.jb.CM);}else if(GH){this.Background.L(A.jb.AV);this.V.L(A.jb.
Bm);this.AttributeSet.AhD(A.jb.Bm);}else if(IL){this.Background.L(A.jb.AV);this.
V.L(A.jb.Bm);this.AttributeSet.AhD(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.
Ang);this.V.L(A.jb.Bm);this.AttributeSet.AhD(A.jb.Bm);}else{this.Background.L(FX
);this.V.L(G1);this.AttributeSet.AhD(G1);}this.LW=Hg;this.KS=Fz;this.QL=GH;this.
Apw=IL;},Ho:function(G){var B;var Gk=this.DC.G8;var CA=(A.acg.Ava.isPrototypeOf(
B=this.DC.Ck)?B:null);CA.A_C(this.AttributeSet);CA.A6(0x12);if(!CA)return;if(!!this.
AC)CA.R(this.BAx(this.AC.Ge(Gk)));else CA.R(Xw);CA.H(A.abK(CA.M,[this.DC.Wt,(B=this.
DC.M)[3]-B[1]]));},BAx:function(ByT){var ABa=ByT;ABa=A._GetAutoObject(A.Device.Helper
).MX(ABa,Bsk,Bsl);ABa=A._GetAutoObject(A.Device.Helper).MX(ABa,Bsm,Bsn);return Bso+
ABa;},_Init:function(aArg){C.BW._Init.call(this,aArg);A.Graphics.AttrSet._Init.call(
this.AttributeSet={I:this},0);this.__proto__=C.AVt;this.DC.H(Bsp);this.DC.JG(2);
this.DC.Oe(A.acg.Ava);this.AttributeSet.AhD(this.V.AR);this.AttributeSet.BnL(A.aaL(
A.fl.APa));this.AttributeSet.A_6(A.aaL(A.fl.Ak));this.AttributeSet.AhG(A.aaL(A.fl.
Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.BW;this.AttributeSet._Done(
);C.BW._Done.call(this);},_ReInit:function(){C.BW._ReInit.call(this);this.AttributeSet.
_ReInit();this.AttributeSet.A_6(A.aaL(A.fl.Ak));this.AttributeSet.AhG(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.BW._Mark.call(this,D);if((B=this.AttributeSet).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroupSpecialChars"
};C.NewAnimalsSetTransponderScreen={_Init:function(aArg){C.AsQ._Init.call(this,aArg
);this.__proto__=C.NewAnimalsSetTransponderScreen;this.Du(C.ADL);},_className:"Application::NewAnimalsSetTransponderScreen"
};C.ReasonOfLeaving={ReasonOfLeavingToString:null,Dx:function(){return 14;},C9:function(
aIndex){if((aIndex<0)||(aIndex>=14))return-1;return aIndex;},Ge:function(aIndex){
if((aIndex<0)||(aIndex>=14))return A.jV;return this.ReasonOfLeavingToString.BT(aIndex
);},D0:function(A8){return A8;},H8:function(){return 13;},_Init:function(aArg){C.
AC._Init.call(this,aArg);A.Device.ReasonOfLeavingToString._Init.call(this.ReasonOfLeavingToString={
I:this},0);this.__proto__=C.ReasonOfLeaving;},_Done:function(){this.__proto__=C.
AC;this.ReasonOfLeavingToString._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.ReasonOfLeavingToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.ReasonOfLeavingToString)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::ReasonOfLeaving"};C.O9={FQ:null,EnumToCodeset:
null,JE:null,A_:0,Number:0,Aj:function(Ae){C.BW.Aj.call(this,Ae);if(this.A_===1){
if(this.Hn){this.Background.L(A.jb.CV);this.V.L(A.jb.Text);}else{this.Background.
L(A.jb.CM);this.V.L(A.jb.Text);}}},By:function(E){C.BW.By.call(this,E);var BBv=this.
EnumToCodeset.AmT(this.Number);var Bfv=this.AC.C9(this.AM);if(BBv!==Bfv){this.AF2(
this.EnumToCodeset.AeA(Bfv));A.abo([this,this.ATl,this.AF2],0);}},DL:function(G){
var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.
aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[
this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(
A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=
this.N,F[1].call(F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;default:
this.FQ.Ak2((F=this.N,F[1].call(F[0])));}},F0:function(G){this.Ez(1);},Hf:function(
G){this.Ez(0);},Ez:function(EP){var F;if(!this.A_)this.FQ.AjM((F=this.N,F[1].call(
F[0])));this.A_=EP;if((this.A_<0)||(this.A_>1))this.A_=0;this.DL(this);if(!this.
A_)this.Bb(null);else this.A26();this.An();},AF2:function(E){var F;if(this.Number===
E)return;if(!!this.EnumToCodeset){if(this.EnumToCodeset.Arb()>E)E=this.EnumToCodeset.
Arb();if(this.EnumToCodeset.H8()<E)E=this.EnumToCodeset.H8();}this.Number=E;var BQ=
this.AM;if(!!this.EnumToCodeset){var BAk=this.EnumToCodeset.AmT(E);this.By(this.
AC.D0(BAk));if(this.AM!==BQ){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[0],this.
AC.C9(this.AM)));A.abo(this.Q,0);}}},AnM:function(E){if(this.EnumToCodeset===E)return;
this.EnumToCodeset=E;},Vr:function(G){this.Ez(this.A_+1);},A26:function(){A.ab5(
"%s",Bsq);},ATl:function(){return this.Number;},_Init:function(aArg){C.BW._Init.
call(this,aArg);A.Core.BG._Init.call(this.JE={I:this},0);this.__proto__=C.O9;this.
JE.Filter=1;this.FQ=A._NewObject(C.AeK,0);this.JE.BH=[this,this.Vr];},_Done:function(
){this.__proto__=C.BW;this.JE._Done();C.BW._Done.call(this);},_ReInit:function(){
C.BW._ReInit.call(this);this.JE._ReInit();},_Mark:function(D){var B;C.BW._Mark.call(
this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.EnumToCodeset
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.JE)._cycle!=D)B._Mark(B._cycle=D
);},_className:"Application::SettingsItemGroupNumbered"};C.Ae$={Text:null,Aj:function(
Ae){C.Ep.Aj.call(this,Ae);this.Text.L(this.ADl);},By:function(E){if(this.AM===E)
return;this.AM=E;this.Text.R(A._GetAutoObject(A.Device.Converter).Acc(this.AM));
this.An();},Aa0:function(G){A.pe([this,this.Agr],this);},AaY:function(G){A.pe([this
,this.Agr],this);},Ame:function(G){A.pe([this,this.Agr],this);},Agr:function(G){
if((!this.Io||!this.A3)||!this.AF)return;},_Init:function(aArg){C.Ep._Init.call(
this,aArg);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.Ae$;this.
Text.A1(0x3F);this.Text.H(Atp);this.Text.R(A.aaR(A.acf.Unknown));this.J(this.Text
,0);this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Ep;this.Text.
_Done();C.Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.
Text._ReInit();this.Text.R(A.aaR(A.acf.Unknown));this.Text.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.Ep._Mark.call(this,D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::NaisIDReadonly"};C.ASA={GL:0,BU:null,AX:null,Fd:null
,Jg:null,CountryToString:null,Lj:0,Mp:false,Init:function(aArg){A.zX([this,this.
M2],[this,this.SV,this.Lz],0);},Aj:function(Ae){C.Ep.Aj.call(this,Ae);this.Jg.Y(
this.AfG);this.AX.FT(this.L6);this.Fd.CW(this.L6);this.Jg.CW(this.L6);},DL:function(
G){var F;if(!this.N)return;switch(this.A_){case 0:break;case 2:{(F=this.N,F[1].call(
F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(
F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(
F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(
null);(F=this.N,F[1].call(F[0])).CT(this.CountryToString.BT(this.Lj));(F=this.N,
F[1].call(F[0])).Ce=null;}break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.
E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.
Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}}},Ez:function(EP){var TD=this.
A_;this.A_=EP;if(this.A_<0)this.A_=0;else if(this.A_>this.R0)this.A_=this.R0;if((
this.A_===1)&&!this.AfG)this.A_=2;switch(this.A_){case 0:{this.Bb(null);if(!this.
GL)this.Lz(0);}break;case 1:this.Bb(this.Jg);break;case 2:this.Bb(this.Fd);break;
case 3:{this.Bb(this.AX);if(!this.GL||(TD>0))this.AX.S7(2);else this.AX.S7(7);}break;
default:throw new Error(AtE+this.A_.toFixed());}C.Ep.Ez.call(this,this.A_);},ApE:
function(G){this.Jg.UE(this.ED);},Aa0:function(G){var F;this.AX.A_F((F=this.AF,F[
1].call(F[0])));},AaY:function(G){var F;this.AX.A_G((F=this.A3,F[1].call(F[0])));
},By:function(E){if(this.AM===E)return;this.AM=E;this.Mp=true;this.SY(A._GetAutoObject(
A.Device.Helper).QX(E,0,12));this.Lz(A._GetAutoObject(A.Device.Converter).Ti(E));
this.Mp=false;if(!!E)this.AX.KE(12);else this.AX.KE(0);this.An();},Ame:function(
G){A.pe([this,this.Agr],this);},F0:function(G){var F;if(!this.AM){var BQ=this.AM;
this.By(A._GetAutoObject(A.Device.Helper).ADA());if(this.AM!==BQ){if(!!this.Q)(F=
this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}this.Ez(3);},AjY:function(){return this.
GL;},Aj0:function(){return 999999999999;},Lz:function(E){if(this.Lj===E)return;this.
Lj=E;if(this.Mp===false)A.pe([this,this.VF],this);A.abo([this,this.SV,this.Lz],0
);},SY:function(E){if(this.GL===E)return;this.GL=E;if(this.Mp===false)A.pe([this
,this.VF],this);A.abo([this,this.Acg,this.SY],0);},VF:function(G){var F;var aString=
A.abl(A._GetAutoObject(A.Device.Converter).AmU(this.Lj),3,10)+A.abm(this.GL,12,10
);var BQ=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==BQ){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},Agr:function(G){var F;if((!this.Io||
!this.A3)||!this.AF)return;if(!(F=this.Io,F[1].call(F[0])))this.AX.AFs(true);else
this.AX.AFs(false);},SV:function(){return this.Lj;},Acg:function(){return this.GL;
},_Init:function(aArg){C.Ep._Init.call(this,aArg);C.BU._Init.call(this.BU={I:this
},0);C.AEj._Init.call(this.AX={I:this},0);C.As0._Init.call(this.Fd={I:this},0);C.
Jg._Init.call(this.Jg={I:this},0);A.Device.CountryToString._Init.call(this.CountryToString={
I:this},0);this.__proto__=C.ASA;var B;this.R0=3;this.AX.H(Bsr);this.Fd.H(Bbo);this.
Jg.H(Bbp);this.J(this.AX,0);this.J(this.Fd,0);this.J(this.Jg,0);this.BU.AwU([this
,this.SV,this.Lz]);this.AX.Au([this,this.Acg,this.SY]);this.Fd.CI(this.BU);this.
Fd.Au([B=this.BU,B.Cb,B.Cd]);this.Jg.A_Z([B=A._GetAutoObject(A.Device.Device),B.
Awv,B.Ay9]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ep;this.BU._Done(
);this.AX._Done();this.Fd._Done();this.Jg._Done();this.CountryToString._Done();C.
Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BU._ReInit(
);this.AX._ReInit();this.Fd._ReInit();this.Jg._ReInit();this.CountryToString._ReInit(
);},_Mark:function(D){var B;C.Ep._Mark.call(this,D);if((B=this.BU)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Jg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NaisIDInternational"};
C.ASz={GL:0,BU:null,AX:null,YU:null,Kz:null,Fd:null,Jg:null,GermanStateToString:
null,CountryToString:null,AnimalType:0,PQ:0,Lj:0,Mp:false,Init:function(aArg){A.
zX([this,this.M2],[this,this.P9,this.EF],0);A.zX([this,this.M2],[this,this.SV,this.
Lz],0);A.zX([this,this.M2],[this,this.AnE,this.AhH],0);},Aj:function(Ae){C.Ep.Aj.
call(this,Ae);this.Jg.Y(this.AfG);this.AX.FT(this.L6);this.YU.FT(this.L6);this.Kz.
FT(this.L6);this.Fd.CW(this.L6);this.Jg.CW(this.L6);},DL:function(G){var F;if(!this.
N)return;switch(this.A_){case 0:break;case 2:{(F=this.N,F[1].call(F[0])).C5(A.aaL(
A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this
,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV
);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.
N,F[1].call(F[0])).CT(this.CountryToString.BT(this.Lj));(F=this.N,F[1].call(F[0]
)).Ce=null;}break;case 3:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.
N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);switch(this.AnimalType){case 0:(
F=this.N,F[1].call(F[0])).CT(((A.aaR(A.acf.AHf)+A.aaR(A.acf.Colon))+Ac_)+A.aaR(A.
acf.BiF));break;case 1:(F=this.N,F[1].call(F[0])).CT(((A.aaR(A.acf.AHf)+A.aaR(A.
acf.Colon))+Ac_)+A.aaR(A.acf.Bqb));break;case 2:(F=this.N,F[1].call(F[0])).CT(((
A.aaR(A.acf.AHf)+A.aaR(A.acf.Colon))+Ac_)+A.aaR(A.acf.BjI));break;default:(F=this.
N,F[1].call(F[0])).CT(((A.aaR(A.acf.AHf)+A.aaR(A.acf.Colon))+Ac_)+A.aaR(A.acf.Unknown
));}(F=this.N,F[1].call(F[0])).Ce=null;}break;case 4:{(F=this.N,F[1].call(F[0])).
C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0]
)).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0
])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null
);(F=this.N,F[1].call(F[0])).CT((A.aaR(A.acf.EH)+Ayz)+this.GermanStateToString.LI(
A._GetAutoObject(A.Device.Converter).ADo(this.PQ)));(F=this.N,F[1].call(F[0])).Ce=
null;}break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[
1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[
1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(
A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}}},Ez:function(EP){var TD=this.A_;if(EP<
0)EP=0;else if(EP>this.R0)EP=this.R0;if((EP===1)&&!this.AfG)EP=2;switch(EP){case
0:{this.Bb(null);if((!this.GL&&!this.AnimalType)&&!this.PQ)this.Lz(0);}break;case
1:this.Bb(this.Jg);break;case 2:this.Bb(this.Fd);break;case 3:if(!TD)A.pe([this,
this.BCL],this);else this.Bb(this.YU);break;case 4:this.Bb(this.Kz);break;case 5:
if(((TD===4)&&!this.PQ)&&!this.GL)return;else{this.Bb(this.AX);if(!this.GL||(TD>
0))this.AX.S7(2);else this.AX.S7(7);}break;default:throw new Error(AtE+EP.toFixed(
));}this.A_=EP;C.Ep.Ez.call(this,this.A_);},By:function(E){if(this.AM===E)return;
this.AM=E;this.Mp=true;this.SY(A._GetAutoObject(A.Device.Helper).QX(E,0,8));this.
AhH(A._GetAutoObject(A.Device.Converter).BaQ(E));this.EF(A._GetAutoObject(A.Device.
Converter).BaP(E));this.Lz(A._GetAutoObject(A.Device.Converter).Ti(E));this.Mp=false;
if(!!this.AM){this.YU.KE(2);this.Kz.KE(2);this.AX.KE(8);}else{this.YU.KE(0);this.
Kz.KE(0);this.AX.KE(0);}this.An();},ApE:function(G){this.Jg.UE(this.ED);},Aa0:function(
G){var F;this.AX.A_F((F=this.AF,F[1].call(F[0])));},AaY:function(G){var F;this.AX.
A_G((F=this.A3,F[1].call(F[0])));},Ame:function(G){A.pe([this,this.Agr],this);},
F0:function(G){var F;if(!this.AM){var BQ=this.AM;this.By(A._GetAutoObject(A.Device.
Helper).ADA());if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.
abo(this.Q,0);}this.Ez(3);}else this.Ez(this.R0);},AjY:function(){return this.GL;
},Aj0:function(){return 99999999;},Lz:function(E){if(this.Lj===E)return;this.Lj=
E;if(this.Mp===false)A.pe([this,this.VF],this);A.abo([this,this.SV,this.Lz],0);}
,SY:function(E){if(this.GL===E)return;this.GL=E;if(this.Mp===false)A.pe([this,this.
VF],this);A.abo([this,this.Acg,this.SY],0);},VF:function(G){var F;var aString=((
A.abl(A._GetAutoObject(A.Device.Converter).AmU(this.Lj),3,10)+A.abl(this.AnimalType
,2,10))+A.abl(this.PQ,2,10))+A.abm(this.GL,8,10);var BQ=this.AM;this.By(A.ab0(aString
,0,10));if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.
Q,0);}},Agr:function(G){var F;if((!this.Io||!this.A3)||!this.AF)return;if(!(F=this.
Io,F[1].call(F[0])))this.AX.AFs(true);else this.AX.AFs(false);},EF:function(E){if(
this.AnimalType===E)return;this.AnimalType=E;if(this.Mp===false)A.pe([this,this.
VF],this);A.abo([this,this.P9,this.EF],0);},AhH:function(E){if(this.PQ===E)return;
this.PQ=E;if(this.Mp===false)A.pe([this,this.VF],this);A.abo([this,this.AnE,this.
AhH],0);},BCL:function(G){var F;if(!!this.JW){var Ih=(F=this.JW,F[1].call(F[0]));
var A2g=0;switch(Ih){case 0:case 1:A2g=0;break;case 2:A2g=1;break;default:A.ab5(
"%s%e",Alq,Ih);}this.EF(A2g);}if(!this.PQ)this.Ez(4);else this.Ez(5);},SV:function(
){return this.Lj;},Acg:function(){return this.GL;},P9:function(){return this.AnimalType;
},AnE:function(){return this.PQ;},_Init:function(aArg){C.Ep._Init.call(this,aArg
);C.BU._Init.call(this.BU={I:this},0);C.ARO._Init.call(this.AX={I:this},0);C.Av7.
_Init.call(this.YU={I:this},0);C.Av7._Init.call(this.Kz={I:this},0);C.As0._Init.
call(this.Fd={I:this},0);C.Jg._Init.call(this.Jg={I:this},0);A.Device.GermanStateToString.
_Init.call(this.GermanStateToString={I:this},0);A.Device.CountryToString._Init.call(
this.CountryToString={I:this},0);this.__proto__=C.ASz;var B;this.R0=5;this.AX.H(
Bss);this.YU.H(Bst);this.YU.EY(2);this.Kz.H(Bsu);this.Kz.EY(16);this.Fd.H(Bbo);this.
Jg.H(Bbp);this.J(this.AX,0);this.J(this.YU,0);this.J(this.Kz,0);this.J(this.Fd,0
);this.J(this.Jg,0);this.BU.AwU([this,this.SV,this.Lz]);this.AX.Au([this,this.Acg
,this.SY]);this.YU.Au([this,this.P9,this.EF]);this.Kz.Au([this,this.AnE,this.AhH
]);this.Fd.CI(this.BU);this.Fd.Au([B=this.BU,B.Cb,B.Cd]);this.Jg.A_Z([B=A._GetAutoObject(
A.Device.Device),B.Awv,B.Ay9]);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ep;this.BU._Done();this.AX._Done();this.YU._Done();this.Kz._Done();this.Fd._Done(
);this.Jg._Done();this.GermanStateToString._Done();this.CountryToString._Done();
C.Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BU._ReInit(
);this.AX._ReInit();this.YU._ReInit();this.Kz._ReInit();this.Fd._ReInit();this.Jg.
_ReInit();this.GermanStateToString._ReInit();this.CountryToString._ReInit();},_Mark:
function(D){var B;C.Ep._Mark.call(this,D);if((B=this.BU)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YU)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Kz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Jg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GermanStateToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::NaisIDGerman"};C.Ep={AM:0,AwH:null,OX:null,
Q:null,ED:null,A3:null,AF:null,Io:null,N:null,JW:null,Fq:null,Fe:null,ADl:0,L6:0
,A_:0,R0:0,AfG:true,Init:function(aArg){A.pe([this,this.L3],this);},Aj:function(
Ae){A.Core.P.Aj.call(this,Ae);if(!this.A_)this.Bb(null);},BnN:function(E){if(this.
ADl===E)return;this.ADl=E;this.An();},WW:function(E){if(this.L6===E)return;this.
L6=E;this.An();},DL:function(G){A.ab5("%s",Alr);},M2:function(s){this.DL(s);},Ez:
function(EP){A.pe([this,this.M2],this);A.pe(this.AwH,this);if(!EP)A.pe(this.OX,this
);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.
Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);}
,C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},By:function(
E){A.ab5("%s",AoM);},OD:function(G){if(this.A_>1)this.Ez(this.A_-1);},Nb:function(
G){if((this.A_>0)&&(this.A_<this.R0))this.Ez(this.A_+1);},UE:function(E){if(A.aaZ(
this.ED,E))return;if(!!this.ED)A.z$([this,this.A1t],this.ED,0);this.ED=E;if(!!E)
A.zX([this,this.A1t],this.ED,0);A.pe([this,this.A1t],this);},ApE:function(G){},A1t:
function(s){this.ApE(s);},O3:function(E){if(A.aaZ(this.A3,E))return;if(!!this.A3
)A.z$([this,this.A1x],this.A3,0);this.A3=E;if(!!E)A.zX([this,this.A1x],E,0);if(!
!E)A.pe([this,this.A1x],this);},P_:function(E){if(A.aaZ(this.AF,E))return;if(!!this.
AF)A.z$([this,this.A1z],this.AF,0);this.AF=E;if(!!E)A.zX([this,this.A1z],E,0);if(
!!E)A.pe([this,this.A1z],this);},Aa0:function(G){},A1z:function(s){this.Aa0(s);}
,AaY:function(G){},A1x:function(s){this.AaY(s);},UC:function(E){if(A.aaZ(this.Io
,E))return;if(!!this.Io)A.z$([this,this.A1w],this.Io,0);this.Io=E;if(!!E)A.zX([this
,this.A1w],E,0);if(!!E)A.pe([this,this.A1w],this);},Ame:function(G){},A1w:function(
s){this.Ame(s);},F0:function(G){A.ab5("%s",Bbq);},BHX:function(s){this.F0(s);},Hf:
function(G){this.Ez(0);},AjY:function(){A.ab5("%s",AoM);return 0;},Aj0:function(
){A.ab5("%s",AoM);return 0;},L3:function(G){},AnJ:function(E){if(A.aaZ(this.JW,E
))return;if(!!this.JW)A.z$([this,this.Apd],this.JW,0);this.JW=E;if(!!E)A.zX([this
,this.Apd],this.JW,0);A.pe([this,this.Apd],this);},Apd:function(G){},AFJ:function(
E){if(A.aa0(this.OX,E))return;this.OX=E;},AGc:function(E){if(this.AfG===E)return;
this.AfG=E;this.An();},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Core.
BG._Init.call(this.Fq={I:this},0);A.Core.BG._Init.call(this.Fe={I:this},0);this.
__proto__=C.Ep;this.H(Atp);this.ADl=A.jb.Text;this.L6=A.jb.CV;this.Fq.Filter=6;this.
Fe.Filter=7;this.Fq.BH=[this,this.OD];this.Fe.BH=[this,this.Nb];this.Init(aArg);
},_Done:function(){this.__proto__=A.Core.P;this.Fq._Done();this.Fe._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Fq._ReInit(
);this.Fe._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AwH)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.OX)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.ED)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Io)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.N)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.JW)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NaisID"};C.Rq={AM:0,Ds:null,FQ:
null,OX:null,ED:null,A3:null,AF:null,Io:null,Q:null,JW:null,AEQ:-1,AfG:true,AOG:
false,AUN:false,AsD:true,Init:function(aArg){A.pe([this,this.ABW],this);},Aj:function(
Ae){C.Ej.Aj.call(this,Ae);if(!this.Ds)return;if(this.Ds.A_>0){if(this.Hn){this.Ds.
WW(A.jb.CM);this.Background.L(A.jb.CV);this.V.L(A.jb.Text);}else{this.Ds.WW(A.jb.
CV);this.Background.L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Hn)this.Ds.WW(
A.jb.CM);else this.Ds.WW(A.jb.CV);this.Ds.BnN(this.V.AR);}},H1:function(G){C.Ej.
H1.call(this,G);if(!this.Ds)return;if(!this.Ds.A_)this.F0(this);else this.Hf(this
);},FU:function(E){C.Ej.FU.call(this,E);if(!!this.Ds)this.Ds.N=E;},UE:function(E
){if(A.aaZ(this.ED,E))return;if(!!this.ED)A.z$([this,this.ApE],this.ED,0);this.ED=
E;if(!!E)A.zX([this,this.ApE],this.ED,0);A.pe([this,this.ApE],this);},ApE:function(
G){if(!!this.Ds)this.Ds.UE(this.ED);},O3:function(E){if(A.aaZ(this.A3,E))return;
this.A3=E;if(!!this.Ds)this.Ds.O3(E);},P_:function(E){if(A.aaZ(this.AF,E))return;
this.AF=E;if(!!this.Ds)this.Ds.P_(E);},UC:function(E){if(A.aaZ(this.Io,E))return;
this.Io=E;if(!!this.Ds)this.Ds.UC(E);},BDe:function(G){var AAT=0;if(!!this.Ds){AAT=
this.Ds.A_;this.Ds.N=null;this.HS(this.Ds);}switch(this.AEQ){case 0:this.Ds=A._NewObject(
C.Ae$,0);break;case 1:this.Ds=A._NewObject(C.ASA,0);break;case 2:this.Ds=A._NewObject(
C.ASz,0);break;case 3:this.Ds=A._NewObject(C.AUP,0);break;case 4:this.Ds=A._NewObject(
C.AUO,0);break;case 5:this.Ds=A._NewObject(C.ASB,0);break;default:throw new Error(
Bsv+this.AEQ.toFixed());}this.J(this.Ds,0);this.Ds.AnJ(this.JW);this.Ds.H(Bsw);this.
Ds.N=this.N;this.Ds.UE(this.ED);this.Ds.AwH=[this,this.AwH];this.Ds.Au([this,this.
Uy,this.By]);this.Ds.UC(this.Io);this.Ds.O3(this.A3);this.Ds.P_(this.AF);this.Ds.
AFJ(this.OX);this.Ds.AGc(this.AfG);if(AAT>0)this.Ds.Ez(AAT);this.Bb(this.Ds);this.
An();},F0:function(G){var B;var F;if(!!this.Ds){if(!!this.N)this.FQ.AjM((F=this.
N,F[1].call(F[0])));else this.FQ=A._NewObject(C.AeK,0);this.Ds.F0(this);}},Hf:function(
G){var B;if(!!this.Ds)this.Ds.Hf(this);},AjY:function(){if(!this.Ds)return 0;return this.
Ds.AjY();},Aj0:function(){if(!this.Ds)return 0;return this.Ds.Aj0();},C7:function(
G){var F;if(!!this.Q){this.By((F=this.Q,F[1].call(F[0])));A.abo([this,this.Uy,this.
By],0);}},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7
],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],
this);},By:function(E){var F;if(this.AM===E)return;this.AM=E;if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);A.pe([this,this.ABW],this);},Bop:function(
E){if(this.AEQ===E)return;this.AEQ=E;A.pe([this,this.BDe],this);},Asi:function(E
){if(this.AsD===E)return;this.AsD=E;A.pe([this,this.ABW],this);},ABW:function(G){
var ApP;if(this.AsD){if(this.AOG)ApP=5;else ApP=0;}else if(this.AUN){if(A._GetAutoObject(
A.Device.Converter).Ti(this.AM)===10)ApP=4;else ApP=3;}else if(A._GetAutoObject(
A.Device.Converter).Ti(this.AM)===10)ApP=2;else ApP=1;this.Bop(ApP);},AwH:function(
G){var F;if((!!this.N&&!!this.Ds)&&!this.Ds.A_)this.FQ.Ak2((F=this.N,F[1].call(F[
0])));this.An();},AnJ:function(E){if(A.aaZ(this.JW,E))return;if(!!this.JW)A.z$([
this,this.Apd],this.JW,0);this.JW=E;if(!!E)A.zX([this,this.Apd],this.JW,0);A.pe([
this,this.Apd],this);},Apd:function(G){if(!!this.Ds)this.Ds.AnJ(this.JW);},A$q:function(
E){if(this.AUN===E)return;this.AUN=E;A.pe([this,this.ABW],this);},Bnj:function(E
){if(this.AOG===E)return;this.AOG=E;A.pe([this,this.ABW],this);},AFJ:function(E){
if(A.aa0(this.OX,E))return;this.OX=E;if(!!this.Ds)this.Ds.AFJ(E);},AGc:function(
E){if(this.AfG===E)return;this.AfG=E;if(!!this.Ds)this.Ds.AGc(E);},Uy:function(){
return this.AM;},_Init:function(aArg){C.Ej._Init.call(this,aArg);this.__proto__=
C.Rq;this.H(Va);this.V.R(Atu);this.V.L(A.jb.Bm);this.FQ=A._NewObject(C.AeK,0);this.
Init(aArg);},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.Ds)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.OX)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ED)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Io
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);if((B=this.JW)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:
"Application::SettingsItemNaisID"};C.ARO={EV:null,Gc:null,Et:null,DB:null,CY:null
,Cw:null,FT:function(E){if(this.Nl===E)return;C.Lp.FT.call(this,E);this.Cw.CW(E);
this.CY.CW(E);this.DB.CW(E);this.Et.CW(E);this.Gc.CW(E);this.EV.CW(E);},YG:function(
HC){var B9=null;switch(HC){case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;
case 2:B9=this.CY;break;case 3:B9=this.DB;break;case 4:B9=this.Et;break;case 5:B9=
this.Gc;break;case 6:B9=this.EV;break;case 7:B9=this.G4;break;default:A.ab5("%s"
,Aic);}return B9;},_Init:function(aArg){C.Lp._Init.call(this,aArg);C.DH._Init.call(
this.EV={I:this},0);C.DH._Init.call(this.Gc={I:this},0);C.DH._Init.call(this.Et={
I:this},0);C.DH._Init.call(this.DB={I:this},0);C.DH._Init.call(this.CY={I:this},
0);C.DH._Init.call(this.Cw={I:this},0);this.__proto__=C.ARO;this.H(Bsx);this.G4.
H(AJd);this.EV.H(Ay1);this.Gc.H(A0O);this.Et.H(A0P);this.DB.H(A0Q);this.CY.H(A0R
);this.Cw.H(A0S);this.Gd.H(A0T);this.EO.H(Bbn);this.J(this.EV,-2);this.J(this.Gc
,-2);this.J(this.Et,-2);this.J(this.DB,-2);this.J(this.CY,-2);this.J(this.Cw,-2);
this.EV.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0];this.Et.Dl=[this,this.G0];this.
DB.Dl=[this,this.G0];this.CY.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:
function(){this.__proto__=C.Lp;this.EV._Done();this.Gc._Done();this.Et._Done();this.
DB._Done();this.CY._Done();this.Cw._Done();C.Lp._Done.call(this);},_ReInit:function(
){C.Lp._ReInit.call(this);this.EV._ReInit();this.Gc._ReInit();this.Et._ReInit();
this.DB._ReInit();this.CY._ReInit();this.Cw._ReInit();},_Mark:function(D){var B;
C.Lp._Mark.call(this,D);if((B=this.EV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Gc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Et)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CY)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber8"
};C.Av7={Q:null,G4:null,Gd:null,EO:null,Iu:null,It:null,Nl:0,UK:0,AM:0,Gg:99,Init:
function(aArg){A.pe([this,this.L3],this);},Aj:function(Ae){var B;A.Core.P.Aj.call(
this,Ae);this.EO.Y(false);this.EO.H(A.wC(this.YG(0).M,this.YG(-1).M));var IL=((Ae&
0x40)===0x40);if(IL){this.Bhh(A.jb.AV);this.Bhi(A.jb.Bm);}else{this.Bhh(this.Nl);
this.Bhi(A.jb.Text);}this.AmB();},FT:function(E){if(this.Nl===E)return;this.Nl=E;
this.An();},L3:function(G){},YG:function(HC){var B9=null;switch(HC){case-1:case 0:
B9=this.Gd;break;case 1:B9=this.G4;break;default:A.ab5("%s",Aic);}return B9;},KE:
function(E){if(this.UK===E)return;this.UK=E;this.AmB();},AmB:function(){var B;var
F;if(!!this.Q){var DW=this.Gd;var AdR=this.UK;var A8=(F=this.Q,F[1].call(F[0]));
while(!!DW){if(A8>0){DW.Md(A8%10);A8=(A8/10)|0;}else if(AdR>0)DW.Md(0);else DW.Md(-
1);DW=(C.EB.isPrototypeOf(B=this.Aq5(DW,0x11))?B:null);AdR=AdR-1;}}},Agu:function(
G){var F;var BQ=this.AM;this.By(this.AM+1);if(this.AM!==BQ){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},Agt:function(G){var F;var BQ=this.
AM;this.By(this.AM-1);if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.
AM));A.abo(this.Q,0);}},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].
call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.
C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7
],this);},By:function(E){if(E<0)E=0;if(E>this.Gg)E=this.Gg;if(this.AM===E)return;
this.AM=E;this.An();},EY:function(E){if(this.Gg===E)return;this.Gg=E;this.An();}
,Bhh:function(aColor){this.Gd.CW(aColor);this.G4.CW(aColor);},Bhi:function(aColor
){this.Gd.ZH(aColor);this.G4.ZH(aColor);},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);C.EB._Init.call(this.G4={I:this},0);C.EB._Init.call(this.Gd={I:this},
0);A.acg.BY._Init.call(this.EO={I:this},0);A.Core.BG._Init.call(this.Iu={I:this}
,0);A.Core.BG._Init.call(this.It={I:this},0);this.__proto__=C.Av7;this.H(Bsy);this.
Nl=A.jb.CM;this.G4.H(AJd);this.Gd.H(Ay1);this.EO.H(Ay1);this.EO.NB(2);this.EO.L(
A.jb.E5);this.Iu.Filter=4;this.It.Filter=5;this.J(this.G4,0);this.J(this.Gd,0);this.
J(this.EO,0);this.Iu.BH=[this,this.Agu];this.Iu.D3=[this,this.Agu];this.It.BH=[this
,this.Agt];this.It.D3=[this,this.Agt];this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.G4._Done();this.Gd._Done();this.EO._Done();this.Iu._Done();this.It.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.G4._ReInit();this.Gd._ReInit();this.EO._ReInit();this.Iu._ReInit();this.It.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Q)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.G4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EO)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Iu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.It)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::InputGroupedNumber"};C.EB={AgY:
null,Background:null,Text:null,EB:-1,Ng:0,Am4:0,AqJ:false,Aj:function(Ae){A.Core.
P.Aj.call(this,Ae);if(this.EB<0)this.Text.R(RE);else this.Text.R(this.EB.toFixed(
));this.Background.L(this.Ng);this.Text.L(this.Am4);},Md:function(E){if(this.EB===
E)return;var B9=E;if((B9<0)||(B9>9))B9=-1;this.EB=B9;this.An();},CW:function(E){
if(this.Ng===E)return;this.Ng=E;this.An();},Afd:function(E){if(this.AqJ===E)return;
this.AqJ=E;this.AgY.Aq(E);if(E===false)this.Text.Y(true);},ZH:function(E){if(this.
Am4===E)return;this.Am4=E;this.An();},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acl.TY._Init.call(this.AgY={I:this},0);A.acg.AL._Init.call(this.Background={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.EB;var B;
this.H(Alw);this.Ng=A.jb.CM;this.AgY.Fu(750);this.AgY.UF(750);this.AgY.AkM(750);
this.Am4=A.jb.Text;this.Background.A1(0x3);this.Background.H(Alw);this.Text.A1(0x3
);this.Text.H(Alw);this.Text.R(RE);this.J(this.Background,0);this.J(this.Text,0);
this.AgY.Q=[B=this.Text,B.Ft,B.Y];this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=A.Core.P;this.AgY._Done();this.Background._Done();this.Text._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
AgY._ReInit();this.Background._ReInit();this.Text._ReInit();this.Text.S(A.aaL(A.
fl.Ag));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AgY)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Digit"};C.
FE={Z:null,Jd:null,AOO:A.jV,ASP:A.jV,Tw:0,AKk:0,A2W:false,A2s:false,Init:function(
aArg){},CC:function(G){var B;C.AB.CC.call(this,G);A.zX([this,this.ABR],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);A.zX([this,this.M2],[B=A._GetAutoObject(A.Device.
Device).Am,B.Ff,B.Fj],0);A.pe([this,this.ABR],this);A.pe([this,this.M2],this);},
E7:function(G){var B;C.AB.E7.call(this,G);A.z$([this,this.ABR],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);},Bze:function(Ml){A._GetAutoObject(A.Device.Helper
).GW(Ml);this.Aqj(A._GetAutoObject(A.Device.Device).Bt,A._GetAutoObject(A.Device.
Helper).W.Id);},Aqj:function(Mf,Add){A.ab5("%s",Alr);},VA:function(G){var As=(A.
Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===9))A.aaS([
this,this.BAc],this);else if(!!As&&(As.PopupState===5)){this.A2s=true;this.Ey(this
);}},BAc:function(G){if(this.Tw>0){this.A2s=false;this.AdE(this);this.A$Q(0);}},
AiI:function(G){if((this.AKk+1)<this.Tw)this.A$Q(this.AKk+1);else A.aaS([this,this.
BxO],this);},BxP:function(s){this.AiI(s);},A$Q:function(E){this.AKk=E;if(this.A2s===
false){this.Bze(E);A.aaS([this,this.BxP],this);var XZ=(this.AKk/this.Tw)*100;A._GetAutoObject(
A.Device.Device).AW(49,true,A.abk(XZ,0,0),0,[this,this.VA]);}},AaI:function(G){A.
_GetAutoObject(A.Device.Device).AW(49,false,Bsz,0,[this,this.VA]);this.A2W=true;
A.pe([this,this.ALX],this);},BxO:function(s){this.AaI(s);},AdE:function(G){this.
Jd.Y(true);this.A2W=false;this.ALX(this);},BHR:function(s){this.AdE(s);},AA8:function(
G){var Be=A._GetAutoObject(A.Device.Helper).A7I();A._GetAutoObject(A.Device.Device
).Am.Bk(Be);},Ey:function(G){A._GetAutoObject(C.A7).FD();},A4x:function(G){A._GetAutoObject(
C.A7).Cc(84);},DL:function(G){this.N.Y(true);this.N.C5(A.aaL(A.ach.E6));this.N.CE=[
this,this.Ey];this.N.Cu(A.aaL(A.ach.AD_));if(!A._GetAutoObject(A.Device.Device).
Am.Filter||A._GetAutoObject(A.Device.Helper).Ary(A._GetAutoObject(A.Device.Device
).Am.Filter)){this.N.Cf=null;this.N.IX.C0(100);}else{this.N.Cf=[this,this.AA8];this.
N.IX.C0(255);}this.N.C6(A.aaL(A.ach.AeS));this.N.Ce=[this,this.A4x];},M2:function(
s){this.DL(s);},ABR:function(G){this.Tw=A._GetAutoObject(A.Device.Device).Am.B8(
);if(this.Tw>0)A._GetAutoObject(A.Device.Device).AW(49,true,Ve,0,[this,this.VA]);
else{this.AdE(this);this.AaI(this);}},AkK:function(E){if(this.AOO===E)return;this.
AOO=E;A.pe([this,this.ALX],this);},ALX:function(G){var B;if(this.A2W===false){this.
Jd.R(A.jV);return;}var Apq;if(!A._GetAutoObject(A.Device.Device).Am.B8()){var Ady=
A._GetAutoObject(A.Device.Device).Am.Filter;A.z$([this,this.ABR],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);this.AA8(this);if(!A._GetAutoObject(A.Device.Device
).Am.QZ()||!Ady)Apq=A.aaR(A.acf.WarningNoAnimalsRegistered);else if(A._GetAutoObject(
A.Device.Helper).ADv(A._GetAutoObject(A.Device.Device).Am.Filter)===1)Apq=A.aaR(
A.acf.AOI);else Apq=A.aaR(A.acf.AOH);A._GetAutoObject(A.Device.Device).Am.Bk(Ady
);A.zX([this,this.ABR],[B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj],0);}else
Apq=this.ASP;Apq=Apq+(A0V+this.AOO);this.Jd.R(Apq);},Afn:function(E){if(this.ASP===
E)return;this.ASP=E;A.pe([this,this.ALX],this);},_Init:function(aArg){C.AB._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Ak4._Init.call(this.Jd={
I:this},0);this.__proto__=C.FE;this.Du(C.AbO);this.Z.H(Fi);this.Z.J5(1);this.Jd.
H(Fi);this.J(this.Z,0);this.J(this.Jd,0);this.Init(aArg);},_Done:function(){this.
__proto__=C.AB;this.Z._Done();this.Jd._Done();C.AB._Done.call(this);},_ReInit:function(
){C.AB._ReInit.call(this);this.Z._ReInit();this.Jd._ReInit();},_Mark:function(D){
var B;C.AB._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Jd)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationScreen"
};C.A8h={Ai:null,A4:0,_Init:function(aArg){this.__proto__=C.A8h;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::Int32Record"
};C.Av9={K_:null,M$:null,A0:0,Yx:function(){this.K_=null;this.M$=null;this.A0=0;
},OJ:function(A8){var Hj;Hj=A._NewObject(C.A8h,0);Hj.A4=A8;if(!this.K_){this.K_=
Hj;this.M$=Hj;this.A0=1;}else{this.M$.Ai=Hj;this.M$=Hj;this.A0=this.A0+1;}},Ana:
function(){var B;var R3=0;var Ox=this.K_;while(!!Ox){R3+=Ox.A4;Ox=Ox.Ai;}return R3;
},AjZ:function(){if(!this.A0)return 0;return this.Ana()/this.A0;},Ard:function(){
var B;if(!this.A0)return 0;var A2m=this.AjZ();var Adv=0;var Ox=this.K_;while(!!Ox
){Adv+=Math.pow(Ox.A4-A2m,2);Ox=Ox.Ai;}Adv/=this.A0;Adv=Math.sqrt(Adv);return Adv;
},_Init:function(aArg){this.__proto__=C.Av9;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.K_)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.M$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::Int32RecordList"};C.AOP={Gj:null,AeO:null,YE:null,C_:null,Jd:null,
CS:function(){this.A5y(this);},Init:function(aArg){A.zV([this,this.A5y],A._GetAutoObject(
A.Device.Device).PH,0);A.pe([this,this.A5y],this);},Ey:function(G){A._GetAutoObject(
C.A7).FD();},A5y:function(G){this.YE.Ci(-1);this.Jd.Y(!this.Gj.AY.B8());},_Init:
function(aArg){C.AB._Init.call(this,aArg);C.Gj._Init.call(this.Gj={I:this},0);C.
AeO._Init.call(this.AeO={I:this},0);C.YE._Init.call(this.YE={I:this},0);A.acg.C_.
_Init.call(this.C_={I:this},0);C.Ak4._Init.call(this.Jd={I:this},0);this.__proto__=
C.AOP;this.N.Y(true);this.Du(C.APK);this.Gj.H(Atw);this.Gj.Oe(C.Am3);this.AeO.H(
IA);this.YE.H(AoD);this.C_.DE(BsA);this.C_.DO(BsB);this.C_.NB(3);this.C_.L(A.jb.
Text);this.Jd.H(Aln);this.Jd.R((A.aaR(A.acf.A83)+A0V)+A.aaR(A.acf.A7k));this.J(this.
Gj,0);this.J(this.AeO,0);this.J(this.YE,0);this.J(this.C_,0);this.J(this.Jd,0);this.
N.CE=[this,this.Ey];this.N.C5(A.aaL(A.ach.E6));this.Gj.ZG(A._GetAutoObject(A.Device.
Device).PH);this.YE.ZG(A._GetAutoObject(A.Device.Device).PH);this.Init(aArg);},_Done:
function(){this.__proto__=C.AB;this.Gj._Done();this.AeO._Done();this.YE._Done();
this.C_._Done();this.Jd._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.Gj._ReInit();this.AeO._ReInit();this.YE._ReInit();this.C_.
_ReInit();this.Jd._ReInit();this.Jd.R((A.aaR(A.acf.A83)+A0V)+A.aaR(A.acf.A7k));this.
CS();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Gj)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.AeO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YE).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Jd)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationLossesScreen"
};C.AOS={Aux:null,Auw:null,Auz:null,Auy:null,AuB:null,AuA:null,AuD:null,AuC:null
,Aa2:null,YL:null,AbF:null,AbE:null,RatedAttribute:0,Init:function(aArg){this.S0(
2);},DG:function(G){var D8=(A.Core.BG.isPrototypeOf(G)?G:null);switch(D8.CR){case
6:switch(this.RatedAttribute){case 2:this.S0(3);break;case 1:this.S0(2);break;case
4:this.S0(1);break;case 3:this.S0(4);break;default:this.S0(0);}break;case 7:switch(
this.RatedAttribute){case 2:this.S0(1);break;case 1:this.S0(4);break;case 4:this.
S0(3);break;case 3:this.S0(2);break;default:this.S0(0);}break;default:D8.MF=true;
}},Aqj:function(Mf,Add){if(!Mf)return;var FB=A._NewObject(A.Device.Filter,0);var
HZ=A._NewObject(A.Device.Int32FilterCriterion,0);HZ.Initialize(1,0,Add,true);FB.
CX(HZ);var ABp=A._NewObject(A.Device.AssessmentFilterCriterion,0);ABp.Initialize(
3,5,0,true);FB.CX(ABp);Mf.Bk(FB);},AiI:function(G){var Aqh=0;var A4R=A._GetAutoObject(
A.Device.Device).Bt.B8();var B3=A._NewObject(A.Device.Rating,0);while(Aqh<A4R){B3.
EX(Aqh,A._GetAutoObject(A.Device.Device).Bt);this.BeA(B3,0);var BDA=A._GetAutoObject(
A.Device.Helper).Z7(2);this.BeA(B3,BDA);Aqh++;}C.FE.AiI.call(this,G);},AaI:function(
G){A.pe([this,this.Bea],this);C.FE.AaI.call(this,G);},AdE:function(G){this.Aux=A.
_NewObject(A.Device.Int32ArrayWrapper,0);this.Auw=A._NewObject(A.Device.Int32ArrayWrapper
,0);this.Auy=A._NewObject(A.Device.Int32ArrayWrapper,0);this.Auz=A._NewObject(A.
Device.Int32ArrayWrapper,0);this.AuA=A._NewObject(A.Device.Int32ArrayWrapper,0);
this.AuB=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuC=A._NewObject(A.Device.
Int32ArrayWrapper,0);this.AuD=A._NewObject(A.Device.Int32ArrayWrapper,0);C.FE.AdE.
call(this,G);},DL:function(G){C.FE.DL.call(this,G);this.N.O5(true);this.N.O6(true
);},BeA:function(D6,Bc8){if(!D6||(D6.Timestamp<Bc8))return;if(!Bc8){this.Aux.Set(
D6.Appearance,this.Aux.Get(D6.Appearance)+1);this.Auz.Set(D6.Faeces,this.Auz.Get(
D6.Faeces)+1);this.AuB.Set(D6.Feed,this.AuB.Get(D6.Feed)+1);this.AuD.Set(D6.Respiratory
,this.AuD.Get(D6.Respiratory)+1);}else{this.Auw.Set(D6.Appearance,this.Auw.Get(D6.
Appearance)+1);this.Auy.Set(D6.Faeces,this.Auy.Get(D6.Faeces)+1);this.AuA.Set(D6.
Feed,this.AuA.Get(D6.Feed)+1);this.AuC.Set(D6.Respiratory,this.AuC.Get(D6.Respiratory
)+1);}},S0:function(E){if(this.RatedAttribute===E)return;this.RatedAttribute=E;this.
YL.KG(this.Aa2.LI(E));A.pe([this,this.Bea],this);},Bea:function(G){var Aa3=null;
var Aa4=null;switch(this.RatedAttribute){case 2:{Aa3=this.Auw;Aa4=this.Aux;}break;
case 4:{Aa3=this.Auy;Aa4=this.Auz;}break;case 1:{Aa3=this.AuA;Aa4=this.AuB;}break;
case 0:{Aa3=A._NewObject(A.Device.Int32ArrayWrapper,0);Aa4=A._NewObject(A.Device.
Int32ArrayWrapper,0);}break;case 3:{Aa3=this.AuC;Aa4=this.AuD;}break;default:throw new
Error(BsC+this.RatedAttribute.toFixed());}var AGR=A._NewObject(A.acv.AU8,0);AGR.
OJ(Aa3.Get(3),A.jb.E5);AGR.OJ(Aa3.Get(2),A.jb.Ib);AGR.OJ(Aa3.Get(1),A.jb.Gn);var
AGS=A._NewObject(A.acv.AU8,0);AGS.OJ(Aa4.Get(3),A.jb.E5);AGS.OJ(Aa4.Get(2),A.jb.
Ib);AGS.OJ(Aa4.Get(1),A.jb.Gn);this.AbE.Acp(AGR);this.AbF.Acp(AGS);var A5j=Aa3.Ana(
)-Aa3.Get(5);var BgP=0;var BgN=0;if(A5j>0){BgP=(Aa3.Get(2)/A5j)*100;BgN=(Aa3.Get(
1)/A5j)*100;}var ALL=Aa4.Ana()-Aa4.Get(5);this.Jd.Y(!ALL);var BgQ=0;var BgO=0;if(
ALL>0){BgQ=(Aa4.Get(2)/ALL)*100;BgO=(Aa4.Get(1)/ALL)*100;}this.AbE.A$O(A.abk(BgP
,0,0)+AfX);this.AbE.A$s(A.abk(BgN,0,0)+AfX);this.AbF.A$O(A.abk(BgQ,0,0)+AfX);this.
AbF.A$s(A.abk(BgO,0,0)+AfX);},_Init:function(aArg){C.FE._Init.call(this,aArg);A.
Device.RatedAttributeToString._Init.call(this.Aa2={I:this},0);C.NY._Init.call(this.
YL={I:this},0);C.ADb._Init.call(this.AbF={I:this},0);C.ADb._Init.call(this.AbE={
I:this},0);this.__proto__=C.AOS;this.Du(C.APL);this.AkK(A.aaR(A.acf.A7l));this.Afn(
A.aaR(A.acf.AnA));this.YL.H(IA);this.YL.Af(true);this.YL.T(A.aaR(A.acf.AxN)+A.aaR(
A.acf.Colon));this.YL.Bi(false);this.YL.Bon(false);this.AbF.H(BsD);this.AbF.T(A.
aaR(A.acf.AGB));this.AbE.H(BsE);this.AbE.T(A.aaR(A.acf.A8q));this.Jd.H(Aln);this.
J(this.YL,-1);this.J(this.AbF,-1);this.J(this.AbE,-1);this.Aux=A._NewObject(A.Device.
Int32ArrayWrapper,0);this.Auw=A._NewObject(A.Device.Int32ArrayWrapper,0);this.Auz=
A._NewObject(A.Device.Int32ArrayWrapper,0);this.Auy=A._NewObject(A.Device.Int32ArrayWrapper
,0);this.AuB=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuA=A._NewObject(A.
Device.Int32ArrayWrapper,0);this.AuD=A._NewObject(A.Device.Int32ArrayWrapper,0);
this.AuC=A._NewObject(A.Device.Int32ArrayWrapper,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.FE;this.Aa2._Done();this.YL._Done();this.AbF._Done();this.AbE.
_Done();C.FE._Done.call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.
Aa2._ReInit();this.YL._ReInit();this.AbF._ReInit();this.AbE._ReInit();this.AkK(A.
aaR(A.acf.A7l));this.Afn(A.aaR(A.acf.AnA));this.YL.T(A.aaR(A.acf.AxN)+A.aaR(A.acf.
Colon));this.AbF.T(A.aaR(A.acf.AGB));this.AbE.T(A.aaR(A.acf.A8q));},_Mark:function(
D){var B;C.FE._Mark.call(this,D);if((B=this.Aux)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Auw)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Auz)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Auy)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.AuB)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AuA)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.AuD)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AuC)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aa2)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.YL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbF)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AbE)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationRatingsScreen"
};C.AOT={AeN:null,U2:null,U3:null,AeM:null,UZ:null,U0:null,AKm:0,AKl:0,AJ1:0,AJ0:
0,Adx:false,CS:function(){this.AaI(this);},Aqj:function(Mf,Add){if(!Mf)return;var
FB=A._NewObject(A.Device.Filter,0);var HZ=A._NewObject(A.Device.Int32FilterCriterion
,0);HZ.Initialize(1,0,Add,true);FB.CX(HZ);var ABI=A._NewObject(A.Device.Int32FilterCriterion
,0);ABI.Initialize(7,2,0,true);FB.CX(ABI);Mf.Bk(FB);},AiI:function(G){if(A._GetAutoObject(
A.Device.Helper).W.LastRatingTemperature===2)this.AKm++;else if(A._GetAutoObject(
A.Device.Helper).W.LastRatingTemperature===1)this.AKl++;var Aqh=0;var A4R=A._GetAutoObject(
A.Device.Device).Bt.B8();var Auv;var AB3=0;while(Aqh<A4R){this.Adx=true;Auv=A._GetAutoObject(
A.Device.Device).Bt.Je(Aqh,9);if(Auv===1)AB3=1;else if((Auv===2)&&(AB3!==1))AB3=
2;Aqh++;}if(AB3===1)this.AJ0++;else if(AB3===2)this.AJ1++;C.FE.AiI.call(this,G);
},AaI:function(G){var BgL=0;var BgM=0;if(this.Tw>0){BgL=(this.AKm/this.Tw)*100;BgM=(
this.AKl/this.Tw)*100;}this.U2.KG(((((((A.abk(BgL,0,0)+AJe)+this.AKm.toFixed())+
CK)+A.aaR(A.acf.AEX))+CK)+this.Tw.toFixed())+Po);this.U3.KG(((((((A.abk(BgM,0,0)+
AJe)+this.AKl.toFixed())+CK)+A.aaR(A.acf.AEX))+CK)+this.Tw.toFixed())+Po);var BgJ=
0;var BgK=0;if(this.Tw>0){BgJ=(this.AJ1/this.Tw)*100;BgK=(this.AJ0/this.Tw)*100;
}this.UZ.KG(((((((A.abk(BgJ,0,0)+AJe)+this.AJ1.toFixed())+CK)+A.aaR(A.acf.AEX))+
CK)+this.Tw.toFixed())+Po);this.U0.KG(((((((A.abk(BgK,0,0)+AJe)+this.AJ0.toFixed(
))+CK)+A.aaR(A.acf.AEX))+CK)+this.Tw.toFixed())+Po);this.Jd.Y(!this.Adx);C.FE.AaI.
call(this,G);},AdE:function(G){this.AJ0=0;this.AJ1=0;this.AKl=0;this.AKm=0;this.
Adx=false;C.FE.AdE.call(this,G);},_Init:function(aArg){C.FE._Init.call(this,aArg
);C.AgO._Init.call(this.AeN={I:this},0);C.AjD._Init.call(this.U2={I:this},0);C.AjD.
_Init.call(this.U3={I:this},0);C.AgO._Init.call(this.AeM={I:this},0);C.AjD._Init.
call(this.UZ={I:this},0);C.AjD._Init.call(this.U0={I:this},0);this.__proto__=C.AOT;
this.Du(C.APM);this.AkK(A.aaR(A.acf.A7m));this.Afn(A.aaR(A.acf.ArP));this.AeN.H(
IA);this.AeN.Af(true);this.AeN.T(A.aaR(A.acf.A7q));this.AeN.Bi(false);this.U2.H(
Qt);this.U2.Af(true);this.U2.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.U2.
Bi(true);this.U2.AkO(2);this.U3.H(Aaw);this.U3.Af(true);this.U3.T(A.aaR(A.acf.AvR
)+A.aaR(A.acf.Colon));this.U3.Bi(true);this.U3.AkO(1);this.AeM.H(Alt);this.AeM.Af(
true);this.AeM.T(A.aaR(A.acf.A7r));this.AeM.Bi(false);this.UZ.H(AoC);this.UZ.Af(
true);this.UZ.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.UZ.Bi(true);this.
UZ.AkO(2);this.U0.H(AoD);this.U0.Af(true);this.U0.T(A.aaR(A.acf.AvR)+A.aaR(A.acf.
Colon));this.U0.Bi(true);this.U0.AkO(1);this.J(this.AeN,0);this.J(this.U2,0);this.
J(this.U3,0);this.J(this.AeM,0);this.J(this.UZ,0);this.J(this.U0,0);this.U2.S(A.
aaL(A.fl.Ak));this.U3.S(A.aaL(A.fl.Ak));this.UZ.S(A.aaL(A.fl.Ak));this.U0.S(A.aaL(
A.fl.Ak));},_Done:function(){this.__proto__=C.FE;this.AeN._Done();this.U2._Done(
);this.U3._Done();this.AeM._Done();this.UZ._Done();this.U0._Done();C.FE._Done.call(
this);},_ReInit:function(){C.FE._ReInit.call(this);this.AeN._ReInit();this.U2._ReInit(
);this.U3._ReInit();this.AeM._ReInit();this.UZ._ReInit();this.U0._ReInit();this.
AkK(A.aaR(A.acf.A7m));this.Afn(A.aaR(A.acf.ArP));this.AeN.T(A.aaR(A.acf.A7q));this.
U2.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.U3.T(A.aaR(A.acf.AvR)+A.aaR(
A.acf.Colon));this.AeM.T(A.aaR(A.acf.A7r));this.UZ.T(A.aaR(A.acf.Moderate)+A.aaR(
A.acf.Colon));this.U0.T(A.aaR(A.acf.AvR)+A.aaR(A.acf.Colon));this.U2.S(A.aaL(A.fl.
Ak));this.U3.S(A.aaL(A.fl.Ak));this.UZ.S(A.aaL(A.fl.Ak));this.U0.S(A.aaL(A.fl.Ak
));this.CS();},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((B=this.AeN)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.U2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
U3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeM)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.UZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U0)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::EvaluationTemperaturesScreen"};C.Aq3={Lg:null
,Ajr:null,Ajs:null,AmC:null,AbS:null,Xk:null,AbP:null,Tk:null,AbQ:null,Tl:null,AbT:
null,Xl:null,Ay:null,Ads:0,AAU:0,ApK:0,A3z:0,Be8:0,CS:function(){this.AaI(this);
},DG:function(G){switch(this.Cs.CR){case 4:{if(this.Jd.Ft())return;var QQ=this.Z.
Bs[1]+80;this.Z.Gi([this.Z.Bs[0],QQ]);this.Z.VP(null,null);}break;case 5:{if(this.
Jd.Ft())return;var QQ=this.Z.Bs[1]-80;this.Z.Gi([this.Z.Bs[0],QQ]);this.Z.VP(null
,null);}break;default:C.FE.DG.call(this,G);}},Aqj:function(Mf,Add){if(!Mf)return;
var FB=A._NewObject(A.Device.Filter,0);var HZ=A._NewObject(A.Device.Int32FilterCriterion
,0);HZ.Initialize(1,0,Add,true);FB.CX(HZ);var Ado=A._NewObject(A.Device.Int32FilterCriterion
,0);Ado.Initialize(8,2,0,true);FB.CX(Ado);Mf.Bk(FB);},AiI:function(G){if(this.BeY(
)){this.Lg.OJ(A._GetAutoObject(A.Device.Helper).W.LastBodyWeight);if(A._GetAutoObject(
A.Device.Helper).W.Arz()){var QC=A._GetAutoObject(A.Device.Helper).Mn(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing
);if(QC>0){var A29=A._GetAutoObject(A.acj.DV).AlO(QC,A._GetAutoObject(A.Device.Helper
).W.FirstBodyWeight,A._GetAutoObject(A.Device.Helper).W.LastBodyWeight);this.Ajr.
OJ(A29);}}var A3V=A._GetAutoObject(A.Device.Device).Bt.B8()-2;if(A3V>=0){var BBr=
A._GetAutoObject(A.Device.Device).Bt.ADx(A3V,8);var BBq=A._GetAutoObject(A.Device.
Device).Bt.Hx(A3V,6);var QC=A._GetAutoObject(A.Device.Helper).Mn(BBq,A._GetAutoObject(
A.Device.Helper).W.TimestampLastWeighing);if(QC>0){var A29=((A._GetAutoObject(A.
Device.Helper).W.LastBodyWeight-BBr)/QC)|0;this.Ajs.OJ(A29);}}if((A._GetAutoObject(
A.Device.Helper).W.Arz()&&((A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight*
2)<A._GetAutoObject(A.Device.Helper).W.LastBodyWeight))&&(A._GetAutoObject(A.Device.
Helper).W.R6()<=180)){var AL8=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight-
A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight;var TE=A._GetAutoObject(A.Device.
Helper).Mn(A._GetAutoObject(A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(
A.Device.Helper).W.TimestampLastWeighing);var BCH=A._GetAutoObject(A.Device.Helper
).W.FirstBodyWeight/(AL8/TE);this.AmC.OJ(BCH);}if(A._GetAutoObject(A.Device.Helper
).W.AnimalType===1){this.Ads++;this.ApK=A._GetAutoObject(A.Device.Helper).W.VisualId;
}if(A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing<A._GetAutoObject(A.
Device.Helper).Z7(7)){this.AAU++;this.A3z=A._GetAutoObject(A.Device.Helper).W.VisualId;
this.Be8=A._GetAutoObject(A.Device.Helper).Mn(A._GetAutoObject(A.Device.Helper).
W.TimestampLastWeighing,A._GetAutoObject(A.Device.Helper).Dt());}}C.FE.AiI.call(
this,G);},AaI:function(G){var A5H=this.Ajr.AjZ()|0;var A5J=this.Ajs.AjZ()|0;if(this.
Ads>1)A._GetAutoObject(A.Device.Device).AW(56,true,this.Ads.toFixed(),0,null);if(
this.Ads===1)A._GetAutoObject(A.Device.Device).AW(53,true,this.ApK.toFixed(),0,null
);if(this.AAU>1)A._GetAutoObject(A.Device.Device).AW(52,true,this.AAU.toFixed(),
0,null);if(this.AAU===1)A._GetAutoObject(A.Device.Device).AW(57,true,(this.A3z.toFixed(
)+Att)+this.Be8.toFixed(),0,null);if(this.Lg.A0>0)this.Xk.T(((((((A._GetAutoObject(
A.Device.Converter).Ayo(this.Lg.AjZ()|0,1)+Ay2)+A._GetAutoObject(A.Device.Converter
).Ayo(this.Lg.Ard()|0,1))+CK)+A._GetAutoObject(A.acj.DV).Agj())+Ay3)+this.Lg.A0.
toFixed())+Po);else this.Xk.T(A.aaR(A.acf.Unknown));if(this.Ajr.A0>0)this.Tk.T(((((((
A._GetAutoObject(A.Device.Converter).Tm(A5H,2,true)+Ay2)+A._GetAutoObject(A.Device.
Converter).Tm(this.Ajr.Ard()|0,2,true))+CK)+A._GetAutoObject(A.acj.DV).AaN())+Ay3
)+this.Ajr.A0.toFixed())+Po);else this.Tk.T(A.aaR(A.acf.Unknown));if(this.Ajs.A0>
0)this.Tl.T(((((((A._GetAutoObject(A.Device.Converter).Tm(A5J,2,true)+Ay2)+A._GetAutoObject(
A.Device.Converter).Tm(this.Ajs.Ard()|0,2,true))+CK)+A._GetAutoObject(A.acj.DV).
AaN())+Ay3)+this.Ajs.A0.toFixed())+Po);else this.Tl.T(A.aaR(A.acf.Unknown));if(this.
AmC.A0>0)this.Xl.T(((((((A.abk(this.AmC.AjZ(),0,1)+Ay2)+A.abk(this.AmC.Ard(),0,1
))+CK)+A.aaR(A.acf.Bi5))+Ay3)+this.AmC.A0.toFixed())+Po);else this.Xl.T(A.aaR(A.
acf.Unknown));var A5I=0;var A5K=0;var Adx=false;if(this.Lg.A0>0)Adx=true;var Ih=
0;if(!!A._GetAutoObject(A.Device.Device).Am.Filter){var AKF=A._GetAutoObject(A.Device.
Device).Am.Filter.DN(14,0);if(!!(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(
AKF)?AKF:null))Ih=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(AKF)?AKF:null
).A4;}if(this.Ajr.A0>0){Adx=true;A5I=A._GetAutoObject(A.Device.Converter).Ba$(A5H
,Ih);}if(this.Ajs.A0>0){Adx=true;A5K=A._GetAutoObject(A.Device.Converter).Ba$(A5J
,Ih);}this.Tk.AkO(A5I);this.Tl.AkO(A5K);this.Jd.Y(!Adx);C.FE.AaI.call(this,G);},
AdE:function(G){this.Lg.Yx();this.Ajr.Yx();this.Ajs.Yx();this.AmC.Yx();this.Ads=
0;this.AAU=0;this.ApK=0;this.A3z=0;C.FE.AdE.call(this,G);},Fo:function(G){var B;
this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.
MQ(-this.Z.Bs[1]);},BeY:function(){return A._GetAutoObject(A.Device.Helper).W.LastBodyWeight>
0;},_Init:function(aArg){C.FE._Init.call(this,aArg);C.AgO._Init.call(this.AbS={I:
this},0);C.IP._Init.call(this.Xk={I:this},0);C.AgO._Init.call(this.AbP={I:this},
0);C.AjD._Init.call(this.Tk={I:this},0);C.AgO._Init.call(this.AbQ={I:this},0);C.
AjD._Init.call(this.Tl={I:this},0);C.AgO._Init.call(this.AbT={I:this},0);C.IP._Init.
call(this.Xl={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.Aq3;
this.Du(C.AvQ);this.AkK(A.aaR(A.acf.A7n));this.Afn(A.aaR(A.acf.Akw));this.AbS.H(
AtB);this.AbS.Af(true);this.AbS.T(A.aaR(A.acf.A6h));this.AbS.Bi(false);this.AbS.
KE(5);this.Xk.H(A0W);this.Xk.Af(true);this.Xk.T(A.jV);this.Xk.Bi(true);this.AbP.
H(Atx);this.AbP.Af(true);this.AbP.T(A.aaR(A.acf.AMv));this.AbP.Bi(false);this.AbP.
KE(5);this.Tk.H(Aty);this.Tk.Af(true);this.Tk.T(A.jV);this.Tk.Bi(true);this.Tk.KG(
A.jV);this.AbQ.H(Atz);this.AbQ.Af(true);this.AbQ.T(A.aaR(A.acf.AuV));this.AbQ.Bi(
false);this.AbQ.KE(5);this.Tl.H(BsF);this.Tl.Af(true);this.Tl.T(A.jV);this.Tl.Bi(
true);this.Tl.KG(A.jV);this.AbT.H(A0X);this.AbT.Af(true);this.AbT.T(A.aaR(A.acf.
A6p));this.AbT.Bi(false);this.AbT.KE(5);this.Xl.H(AoL);this.Xl.Af(true);this.Xl.
T(A.jV);this.Xl.Bi(true);this.Ay.H(Iz);this.J(this.AbS,-1);this.J(this.Xk,-1);this.
J(this.AbP,-1);this.J(this.Tk,-1);this.J(this.AbQ,-1);this.J(this.Tl,-1);this.J(
this.AbT,-1);this.J(this.Xl,-1);this.J(this.Ay,-1);this.Z.Eq=[this,this.Fo];this.
Lg=A._NewObject(C.Av9,0);this.Ajr=A._NewObject(C.Av9,0);this.Ajs=A._NewObject(C.
Av9,0);this.Xk.S(A.aaL(A.fl.Ag));this.Tk.S(A.aaL(A.fl.Ak));this.Tl.S(A.aaL(A.fl.
Ak));this.Xl.S(A.aaL(A.fl.Ak));this.AmC=A._NewObject(C.A7x,0);},_Done:function(){
this.__proto__=C.FE;this.AbS._Done();this.Xk._Done();this.AbP._Done();this.Tk._Done(
);this.AbQ._Done();this.Tl._Done();this.AbT._Done();this.Xl._Done();this.Ay._Done(
);C.FE._Done.call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.AbS._ReInit(
);this.Xk._ReInit();this.AbP._ReInit();this.Tk._ReInit();this.AbQ._ReInit();this.
Tl._ReInit();this.AbT._ReInit();this.Xl._ReInit();this.Ay._ReInit();this.AkK(A.aaR(
A.acf.A7n));this.Afn(A.aaR(A.acf.Akw));this.AbS.T(A.aaR(A.acf.A6h));this.AbP.T(A.
aaR(A.acf.AMv));this.AbQ.T(A.aaR(A.acf.AuV));this.AbT.T(A.aaR(A.acf.A6p));this.Xk.
S(A.aaL(A.fl.Ag));this.Tk.S(A.aaL(A.fl.Ak));this.Tl.S(A.aaL(A.fl.Ak));this.Xl.S(
A.aaL(A.fl.Ak));this.CS();},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((
B=this.Lg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ajr)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ajs)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AmC)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AbS)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Xk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Tk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbQ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Tl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbT)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Xl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationWeightsScreen"
};C.AbO={_Init:function(aArg){C.Aj2._Init.call(this,aArg);this.__proto__=C.AbO;this.
Dg.Ax(A.aaL(A.ach.AD6));},_className:"Application::HeaderEvaluationFilter"};C.Ky={
CS:function(){this.Text.R(A.aaR(A.acf.None));},DY:function(G){C.Aj2.DY.call(this
,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aed(A._GetAutoObject(A.Device.
Device).Kr));},_Init:function(aArg){C.Aj2._Init.call(this,aArg);this.__proto__=C.
Ky;},_ReInit:function(){C.Aj2._ReInit.call(this);this.CS();},_className:"Application::HeaderListFilter"
};C.AvQ={Init:function(aArg){this.Dg.Ax(A._GetAutoObject(A.acj.DV).Bet());},_Init:
function(aArg){C.AbO._Init.call(this,aArg);this.__proto__=C.AvQ;this.Init(aArg);
},_className:"Application::HeaderEvaluationWeightsFilter"};C.APM={Init:function(
aArg){this.Dg.Ax(A.aaL(A.ach.Ahi));},_Init:function(aArg){C.AbO._Init.call(this,
aArg);this.__proto__=C.APM;this.Init(aArg);},_className:"Application::HeaderEvaluationTemperaturesFilter"
};C.APL={Init:function(aArg){this.Dg.Ax(A.aaL(A.ach.Aru));},_Init:function(aArg){
C.AbO._Init.call(this,aArg);this.__proto__=C.APL;this.Init(aArg);},_className:"Application::HeaderEvaluationRatingsFilter"
};C.APK={SC:null,Dg:null,AP:null,CS:function(){this.SC.R(A.aaR(A.acf.ANN));},Dh:
function(E){C.BS.Dh.call(this,E);this.SC.L(E);this.Dg.L(E);},_Init:function(aArg
){C.BS._Init.call(this,aArg);C.CG._Init.call(this.SC={I:this},0);A.acg.Ap._Init.
call(this.Dg={I:this},0);A.acg.C_._Init.call(this.AP={I:this},0);this.__proto__=
C.APK;this.SC.H(BsG);this.SC.R(A.aaR(A.acf.ANN));this.SC.A6(0x11);this.Dg.H(BsH);
this.AP.DE(BsI);this.AP.DO(BsJ);this.AP.L(A.jb.Bc);this.J(this.SC,0);this.J(this.
Dg,0);this.J(this.AP,0);this.SC.S(A.aaL(A.fl.Ag));this.SC.AZ(A.aaL(A.fl.Ak));this.
Dg.Ax(A.aaL(A.ach.AQY));},_Done:function(){this.__proto__=C.BS;this.SC._Done();this.
Dg._Done();this.AP._Done();C.BS._Done.call(this);},_ReInit:function(){C.BS._ReInit.
call(this);this.SC._ReInit();this.Dg._ReInit();this.AP._ReInit();this.SC.R(A.aaR(
A.acf.ANN));this.SC.S(A.aaL(A.fl.Ag));this.SC.AZ(A.aaL(A.fl.Ak));this.CS();},_Mark:
function(D){var B;C.BS._Mark.call(this,D);if((B=this.SC)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderEvaluationLosses"};C.AeO={T$:null,Aka:
null,Aj9:null,Aj_:null,_Init:function(aArg){C.EE._Init.call(this,aArg);C.CG._Init.
call(this.T$={I:this},0);A.acg.Ap._Init.call(this.Aka={I:this},0);A.acg.Ap._Init.
call(this.Aj9={I:this},0);A.acg.Ap._Init.call(this.Aj_={I:this},0);this.__proto__=
C.AeO;this.T$.H(BsK);this.T$.R(A.aaR(A.acf.Year));this.T$.A6(0x11);this.T$.L(A.jb.
Text);this.Aka.H(Bbr);this.Aka.L(A.jb.Text);this.Aj9.H(BsL);this.Aj9.L(A.jb.Text
);this.Aj_.H(BsM);this.Aj_.L(A.jb.Text);this.J(this.T$,0);this.J(this.Aka,0);this.
J(this.Aj9,0);this.J(this.Aj_,0);this.T$.S(A.aaL(A.fl.Kw));this.T$.AZ(A.aaL(A.fl.
HM));this.Aka.Ax(A.aaL(A.ach.ARa));this.Aj9.Ax(A.aaL(A.ach.AQ$));this.Aj_.Ax(A.aaL(
A.ach.ARh));},_Done:function(){this.__proto__=C.EE;this.T$._Done();this.Aka._Done(
);this.Aj9._Done();this.Aj_._Done();C.EE._Done.call(this);},_ReInit:function(){C.
EE._ReInit.call(this);this.T$._ReInit();this.Aka._ReInit();this.Aj9._ReInit();this.
Aj_._ReInit();this.T$.R(A.aaR(A.acf.Year));this.T$.S(A.aaL(A.fl.Kw));this.T$.AZ(
A.aaL(A.fl.HM));},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.T$).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Aka)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aj9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aj_)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeadlineEvaluationLosses"};C.Am3={AjJ:null,AP:null
,A$:null,Ec:null,UW:null,Tb:null,Gx:null,XZ:0,At5:0,AlS:0,AB4:0,Init:function(aArg
){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(A.abN(this.V.M,((aSize[
0]*25)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Tb.H([this.
V.M[2],0,((aSize[0]*50)/100)|0,aSize[1]]);this.A$.H([this.Tb.M[2]-1,0,this.Tb.M[
2]+1,aSize[1]]);this.UW.H([this.Tb.M[2],0,((aSize[0]*75)/100)|0,aSize[1]]);this.
Ec.H([this.UW.M[2]-1,0,this.UW.M[2]+1,aSize[1]]);this.Gx.H([this.UW.M[2],0,aSize[
0],aSize[1]]);this.AjJ.H(this.Gx.M);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.
T(this.AB4.toFixed());this.Tb.L(this.V.AR);this.Tb.R(this.AlS.toFixed());this.UW.
L(this.V.AR);this.UW.R(this.At5.toFixed());var B3=this.BCG(this.XZ);this.Gx.L(A.
_GetAutoObject(A.acj.Assessment).XO(B3));this.AjJ.L(A._GetAutoObject(A.acj.Assessment
).QH(B3));this.Gx.R(A.abk(this.XZ,0,0)+AfX);},Ci:function(Ad){if(!this.AY)return;
this.Hu=Ad;Ad=(this.AY.B8()-Ad)-1;if(!!this.AY){this.AlS=this.AY.CH(Ad,1);this.At5=
this.AY.CH(Ad,2);this.AB4=this.AY.CH(Ad,0);if(this.AlS>0)this.XZ=(this.At5/this.
AlS)*100;else this.XZ=0;this.An();}},BCG:function(XZ){if(XZ>=8)return 1;else if(
XZ>=4)return 2;else return 3;},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.
acg.AL._Init.call(this.AjJ={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.
acg.AL._Init.call(this.A$={I:this},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.
acg.Text._Init.call(this.UW={I:this},0);A.acg.Text._Init.call(this.Tb={I:this},0
);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.Am3;this.AjJ.H(AoA);
this.AP.L(A.jb.Bc);this.A$.L(A.jb.Bc);this.Ec.H(AoA);this.Ec.L(A.jb.Bc);this.UW.
L(A.jb.Text);this.Tb.H(AoA);this.Tb.L(A.jb.Text);this.Gx.L(A.jb.Text);this.J(this.
AjJ,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.UW,0);this.
J(this.Tb,0);this.J(this.Gx,0);this.UW.S(A.aaL(A.fl.Ag));this.Tb.S(A.aaL(A.fl.Ag
));this.Gx.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.
Ba;this.AjJ._Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.UW._Done(
);this.Tb._Done();this.Gx._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba.
_ReInit.call(this);this.AjJ._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ec.
_ReInit();this.UW._ReInit();this.Tb._ReInit();this.Gx._ReInit();this.UW.S(A.aaL(
A.fl.Ag));this.Tb.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.Ba._Mark.call(this,D);if((B=this.AjJ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UW)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Tb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gx)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::EvaluationLossesListItem"};C.AjD={
BX:null,Ayj:A.jV,Rating:0,Aj:function(Ae){C.IP.Aj.call(this,Ae);if(!!this.Rating
){this.Background.L(A._GetAutoObject(A.acj.Assessment).QH(this.Rating));this.V.L(
A._GetAutoObject(A.acj.Assessment).XO(this.Rating));}this.BX.L(this.V.AR);},S:function(
E){C.IP.S.call(this,E);if((E===A.aaL(A.fl.Kw))||(E===A.aaL(A.fl.Ag)))this.BX.S(A.
aaL(A.fl.Ag));else if((E===A.aaL(A.fl.HM))||(E===A.aaL(A.fl.Ak)))this.BX.S(A.aaL(
A.fl.Ak));else this.BX.S(E);},KG:function(E){if(this.Ayj===E)return;this.Ayj=E;this.
BX.R(E);},AkO:function(E){if(this.Rating===E)return;this.Rating=E;this.An();},_Init:
function(aArg){C.IP._Init.call(this,aArg);A.acg.Text._Init.call(this.BX={I:this}
,0);this.__proto__=C.AjD;this.BX.A1(0x34);this.BX.H(Aay);this.BX.Jj(true);this.BX.
A6(0x11);this.BX.L(A.jb.Text);this.BX.Af(true);this.J(this.BX,0);this.BX.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.IP;this.BX._Done();C.IP._Done.call(
this);},_ReInit:function(){C.IP._ReInit.call(this);this.BX._ReInit();this.BX.S(A.
aaL(A.fl.Ag));},_Mark:function(D){var B;C.IP._Mark.call(this,D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalRatedInfoItem"};C.ADb={
Oi:null,S3:null,V:null,An3:null,An2:null,AcA:null,Acz:null,DM:LL,Bbe:A.jV,A$_:A.
jV,Acp:function(E){if(this.Oi===E)return;this.Oi=E;this.S3.Acp(this.Oi);},T:function(
E){if(this.DM===E)return;this.DM=E;this.V.R(E);},A$O:function(E){if(this.Bbe===E
)return;this.Bbe=E;this.AcA.R(E);},A$s:function(E){if(this.A$_===E)return;this.A$_=
E;this.Acz.R(E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acv.S3._Init.
call(this.S3={I:this},0);A.acg.Text._Init.call(this.V={I:this},0);A.acg.AL._Init.
call(this.An3={I:this},0);A.acg.AL._Init.call(this.An2={I:this},0);A.acg.Text._Init.
call(this.AcA={I:this},0);A.acg.Text._Init.call(this.Acz={I:this},0);this.__proto__=
C.ADb;this.H(BsN);this.S3.H(BsO);this.S3.Aq(false);this.S3.Bow(360);this.S3.BoG(
0.5);this.V.A1(0x1D);this.V.H(U$);this.V.LB(true);this.V.R(LL);this.V.L(A.jb.Text
);this.An3.H(Bbs);this.An3.L(A.jb.Ib);this.An2.H(Bbt);this.An2.L(A.jb.Gn);this.AcA.
A1(0x1D);this.AcA.H(Bbs);this.AcA.L(A.jb.Text);this.Acz.A1(0x1D);this.Acz.H(Bbt);
this.Acz.L(A.jb.CV);this.J(this.S3,0);this.J(this.V,0);this.J(this.An3,0);this.J(
this.An2,0);this.J(this.AcA,0);this.J(this.Acz,0);this.S3.BoI(A.aaL(A.acv.AUG));
this.V.S(A.aaL(A.fl.Ak));this.AcA.S(A.aaL(A.fl.Ak));this.Acz.S(A.aaL(A.fl.Ak));}
,_Done:function(){this.__proto__=A.Core.P;this.S3._Done();this.V._Done();this.An3.
_Done();this.An2._Done();this.AcA._Done();this.Acz._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.S3._ReInit();this.V._ReInit(
);this.An3._ReInit();this.An2._ReInit();this.AcA._ReInit();this.Acz._ReInit();this.
V.S(A.aaL(A.fl.Ak));this.AcA.S(A.aaL(A.fl.Ak));this.Acz.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Oi)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.S3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.An3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.An2
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcA)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Acz)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationRatingsElement"
};C.Ak4={Background:null,Text:null,String:A.jV,R:function(E){if(this.String===E)
return;this.String=E;this.Text.R(E);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.CG._Init.call(this.Text={
I:this},0);this.__proto__=C.Ak4;this.H(Vb);this.Background.A1(0x3F);this.Background.
H(Vb);this.Background.L(A.jb.Bk8);this.Text.A1(0x3F);this.Text.H(Vb);this.Text.A6(
0x12);this.Text.L(A.jb.Text);this.J(this.Background,0);this.J(this.Text,0);this.
Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Text._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.Text._ReInit(
);this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SemiTransparentTextOverlay"
};C.Rt={Ald:null,N9:null,C$:null,AcX:null,JZ:null,TemperatureUnit:null,MY:null,Qa:
null,Sy:null,UM:null,LC:null,Jp:null,Aai:null,Aah:null,SA:null,HI:null,AjS:null,
Init:function(aArg){this.TemperatureUnit.R(A._GetAutoObject(A.acj.Temperature).Al0(
));this.UM.R(A._GetAutoObject(A.acj.Temperature).Al0());this.SA.Y(!A._GetAutoObject(
A.Device.Device).Am5);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.Aok();this.Ayg(
);this.Aag();this.Ayh();},H1:function(G){this.W$(this);},CC:function(G){var B;C.
AB.CC.call(this,G);A.zX([this,this.ALb],[B=A._GetAutoObject(A.Device.Device),B.AE9
,B.AJp],0);A.zX([this,this.AA9],[B=A._GetAutoObject(A.Device.Device),B.AFb,B.AJr
],0);A.zX([this,this.AA9],[B=A._GetAutoObject(A.Device.Device),B.ATn,B.A1c],0);A.
zX([this,this.A4c],[B=A._GetAutoObject(A.Device.Device),B.ArS,B.AtF],0);A.zX([this
,this.A38],[B=A._GetAutoObject(A.Device.Device),B.AE6,B.AJm],0);A._GetAutoObject(
A.Device.Device).Ah0();if(A._GetAutoObject(A.Device.Device).Am5)A._GetAutoObject(
A.Device.Device).Afg(true);A._GetAutoObject(A.Device.Device).Ax4();A.pe([this,this.
A38],this);A.pe([this,this.AA9],this);A.pe([this,this.A4c],this);},E7:function(G
){var B;A._GetAutoObject(A.Device.Device).Ah0();A._GetAutoObject(A.Device.Device
).UI(false);A._GetAutoObject(A.Device.Device).Afr(false);A._GetAutoObject(A.Device.
Device).Afg(false);A.z$([this,this.ALb],[B=A._GetAutoObject(A.Device.Device),B.AE9
,B.AJp],0);A.z$([this,this.AA9],[B=A._GetAutoObject(A.Device.Device),B.AFb,B.AJr
],0);A.z$([this,this.AA9],[B=A._GetAutoObject(A.Device.Device),B.ATn,B.A1c],0);A.
z$([this,this.A4c],[B=A._GetAutoObject(A.Device.Device),B.ArS,B.AtF],0);A.z$([this
,this.A38],[B=A._GetAutoObject(A.Device.Device),B.AE6,B.AJm],0);},AA9:function(G
){this.An();},Aok:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 4:{this.Background.L(A.jb.CM);this.C$.L(A.jb.Gn);this.JZ.L(this.C$.AR);this.
MY.L(this.C$.AR);this.TemperatureUnit.L(this.C$.AR);}break;default:{this.Background.
L(A.jb.CM);this.C$.L(A.jb.AV);this.JZ.L(A.jb.Text);this.MY.L(this.JZ.AR);this.TemperatureUnit.
L(this.JZ.AR);this.HI.L(A.jb.Gn);}}},Ayg:function(){this.Ald.Aq(A._GetAutoObject(
A.Device.Device).MeasureState===1);switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:{this.JZ.R(A.aaR(A.acf.AEl));this.C$.Ax(A.aaL(A.ach.Av2));this.C$.Cx(0);
this.N9.Cx(0);}break;case 1:{this.AWo(A._GetAutoObject(A.Device.Device).LF,false
);this.C$.Ax(A.aaL(A.ach.Av2));this.N9.Cx(0);}break;case 2:{this.Sy.R(A._GetAutoObject(
A.Device.Converter).Alc(A._GetAutoObject(A.Device.Device).AGF));this.AWo(A._GetAutoObject(
A.Device.Device).LF,false);this.C$.Ax(null);this.N9.Cx(1);this.AcX.Y(true);this.
Qa.Y(true);this.Sy.Y(true);this.UM.Y(true);}break;case 3:{this.AVr();this.AWo(A.
_GetAutoObject(A.Device.Device).LF,true);this.AcX.Y(false);this.Qa.Y(false);this.
Sy.Y(false);this.UM.Y(false);}break;case 4:{this.JZ.R(A.aaR(A.acf.Blk));this.MY.
R(A.aaR(A.acu.Akv));this.C$.Ax(A.aaL(A.ach.Av4));this.C$.Cx(2);this.N9.Cx(0);}break;
default:A.ab5("%s%e",AIu,A._GetAutoObject(A.Device.Device).MeasureState);}},Aag:
function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:case 1:{
if((A._GetAutoObject(A.Device.Device).LF<=3240)||(A._GetAutoObject(A.Device.Device
).LF>=5460))this.N.C6(null);else this.N.C6(A.aaL(A.ach.AeR));this.N.Cu(null);}break;
default:;}},AsW:function(G){A._GetAutoObject(C.A7).FD();},W$:function(G){},A1r:function(
s){this.W$(s);},Ak9:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:case 1:this.BCt(this);break;default:;}},A1q:function(s){this.Ak9(s);},AWo:
function(Ao3,BBf){if(BBf)this.LC.L(A.jb.Bm);else this.LC.L(A.jb.Gn);if(Ao3<=3240
){this.MY.Y(false);this.TemperatureUnit.Y(false);this.LC.Y(true);this.LC.R(A.aaR(
A.acu.AV9));}else if(Ao3>=5460){this.MY.Y(false);this.TemperatureUnit.Y(false);this.
LC.Y(true);this.LC.R(A.aaR(A.acu.Bq$));}else{this.MY.Y(true);this.TemperatureUnit.
Y(true);this.LC.Y(false);this.MY.R(A._GetAutoObject(A.Device.Converter).Alc(Ao3)
);}},Ayh:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
case 1:if((A._GetAutoObject(A.Device.Device).LF<=3240)||(A._GetAutoObject(A.Device.
Device).LF>=5460))this.JZ.R(A.aaR(A.acf.AEl));else this.JZ.R(A.aaR(A.acf.BrJ));break;
default:;}},Ayi:function(){},Brs:function(){switch(A._GetAutoObject(A.Device.Device
).MeasureState){case 3:this.Aai.Aq(true);break;case 4:this.Aah.Aq(true);break;default:{
this.Aai.Aq(false);this.Aah.Aq(false);A._GetAutoObject(A.Device.Device).Afr(false
);}}},ALb:function(G){this.An();this.Ayi();this.Brs();this.Brq();},A4c:function(
G){if(A._GetAutoObject(A.Device.Device).Am6){this.SA.L(A.jb.Ib);this.SA.Cx(1);}else{
this.SA.L(A.jb.Bm);this.SA.Cx(0);}},BCt:function(G){if(!A._GetAutoObject(A.Device.
Device).Am5)A._GetAutoObject(A.Device.Device).Afg(!A._GetAutoObject(A.Device.Device
).Am6);},Brq:function(){if(A._GetAutoObject(A.Device.Device).Am5){this.SA.Y(false
);if(A._GetAutoObject(A.Device.Device).MeasureState===1)A._GetAutoObject(A.Device.
Device).Afg(true);else A._GetAutoObject(A.Device.Device).Afg(false);}else if(A._GetAutoObject(
A.Device.Device).MeasureState===1)this.SA.Y(true);else this.SA.Y(false);},ALd:function(
G){this.CC(this);},AVr:function(){A.ab5("%s",Bbq);},A38:function(G){if(A._GetAutoObject(
A.Device.Device).HI){this.JZ.H(BsP);this.MY.H(BsQ);this.TemperatureUnit.H(BsR);}
else{this.JZ.H(BsS);this.MY.H(BsT);this.TemperatureUnit.H(BsU);}},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.acl.Gp._Init.call(this.Ald={I:this},0);A.acg.
Ap._Init.call(this.N9={I:this},0);A.acg.Ap._Init.call(this.C$={I:this},0);A.acg.
Ap._Init.call(this.AcX={I:this},0);A.acg.Text._Init.call(this.JZ={I:this},0);A.acg.
Text._Init.call(this.TemperatureUnit={I:this},0);A.acg.Text._Init.call(this.MY={
I:this},0);A.acg.Text._Init.call(this.Qa={I:this},0);A.acg.Text._Init.call(this.
Sy={I:this},0);A.acg.Text._Init.call(this.UM={I:this},0);C.CG._Init.call(this.LC={
I:this},0);A.Device.TY._Init.call(this.Jp={I:this},0);A.Device.TY._Init.call(this.
Aai={I:this},0);A.Device.TY._Init.call(this.Aah={I:this},0);A.acg.Ap._Init.call(
this.SA={I:this},0);C.CG._Init.call(this.HI={I:this},0);A.acl.TY._Init.call(this.
AjS={I:this},0);this.__proto__=C.Rt;var B;this.N.Y(true);this.Ald.Fu(1000);this.
Ald.B5=2;this.N9.H(BsV);this.N9.L(A.jb.CV);this.C$.H(BsW);this.C$.L(A.jb.AV);this.
C$.Cx(0);this.C$.Y(true);this.AcX.H(BsX);this.AcX.L(A.jb.Text);this.AcX.Y(false);
this.JZ.LB(true);this.JZ.R(A.aaR(A.acf.AEl));this.JZ.L(A.jb.Text);this.TemperatureUnit.
A6(0x9);this.TemperatureUnit.L(A.jb.Text);this.MY.A6(0x14);this.MY.R(A.aaR(A.acu.
Akv));this.MY.L(A.jb.Text);this.Qa.H(BsY);this.Qa.R(A.aaR(A.acf.Qa));this.Qa.L(A.
jb.Text);this.Qa.Y(false);this.Sy.H(BsZ);this.Sy.A6(0x14);this.Sy.R(Bs0);this.Sy.
L(A.jb.Text);this.Sy.Y(false);this.UM.H(Bs1);this.UM.R(Bs2);this.UM.L(A.jb.Text);
this.UM.Y(false);this.LC.H(Bs3);this.LC.R(A.aaR(A.acu.AV9));this.LC.A6(0x12);this.
LC.L(A.jb.Gn);this.Jp.B5=false;this.Jp.Cy=true;this.Jp.HR(1);this.Jp.Fu(4000);this.
Jp.UF(0);this.Aai.B5=false;this.Aai.Cy=true;this.Aai.HR(2);this.Aai.Fu(400);this.
Aai.UF(200);this.Aah.B5=false;this.Aah.Cy=true;this.Aah.HR(3);this.Aah.Fu(500);this.
Aah.UF(250);this.SA.H(Bs4);this.HI.H(Bs5);this.HI.Y(A._GetAutoObject(A.Device.Device
).HI);this.HI.R(A.aaR(A.acf.HI));this.HI.A6(0x12);this.HI.L(A.jb.Gn);this.AjS.Aq(
A._GetAutoObject(A.Device.Device).HI);this.AjS.Fu(500);this.AjS.UF(1000);this.J(
this.N9,0);this.J(this.C$,0);this.J(this.AcX,0);this.J(this.JZ,0);this.J(this.TemperatureUnit
,0);this.J(this.MY,0);this.J(this.Qa,0);this.J(this.Sy,0);this.J(this.UM,0);this.
J(this.LC,0);this.J(this.SA,0);this.J(this.HI,0);this.N.CE=[this,this.AsW];this.
N.Cf=[this,this.A1q];this.N.Ce=[this,this.A1r];this.N.C5(A.aaL(A.ach.AeQ));this.
Ald.Q=[B=this.C$,B.ATe,B.Cx];this.N9.Ax(A.aaL(A.ach.N9));this.C$.Ax(A.aaL(A.ach.
Av2));this.AcX.Ax(A.aaL(A.ach.ARw));this.JZ.S(A.aaL(A.fl.Ag));this.TemperatureUnit.
S(A.aaL(A.fl.Ag));this.MY.S(A.aaL(A.fl.AeJ));this.Qa.S(A.aaL(A.fl.Ag));this.Sy.S(
A.aaL(A.fl.EM));this.UM.S(A.aaL(A.fl.EM));this.LC.S(A.aaL(A.fl.AeJ));this.LC.AZ(
A.aaL(A.fl.EM));this.LC.Co(A.aaL(A.fl.Ag));this.Jp.Q=[B=A._GetAutoObject(A.Device.
Device),B.ATw,B.A1j];this.Aai.Q=[B=A._GetAutoObject(A.Device.Device),B.AFc,B.AJs
];this.Aah.Q=[B=A._GetAutoObject(A.Device.Device),B.AFc,B.AJs];this.SA.Ax(A.aaL(
A.ach.Aq7));this.HI.S(A.aaL(A.fl.EM));this.HI.AZ(A.aaL(A.fl.Kw));this.HI.Co(A.aaL(
A.fl.HM));this.AjS.Q=[B=this.HI,B.Ft,B.Y];this.Init(aArg);},_Done:function(){this.
__proto__=C.AB;this.Ald._Done();this.N9._Done();this.C$._Done();this.AcX._Done();
this.JZ._Done();this.TemperatureUnit._Done();this.MY._Done();this.Qa._Done();this.
Sy._Done();this.UM._Done();this.LC._Done();this.Jp._Done();this.Aai._Done();this.
Aah._Done();this.SA._Done();this.HI._Done();this.AjS._Done();C.AB._Done.call(this
);},_ReInit:function(){C.AB._ReInit.call(this);this.Ald._ReInit();this.N9._ReInit(
);this.C$._ReInit();this.AcX._ReInit();this.JZ._ReInit();this.TemperatureUnit._ReInit(
);this.MY._ReInit();this.Qa._ReInit();this.Sy._ReInit();this.UM._ReInit();this.LC.
_ReInit();this.Jp._ReInit();this.Aai._ReInit();this.Aah._ReInit();this.SA._ReInit(
);this.HI._ReInit();this.AjS._ReInit();this.JZ.R(A.aaR(A.acf.AEl));this.MY.R(A.aaR(
A.acu.Akv));this.Qa.R(A.aaR(A.acf.Qa));this.LC.R(A.aaR(A.acu.AV9));this.HI.R(A.aaR(
A.acf.HI));this.JZ.S(A.aaL(A.fl.Ag));this.TemperatureUnit.S(A.aaL(A.fl.Ag));this.
MY.S(A.aaL(A.fl.AeJ));this.Qa.S(A.aaL(A.fl.Ag));this.Sy.S(A.aaL(A.fl.EM));this.UM.
S(A.aaL(A.fl.EM));this.LC.S(A.aaL(A.fl.AeJ));this.LC.AZ(A.aaL(A.fl.EM));this.LC.
Co(A.aaL(A.fl.Ag));this.HI.S(A.aaL(A.fl.EM));this.HI.AZ(A.aaL(A.fl.Kw));this.HI.
Co(A.aaL(A.fl.HM));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Ald)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N9)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.C$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcX)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.JZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TemperatureUnit
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.MY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Qa)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sy)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.UM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LC)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Jp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aai)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Aah)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SA
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HI)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AjS)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureScreen"
};C.AVY={Aag:function(){C.Rt.Aag.call(this);switch(A._GetAutoObject(A.Device.Device
).MeasureState){case 3:case 4:{this.N.Cu(null);this.N.C6(A.aaL(A.ach.Av5));}break;
default:;}},W$:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:case 1:if((A._GetAutoObject(A.Device.Device).LF>3240)&&(A._GetAutoObject(
A.Device.Device).LF<5460)){A._GetAutoObject(A.Device.Device).Ah0();A._GetAutoObject(
A.Device.Device).UpdateMeasureState(3);}break;case 3:case 4:this.ALd(this);break;
default:;}},Ayh:function(){C.Rt.Ayh.call(this);switch(A._GetAutoObject(A.Device.
Device).MeasureState){case 3:this.JZ.R(A.aaR(A.acf.Bll));break;default:;}},Ayi:function(
){C.Rt.Ayi.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
4:{A._GetAutoObject(A.Device.Device).WY(16711680);this.Jp.Aq(true);}break;default:
this.Jp.Aq(false);}},AVr:function(){this.C$.Ax(A.aaL(A.ach.Av4));this.C$.Cx(0);this.
N9.Cx(0);},_Init:function(aArg){C.Rt._Init.call(this,aArg);this.__proto__=C.AVY;
this.Du(C.API);},_className:"Application::TemperatureMeasurementScreen"};C.APN={
Dg:null,IW:null,N$:null,AP:null,Ahk:null,A$:null,Dh:function(E){C.BS.Dh.call(this
,E);this.Dg.L(E);this.IW.L(E);this.N$.L(E);this.Ahk.L(E);},_Init:function(aArg){
C.BS._Init.call(this,aArg);A.acg.Ap._Init.call(this.Dg={I:this},0);A.acg.Ap._Init.
call(this.IW={I:this},0);A.acg.Ap._Init.call(this.N$={I:this},0);A.acg.C_._Init.
call(this.AP={I:this},0);A.acg.Ap._Init.call(this.Ahk={I:this},0);A.acg.C_._Init.
call(this.A$={I:this},0);this.__proto__=C.APN;this.Dg.H(AyV);this.IW.H(AH2);this.
N$.H(AH6);this.AP.DE(Bbu);this.AP.DO(Bbv);this.AP.L(A.jb.Bc);this.Ahk.H(Bs6);this.
Ahk.L(A.jb.CV);this.A$.DE(Bs7);this.A$.DO(Bs8);this.A$.L(A.jb.Bc);this.J(this.Dg
,0);this.J(this.IW,0);this.J(this.N$,0);this.J(this.AP,0);this.J(this.Ahk,0);this.
J(this.A$,0);this.Dg.Ax(A.aaL(A.ach.AD6));this.IW.Ax(A.aaL(A.ach.AeS));this.N$.Ax(
A.aaL(A.ach.AvX));this.Ahk.Ax(A.aaL(A.ach.AQX));},_Done:function(){this.__proto__=
C.BS;this.Dg._Done();this.IW._Done();this.N$._Done();this.AP._Done();this.Ahk._Done(
);this.A$._Done();C.BS._Done.call(this);},_ReInit:function(){C.BS._ReInit.call(this
);this.Dg._ReInit();this.IW._ReInit();this.N$._ReInit();this.AP._ReInit();this.Ahk.
_ReInit();this.A$._ReInit();},_Mark:function(D){var B;C.BS._Mark.call(this,D);if((
B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IW)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.N$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ahk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::HeaderFilterCalfLosses"};C.Df={
Eu:null,DT:null,AG0:0,AOl:0,Init:function(aArg){A.zV([this,this.ALU],A._GetAutoObject(
A.Device.Device).Am,0);A.pe([this,this.ALU],this);},ALU:function(G){var Ad=this.
AG0;if(Ad<0){this.DT.E9();this.DT.EF(this.AOl);return;}this.DT.EF(A._GetAutoObject(
A.Device.Device).Am.Am_(Ad,14));this.DT.AFy(A._GetAutoObject(A.Device.Device).Am.
Je(Ad,13));this.DT.Afh(A._GetAutoObject(A.Device.Device).Am.H7(Ad,8));this.DT.UG(
A._GetAutoObject(A.Device.Device).Am.H7(Ad,11));this.DT.Afk(A._GetAutoObject(A.Device.
Device).Am.H7(Ad,12));this.DT.Afm(A._GetAutoObject(A.Device.Device).Am.CH(Ad,5));
},A$v:function(E){if(this.AG0===E)return;this.AG0=E;A.pe([this,this.ALU],this);}
,A_X:function(E){if(this.AOl===E)return;this.AOl=E;A.pe([this,this.ALU],this);},
A98:function(){return this.AG0;},_Init:function(aArg){C.EE._Init.call(this,aArg);
C.CG._Init.call(this.Eu={I:this},0);C.DT._Init.call(this.DT={I:this},0);this.__proto__=
C.Df;this.Eu.H(Bs9);this.Eu.R(A.aaR(A.acf.GS));this.Eu.A6(0x11);this.Eu.L(A.jb.Text
);this.DT.H(A0Y);this.J(this.Eu,0);this.J(this.DT,0);this.Eu.S(A.aaL(A.fl.Ag));this.
Eu.AZ(A.aaL(A.fl.Ak));this.Eu.Co(A.aaL(A.fl.Bh));this.Init(aArg);},_Done:function(
){this.__proto__=C.EE;this.Eu._Done();this.DT._Done();C.EE._Done.call(this);},_ReInit:
function(){C.EE._ReInit.call(this);this.Eu._ReInit();this.DT._ReInit();this.Eu.R(
A.aaR(A.acf.GS));this.Eu.S(A.aaL(A.fl.Ag));this.Eu.AZ(A.aaL(A.fl.Ak));this.Eu.Co(
A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.Eu).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineAnimalId"};C.Kx={Ag3:null,Text:null,AfC:null,Dh:function(E
){C.BS.Dh.call(this,E);this.Ag3.L(E);this.Text.L(E);this.AfC.L(E);},_Init:function(
aArg){C.BS._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ag3={I:this},0);C.CG._Init.
call(this.Text={I:this},0);A.acg.Ap._Init.call(this.AfC={I:this},0);this.__proto__=
C.Kx;this.Ag3.H(Bs_);this.Ag3.L(A.jb.Text);this.Text.H(Bs$);this.Text.Aq(false);
this.Text.R(A.jV);this.Text.L(A.jb.Text);this.AfC.H(Bta);this.AfC.L(A.jb.Text);this.
J(this.Ag3,0);this.J(this.Text,0);this.J(this.AfC,0);this.Ag3.Ax(A.aaL(A.ach.APP
));this.Text.S(A.aaL(A.fl.Kw));this.Text.AZ(A.aaL(A.fl.HM));},_Done:function(){this.
__proto__=C.BS;this.Ag3._Done();this.Text._Done();this.AfC._Done();C.BS._Done.call(
this);},_ReInit:function(){C.BS._ReInit.call(this);this.Ag3._ReInit();this.Text.
_ReInit();this.AfC._ReInit();this.Text.S(A.aaL(A.fl.Kw));this.Text.AZ(A.aaL(A.fl.
HM));},_Mark:function(D){var B;C.BS._Mark.call(this,D);if((B=this.Ag3)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfC
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderDevice"};C.APG={
_Init:function(aArg){C.Kx._Init.call(this,aArg);this.__proto__=C.APG;this.Text.R(
A.aaR(A.acf.Device));},_ReInit:function(){C.Kx._ReInit.call(this);this.Text.R(A.
aaR(A.acf.Device));},_className:"Application::HeaderDeviceMenu"};C.API={_Init:function(
aArg){C.Kx._Init.call(this,aArg);this.__proto__=C.API;this.Iw(this.AfC,-2);this.
AfC.Ax(A.aaL(A.ach.Ahi));},_className:"Application::HeaderDeviceTemperature"};C.
YE={Aj:function(Ae){C.Am3.Aj.call(this,Ae);this.T(A.aaR(A.acf.Bra)+A.aaR(A.acf.Colon
));},Ci:function(Ad){var B;if(!this.AY)return;this.AlS=0;this.At5=0;this.XZ=0;if(
!!this.AY){var O;for(O=0;O<this.AY.B8();O++){this.AlS+=this.AY.CH(O,1);this.At5+=
this.AY.CH(O,2);}if(this.AlS>0)this.XZ=(this.At5/this.AlS)*100;this.An();}},_Init:
function(aArg){C.Am3._Init.call(this,aArg);this.__proto__=C.YE;this.AP.Y(false);
this.A$.Y(false);this.Ec.Y(false);this.V.S(A.aaL(A.fl.Kw));this.V.AZ(A.aaL(A.fl.
HM));},_ReInit:function(){C.Am3._ReInit.call(this);this.V.S(A.aaL(A.fl.Kw));this.
V.AZ(A.aaL(A.fl.HM));},_className:"Application::EvaluationLossesSumItem"};C.A7w={
Ai:null,A4:0,_Init:function(aArg){this.__proto__=C.A7w;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::FloatRecord"
};C.A7x={K_:null,M$:null,A0:0,Yx:function(){this.K_=null;this.M$=null;this.A0=0;
},OJ:function(A8){var Hj;Hj=A._NewObject(C.A7w,0);Hj.A4=A8;if(!this.K_){this.K_=
Hj;this.M$=Hj;this.A0=1;}else{this.M$.Ai=Hj;this.M$=Hj;this.A0=this.A0+1;}},Ana:
function(){var B;var R3=0;var Ox=this.K_;while(!!Ox){R3+=Ox.A4;Ox=Ox.Ai;}return R3;
},AjZ:function(){if(!this.A0)return 0;return this.Ana()/this.A0;},Ard:function(){
var B;if(!this.A0)return 0;var A2m=this.AjZ();var Adv=0;var Ox=this.K_;while(!!Ox
){Adv+=Math.pow(Ox.A4-A2m,2);Ox=Ox.Ai;}Adv/=this.A0;Adv=Math.sqrt(Adv);return Adv;
},_Init:function(aArg){this.__proto__=C.A7x;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.K_)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.M$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::FloatRecordList"};C.AgO={Background:null,V:null,K3:0,UK:5,Hn:false
,Aj:function(Ae){C.Hk.Aj.call(this,Ae);if(this.Hn)this.Background.L(A.jb.Bm);else
this.Background.L(A.jb.CM);},T:function(E){C.Hk.T.call(this,E);this.V.R(E);},Bi:
function(E){if(this.Hn===E)return;this.Hn=E;this.An();},KE:function(E){if(this.UK===
E)return;this.UK=E;this.V.H([].concat(E,this.V.M.slice(1,4)));},_Init:function(aArg
){C.Hk._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.CG.
_Init.call(this.V={I:this},0);this.__proto__=C.AgO;this.H(BC);this.Background.A1(
0x3F);this.Background.H(BC);this.V.A1(0x3F);this.V.H(AI0);this.V.A6(0x11);this.V.
L(A.jb.Text);this.K3=A.jb.Text;this.J(this.Background,0);this.J(this.V,0);this.V.
S(A.aaL(A.fl.Kw));this.V.AZ(A.aaL(A.fl.HM));this.V.Co(A.aaL(A.fl.Bh));},_Done:function(
){this.__proto__=C.Hk;this.Background._Done();this.V._Done();C.Hk._Done.call(this
);},_ReInit:function(){C.Hk._ReInit.call(this);this.Background._ReInit();this.V.
_ReInit();this.V.S(A.aaL(A.fl.Kw));this.V.AZ(A.aaL(A.fl.HM));this.V.Co(A.aaL(A.fl.
Bh));},_Mark:function(D){var B;C.Hk._Mark.call(this,D);if((B=this.Background)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalHeadingItem"};C.AOC={WU:function(G){this.AgM();this.Ja(A.aaR(
A.acf.AV8),[this,this.AUu],5);this.Ja(A.aaR(A.acf.AV6),[this,this.AUt],7);this.Ja(
A.aaR(A.acf.Calving),[this,this.Bm6],11);this.Ja(A.aaR(A.acf.Aoc),[this,this.Axe
],2);this.Ja(A.aaR(A.acf.Ad_),[this,this.AFn],1);this.Ja(A.aaR(A.acf.AuY),[this,
this.AFh],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NW(A.aaR(A.acf.ArI
)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).Dq(6);},DG:function(G){}
,AbM:function(){return C.ANI;},AbN:function(){return C.AQa;},Rn:function(G){A._GetAutoObject(
A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).ADr());},HT:function(G){
var F;C.GM.HT.call(this,G);if(this.Aks()===false){this.N.Cu(A._GetAutoObject(A.Device.
Converter).AjC((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.Aaz];this.N.E8(
A.jV);}this.N.O5(false);this.N.O6(false);},Agy:function(){A._GetAutoObject(C.A7).
Cc(62);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AOC;var
B;this.Du(C.APJ);this.Dm(A.aaR(A.acf.ASO));this.Aw$([B=A._GetAutoObject(A.Device.
Device),B.A9B,B.Bcb]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(
A.acf.ASO));},_className:"Application::DryCowListScreen"};C.AOB={_Init:function(
aArg){C.Jc._Init.call(this,aArg);this.__proto__=C.AOB;this.JY.Aq(false);this.JY.
Af(false);this.JY.Y(false);this.Ip.Aq(false);this.Ip.Af(false);this.Ip.Y(false);
},_className:"Application::DryCowListFilterScreen"};C.APJ={DY:function(G){C.Ky.DY.
call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aed(9));},_Init:function(
aArg){C.Ky._Init.call(this,aArg);this.__proto__=C.APJ;},_className:"Application::HeaderDryCowListFilter"
};C.AbJ={Filter:null,Mb:null,AHs:A.jV,Eg:0,AGz:1,Operator:1,Bl:function(aSize){C.
AcH.Bl.call(this,aSize);this.V.H([15,0,this.AX.M[0]-15,aSize[1]]);},Aj:function(
Ae){C.AcH.Aj.call(this,Ae);this.Mb.L(this.V.AR);},Bk:function(E){if(A.aaZ(this.Filter
,E))return;if(!!this.Filter)A.z$([this,this.Mr],this.Filter,0);this.Filter=E;if(
!!E)A.zX([this,this.Mr],E,0);A.pe([this,this.Mr],this);},Mr:function(G){var F;if(
!!this.Filter&&!!(F=this.Filter,F[1].call(F[0])))this.TH((F=this.Filter,F[1].call(
F[0])).DN(this.Eg,this.Operator));else this.TH(null);},MP:function(E){if(this.Eg===
E)return;this.Eg=E;A.pe([this,this.Mr],this);},TH:function(AI){if(!!AI){var A20;
if(this.AGz!==1)A20=this.AGz;else A20=AI.Operator;this.T((this.AHs+CK)+A._GetAutoObject(
A.Device.Converter).A7s(A20));this.ZN(false);}else{this.T(this.AHs);this.ZN(true
);}},Of:function(E){if(this.Operator===E)return;this.Operator=E;A.pe([this,this.
Mr],this);},AGk:function(E){if(this.AHs===E)return;this.AHs=E;A.pe([this,this.Mr
],this);},A$j:function(E){if(this.AGz===E)return;this.AGz=E;A.pe([this,this.Mr],
this);},_Init:function(aArg){C.AcH._Init.call(this,aArg);C.Mb._Init.call(this.Mb={
I:this},0);this.__proto__=C.AbJ;this.H(Atp);this.AX.H(Btb);this.Mb.H(A0Z);this.Iw(
this.V,-1);this.J(this.Mb,0);},_Done:function(){this.__proto__=C.AcH;this.Mb._Done(
);C.AcH._Done.call(this);},_ReInit:function(){C.AcH._ReInit.call(this);this.Mb._ReInit(
);},_Mark:function(D){var B;C.AcH._Mark.call(this,D);if((B=this.Filter)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Mb)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::FilterItemNumeric"};C.AjU={Mb:null,Aj:function(Ae){C.PE.
Aj.call(this,Ae);this.Mb.L(this.V.AR);},TH:function(AI){if(!!AI){this.H$.Cx(1);this.
ZN(true);this.Mb.A_$(false);}else{this.H$.Cx(0);this.ZN(false);this.Mb.A_$(true);
}},_Init:function(aArg){C.PE._Init.call(this,aArg);C.Mb._Init.call(this.Mb={I:this
},0);this.__proto__=C.AjU;this.Jm=20;this.Mb.H(A0Z);this.J(this.Mb,0);},_Done:function(
){this.__proto__=C.PE;this.Mb._Done();C.PE._Done.call(this);},_ReInit:function(){
C.PE._ReInit.call(this);this.Mb._ReInit();},_Mark:function(D){var B;C.PE._Mark.call(
this,D);if((B=this.Mb)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ExistsFilterItem"
};C.ACt={Q:null,CS:function(){this.T(A._GetAutoObject(A.Device.Helper).Am$(this.
TableId,this.Eg));},TH:function(AI){var F;if(!!this.Q&&(F=this.Q,F[1].call(F[0])
))this.H$.Cx(1);else this.H$.Cx(0);},Hh:function(G){A.pe([this,this.Mr],this);},
Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hh],this.Q,
0);this.Q=E;if(!!E)A.zX([this,this.Hh],E,0);if(!!E)A.pe([this,this.Hh],this);},_Init:
function(aArg){C.PE._Init.call(this,aArg);this.__proto__=C.ACt;},_ReInit:function(
){C.PE._ReInit.call(this);this.CS();},_Mark:function(D){var B;C.PE._Mark.call(this
,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::BoolOutletFilterItem"
};C.AQa={Y9:null,Ji:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text.
_Init.call(this.Y9={I:this},0);A.acg.Text._Init.call(this.Ji={I:this},0);this.__proto__=
C.AQa;this.A_X(1);this.Y9.H(Btc);this.Y9.LB(true);this.Y9.R(A.aaR(A.acf.AEA));this.
Y9.L(A.jb.Text);this.Ji.H(RC);this.Ji.R(((A.aaR(A.acf.R6)+Bbw)+A.aaR(A.acf.Bbd))+
Po);this.Ji.L(A.jb.Text);this.J(this.Y9,0);this.J(this.Ji,0);this.Y9.S(A.aaL(A.fl.
Ak));this.Ji.S(A.aaL(A.fl.Bh));},_Done:function(){this.__proto__=C.Df;this.Y9._Done(
);this.Ji._Done();C.Df._Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this
);this.Y9._ReInit();this.Ji._ReInit();this.Y9.R(A.aaR(A.acf.AEA));this.Ji.R(((A.
aaR(A.acf.R6)+Bbw)+A.aaR(A.acf.Bbd))+Po);this.Y9.S(A.aaL(A.fl.Ak));this.Ji.S(A.aaL(
A.fl.Bh));},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.Y9)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ji)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdDryCow"};C.ANI={Mz:null,K1:null,Ad9:null,AP:null,A$:null
,XF:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.
H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0)
);this.Mz.H(this.V.M);this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.K1.
H([this.V.M[2],0,((aSize[0]*58)/100)|0,aSize[1]]);this.A$.H([this.K1.M[2]-1,0,this.
K1.M[2]+1,aSize[1]]);this.Ad9.H([this.K1.M[2],0,aSize[0],aSize[1]]);},Aj:function(
Ae){C.Ba.Aj.call(this,Ae);this.K1.L(this.V.AR);this.Ad9.L(this.V.AR);if(!!this.XF&&(
this.XF!==5)){this.Mz.L(A._GetAutoObject(A.acj.Assessment).QH(this.XF));this.V.L(
A._GetAutoObject(A.acj.Assessment).XO(this.XF));}else this.Mz.L(this.Background.
AR);},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Mv=this.AY.
CH(Ad,1);var A3x=this.AY.CH(Ad,29);var Ps=this.AY.Hx(Ad,4);var L5=this.AY.Je(Ad,
13);var AlV=this.AY.Je(Ad,17);var Al4=this.AY.H7(Ad,11);this.XF=A._GetAutoObject(
A.Device.Helper).AMT(L5,Al4,AlV);this.T(Mv.toFixed());this.K1.R(A3x.toFixed());this.
Ad9.R(A._GetAutoObject(A.acj.KX).ADn(Ps,A._GetAutoObject(A.Device.Helper).Dt(),Btd
));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.Mz={I:this},0);A.acg.Text._Init.call(this.K1={I:this},0);A.acg.Text._Init.call(
this.Ad9={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(
this.A$={I:this},0);this.__proto__=C.ANI;this.Mz.H(Atv);this.AP.L(A.jb.Bc);this.
A$.L(A.jb.Bc);this.J(this.Mz,-1);this.J(this.K1,0);this.J(this.Ad9,0);this.J(this.
AP,0);this.J(this.A$,0);this.K1.S(A.aaL(A.fl.Ag));this.Ad9.S(A.aaL(A.fl.Ag));this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.Mz._Done();this.K1._Done(
);this.Ad9._Done();this.AP._Done();this.A$._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.Mz._ReInit();this.K1._ReInit();this.Ad9.
_ReInit();this.AP._ReInit();this.A$._ReInit();this.K1.S(A.aaL(A.fl.Ag));this.Ad9.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.Mz
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K1)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ad9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListDryCowItem"
};C.Sa={AKp:0,BeV:false,Aj:function(Ae){C.FC.Aj.call(this,Ae);if(this.BeV){this.
T(A.aaR(A.acf.AOz));this.KG(A.jV);}else{this.T(A.aaR(A.acf.Bk3));if(this.AKp>0)this.
KG(this.AKp.toFixed());else this.KG(Xw);}},Ci:function(G){C.FC.Ci.call(this,G);this.
BeV=A._GetAutoObject(A.Device.Helper).W.IsDry;var AlQ=A._GetAutoObject(A.Device.
Helper).W.DateOfLastCalving;if(AlQ>0)this.AKp=A._GetAutoObject(A.Device.Helper).
Mn(AlQ,A._GetAutoObject(A.Device.Helper).Dt());else this.AKp=0;this.An();},_Init:
function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Sa;},_className:"Application::AnimalInfoItemLactationPhase"
};C.AMY={AL4:A.jV,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.R6));
this.KG(this.AL4);},Ci:function(G){C.FC.Ci.call(this,G);var Ps=A._GetAutoObject(
A.Device.Helper).W.DateOfBirth;this.AL4=A._GetAutoObject(A.acj.KX).ADn(Ps,A._GetAutoObject(
A.Device.Helper).Dt(),((((Bte+A.aaR(A.acf.Bib))+Btf)+A.aaR(A.acf.Bia))+Btg)+A.aaR(
A.acf.AMw));this.An();},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=
C.AMY;this.AL4=A.aaR(A.acf.Unknown);},_ReInit:function(){C.FC._ReInit.call(this);
this.AL4=A.aaR(A.acf.Unknown);},_className:"Application::AnimalInfoItemAgeAdults"
};C.AOu={Uu:null,WG:null,WJ:null,WK:null,SR:null,Init:function(aArg){this.Bb(this.
Uu);A.pe([this,this.M2],this);},AdK:function(G){A._GetAutoObject(A.Device.Device
).Dq(1);},_Init:function(aArg){C.En._Init.call(this,aArg);C.Nw._Init.call(this.Uu={
I:this},0);C.Nw._Init.call(this.WG={I:this},0);C.Nw._Init.call(this.WJ={I:this},
0);C.Aca._Init.call(this.WK={I:this},0);C.Ur._Init.call(this.SR={I:this},0);this.
__proto__=C.AOu;var B;this.Du(C.APG);this.Uu.H(IA);this.Uu.Af(true);this.Uu.T(A.
aaR(A.acf.ACZ));this.Uu.Bi(false);this.Uu.Ny(83);this.WG.H(Qt);this.WG.Af(true);
this.WG.T(A.aaR(A.acf.Info));this.WG.Bi(true);this.WG.Ny(82);this.WJ.H(Aaw);this.
WJ.Af(true);this.WJ.T(A.aaR(A.acf.AG3));this.WJ.Bi(false);this.WJ.Ny(64);this.WK.
H(Alt);this.WK.Af(true);this.WK.T(A.aaR(A.acf.TempMeasurement));this.WK.Bi(true);
this.WK.Ny(60);this.SR.H(AoC);this.SR.Af(true);this.SR.T(A.aaR(A.acf.ADi));this.
SR.Bi(false);this.J(this.Uu,-1);this.J(this.WG,-1);this.J(this.WJ,-1);this.J(this.
WK,-1);this.J(this.SR,-1);this.N.Cf=[this,this.AdK];this.N.Cu(A.aaL(A.ach.AD$));
this.Uu.AQ=[B=this.Uu,B.NC];this.WG.AQ=[B=this.WG,B.NC];this.WJ.AQ=[B=this.WJ,B.
NC];this.WK.AQ=[B=this.WK,B.NC];this.SR.AQ=null;this.SR.Aci([B=this.SR,B.Alx]);this.
SR.FU([this,this.D2,this.Gv]);this.SR.ATJ([B=A._GetAutoObject(A.Device.Device),B.
ArS,B.AtF]);this.Init(aArg);},_Done:function(){this.__proto__=C.En;this.Uu._Done(
);this.WG._Done();this.WJ._Done();this.WK._Done();this.SR._Done();C.En._Done.call(
this);},_ReInit:function(){C.En._ReInit.call(this);this.Uu._ReInit();this.WG._ReInit(
);this.WJ._ReInit();this.WK._ReInit();this.SR._ReInit();this.Uu.T(A.aaR(A.acf.ACZ
));this.WG.T(A.aaR(A.acf.Info));this.WJ.T(A.aaR(A.acf.AG3));this.WK.T(A.aaR(A.acf.
TempMeasurement));this.SR.T(A.aaR(A.acf.ADi));},_Mark:function(D){var B;C.En._Mark.
call(this,D);if((B=this.Uu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WG)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.WJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WK
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SR)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::DeviceMainScreen"};C.AOv={Us:null,Ab_:null,WH:null,Init:function(aArg
){this.Bb(this.Us);},BAo:function(G){var As=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!!As&&(As.PopupState===7))A._GetAutoObject(A.Device.Device).UpdateFirmware(
);},BlG:function(G){if(A._GetAutoObject(A.Device.Device).Abm<=20)A._GetAutoObject(
A.Device.Device).AW(76,true,Bth,0,null);else A._GetAutoObject(A.Device.Device).AW(
39,true,A.jV,0,[this,this.BAo]);},_Init:function(aArg){C.En._Init.call(this,aArg
);C.Nw._Init.call(this.Us={I:this},0);C.Cn._Init.call(this.Ab_={I:this},0);C.Aca.
_Init.call(this.WH={I:this},0);this.__proto__=C.AOv;var B;this.Du(C.APH);this.Us.
H(IA);this.Us.Af(true);this.Us.T(A.aaR(A.acf.A6C));this.Us.Bi(false);this.Us.Ny(
65);this.Ab_.H(Qt);this.Ab_.Af(true);this.Ab_.T(A.aaR(A.acf.A7u));this.Ab_.Bi(true
);this.WH.H(Aaw);this.WH.Af(true);this.WH.T(A.aaR(A.acf.RangeTest));this.WH.Bi(false
);this.WH.Ny(15);this.J(this.Us,-1);this.J(this.Ab_,-1);this.J(this.WH,-1);this.
Us.AQ=[B=this.Us,B.NC];this.Ab_.AQ=[this,this.BlG];this.WH.AQ=[B=this.WH,B.NC];this.
Init(aArg);},_Done:function(){this.__proto__=C.En;this.Us._Done();this.Ab_._Done(
);this.WH._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this
);this.Us._ReInit();this.Ab_._ReInit();this.WH._ReInit();this.Us.T(A.aaR(A.acf.A6C
));this.Ab_.T(A.aaR(A.acf.A7u));this.WH.T(A.aaR(A.acf.RangeTest));},_Mark:function(
D){var B;C.En._Mark.call(this,D);if((B=this.Us)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ab_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WH)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceServiceScreen"};C.APH={_Init:function(aArg){
C.Kx._Init.call(this,aArg);this.__proto__=C.APH;this.Text.R(A.aaR(A.acf.AG3));},
_ReInit:function(){C.Kx._ReInit.call(this);this.Text.R(A.aaR(A.acf.AG3));},_className:
"Application::HeaderDeviceServiceMenu"};C.Nw={Nq:null,Aj:function(Ae){C.Aca.Aj.call(
this,Ae);this.Nq.L(this.V.AR);},_Init:function(aArg){C.Aca._Init.call(this,aArg);
A.acg.Ap._Init.call(this.Nq={I:this},0);this.__proto__=C.Nw;this.Nq.A1(0x38);this.
Nq.H(Bti);this.J(this.Nq,0);this.V.Co(A.aaL(A.fl.Bh));this.Nq.Ax(A.aaL(A.ach.AjE
));},_Done:function(){this.__proto__=C.Aca;this.Nq._Done();C.Aca._Done.call(this
);},_ReInit:function(){C.Aca._ReInit.call(this);this.Nq._ReInit();this.V.Co(A.aaL(
A.fl.Bh));},_Mark:function(D){var B;C.Aca._Mark.call(this,D);if((B=this.Nq)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemSubMenu"};C.AOq={Ahq:
null,Ahw:null,Ahy:null,Ahu:null,Aki:null,Aht:null,Ahs:null,Ahr:null,Akg:null,Ahp:
null,Akh:null,Ahx:null,Akj:null,Ahv:null,Akk:null,Init:function(aArg){this.Bb(this.
Ahq);},_Init:function(aArg){C.En._Init.call(this,aArg);C.P7._Init.call(this.Ahq={
I:this},0);C.P7._Init.call(this.Ahw={I:this},0);C.P7._Init.call(this.Ahy={I:this
},0);C.P7._Init.call(this.Ahu={I:this},0);C.P7._Init.call(this.Aki={I:this},0);C.
P7._Init.call(this.Aht={I:this},0);C.P7._Init.call(this.Ahs={I:this},0);C.P7._Init.
call(this.Ahr={I:this},0);C.P7._Init.call(this.Akg={I:this},0);C.P7._Init.call(this.
Ahp={I:this},0);C.P7._Init.call(this.Akh={I:this},0);C.P7._Init.call(this.Ahx={I:
this},0);C.P7._Init.call(this.Akj={I:this},0);C.P7._Init.call(this.Ahv={I:this},
0);C.P7._Init.call(this.Akk={I:this},0);this.__proto__=C.AOq;this.Du(C.APC);this.
Ahq.H(AtB);this.Ahq.Af(true);this.Ahq.SZ(1);this.Ahw.H(A0W);this.Ahw.Af(true);this.
Ahw.Bi(true);this.Ahw.SZ(2);this.Ahy.H(Atx);this.Ahy.Af(true);this.Ahy.Bi(false);
this.Ahy.SZ(3);this.Ahu.H(Aty);this.Ahu.Af(true);this.Ahu.Bi(true);this.Ahu.SZ(4
);this.Aki.H(AyL);this.Aki.Af(true);this.Aki.SZ(5);this.Aht.H(Btj);this.Aht.Af(true
);this.Aht.Bi(true);this.Aht.SZ(6);this.Ahs.H(Atz);this.Ahs.Af(true);this.Ahs.Bi(
false);this.Ahs.SZ(7);this.Ahr.H(AyU);this.Ahr.Af(true);this.Ahr.Bi(true);this.Ahr.
SZ(8);this.Akg.H(A0X);this.Akg.Af(true);this.Akg.SZ(9);this.Ahp.H(AoL);this.Ahp.
Af(true);this.Ahp.Bi(true);this.Ahp.SZ(10);this.Akh.H(Btk);this.Akh.Af(true);this.
Akh.SZ(11);this.Ahx.H(Btl);this.Ahx.Af(true);this.Ahx.Bi(true);this.Ahx.SZ(12);this.
Akj.H(Btm);this.Akj.Af(true);this.Akj.SZ(13);this.Ahv.H(Btn);this.Ahv.Af(true);this.
Ahv.Bi(true);this.Ahv.SZ(14);this.Akk.H(Bto);this.Akk.Af(true);this.Akk.SZ(15);this.
J(this.Ahq,-1);this.J(this.Ahw,-1);this.J(this.Ahy,-1);this.J(this.Ahu,-1);this.
J(this.Aki,-1);this.J(this.Aht,-1);this.J(this.Ahs,-1);this.J(this.Ahr,-1);this.
J(this.Akg,-1);this.J(this.Ahp,-1);this.J(this.Akh,-1);this.J(this.Ahx,-1);this.
J(this.Akj,-1);this.J(this.Ahv,-1);this.J(this.Akk,-1);this.Init(aArg);},_Done:function(
){this.__proto__=C.En;this.Ahq._Done();this.Ahw._Done();this.Ahy._Done();this.Ahu.
_Done();this.Aki._Done();this.Aht._Done();this.Ahs._Done();this.Ahr._Done();this.
Akg._Done();this.Ahp._Done();this.Akh._Done();this.Ahx._Done();this.Akj._Done();
this.Ahv._Done();this.Akk._Done();C.En._Done.call(this);},_ReInit:function(){C.En.
_ReInit.call(this);this.Ahq._ReInit();this.Ahw._ReInit();this.Ahy._ReInit();this.
Ahu._ReInit();this.Aki._ReInit();this.Aht._ReInit();this.Ahs._ReInit();this.Ahr.
_ReInit();this.Akg._ReInit();this.Ahp._ReInit();this.Akh._ReInit();this.Ahx._ReInit(
);this.Akj._ReInit();this.Ahv._ReInit();this.Akk._ReInit();},_Mark:function(D){var
B;C.En._Mark.call(this,D);if((B=this.Ahq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ahw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahy)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ahu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aki)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Aht)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahs)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ahr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Akg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahp)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Akh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahx)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Akj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahv)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Akk)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::DeviceCheckScreen"};C.APC={_Init:function(aArg){C.Kx._Init.call(this
,aArg);this.__proto__=C.APC;this.Text.R(A.aaR(A.acf.A64));},_ReInit:function(){C.
Kx._ReInit.call(this);this.Text.R(A.aaR(A.acf.A64));},_className:"Application::HeaderDeviceCheck"
};C.P7={DeviceComponentToString:null,Ks:null,Avk:0,Bdr:false,CS:function(){this.
V.R(this.DeviceComponentToString.BT(this.Avk));},Bl:function(aSize){var B;C.Cn.Bl.
call(this,aSize);this.Ks.H(A.abM(this.Ks.M,aSize[0]-((B=this.Ks.M)[2]-B[0])));this.
V.H(A.abN(this.V.M,this.Ks.M[0]));},Aj:function(Ae){C.Cn.Aj.call(this,Ae);this.Ks.
AFr(this.V.AR);if(this.Bdr)this.Ks.Aw3(A.jb.E5);else this.Ks.Aw3(A.jb.Gn);},SZ:function(
E){if(this.Avk===E)return;this.Avk=E;this.T(this.DeviceComponentToString.BT(E));
this.DY(this);},DY:function(G){this.Bdr=A._GetAutoObject(A.Device.Device).AKe(this.
Avk);this.An();},_Init:function(aArg){C.Cn._Init.call(this,aArg);A.Device.DeviceComponentToString.
_Init.call(this.DeviceComponentToString={I:this},0);C.Ks._Init.call(this.Ks={I:this
},0);this.__proto__=C.P7;this.V.H(Btp);this.V.A6(0x11);this.Ks.H(Btq);this.J(this.
Ks,0);},_Done:function(){this.__proto__=C.Cn;this.DeviceComponentToString._Done(
);this.Ks._Done();C.Cn._Done.call(this);},_ReInit:function(){C.Cn._ReInit.call(this
);this.DeviceComponentToString._ReInit();this.Ks._ReInit();this.CS();},_Mark:function(
D){var B;C.Cn._Mark.call(this,D);if((B=this.DeviceComponentToString)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Ks)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemCheckComponent"
};C.Sx={Ay:null,DZ:null,Z:null,Init:function(aArg){A.pe([this,this.AA8],this);},
Bb:function(E){C.AB.Bb.call(this,E);this.ALZ(this);this.DL(this);},CC:function(G
){A.pe([this,this.M2],this);},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1))[
3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},AA8:function(
G){var Be=A._GetAutoObject(A.Device.Helper).A7I();A._GetAutoObject(A.Device.Device
).Am.Bk(Be);A.pe([this,this.M2],this);},Ey:function(G){A._GetAutoObject(C.A7).FD(
);},A4x:function(G){A._GetAutoObject(C.A7).Cc(84);},DL:function(G){this.N.C5(A.aaL(
A.ach.E6));this.N.CE=[this,this.Ey];this.N.Cu(A.aaL(A.ach.AD_));if(!A._GetAutoObject(
A.Device.Device).Am.Filter||A._GetAutoObject(A.Device.Helper).Ary(A._GetAutoObject(
A.Device.Device).Am.Filter)){this.N.Cf=null;this.N.IX.C0(100);}else{this.N.Cf=[this
,this.AA8];this.N.IX.C0(255);}this.N.C6(A.aaL(A.ach.AeS));this.N.Ce=[this,this.A4x
];},M2:function(s){this.DL(s);},ALZ:function(G){A.ab5("%s",Btr);},BHZ:function(s
){this.ALZ(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);C.Ay._Init.call(
this.Ay={I:this},0);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(
this.Z={I:this},0);this.__proto__=C.Sx;this.N.Aq(false);this.N.Y(true);this.Du(C.
AbO);this.Ay.H(Iz);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(LK
);this.Z.J5(9);this.J(this.Ay,0);this.J(this.DZ,0);this.J(this.Z,0);this.Z.Eq=[this
,this.Fo];this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.Ay._Done();
this.DZ._Done();this.Z._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.Ay._ReInit();this.DZ._ReInit();this.Z._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::EvaluationMenuScreen"};C.AOQ={Yv:null,Yu:null,Yh:null
,TZ:null,DL:function(G){C.Sx.DL.call(this,G);if(this.AV===this.TZ){this.N.Cu(null
);this.N.Cf=null;this.N.C6(null);this.N.Ce=null;}},ALZ:function(G){if(this.AV===
this.TZ)this.Du(C.APN);else this.Du(C.AbO);},BAK:function(){switch(A._GetAutoObject(
A.Device.Device).TemperatureUnit){case 0:return A.aaL(A.ach.AQR);case 1:return A.
aaL(A.ach.AQS);default:A.ab5("%s%s",Bts,A._GetAutoObject(A.Device.Device).TemperatureUnit.
toFixed());}return null;},BAL:function(){switch(A._GetAutoObject(A.Device.Device
).MassUnit){case 0:return A.aaL(A.ach.AQT);case 1:return A.aaL(A.ach.AQU);default:
A.ab5("%s%s",AJf,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return null;
},Il:function(G){var Cz=(C.Fs.isPrototypeOf(G)?G:null);if(!Cz)return;if(Cz===this.
Yv)A._GetAutoObject(C.A7).Cc(66);else if(Cz===this.Yu)A._GetAutoObject(C.A7).Cc(
56);else if(Cz===this.Yh)A._GetAutoObject(C.A7).Cc(58);else if(Cz===this.TZ)A._GetAutoObject(
C.A7).Cc(59);},_Init:function(aArg){C.Sx._Init.call(this,aArg);C.Fs._Init.call(this.
Yv={I:this},0);C.Fs._Init.call(this.Yu={I:this},0);C.Fs._Init.call(this.Yh={I:this
},0);C.Fs._Init.call(this.TZ={I:this},0);this.__proto__=C.AOQ;this.Yv.H(Qp);this.
Yv.Af(true);this.Yv.T(A.aaR(A.acf.AfM));this.Yu.H(Kb);this.Yu.Af(true);this.Yu.T(
A.aaR(A.acf.Temperature));this.Yh.H(Btt);this.Yh.Af(true);this.Yh.T(A.aaR(A.acf.
Rating));this.TZ.H(Btu);this.TZ.Af(true);this.TZ.T(A.aaR(A.acf.A8O));this.J(this.
Yv,0);this.J(this.Yu,0);this.J(this.Yh,0);this.J(this.TZ,0);this.Yv.AQ=[this,this.
Il];this.Yv.DD(this.BAL());this.Yu.AQ=[this,this.Il];this.Yu.DD(this.BAK());this.
Yh.AQ=[this,this.Il];this.Yh.DD(A.aaL(A.ach.AQP));this.TZ.AQ=[this,this.Il];this.
TZ.DD(A.aaL(A.ach.AQQ));},_Done:function(){this.__proto__=C.Sx;this.Yv._Done();this.
Yu._Done();this.Yh._Done();this.TZ._Done();C.Sx._Done.call(this);},_ReInit:function(
){C.Sx._ReInit.call(this);this.Yv._ReInit();this.Yu._ReInit();this.Yh._ReInit();
this.TZ._ReInit();this.Yv.T(A.aaR(A.acf.AfM));this.Yu.T(A.aaR(A.acf.Temperature)
);this.Yh.T(A.aaR(A.acf.Rating));this.TZ.T(A.aaR(A.acf.A8O));},_Mark:function(D){
var B;C.Sx._Mark.call(this,D);if((B=this.Yv)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Yu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yh)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.TZ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationMenuMainScreen"
};C.AOR={V4:null,Yj:null,Yw:null,ALZ:function(G){this.Du(C.AvQ);},BAQ:function(){
switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.ARD
);case 1:return A.aaL(A.ach.ARE);default:A.ab5("%s%s",AJf,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},Il:function(G){var Cz=(C.Fs.isPrototypeOf(
G)?G:null);if(!Cz)return;if(Cz===this.V4)A._GetAutoObject(C.A7).Cc(68);else if(Cz===
this.Yw)A._GetAutoObject(C.A7).Cc(57);else if(Cz===this.Yj)A._GetAutoObject(C.A7
).Cc(67);},BAP:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case
0:return A.aaL(A.ach.AQC);case 1:return A.aaL(A.ach.AQD);default:A.ab5("%s%s",AJf
,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return null;},BAR:function(
){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.ARF
);case 1:return A.aaL(A.ach.ARG);default:A.ab5("%s%s",AJf,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},_Init:function(aArg){C.Sx._Init.call(
this,aArg);C.Fs._Init.call(this.V4={I:this},0);C.Fs._Init.call(this.Yj={I:this},
0);C.Fs._Init.call(this.Yw={I:this},0);this.__proto__=C.AOR;this.V4.H(Qp);this.V4.
Af(true);this.V4.T(A.aaR(A.acf.Ba7));this.Yj.H(A00);this.Yj.Af(true);this.Yj.T(A.
aaR(A.acf.A6q));this.Yw.H(Oq);this.Yw.Af(true);this.Yw.T(A.aaR(A.acf.Ba_));this.
J(this.V4,0);this.J(this.Yj,0);this.J(this.Yw,0);this.V4.AQ=[this,this.Il];this.
V4.DD(this.BAQ());this.V4.Acm(A.aaL(A.ach.N_));this.Yj.AQ=[this,this.Il];this.Yj.
DD(this.BAP());this.Yw.AQ=[this,this.Il];this.Yw.DD(this.BAR());},_Done:function(
){this.__proto__=C.Sx;this.V4._Done();this.Yj._Done();this.Yw._Done();C.Sx._Done.
call(this);},_ReInit:function(){C.Sx._ReInit.call(this);this.V4._ReInit();this.Yj.
_ReInit();this.Yw._ReInit();this.V4.T(A.aaR(A.acf.Ba7));this.Yj.T(A.aaR(A.acf.A6q
));this.Yw.T(A.aaR(A.acf.Ba_));},_Mark:function(D){var B;C.Sx._Mark.call(this,D);
if((B=this.V4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yj)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Yw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationMenuWeightsScreen"
};C.AOU={BeY:function(){return(A._GetAutoObject(A.Device.Helper).W.LastBodyWeight>
0)&&(A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing>A._GetAutoObject(
A.Device.Helper).Z7(0));},_Init:function(aArg){C.Aq3._Init.call(this,aArg);this.
__proto__=C.AOU;this.Afn(A.aaR(A.acf.A89));},_ReInit:function(){C.Aq3._ReInit.call(
this);this.Afn(A.aaR(A.acf.A89));},_className:"Application::EvaluationWeightsRecentScreen"
};C.AON={Aiu:null,AbR:null,U1:null,Abg:null,PD:null,AjA:null,AgQ:null,AjB:null,AgR:
null,Ay:null,Aa9:null,Ads:0,ApK:0,DG:function(G){switch(this.Cs.CR){case 4:{if(this.
Jd.Ft())return;var QQ=this.Z.Bs[1]+80;this.Z.Gi([this.Z.Bs[0],QQ]);this.Z.VP(null
,null);}break;case 5:{if(this.Jd.Ft())return;var QQ=this.Z.Bs[1]-80;this.Z.Gi([this.
Z.Bs[0],QQ]);this.Z.VP(null,null);}break;default:C.FE.DG.call(this,G);}},Aqj:function(
Mf,Add){if(!Mf)return;var FB=A._NewObject(A.Device.Filter,0);var HZ=A._NewObject(
A.Device.Int32FilterCriterion,0);HZ.Initialize(1,0,Add,true);FB.CX(HZ);var Ado=A.
_NewObject(A.Device.Int32FilterCriterion,0);Ado.Initialize(8,2,0,true);FB.CX(Ado
);Mf.Bk(FB);},AiI:function(G){if(A._GetAutoObject(A.Device.Helper).W.Arz()){this.
Aiu.OJ(A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight);var AzG=this.BAI(A._GetAutoObject(
A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(A.Device.Device).MassUnit);this.
Aa9.Set(AzG,this.Aa9.Get(AzG)+1);if(A._GetAutoObject(A.Device.Helper).W.AnimalType===
1){this.Ads++;this.ApK=A._GetAutoObject(A.Device.Helper).W.VisualId;}}C.FE.AiI.call(
this,G);},AaI:function(G){if(this.Ads>1)A._GetAutoObject(A.Device.Device).AW(56,
true,this.Ads.toFixed(),0,null);if(this.Ads===1)A._GetAutoObject(A.Device.Device
).AW(53,true,this.ApK.toFixed(),0,null);if(this.Aiu.A0>0)this.U1.T(((((((A._GetAutoObject(
A.Device.Converter).Ayo(this.Aiu.AjZ()|0,1)+Ay2)+A._GetAutoObject(A.Device.Converter
).Ayo(this.Aiu.Ard()|0,1))+CK)+A._GetAutoObject(A.acj.DV).Agj())+Ay3)+this.Aiu.A0.
toFixed())+Po);else this.U1.T(A.aaR(A.acf.Unknown));var R3=this.Aa9.Ana();var O;
for(O=0;O<this.Aa9.MV;O++){var Bd=this.BA6(O);if(!!Bd){var CB=this.Aa9.Get(O);Bd.
Bnf(CB);if(!R3)Bd.A$p(0);else Bd.A$p(Math.round((CB*100)/R3)|0);Bd.BoW(this.BA5(
O,A._GetAutoObject(A.Device.Device).MassUnit));}}var Adx=false;if(this.Aiu.A0>0)
Adx=true;this.Jd.Y(!Adx);C.FE.AaI.call(this,G);},AdE:function(G){this.Aiu.Yx();this.
Aa9.E9();this.Ads=0;this.ApK=0;C.FE.AdE.call(this,G);},BA6:function(aIndex){var Bd=
null;switch(aIndex){case 0:Bd=this.PD;break;case 1:Bd=this.AjA;break;case 2:Bd=this.
AgQ;break;case 3:Bd=this.AjB;break;case 4:Bd=this.AgR;break;default:throw new Error(
Ay4+aIndex.toFixed());}return Bd;},BA5:function(aIndex,AoZ){var B;var TI=A.jV;switch(
AoZ){case 0:{switch(aIndex){case 0:TI=Btv;break;case 1:TI=Btw;break;case 2:TI=Btx;
break;case 3:TI=Bty;break;case 4:TI=Btz;break;default:throw new Error(Ay4+aIndex.
toFixed());}TI=TI+(CK+A.aaR(A.acf.AAz));}break;case 1:{switch(aIndex){case 0:TI=
BtA;break;case 1:TI=BtB;break;case 2:TI=BtC;break;case 3:TI=BtD;break;case 4:TI=
BtE;break;default:throw new Error(Ay4+aIndex.toFixed());}TI=TI+(CK+A.aaR(A.acf.A8u
));}break;default:A.ab5("%s%e",Bbx,AoZ);}return TI;},BAJ:function(AJz,AoZ){var Adp=
0;switch(AoZ){case 0:switch(AJz){case 0:Adp=35000;break;case 1:Adp=40000;break;case
2:Adp=45000;break;case 3:Adp=50000;break;case 4:Adp=2147483647;break;default:throw new
Error(Ay4+AJz.toFixed());}break;case 1:switch(AJz){case 0:Adp=36287;break;case 1:
Adp=40823;break;case 2:Adp=45359;break;case 3:Adp=49895;break;case 4:Adp=2147483647;
break;default:throw new Error(Ay4+AJz.toFixed());}break;default:A.ab5("%s%e",Bbx
,AoZ);}return Adp;},BAI:function(A8,AoZ){var AzG=0;var O;for(O=0;O<this.Aa9.MV;O++
)if(A8<this.BAJ(O,AoZ)){AzG=O;break;}return AzG;},Fo:function(G){var B;this.Ay.MO((
B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[
1]);},_Init:function(aArg){C.FE._Init.call(this,aArg);C.AgO._Init.call(this.AbR={
I:this},0);C.IP._Init.call(this.U1={I:this},0);C.Abg._Init.call(this.Abg={I:this
},0);C.PD._Init.call(this.PD={I:this},0);C.PD._Init.call(this.AjA={I:this},0);C.
PD._Init.call(this.AgQ={I:this},0);C.PD._Init.call(this.AjB={I:this},0);C.PD._Init.
call(this.AgR={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);A.Device.Int32ArrayWrapper.
_Init.call(this.Aa9={I:this},0);this.__proto__=C.AON;this.Du(C.AvQ);this.AkK(A.aaR(
A.acf.A7j));this.Afn(A.aaR(A.acf.A82));this.AbR.H(AtB);this.AbR.Af(true);this.AbR.
T(A.aaR(A.acf.A6f));this.AbR.Bi(false);this.AbR.KE(5);this.U1.H(A0W);this.U1.Af(
true);this.U1.T(A.jV);this.U1.Bi(true);this.U1.KE(5);this.Abg.H(Atx);this.Abg.Af(
true);this.PD.H(Aty);this.PD.Af(true);this.PD.Bi(true);this.AjA.H(Atz);this.AjA.
Af(true);this.AgQ.H(AyU);this.AgQ.Af(true);this.AgQ.Bi(true);this.AjB.H(A0X);this.
AjB.Af(true);this.AgR.H(AoL);this.AgR.Af(true);this.AgR.Bi(true);this.Ay.H(Iz);this.
Aa9.ZO(5);this.J(this.AbR,-1);this.J(this.U1,-1);this.J(this.Abg,-1);this.J(this.
PD,-1);this.J(this.AjA,-1);this.J(this.AgQ,-1);this.J(this.AjB,-1);this.J(this.AgR
,-1);this.J(this.Ay,-1);this.Z.Eq=[this,this.Fo];this.Aiu=A._NewObject(C.Av9,0);
this.U1.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.FE;this.AbR._Done(
);this.U1._Done();this.Abg._Done();this.PD._Done();this.AjA._Done();this.AgQ._Done(
);this.AjB._Done();this.AgR._Done();this.Ay._Done();this.Aa9._Done();C.FE._Done.
call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.AbR._ReInit();this.
U1._ReInit();this.Abg._ReInit();this.PD._ReInit();this.AjA._ReInit();this.AgQ._ReInit(
);this.AjB._ReInit();this.AgR._ReInit();this.Ay._ReInit();this.Aa9._ReInit();this.
AkK(A.aaR(A.acf.A7j));this.Afn(A.aaR(A.acf.A82));this.AbR.T(A.aaR(A.acf.A6f));this.
U1.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((B=this.
Aiu)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AbR)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.U1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abg)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.PD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AjA)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AgQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AjB
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AgR)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aa9)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::EvaluationBirthWeightsScreen"};C.Abg={Ie:null,Gx:null
,Bl:function(aSize){C.IP.Bl.call(this,aSize);this.Ie.H([((aSize[0]*57)/100)|0,0,((
aSize[0]*80)/100)|0,aSize[1]]);this.Gx.H([this.Ie.M[2],0,aSize[0],aSize[1]]);},Aj:
function(Ae){C.IP.Aj.call(this,Ae);this.Ie.L(this.V.AR);this.Gx.L(this.V.AR);},_Init:
function(aArg){C.IP._Init.call(this,aArg);A.acg.Text._Init.call(this.Ie={I:this}
,0);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.Abg;this.T(A.aaR(
A.acf.AHF));this.Ie.H(BtF);this.Ie.LB(true);this.Ie.R(A.aaR(A.acf.AqR));this.Ie.
L(A.jb.Text);this.Gx.H(Bby);this.Gx.R(AfX);this.Gx.L(A.jb.Text);this.J(this.Ie,0
);this.J(this.Gx,0);this.V.S(A.aaL(A.fl.HM));this.Ie.S(A.aaL(A.fl.HM));this.Gx.S(
A.aaL(A.fl.Kw));},_Done:function(){this.__proto__=C.IP;this.Ie._Done();this.Gx._Done(
);C.IP._Done.call(this);},_ReInit:function(){C.IP._ReInit.call(this);this.Ie._ReInit(
);this.Gx._ReInit();this.T(A.aaR(A.acf.AHF));this.Ie.R(A.aaR(A.acf.AqR));this.V.
S(A.aaL(A.fl.HM));this.Ie.S(A.aaL(A.fl.HM));this.Gx.S(A.aaL(A.fl.Kw));},_Mark:function(
D){var B;C.IP._Mark.call(this,D);if((B=this.Ie)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Gx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoItemWeightClassHeading"
};C.PD={AP:null,A$:null,Qh:null,Ie:null,Gx:null,Ba9:A.jV,AqR:0,A$X:0,Bl:function(
aSize){C.IP.Bl.call(this,aSize);this.Qh.H([0,0,((aSize[0]*57)/100)|0,aSize[1]]);
this.AP.H([this.Qh.M[2]-1,0,this.Qh.M[2]+1,aSize[1]]);this.Ie.H([this.Qh.M[2],0,((
aSize[0]*75)/100)|0,aSize[1]]);this.A$.H([this.Ie.M[2]-1,0,this.Ie.M[2]+1,aSize[
1]]);this.Gx.H([this.Ie.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.IP.Aj.call(
this,Ae);this.Qh.L(this.V.AR);this.Ie.L(this.V.AR);this.Gx.L(this.V.AR);},BoW:function(
E){if(this.Ba9===E)return;this.Ba9=E;this.Qh.R(E);},Bnf:function(E){if(this.AqR===
E)return;this.AqR=E;this.Ie.R(E.toFixed());},A$p:function(E){if(this.A$X===E)return;
this.A$X=E;this.Gx.R(E.toFixed()+Atf);},_Init:function(aArg){C.IP._Init.call(this
,aArg);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this
},0);A.acg.Text._Init.call(this.Qh={I:this},0);A.acg.Text._Init.call(this.Ie={I:
this},0);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.PD;this.AP.L(
A.jb.Bc);this.A$.L(A.jb.Bc);this.Qh.H(BtG);this.Qh.R(A.aaR(A.acf.AHF));this.Qh.L(
A.jb.Text);this.Ie.R(Ve);this.Ie.L(A.jb.Text);this.Gx.R(BtH);this.Gx.L(A.jb.Text
);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Qh,0);this.J(this.Ie,0);this.J(
this.Gx,0);this.Qh.S(A.aaL(A.fl.Ag));this.Ie.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.
fl.Ag));},_Done:function(){this.__proto__=C.IP;this.AP._Done();this.A$._Done();this.
Qh._Done();this.Ie._Done();this.Gx._Done();C.IP._Done.call(this);},_ReInit:function(
){C.IP._ReInit.call(this);this.AP._ReInit();this.A$._ReInit();this.Qh._ReInit();
this.Ie._ReInit();this.Gx._ReInit();this.Qh.R(A.aaR(A.acf.AHF));this.Qh.S(A.aaL(
A.fl.Ag));this.Ie.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.IP._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Qh)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ie)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gx)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalInfoItemWeightClassRow"};C.AM_={ALq:
function(){var Be=A._GetAutoObject(A.Device.Helper).MJ();A._GetAutoObject(A.Device.
Device).Am.Bk(Be);},_Init:function(aArg){C.AmK._Init.call(this,aArg);this.__proto__=
C.AM_;},_className:"Application::AnimalSearchUnfilteredOverlay"};C.ASh={Sh:null,
Sn:null,Sg:null,Sk:null,PG:null,Sj:null,ALW:function(G){A.pe([this,this.BDY],this
);A.pe([this,this.BDM],this);A.pe([this,this.BDI],this);A.pe([this,this.A5t],this
);A.pe([this,this.BDP],this);A.pe([this,this.BDN],this);},Il:function(G){var Cz=(
C.Ra.isPrototypeOf(G)?G:null);if(!Cz)return;if(Cz===this.Sn)A._GetAutoObject(C.A7
).Cc(20);else if(Cz===this.PG)A._GetAutoObject(C.A7).Cc(14);else if(Cz===this.Sh
)A._GetAutoObject(C.A7).Cc(12);else if(Cz===this.Sk)A._GetAutoObject(C.A7).Cc(43
);else if(Cz===this.Sg)A._GetAutoObject(C.A7).Cc(51);else if(Cz===this.Sj)A._GetAutoObject(
C.A7).Cc(61);},BDM:function(G){var Be=A._GetAutoObject(A.Device.Helper).MJ();var
AzN=A._NewObject(A.Device.BoolFilterCriterion,0);AzN.Initialize(9,0,true,true);Be.
CX(AzN);A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.PG.ZM(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},BDY:function(G){var Be=A._GetAutoObject(A.
Device.Helper).MJ();var AB1=A._NewObject(A.Device.BoolFilterCriterion,0);AB1.Initialize(
12,0,true,true);Be.CX(AB1);A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sn.ZM(
A._GetAutoObject(A.Device.Device).Am.B8().toFixed());},BDI:function(G){var Be=A.
_GetAutoObject(A.Device.Helper).MJ();var Azt=A._NewObject(A.Device.BoolFilterCriterion
,0);Azt.Initialize(8,0,true,true);Be.CX(Azt);A._GetAutoObject(A.Device.Device).Am.
Bk(Be);this.Sh.ZM(A._GetAutoObject(A.Device.Device).Am.B8().toFixed());},A5t:function(
G){var Be=A._GetAutoObject(A.Device.Helper).A7C(A._GetAutoObject(A.Device.Device
).AB7);A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sg.ZM(A._GetAutoObject(A.
Device.Device).Am.B8().toFixed());},BDP:function(G){var Be=A._GetAutoObject(A.Device.
Helper).A7L();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sk.ZM(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},BDN:function(G){var Be=A._GetAutoObject(A.
Device.Helper).ADr();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sj.ZM(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},_Init:function(aArg){C.Um._Init.call(this,
aArg);C.Ra._Init.call(this.Sh={I:this},0);C.Ra._Init.call(this.Sn={I:this},0);C.
Ra._Init.call(this.Sg={I:this},0);C.Ra._Init.call(this.Sk={I:this},0);C.Ra._Init.
call(this.PG={I:this},0);C.Ra._Init.call(this.Sj={I:this},0);this.__proto__=C.ASh;
this.Sh.H(Qp);this.Sh.Af(true);this.Sh.T(A.aaR(A.acf.Alarm));this.Sh.Acj(true);this.
Sn.H(A00);this.Sn.Af(true);this.Sn.T(A.aaR(A.acf.Asv));this.Sn.Acj(true);this.Sg.
H(Oq);this.Sg.Af(true);this.Sg.T(A.aaR(A.acf.ActionList));this.Sg.Acj(true);this.
Sk.H(Qq);this.Sk.Af(true);this.Sk.T(A.aaR(A.acf.APf));this.Sk.Acj(true);this.PG.
H(Tn);this.PG.Aq(false);this.PG.Af(false);this.PG.Y(false);this.PG.T(A.aaR(A.acf.
ACM));this.PG.Acj(true);this.Sj.H(U7);this.Sj.Af(true);this.Sj.T(A.aaR(A.acf.A7f
));this.Sj.Acj(true);this.J(this.Sh,-1);this.J(this.Sn,-1);this.J(this.Sg,-1);this.
J(this.Sk,-1);this.J(this.PG,-1);this.J(this.Sj,-1);this.Sh.AQ=[this,this.Ada];this.
Sh.DD(A.aaL(A.ach.AD1));this.Sh.Acm(A.aaL(A.ach.N_));this.Sn.AQ=[this,this.Ada];
this.Sn.DD(A.aaL(A.ach.ARA));this.Sn.Acm(A.aaL(A.ach.N_));this.Sg.AQ=[this,this.
Ada];this.Sg.DD(A.aaL(A.ach.AQm));this.Sg.Acm(A.aaL(A.ach.N_));this.Sk.AQ=[this,
this.Ada];this.Sk.DD(A.aaL(A.ach.AQW));this.Sk.Acm(A.aaL(A.ach.N_));this.PG.AQ=[
this,this.Ada];this.PG.DD(A.aaL(A.ach.AD1));this.PG.Acm(A.aaL(A.ach.N_));this.Sj.
AQ=[this,this.Ada];this.Sj.DD(A.aaL(A.ach.AQM));this.Sj.Acm(A.aaL(A.ach.N_));},_Done:
function(){this.__proto__=C.Um;this.Sh._Done();this.Sn._Done();this.Sg._Done();this.
Sk._Done();this.PG._Done();this.Sj._Done();C.Um._Done.call(this);},_ReInit:function(
){C.Um._ReInit.call(this);this.Sh._ReInit();this.Sn._ReInit();this.Sg._ReInit();
this.Sk._ReInit();this.PG._ReInit();this.Sj._ReInit();this.Sh.T(A.aaR(A.acf.Alarm
));this.Sn.T(A.aaR(A.acf.Asv));this.Sg.T(A.aaR(A.acf.ActionList));this.Sk.T(A.aaR(
A.acf.APf));this.PG.T(A.aaR(A.acf.ACM));this.Sj.T(A.aaR(A.acf.A7f));},_Mark:function(
D){var B;C.Um._Mark.call(this,D);if((B=this.Sh)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Sn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sg)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Sk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PG)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Sj)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ListsMainScreen"
};C.ASg={So:null,V3:null,Sl:null,Si:null,Sm:null,ALW:function(G){A.pe([this,this.
BDJ],this);A.pe([this,this.BDT],this);A.pe([this,this.BDU],this);A.pe([this,this.
BDZ],this);A.pe([this,this.BDV],this);},Il:function(G){var Cz=(C.Ra.isPrototypeOf(
G)?G:null);if(!Cz)return;if(Cz===this.V3)A._GetAutoObject(C.A7).Cc(90);if(Cz===this.
Si)A._GetAutoObject(C.A7).Cc(74);if(Cz===this.Sl)A._GetAutoObject(C.A7).Cc(71);if(
Cz===this.Sm)A._GetAutoObject(C.A7).Cc(46);if(Cz===this.So)A._GetAutoObject(C.A7
).Cc(85);},BDU:function(G){var Be=A._GetAutoObject(A.Device.Helper).ADu();A._GetAutoObject(
A.Device.Device).Am.Bk(Be);this.Sm.ZM(A._GetAutoObject(A.Device.Device).Am.B8().
toFixed());},BDZ:function(G){var Be=A._GetAutoObject(A.Device.Helper).A7W(Math.max(
A._GetAutoObject(A.Device.Device).Awf,A._GetAutoObject(A.Device.Helper).A7O(A._GetAutoObject(
A.Device.Device).Am)));A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.So.ZM(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BDT:function(G){var Be=A._GetAutoObject(
A.Device.Helper).A7R();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sl.ZM(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BDJ:function(G){var Be=A._GetAutoObject(
A.Device.Helper).APg();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Si.ZM(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BDV:function(G){var Be=A._GetAutoObject(
A.Device.Helper).AvM();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.V3.ZM(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},_Init:function(aArg){C.Um._Init.
call(this,aArg);C.Ra._Init.call(this.So={I:this},0);C.Ra._Init.call(this.V3={I:this
},0);C.Ra._Init.call(this.Sl={I:this},0);C.Ra._Init.call(this.Si={I:this},0);C.Ra.
_Init.call(this.Sm={I:this},0);this.__proto__=C.ASg;this.So.H(BtI);this.So.Af(true
);this.So.T(A.aaR(A.acf.A8U));this.So.Acj(true);this.V3.H(BtJ);this.V3.Af(true);
this.V3.T(A.aaR(A.acf.AGJ));this.Sl.H(BtK);this.Sl.Af(true);this.Sl.T(A.aaR(A.acf.
A8W));this.Sl.Acj(true);this.Si.H(BtL);this.Si.Af(true);this.Si.T(A.aaR(A.acf.ACr
));this.Si.Acj(true);this.Sm.H(BtM);this.Sm.Af(true);this.Sm.T(A.aaR(A.acf.ASU));
this.Sm.Acj(true);this.J(this.So,-1);this.J(this.V3,-1);this.J(this.Sl,-1);this.
J(this.Si,-1);this.J(this.Sm,-1);this.So.AQ=[this,this.Ada];this.So.DD(A.aaL(A.ach.
ARc));this.So.Acm(A.aaL(A.ach.N_));this.V3.AQ=[this,this.Ada];this.V3.DD(A.aaL(A.
ach.AEf));this.Sl.AQ=[this,this.Ada];this.Sl.DD(A.aaL(A.ach.ARe));this.Sl.Acm(A.
aaL(A.ach.N_));this.Si.AQ=[this,this.Ada];this.Si.DD(A.aaL(A.ach.AQH));this.Si.Acm(
A.aaL(A.ach.N_));this.Sm.AQ=[this,this.Ada];this.Sm.DD(A.aaL(A.ach.ARg));this.Sm.
Acm(A.aaL(A.ach.N_));},_Done:function(){this.__proto__=C.Um;this.So._Done();this.
V3._Done();this.Sl._Done();this.Si._Done();this.Sm._Done();C.Um._Done.call(this);
},_ReInit:function(){C.Um._ReInit.call(this);this.So._ReInit();this.V3._ReInit();
this.Sl._ReInit();this.Si._ReInit();this.Sm._ReInit();this.So.T(A.aaR(A.acf.A8U)
);this.V3.T(A.aaR(A.acf.AGJ));this.Sl.T(A.aaR(A.acf.A8W));this.Si.T(A.aaR(A.acf.
ACr));this.Sm.T(A.aaR(A.acf.ASU));},_Mark:function(D){var B;C.Um._Mark.call(this
,D);if((B=this.So)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V3)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Sl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Si)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Sm)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::ListsIdManagementScreen"};C.ASS={WU:function(G){this.AgM();this.AMI(
);this.A5T(A.aaR(A.acf.A8x),[this,this.BoB],131072);this.A5T(A.aaR(A.acf.A8w),[this
,this.BoA],16384);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NW(A.aaR(A.
acf.ASa)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).Dq(6);},DG:function(
G){},AbM:function(){return C.AqM;},AbN:function(){return C.Ari;},Rn:function(G){
A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).A7R());
},HT:function(G){C.Mw.HT.call(this,G);if(this.Aks()===false){this.N.Cu(A._GetAutoObject(
A.Device.Converter).AjC(A._GetAutoObject(A.Device.Converter).AMD(this.Ma.ADw()))
);this.N.Cf=[this,this.Aaz];this.N.E8(A.jV);}this.N.O5(false);this.N.O6(false);}
,Agy:function(){A._GetAutoObject(C.A7).Cc(72);},BoA:function(G){this.AG5(16384);
},BoB:function(G){this.AG5(131072);},_Init:function(aArg){C.Mw._Init.call(this,aArg
);this.__proto__=C.ASS;this.Du(C.AP1);this.Dm(A.aaR(A.acf.A80));this.AT2(A._GetAutoObject(
C.Awl));},_ReInit:function(){C.Mw._ReInit.call(this);this.Dm(A.aaR(A.acf.A80));}
,_className:"Application::NoNaisIdListScreen"};C.ASR={_Init:function(aArg){C.Jc.
_Init.call(this,aArg);this.__proto__=C.ASR;this.KC.Aq(false);this.KC.Af(false);this.
KC.Y(false);},_className:"Application::NoNaisIdListFilterScreen"};C.AP1={DY:function(
G){C.Ky.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aed(10));
},_Init:function(aArg){C.Ky._Init.call(this,aArg);this.__proto__=C.AP1;},_className:
"Application::HeaderNoNaisIdListFilter"};C.Ak0={MG:null,BgU:false,CS:function(){
A.pe([this,this.AoP],this);},DG:function(G){},CC:function(G){C.GM.CC.call(this,G
);if(this.BgU){A._GetAutoObject(A.Device.Device).ER.BU=A._GetAutoObject(A.Device.
Device).BU;A.pe([this,this.AJh],this);}},Agv:function(G){this.A7c(this);},Agy:function(
){A._GetAutoObject(C.A7).Cc(73);},AS0:function(G){throw new Error(AoM);},BbS:function(
s){this.AS0(s);},AS1:function(G){throw new Error(AoM);},BbT:function(s){this.AS1(
s);},AS5:function(G){throw new Error(AoM);},AJh:function(s){this.AS5(s);},A4k:function(
G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===
7)){this.BgU=true;A._GetAutoObject(C.A7).Cc(76);}},Agx:function(G){var B;var As=(
A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===5))A.z$([
this,this.XU],[B=A._GetAutoObject(A.Device.Device),B.UB,B.Vj],0);},XU:function(G
){var B;if(A._GetAutoObject(A.Device.Device).Qi.Aaf===3){A._GetAutoObject(A.Device.
Device).AW(74,false,A.jV,0,[this,this.Agx]);A.z$([this,this.XU],[B=A._GetAutoObject(
A.Device.Device),B.UB,B.Vj],0);A.pe([this,this.AJh],this);}},AKd:function(){throw new
Error(AoM);},A9e:function(G){A._GetAutoObject(A.Device.Device).Dq(0);this.A7b(this
);},Bo$:function(G){A._GetAutoObject(A.Device.Device).Dq(0);this.Bjr(this);},Hh:
function(G){},A_Y:function(E){if(A.aaZ(this.MG,E))return;if(!!this.MG)A.z$([this
,this.Hh],this.MG,0);this.MG=E;if(!!E)A.zX([this,this.Hh],E,0);if(!!E)A.pe([this
,this.Hh],this);},BhH:function(G){var F,Cv;if(!this.MG)return;(Cv=this.MG,Cv[2].
call(Cv[0],!(F=this.MG,F[1].call(F[0]))));},_Init:function(aArg){C.GM._Init.call(
this,aArg);this.__proto__=C.Ak0;this.Dm(A.aaR(A.acf.A87));},_ReInit:function(){C.
GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A87));this.CS();},_Mark:function(D){var
B;C.GM._Mark.call(this,D);if((B=this.MG)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Application::RegistrationsListScreen"};C.AVb={_Init:function(aArg
){C.Jc._Init.call(this,aArg);this.__proto__=C.AVb;this.NF.Aq(false);this.NF.Af(false
);this.NF.Y(false);this.Pf.Aq(false);this.Pf.Af(false);this.Pf.Y(false);this.Me.
Aq(false);this.Me.Af(false);this.Me.Y(false);this.Pg.Aq(false);this.Pg.Af(false);
this.Pg.Y(false);this.LJ.Aq(false);this.LJ.Af(false);this.LJ.Y(false);this.JY.Aq(
false);this.JY.Af(false);this.JY.Y(false);this.Ip.Aq(false);this.Ip.Af(false);this.
Ip.Y(false);this.JJ.Aq(false);this.JJ.Af(false);this.JJ.Y(false);this.KC.H(AoD);
this.KC.Aq(true);this.KC.Af(true);this.KC.Y(true);this.Sz.Aq(false);this.Sz.Af(false
);this.Sz.Y(false);this.Ph.Aq(false);this.Ph.Af(false);this.Ph.Y(false);this.OM.
Aq(false);this.OM.Af(false);this.OM.Y(false);this.Qc.Aq(true);this.Qc.Af(true);this.
Qc.Y(true);},_className:"Application::RegistrationsListFilterScreen"};C.AeL={_Init:
function(aArg){C.YI._Init.call(this,aArg);this.__proto__=C.AeL;this.Text.H(BtN);
this.Text.R(A.jV);this.Text.A6(0x12);},_className:"Application::HeaderRegistrationsList"
};C.ACy={Kl:0,AP:null,A$:null,Ec:null,IV:null,Te:null,GC:null,Mv:0,Lh:0,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.
Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([
this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.IV.H([this.V.M[2],0,this.V.M[2]+(((
aSize[0]*15)/100)|0),aSize[1]]);this.A$.H([this.IV.M[2]-1,0,this.IV.M[2]+1,aSize[
1]]);this.Te.H([this.IV.M[2],0,this.IV.M[2]+(((aSize[0]*30)/100)|0),aSize[1]]);this.
Ec.H([this.Te.M[2]-1,0,this.Te.M[2]+1,aSize[1]]);this.GC.H([this.Te.M[2],0,aSize[
0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.IV.L(this.V.AR);this.
GC.L(this.V.AR);this.Te.L(this.V.AR);if(A._GetAutoObject(A.Device.Helper).Akf(this.
Lh)){this.V.S(A.aaL(A.fl.H6));this.T(Bbz);this.Te.R(RE);}else{this.V.S(A.aaL(A.fl.
Ag));this.T(this.Mv.toFixed());this.Te.R(A._GetAutoObject(A.Device.Helper).QX(this.
Kl,0,5).toFixed());}},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY
){this.Mv=this.AY.CH(Ad,1);this.Lh=this.AY.APu(Ad,34);var Auc=this.AY.APm(Ad,7);
this.Kl=this.AY.KZ(Ad,26);var AzA=this.AY.Hx(Ad,4);var Af8=A._GetAutoObject(A.Device.
Helper).Mn(AzA,A._GetAutoObject(A.Device.Helper).Dt());this.IV.Ax(A._GetAutoObject(
A.Device.Converter).Am9(Auc));if(Af8<100)this.GC.R((Af8.toFixed()+CK)+A.aaR(A.acf.
AMw));else this.GC.R(A._GetAutoObject(A.acj.KX).ADn(AzA,A._GetAutoObject(A.Device.
Helper).Dt(),AIS));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);
A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.Ap._Init.call(this.IV={I:this},0);
A.acg.Text._Init.call(this.Te={I:this},0);C.CG._Init.call(this.GC={I:this},0);this.
__proto__=C.ACy;this.AP.H(AoG);this.AP.L(A.jb.Bc);this.A$.H(AoH);this.A$.L(A.jb.
Bc);this.Ec.H(A01);this.Ec.L(A.jb.Bc);this.IV.H(BbA);this.IV.L(A.jb.Text);this.Te.
H(AyR);this.GC.H(A02);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.
J(this.IV,0);this.J(this.Te,0);this.J(this.GC,0);this.Te.S(A.aaL(A.fl.Ag));this.
GC.S(A.aaL(A.fl.Ag));this.GC.AZ(A.aaL(A.fl.Ak));this.GC.Co(A.aaL(A.fl.Bh));this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.A$._Done(
);this.Ec._Done();this.IV._Done();this.Te._Done();this.GC._Done();C.Ba._Done.call(
this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.A$._ReInit(
);this.Ec._ReInit();this.IV._ReInit();this.Te._ReInit();this.GC._ReInit();this.Te.
S(A.aaL(A.fl.Ag));this.GC.S(A.aaL(A.fl.Ag));this.GC.AZ(A.aaL(A.fl.Ak));this.GC.Co(
A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AP).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IV)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Te)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GC)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListBirthRegistrationItem"};C.ADR={Akc:
null,PU:null,Jf:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Akc={I:this},0);A.acg.Ap._Init.call(this.PU={I:this},0);A.acg.Ap._Init.
call(this.Jf={I:this},0);this.__proto__=C.ADR;this.Akc.H(BtO);this.Akc.L(A.jb.Text
);this.PU.H(BtP);this.PU.L(A.jb.Text);this.Jf.H(Bbr);this.Jf.L(A.jb.Text);this.J(
this.Akc,0);this.J(this.PU,0);this.J(this.Jf,0);this.Akc.Ax(A.aaL(A.ach.AEb));this.
PU.Ax(A.aaL(A.ach.AvZ));this.Jf.Ax(A.aaL(A.ach.AvU));},_Done:function(){this.__proto__=
C.Df;this.Akc._Done();this.PU._Done();this.Jf._Done();C.Df._Done.call(this);},_ReInit:
function(){C.Df._ReInit.call(this);this.Akc._ReInit();this.PU._ReInit();this.Jf.
_ReInit();},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.Akc)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.PU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jf)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdBirth"};C.
AP3={I3:null,Ahd:null,HU:null,Bc:null,MT:A.jV,AnimalId:-1,WhereAbouts:0,Gender:2
,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper
).W,B.A95,B.A$t],0);A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,B.
WT,B.J6],0);A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,B.ArW,B.S1
],0);A.zV([this,this.DY],A._GetAutoObject(A.Device.Helper).W,0);A.pe([this,this.
DY],this);},Dh:function(E){C.BS.Dh.call(this,E);this.I3.L(E);this.Ahd.L(E);this.
HU.L(E);},OnSetAnimalId:function(E){if(this.AnimalId===E)return;this.AnimalId=E;
if(E<0)this.HU.R(A.aaR(A.acf.Afu));else this.HU.R(((A.aaR(A.acf.GS)+A.aaR(A.acf.
Colon))+CK)+E.toFixed());},DY:function(G){if(A._GetAutoObject(A.Device.Helper).W.
Arf()){this.Axl(((A._GetAutoObject(A.Device.Helper).W.CN+1).toFixed()+AJb)+A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());this.J6(A._GetAutoObject(A.Device.Helper).W.
Gender);this.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.VisualId);this.NA(
A._GetAutoObject(A.Device.Helper).W.WhereAbouts);}else{this.Axl(AJc);this.J6(2);
this.OnSetAnimalId(-1);this.NA(0);}},J6:function(E){if(this.Gender===E)return;this.
Gender=E;this.Ahd.Ax(A._GetAutoObject(A.Device.Converter).Am9(E));},Axl:function(
E){if(this.MT===E)return;this.MT=E;this.I3.R(E);},NA:function(E){if(this.WhereAbouts===
E)return;this.WhereAbouts=E;if(A._GetAutoObject(A.Device.Helper).Akf(E))this.HU.
Y(false);else this.HU.Y(true);},_Init:function(aArg){C.BS._Init.call(this,aArg);
A.acg.Text._Init.call(this.I3={I:this},0);A.acg.Ap._Init.call(this.Ahd={I:this},
0);A.acg.Text._Init.call(this.HU={I:this},0);A.acg.C_._Init.call(this.Bc={I:this
},0);this.__proto__=C.AP3;this.I3.H(Bbf);this.I3.Hp(2);this.I3.LB(true);this.I3.
A6(0x12);this.I3.R(Bbg);this.Ahd.H(BtQ);this.HU.H(BtR);this.HU.A6(0x11);this.HU.
R(A.aaR(A.acf.Afu));this.Bc.DE(AyW);this.Bc.DO(AyX);this.Bc.L(A.jb.Bc);this.J(this.
I3,0);this.J(this.Ahd,0);this.J(this.HU,0);this.J(this.Bc,0);this.I3.S(A.aaL(A.fl.
Ak));this.Ahd.Ax(A._GetAutoObject(A.Device.Converter).Am9(2));this.HU.S(A.aaL(A.
fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.BS;this.I3._Done();this.
Ahd._Done();this.HU._Done();this.Bc._Done();C.BS._Done.call(this);},_ReInit:function(
){C.BS._ReInit.call(this);this.I3._ReInit();this.Ahd._ReInit();this.HU._ReInit();
this.Bc._ReInit();this.HU.R(A.aaR(A.acf.Afu));this.I3.S(A.aaL(A.fl.Ak));this.HU.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BS._Mark.call(this,D);if((B=this.I3
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahd)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeaderRegistrationInfo"};C.Abj={EaseOfDeliveryToString:
null,Ag7:null,Ci:function(G){C.NY.Ci.call(this,G);var AKy=A._GetAutoObject(A.Device.
Helper).W.EaseOfDelivery;this.KG(this.EaseOfDeliveryToString.LI(AKy));this.G5.R(
this.Ag7.AeA(AKy).toFixed());},Dh:function(E){C.NY.Dh.call(this,E);this.G5.L(E);
},_Init:function(aArg){C.NY._Init.call(this,aArg);A.Device.EaseOfDeliveryToString.
_Init.call(this.EaseOfDeliveryToString={I:this},0);A.Device.Ag7._Init.call(this.
Ag7={I:this},0);this.__proto__=C.Abj;this.T(A.aaR(A.acf.AgZ));},_Done:function(){
this.__proto__=C.NY;this.EaseOfDeliveryToString._Done();this.Ag7._Done();C.NY._Done.
call(this);},_ReInit:function(){C.NY._ReInit.call(this);this.EaseOfDeliveryToString.
_ReInit();this.Ag7._ReInit();this.T(A.aaR(A.acf.AgZ));},_Mark:function(D){var B;
C.NY._Mark.call(this,D);if((B=this.EaseOfDeliveryToString)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ag7)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfoItemCalvingEase"
};C.X9={WhereAboutsToString:null,K7:null,Ci:function(G){C.NY.Ci.call(this,G);var
Lh=A._GetAutoObject(A.Device.Helper).W.WhereAbouts;this.KG(this.WhereAboutsToString.
LI(Lh));this.G5.R(this.K7.AeA(Lh).toFixed());},Dh:function(E){C.NY.Dh.call(this,
E);this.G5.L(E);},_Init:function(aArg){C.NY._Init.call(this,aArg);A.Device.WhereAboutsToString.
_Init.call(this.WhereAboutsToString={I:this},0);A.Device.K7._Init.call(this.K7={
I:this},0);this.__proto__=C.X9;this.T(A.aaR(A.acf.Jr));},_Done:function(){this.__proto__=
C.NY;this.WhereAboutsToString._Done();this.K7._Done();C.NY._Done.call(this);},_ReInit:
function(){C.NY._ReInit.call(this);this.WhereAboutsToString._ReInit();this.K7._ReInit(
);this.T(A.aaR(A.acf.Jr));},_Mark:function(D){var B;C.NY._Mark.call(this,D);if((
B=this.WhereAboutsToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K7)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfoItemWhereAbouts"
};C.Sd={Cs:null,Z:null,Ay:null,Init:function(aArg){},CC:function(G){var B;C.Ea.CC.
call(this,G);A.zX([this,this.AfY],[B=A._GetAutoObject(A.Device.Helper).W,B.Rh,B.
OnSetId],0);A.zX([this,this.AfY],[B=A._GetAutoObject(A.Device.Helper),B.Vf,B.Vi]
,0);A.pe([this,this.AfY],this);},E7:function(G){var B;C.Ea.E7.call(this,G);A.z$([
this,this.AfY],[B=A._GetAutoObject(A.Device.Helper).W,B.Rh,B.OnSetId],0);A.z$([this
,this.AfY],[B=A._GetAutoObject(A.Device.Helper),B.Vf,B.Vi],0);},Fo:function(G){var
B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.
MQ(-this.Z.Bs[1]);},DG:function(G){switch(this.Cs.CR){case 6:case 7:this.Cs.MF=true;
break;case 4:this.Bhd(4);break;case 5:this.Bhd(5);break;default:;}},Bhd:function(
GD){var B;switch(GD){case 5:{var CD=this.Z.Bs[1]-40;if(CD<-(((B=this.Z.De(0x1))[
3]-B[1])-((B=this.Z.M)[3]-B[1])))CD=-(((B=this.Z.De(0x1))[3]-B[1])-((B=this.Z.M)[
3]-B[1]));if(CD>0)CD=0;this.Z.Gi([this.Z.Bs[0],CD]);}break;case 4:{var CD=this.Z.
Bs[1]+40;if(CD>0)CD=0;this.Z.Gi([this.Z.Bs[0],CD]);}break;default:throw new Error(
BtS);}},GK:function(G){var B;var X=this.Z.Ai;var Aa;while(!!X&&!((X.U&0x200)===0x200
)){if(((X.U&0x400)===0x400)){Aa=(C.Jb.isPrototypeOf(X)?X:null);if(!!Aa)Aa.Ci(this
);}X=X.Ai;}},AfY:function(s){this.GK(s);},M8:function(G){var B;this.Z.VP(null,null
);if(!!this.AV&&((this.AV.U&0x400)===0x400))this.Z.HL(this.AV,true,null,null);},
_Init:function(aArg){C.Ea._Init.call(this,aArg);A.Core.BG._Init.call(this.Cs={I:
this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this}
,0);this.__proto__=C.Sd;this.Cs.Filter=147;this.Z.H(Vb);this.Z.J5(1);this.Ay.H(Ate
);this.J(this.Z,0);this.J(this.Ay,0);this.Cs.BH=[this,this.DG];this.Cs.D3=[this,
this.DG];this.Z.Eq=[this,this.Fo];this.Init(aArg);},_Done:function(){this.__proto__=
C.Ea;this.Cs._Done();this.Z._Done();this.Ay._Done();C.Ea._Done.call(this);},_ReInit:
function(){C.Ea._ReInit.call(this);this.Cs._ReInit();this.Z._ReInit();this.Ay._ReInit(
);},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Cs)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalRowInfos"};C.X_={Abd:null,
X6:null,Abe:null,X7:null,Abj:null,X9:null,_Init:function(aArg){C.Sd._Init.call(this
,aArg);C.Abd._Init.call(this.Abd={I:this},0);C.X6._Init.call(this.X6={I:this},0);
C.Abe._Init.call(this.Abe={I:this},0);C.X7._Init.call(this.X7={I:this},0);C.Abj.
_Init.call(this.Abj={I:this},0);C.X9._Init.call(this.X9={I:this},0);this.__proto__=
C.X_;this.Abd.H(BC);this.Abd.Af(true);this.X6.H(IA);this.X6.Af(true);this.X6.Bi(
true);this.Abe.H(Qt);this.Abe.Af(true);this.X7.H(Aaw);this.X7.Af(true);this.X7.Bi(
true);this.Abj.H(Alt);this.Abj.Af(true);this.X9.H(AoC);this.X9.Af(true);this.X9.
Bi(true);this.J(this.Abd,0);this.J(this.X6,0);this.J(this.Abe,0);this.J(this.X7,
0);this.J(this.Abj,0);this.J(this.X9,0);},_Done:function(){this.__proto__=C.Sd;this.
Abd._Done();this.X6._Done();this.Abe._Done();this.X7._Done();this.Abj._Done();this.
X9._Done();C.Sd._Done.call(this);},_ReInit:function(){C.Sd._ReInit.call(this);this.
Abd._ReInit();this.X6._ReInit();this.Abe._ReInit();this.X7._ReInit();this.Abj._ReInit(
);this.X9._ReInit();},_Mark:function(D){var B;C.Sd._Mark.call(this,D);if((B=this.
Abd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X6)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Abe)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X7)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Abj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X9)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfos"};C.X7={
BreedToString:null,G5:null,Nh:null,Ci:function(G){C.IO.Ci.call(this,G);var Bv=A.
_GetAutoObject(A.Device.Helper).W.Breed;this.T(this.BreedToString.BT(Bv));this.G5.
R(this.Nh.AeA(Bv).toFixed());},Dh:function(E){C.IO.Dh.call(this,E);this.G5.L(E);
},_Init:function(aArg){C.IO._Init.call(this,aArg);A.Device.BreedToString._Init.call(
this.BreedToString={I:this},0);A.acg.Text._Init.call(this.G5={I:this},0);A.Device.
Nh._Init.call(this.Nh={I:this},0);this.__proto__=C.X7;this.BX.H(BtT);this.G5.H(BtU
);this.G5.Hp(5);this.G5.A6(0x14);this.G5.R(BtV);this.G5.L(A.jb.Text);this.J(this.
G5,0);this.Hy.Ax(A.aaL(A.ach.AD5));this.G5.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=C.IO;this.BreedToString._Done();this.G5._Done();this.Nh._Done();C.
IO._Done.call(this);},_ReInit:function(){C.IO._ReInit.call(this);this.BreedToString.
_ReInit();this.G5._ReInit();this.Nh._ReInit();this.G5.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.IO._Mark.call(this,D);if((B=this.BreedToString)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.G5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nh)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoIconItemBreed"};C.Abe={
Ci:function(G){C.IO.Ci.call(this,G);var AAM=A._GetAutoObject(A.Device.Helper).W.
NaisIdMother;if(AAM>0)this.T(A._GetAutoObject(A.Device.Converter).Acc(AAM));else
this.T(A.aaR(A.acf.Unknown));},_Init:function(aArg){C.IO._Init.call(this,aArg);this.
__proto__=C.Abe;this.Hy.Ax(A.aaL(A.ach.AQN));},_className:"Application::AnimalInfoIconItemNaisIdMother"
};C.X6={YN:null,Ci:function(G){C.IO.Ci.call(this,G);var Ps=A._GetAutoObject(A.Device.
Helper).W.DateOfBirth;var Agb=A._GetAutoObject(A.Device.Helper).W.BirthType;if(Ps>
0)this.T(A._GetAutoObject(A.acj.KX).AjX(Ps));else this.T(A.aaR(A.acf.Unknown));var
AzC=A.aaL(A.aci.T4);switch(Agb){case 0:AzC=A.aaL(A.ach.AD3);break;case 1:{AzC=A.
aaL(A.ach.AvV);this.YN.Cx(0);}break;case 2:{AzC=A.aaL(A.ach.AvV);this.YN.Cx(1);}
break;case 3:{AzC=A.aaL(A.ach.AvV);this.YN.Cx(2);}break;default:A.ab5("%s%e",BtW
,Agb);}this.YN.Ax(AzC);},_Init:function(aArg){C.IO._Init.call(this,aArg);A.acg.Ap.
_Init.call(this.YN={I:this},0);this.__proto__=C.X6;this.BX.H(BtX);this.YN.H(AIm);
this.YN.L(A.jb.Text);this.J(this.YN,0);this.Hy.Ax(A.aaL(A.ach.AvU));this.YN.Ax(A.
aaL(A.ach.AD3));},_Done:function(){this.__proto__=C.IO;this.YN._Done();C.IO._Done.
call(this);},_ReInit:function(){C.IO._ReInit.call(this);this.YN._ReInit();},_Mark:
function(D){var B;C.IO._Mark.call(this,D);if((B=this.YN)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoIconItemBirth"};C.Abd={Kl:0,X8:null,Lh:0
,Bl:function(aSize){C.IO.Bl.call(this,aSize);this.X8.H(this.Hy.M);},Aj:function(
Ae){C.IO.Aj.call(this,Ae);this.X8.L(this.BX.AR);if(A._GetAutoObject(A.Device.Helper
).Akf(this.Lh)){this.T(A.aaR(A.acf.AnimalLoss));this.Hy.Y(false);this.X8.Y(true);
}else if(this.Kl>0){this.T(A._GetAutoObject(A.Device.Converter).Acc(this.Kl));this.
Hy.Y(true);this.X8.Y(false);}else{this.T(A.aaR(A.acf.Unknown));this.Hy.Y(true);this.
X8.Y(false);}},Ci:function(G){C.IO.Ci.call(this,G);this.Kl=A._GetAutoObject(A.Device.
Helper).W.NaisId;this.Lh=A._GetAutoObject(A.Device.Helper).W.WhereAbouts;this.An(
);},_Init:function(aArg){C.IO._Init.call(this,aArg);A.acg.Text._Init.call(this.X8={
I:this},0);this.__proto__=C.Abd;this.X8.R(Bbz);this.J(this.X8,0);this.Hy.Ax(A.aaL(
A.ach.AvZ));this.X8.S(A.aaL(A.fl.H6));},_Done:function(){this.__proto__=C.IO;this.
X8._Done();C.IO._Done.call(this);},_ReInit:function(){C.IO._ReInit.call(this);this.
X8._ReInit();},_Mark:function(D){var B;C.IO._Mark.call(this,D);if((B=this.X8)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoIconItemNaisId"};C.
AM7={X_:null,Init:function(aArg){var B;A.zX([this,this.AA4],[B=A._GetAutoObject(
A.Device.Device),B.AE4,B.AJl],0);A.pe([this,this.AA4],this);},DG:function(G){var
D8=(A.Core.BG.isPrototypeOf(G)?G:null);switch(D8.CR){case 6:this.OD(this);break;
case 7:this.Nb(this);break;default:D8.MF=true;}},CC:function(G){var B;this.X_.CC(
this);C.AB.CC.call(this,G);},E7:function(G){var B;this.X_.E7(this);C.AB.E7.call(
this,G);},AnB:function(G){A._GetAutoObject(C.A7).FD();},AdK:function(G){A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(16);},Nb:function(G){if(A._GetAutoObject(A.Device.
Device).Am.B8()<=1)return;var LS=A._GetAutoObject(A.Device.Helper).W.CN;LS=LS+1;
if(LS>=A._GetAutoObject(A.Device.Device).Am.B8())LS=0;A._GetAutoObject(A.Device.
Helper).GW(LS);},OD:function(G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)
return;var LS=A._GetAutoObject(A.Device.Helper).W.CN;LS=LS-1;if(LS<0)LS=A._GetAutoObject(
A.Device.Device).Am.B8()-1;A._GetAutoObject(A.Device.Helper).GW(LS);},AA4:function(
G){if(!A._GetAutoObject(A.Device.Device).AqI)A._GetAutoObject(C.A7).Acr(74);},_Init:
function(aArg){C.AB._Init.call(this,aArg);C.X_._Init.call(this.X_={I:this},0);this.
__proto__=C.AM7;this.Background.H(Cg);this.N.Y(true);this.N.O5(true);this.N.O6(true
);this.Du(C.AP3);this.X_.H(Fi);this.J(this.X_,0);this.N.CE=[this,this.AnB];this.
N.Cf=[this,this.AdK];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.AeT));this.
Init(aArg);},_Done:function(){this.__proto__=C.AB;this.X_._Done();C.AB._Done.call(
this);},_ReInit:function(){C.AB._ReInit.call(this);this.X_._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.X_)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::AnimalRegistrationDetailsScreen"};C.IO={Hy:null,BX:null
,T:function(E){C.Jb.T.call(this,E);this.BX.R(this.DM);},Dh:function(E){C.Jb.Dh.call(
this,E);this.Hy.L(E);this.BX.L(E);},_Init:function(aArg){C.Jb._Init.call(this,aArg
);A.acg.Ap._Init.call(this.Hy={I:this},0);C.CG._Init.call(this.BX={I:this},0);this.
__proto__=C.IO;this.Hy.H(BtY);this.Hy.L(A.jb.Text);this.BX.H(BtZ);this.BX.A6(0x11
);this.BX.L(A.jb.Text);this.J(this.Hy,0);this.J(this.BX,0);this.Hy.Ax(A.aaL(A.aci.
T4));this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.
__proto__=C.Jb;this.Hy._Done();this.BX._Done();C.Jb._Done.call(this);},_ReInit:function(
){C.Jb._ReInit.call(this);this.Hy._ReInit();this.BX._ReInit();this.BX.S(A.aaL(A.
fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Jb._Mark.call(this
,D);if((B=this.Hy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BX)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalInfoIconItem"};C.Jb={Background:null
,K3:0,Hn:false,CS:function(){this.Ci(this);},Init:function(aArg){var B;A.zX([this
,this.BcE],[B=A._GetAutoObject(A.Device.Helper).W,B.Rh,B.OnSetId],0);A.pe([this,
this.BcE],this);},Bl:function(aSize){C.Hk.Bl.call(this,aSize);this.Background.H(
A.abK(this.Background.M,aSize));},Aj:function(Ae){C.Hk.Aj.call(this,Ae);if(this.
Hn)this.Background.L(A.jb.Bm);else this.Background.L(A.jb.CM);},Ci:function(G){}
,BcE:function(s){this.Ci(s);},Bi:function(E){if(this.Hn===E)return;this.Hn=E;this.
An();},Dh:function(E){if(this.K3===E)return;this.K3=E;},_Init:function(aArg){C.Hk.
_Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);this.__proto__=
C.Jb;this.H(BC);this.Background.H(AIU);this.K3=A.jb.Text;this.J(this.Background,
0);this.Init(aArg);},_Done:function(){this.__proto__=C.Hk;this.Background._Done(
);C.Hk._Done.call(this);},_ReInit:function(){C.Hk._ReInit.call(this);this.Background.
_ReInit();this.CS();},_Mark:function(D){var B;C.Hk._Mark.call(this,D);if((B=this.
Background)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoBaseItem"
};C.NY={G5:null,BCw:function(G){this.BX.H(A.abN(this.BX.M,this.G5.M[0]));},_Init:
function(aArg){C.FC._Init.call(this,aArg);A.acg.Text._Init.call(this.G5={I:this}
,0);this.__proto__=C.NY;this.G5.A1(0xA);this.G5.H(Bt0);this.G5.Hp(5);this.G5.Jj(
true);this.G5.A6(0x14);this.G5.R(A.jV);this.G5.L(A.jb.Text);this.J(this.G5,0);this.
G5.Rk([this,this.BCw]);this.G5.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=
C.FC;this.G5._Done();C.FC._Done.call(this);},_ReInit:function(){C.FC._ReInit.call(
this);this.G5._ReInit();this.G5.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FC.
_Mark.call(this,D);if((B=this.G5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMonochromeWrappingInfoItem"
};C.AxH={ARR:null,_Init:function(aArg){C.ZP._Init.call(this,aArg);this.__proto__=
C.AxH;},_Mark:function(D){var B;C.ZP._Mark.call(this,D);if((B=this.ARR)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayCheckableNode"
};C.AOe={WS:null,Xb:0,Aw8:function(E){C.AmV.Aw8.call(this,E);if(E)this.PJ.R(Bt1);
else this.PJ.R(BbB);},Boq:function(E){if(A.aaZ(this.WS,E))return;if(!!this.WS)A.
z$([this,this.A4l],this.WS,0);this.WS=E;if(!!E)A.zX([this,this.A4l],E,0);if(!!E)
A.pe([this,this.A4l],this);},AGf:function(E){var F;if(this.Xb===E)return;this.Xb=
E;this.Aw8(!!this.WS&&((F=this.WS,F[1].call(F[0]))===E));},A4l:function(G){var F;
this.Aw8(!!this.WS&&((F=this.WS,F[1].call(F[0]))===this.Xb));},_Init:function(aArg
){C.AmV._Init.call(this,aArg);this.__proto__=C.AOe;this.PJ.R(BbB);this.PJ.S(A.aaL(
A.fl.H6));},_Mark:function(D){var B;C.AmV._Mark.call(this,D);if((B=this.WS)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::DarkThemeRadioMenuItem"
};C.AxJ={WS:null,Xb:0,_Init:function(aArg){C.ZP._Init.call(this,aArg);this.__proto__=
C.AxJ;},_Mark:function(D){var B;C.ZP._Mark.call(this,D);if((B=this.WS)&&((B=B[0]
)._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayRadioNode"
};C.AUQ={YZ:null,Gz:null,BU:null,_Init:function(aArg){C.Ch._Init.call(this,aArg);
C.BW._Init.call(this.YZ={I:this},0);C.Rq._Init.call(this.Gz={I:this},0);C.AOa._Init.
call(this.BU={I:this},0);this.__proto__=C.AUQ;var B;this.Jk(A.aaR(A.acf.ADd));this.
YZ.H(Ay5);this.YZ.Af(true);this.YZ.T(A.aaR(A.acf.BU));this.YZ.Bi(false);this.Gz.
H(A03);this.Gz.Af(true);this.Gz.Y(true);this.Gz.T(A.aaR(A.acf.AGG));this.Gz.Bi(true
);this.Gz.Asi(false);this.Gz.A$q(true);this.J(this.YZ,0);this.J(this.Gz,0);this.
YZ.Au([B=this.BU,B.Cb,B.Cd]);this.YZ.CI(this.BU);this.Gz.Aci([B=this.Gz,B.F0]);this.
Gz.FU([this,this.D2,this.Gv]);this.Gz.AkL(A.aaL(A.ach.Edit));this.Gz.Au([B=A._GetAutoObject(
A.Device.Device),B.ATo,B.A1d]);this.BU.AwU([B=A._GetAutoObject(A.Device.Device),
B.A9z,B.Bb$]);},_Done:function(){this.__proto__=C.Ch;this.YZ._Done();this.Gz._Done(
);this.BU._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this
);this.YZ._ReInit();this.Gz._ReInit();this.BU._ReInit();this.Jk(A.aaR(A.acf.ADd)
);this.YZ.T(A.aaR(A.acf.BU));this.Gz.T(A.aaR(A.acf.AGG));},_Mark:function(D){var
B;C.Ch._Mark.call(this,D);if((B=this.YZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Gz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BU)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::PremisesSettingsScreen"};C.AUO={GL:0,BU:null,AX:null,Kz:
null,Fd:null,GermanStateToString:null,CountryToString:null,PQ:0,Lj:0,Mp:false,Init:
function(aArg){A.zX([this,this.M2],[this,this.SV,this.Lz],0);A.zX([this,this.M2]
,[this,this.AnE,this.AhH],0);},Aj:function(Ae){C.Ep.Aj.call(this,Ae);this.AX.FT(
this.L6);this.Kz.FT(this.L6);this.Fd.CW(this.L6);},DL:function(G){var F;if(!this.
N)return;switch(this.A_){case 0:break;case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(
A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this
,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV
);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.
N,F[1].call(F[0])).CT(this.CountryToString.BT(this.Lj));(F=this.N,F[1].call(F[0]
)).Ce=null;}break;case 2:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.
N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT((
A.aaR(A.acf.EH)+Ayz)+this.GermanStateToString.LI(A._GetAutoObject(A.Device.Converter
).ADo(this.PQ)));(F=this.N,F[1].call(F[0])).Ce=null;}break;default:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N
,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.
N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(
F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=
null;}}},Ez:function(EP){var TD=this.A_;if(EP<0)EP=0;else if(EP>this.R0)EP=this.
R0;switch(EP){case 0:{this.Bb(null);if(!this.GL&&!this.PQ)this.Lz(0);}break;case
1:this.Bb(this.Fd);break;case 2:this.Bb(this.Kz);break;case 3:if(((TD===2)&&!this.
PQ)&&!this.GL)return;else{this.Bb(this.AX);if(!this.GL||(TD>0))this.AX.S7(2);else
this.AX.S7(7);}break;default:throw new Error(AtE+EP.toFixed());}this.A_=EP;C.Ep.
Ez.call(this,EP);},By:function(E){if(this.AM===E)return;this.AM=E;this.Mp=true;this.
SY(A._GetAutoObject(A.Device.Helper).QX(E,0,10));this.AhH(A._GetAutoObject(A.Device.
Helper).QX(E,10,2)|0);this.Lz(A._GetAutoObject(A.Device.Converter).Ti(E));this.Mp=
false;if(!!this.AM){this.Kz.KE(2);this.AX.KE(10);}else{this.Kz.KE(0);this.AX.KE(
0);}this.An();},F0:function(G){var F;if(!this.AM){var BQ=this.AM;this.By(A._GetAutoObject(
A.Device.Helper).ADA());if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.
AM));A.abo(this.Q,0);}this.Ez(2);}else this.Ez(this.R0);},AjY:function(){return this.
GL;},Aj0:function(){return 9999999999;},Lz:function(E){if(this.Lj===E)return;this.
Lj=E;if(this.Mp===false)A.pe([this,this.VF],this);A.abo([this,this.SV,this.Lz],0
);},SY:function(E){if(this.GL===E)return;this.GL=E;if(this.Mp===false)A.pe([this
,this.VF],this);A.abo([this,this.Acg,this.SY],0);},VF:function(G){var F;var aString=(
A.abl(A._GetAutoObject(A.Device.Converter).AmU(this.Lj),3,10)+A.abl(this.PQ,2,10
))+A.abm(this.GL,10,10);var BQ=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==
BQ){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},AhH:function(
E){if(this.PQ===E)return;this.PQ=E;if(this.Mp===false)A.pe([this,this.VF],this);
A.abo([this,this.AnE,this.AhH],0);},SV:function(){return this.Lj;},Acg:function(
){return this.GL;},AnE:function(){return this.PQ;},_Init:function(aArg){C.Ep._Init.
call(this,aArg);C.BU._Init.call(this.BU={I:this},0);C.ARL._Init.call(this.AX={I:
this},0);C.Av7._Init.call(this.Kz={I:this},0);C.As0._Init.call(this.Fd={I:this},
0);A.Device.GermanStateToString._Init.call(this.GermanStateToString={I:this},0);
A.Device.CountryToString._Init.call(this.CountryToString={I:this},0);this.__proto__=
C.AUO;var B;this.R0=3;this.AX.H(Bt2);this.Kz.H(Bt3);this.Kz.EY(16);this.Fd.H(BbC
);this.J(this.AX,0);this.J(this.Kz,0);this.J(this.Fd,0);this.BU.AwU([this,this.SV
,this.Lz]);this.AX.Au([this,this.Acg,this.SY]);this.Kz.Au([this,this.AnE,this.AhH
]);this.Fd.CI(this.BU);this.Fd.Au([B=this.BU,B.Cb,B.Cd]);this.Init(aArg);},_Done:
function(){this.__proto__=C.Ep;this.BU._Done();this.AX._Done();this.Kz._Done();this.
Fd._Done();this.GermanStateToString._Done();this.CountryToString._Done();C.Ep._Done.
call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BU._ReInit();this.AX.
_ReInit();this.Kz._ReInit();this.Fd._ReInit();this.GermanStateToString._ReInit();
this.CountryToString._ReInit();},_Mark:function(D){var B;C.Ep._Mark.call(this,D);
if((B=this.BU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Kz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.GermanStateToString)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PremisesIDGerman"
};C.ARL={N2:null,N1:null,EV:null,Gc:null,Et:null,DB:null,CY:null,Cw:null,FT:function(
E){if(this.Nl===E)return;C.Lp.FT.call(this,E);this.Cw.CW(E);this.CY.CW(E);this.DB.
CW(E);this.Et.CW(E);this.Gc.CW(E);this.EV.CW(E);this.N1.CW(E);this.N2.CW(E);},YG:
function(HC){var B9=null;switch(HC){case-1:case 0:B9=this.Gd;break;case 1:B9=this.
Cw;break;case 2:B9=this.CY;break;case 3:B9=this.DB;break;case 4:B9=this.Et;break;
case 5:B9=this.Gc;break;case 6:B9=this.EV;break;case 7:B9=this.N1;break;case 8:B9=
this.N2;break;case 9:B9=this.G4;break;default:A.ab5("%s",Aic);}return B9;},_Init:
function(aArg){C.Lp._Init.call(this,aArg);C.DH._Init.call(this.N2={I:this},0);C.
DH._Init.call(this.N1={I:this},0);C.DH._Init.call(this.EV={I:this},0);C.DH._Init.
call(this.Gc={I:this},0);C.DH._Init.call(this.Et={I:this},0);C.DH._Init.call(this.
DB={I:this},0);C.DH._Init.call(this.CY={I:this},0);C.DH._Init.call(this.Cw={I:this
},0);this.__proto__=C.ARL;this.H(Bt4);this.G4.H(AJd);this.N2.H(Ay1);this.N1.H(A0O
);this.EV.H(A0P);this.Gc.H(A0Q);this.Et.H(A0R);this.DB.H(A0S);this.CY.H(A0T);this.
Cw.H(Bbm);this.Gd.H(A0U);this.EO.H(A0U);this.J(this.N2,-2);this.J(this.N1,-2);this.
J(this.EV,-2);this.J(this.Gc,-2);this.J(this.Et,-2);this.J(this.DB,-2);this.J(this.
CY,-2);this.J(this.Cw,-2);this.N2.Dl=[this,this.G0];this.N1.Dl=[this,this.G0];this.
EV.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0];this.Et.Dl=[this,this.G0];this.DB.
Dl=[this,this.G0];this.CY.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(
){this.__proto__=C.Lp;this.N2._Done();this.N1._Done();this.EV._Done();this.Gc._Done(
);this.Et._Done();this.DB._Done();this.CY._Done();this.Cw._Done();C.Lp._Done.call(
this);},_ReInit:function(){C.Lp._ReInit.call(this);this.N2._ReInit();this.N1._ReInit(
);this.EV._ReInit();this.Gc._ReInit();this.Et._ReInit();this.DB._ReInit();this.CY.
_ReInit();this.Cw._ReInit();},_Mark:function(D){var B;C.Lp._Mark.call(this,D);if((
B=this.N2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N1)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gc)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Et)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.CY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cw
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber10"};C.AUP={
GL:0,BU:null,AX:null,Fd:null,CountryToString:null,Lj:0,Mp:false,Init:function(aArg
){A.zX([this,this.M2],[this,this.SV,this.Lz],0);},Aj:function(Ae){C.Ep.Aj.call(this
,Ae);this.AX.FT(this.L6);this.Fd.CW(this.L6);},DL:function(G){var F;if(!this.N)return;
switch(this.A_){case 0:break;case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6
));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.
Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CT(this.CountryToString.BT(this.Lj));(F=this.N,F[1].call(F[0])).Ce=null;}
break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(
F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(
F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=
null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}}},Ez:function(EP){var TD=this.A_;if(EP<0)EP=0;
else if(EP>this.R0)EP=this.R0;switch(EP){case 0:{this.Bb(null);if(!this.GL)this.
Lz(0);}break;case 1:this.Bb(this.Fd);break;case 2:{this.Bb(this.AX);if(!this.GL||(
TD>0))this.AX.S7(2);else this.AX.S7(7);}break;default:throw new Error(AtE+EP.toFixed(
));}this.A_=EP;C.Ep.Ez.call(this,EP);},By:function(E){if(this.AM===E)return;this.
AM=E;this.Mp=true;this.SY(A._GetAutoObject(A.Device.Helper).QX(E,0,12));this.Lz(
A._GetAutoObject(A.Device.Converter).Ti(E));this.Mp=false;if(!!this.AM)this.AX.KE(
12);else this.AX.KE(0);this.An();},F0:function(G){var F;if(!this.AM){var BQ=this.
AM;this.By(A._GetAutoObject(A.Device.Helper).ADA());if(this.AM!==BQ){if(!!this.Q
)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}this.Ez(this.R0);},AjY:function(
){return this.GL;},Aj0:function(){return 999999999999;},Lz:function(E){if(this.Lj===
E)return;this.Lj=E;if(this.Mp===false)A.pe([this,this.VF],this);A.abo([this,this.
SV,this.Lz],0);},SY:function(E){if(this.GL===E)return;this.GL=E;if(this.Mp===false
)A.pe([this,this.VF],this);A.abo([this,this.Acg,this.SY],0);},VF:function(G){var
F;var aString=A.abl(A._GetAutoObject(A.Device.Converter).AmU(this.Lj),3,10)+A.abm(
this.GL,12,10);var BQ=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==BQ){if(!
!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},SV:function(){return this.
Lj;},Acg:function(){return this.GL;},_Init:function(aArg){C.Ep._Init.call(this,aArg
);C.BU._Init.call(this.BU={I:this},0);C.AEj._Init.call(this.AX={I:this},0);C.As0.
_Init.call(this.Fd={I:this},0);A.Device.CountryToString._Init.call(this.CountryToString={
I:this},0);this.__proto__=C.AUP;var B;this.R0=2;this.AX.H(Bt5);this.Fd.H(BbC);this.
J(this.AX,0);this.J(this.Fd,0);this.BU.AwU([this,this.SV,this.Lz]);this.AX.Au([this
,this.Acg,this.SY]);this.Fd.CI(this.BU);this.Fd.Au([B=this.BU,B.Cb,B.Cd]);this.Init(
aArg);},_Done:function(){this.__proto__=C.Ep;this.BU._Done();this.AX._Done();this.
Fd._Done();this.CountryToString._Done();C.Ep._Done.call(this);},_ReInit:function(
){C.Ep._ReInit.call(this);this.BU._ReInit();this.AX._ReInit();this.Fd._ReInit();
this.CountryToString._ReInit();},_Mark:function(D){var B;C.Ep._Mark.call(this,D);
if((B=this.BU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Fd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PremisesIDInternational"
};C.NewMenu={DZ:null,Z:null,Ay:null,Yp:null,Yq:null,Yo:null,Ym:null,Yn:null,DG:function(
G){var B;C.AB.DG.call(this,G);if(!!this.AV&&((this.AV.U&0x400)===0x400))this.Z.HL(
this.AV,true,null,null);},CC:function(G){C.AB.CC.call(this,G);A._GetAutoObject(A.
Device.Device).Am.Bk(null);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(
A.Device.Helper).Ak1();A._GetAutoObject(A.Device.Helper).AsI();},Il:function(G){
var Cz=(C.Fs.isPrototypeOf(G)?G:null);if(!Cz)return;if(Cz===this.Yp)A._GetAutoObject(
C.A7).Cc(28);else if(Cz===this.Yq)A._GetAutoObject(C.A7).Cc(26);else if(Cz===this.
Yo)A._GetAutoObject(C.A7).Cc(54);else if(Cz===this.Ym)A._GetAutoObject(C.A7).Cc(
27);else if(Cz===this.Yn)A._GetAutoObject(C.A7).Cc(78);},A4p:function(G){A._GetAutoObject(
C.A7).FD();},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.
MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},_Init:function(aArg){C.AB._Init.
call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(this.
Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.Fs._Init.call(this.Yp={I:this
},0);C.Fs._Init.call(this.Yq={I:this},0);C.Fs._Init.call(this.Yo={I:this},0);C.Fs.
_Init.call(this.Ym={I:this},0);C.Fs._Init.call(this.Yn={I:this},0);this.__proto__=
C.NewMenu;this.Background.L(A.jb.CV);this.N.Y(true);this.N.CT(A.jV);this.Eo.Aq(false
);this.Du(C.Arh);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(Fi);
this.Z.J5(9);this.Ay.H(Iz);this.Yp.H(Qp);this.Yp.Af(true);this.Yp.T(A.aaR(A.acf.
A8S));this.Yq.H(A00);this.Yq.Af(true);this.Yq.T(A.aaR(A.acf.NewAnimals));this.Yo.
H(Oq);this.Yo.Af(true);this.Yo.T(A.aaR(A.acf.Calving));this.Ym.H(Qq);this.Ym.Af(
true);this.Ym.T(A.aaR(A.acf.ACw));this.Yn.H(M0);this.Yn.Af(true);this.Yn.T(A.aaR(
A.acf.AnimalLoss));this.J(this.DZ,0);this.J(this.Z,0);this.J(this.Ay,0);this.J(this.
Yp,0);this.J(this.Yq,0);this.J(this.Yo,0);this.J(this.Ym,0);this.J(this.Yn,0);this.
N.CE=[this,this.A4p];this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo];this.Yp.
AQ=[this,this.Il];this.Yp.DD(A.aaL(A.ach.AEc));this.Yq.AQ=[this,this.Il];this.Yq.
DD(A.aaL(A.ach.Av3));this.Yo.AQ=[this,this.Il];this.Yo.DD(A.aaL(A.ach.AQG));this.
Ym.AQ=[this,this.Il];this.Ym.DD(A.aaL(A.ach.AQB));this.Yn.AQ=[this,this.Il];this.
Yn.DD(A.aaL(A.ach.AQu));},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.
Z._Done();this.Ay._Done();this.Yp._Done();this.Yq._Done();this.Yo._Done();this.Ym.
_Done();this.Yn._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.DZ._ReInit();this.Z._ReInit();this.Ay._ReInit();this.Yp._ReInit(
);this.Yq._ReInit();this.Yo._ReInit();this.Ym._ReInit();this.Yn._ReInit();this.Yp.
T(A.aaR(A.acf.A8S));this.Yq.T(A.aaR(A.acf.NewAnimals));this.Yo.T(A.aaR(A.acf.Calving
));this.Ym.T(A.aaR(A.acf.ACw));this.Yn.T(A.aaR(A.acf.AnimalLoss));},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Yp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yq)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ym)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Yn)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::NewMenu"};C.ASI={Lc:null,EaseOfDelivery:null,BirthType:null,Ac3:null
,Lt:null,Cq:null,G9:null,Lr:null,AAb:true,Init:function(aArg){this.Bb(this.Dc);A.
pe([this,this.GK],this);},Ey:function(G){var B;A._GetAutoObject(A.Device.Helper).
W.E9();A._GetAutoObject(C.A7).FD();if(!!this.Lc)this.Lc.Ey(this);},Agw:function(
G){var B;var F;A._GetAutoObject(A.Device.Helper).W.EF((F=this.B1.Q,F[1].call(F[0
])));A._GetAutoObject(A.Device.Helper).W.Aw9(true);if(!!this.Lc)this.Lc.Agw(this
);if(A._GetAutoObject(A.Device.Device).Am.Lq())A._GetAutoObject(A.Device.Helper).
AKU(A._GetAutoObject(A.Device.Helper).W,5,5,0,[this,this.ApW]);else{this.Aja();A.
pe([this,this.Aqi],this);}},AuG:function(){this.N.CT(A.jV);this.N.C6(A.aaL(A.ach.
AEg));this.N.Ce=[this,this.Azg];},CC:function(G){var B;C.H3.CC.call(this,G);if(A.
_GetAutoObject(A.Device.Device).Am.Lq()){A._GetAutoObject(A.Device.Device).AW(41
,true,A._GetAutoObject(A.Device.Device).Am.HN().toFixed(),0,null);this.Ey(this);
}else if(this.AAb){this.AAb=false;A.pe([this,this.A4E],this);}else if(!this.Lc){
this.Lc=A._NewObject(C.ASJ,0);this.Lc.A_V([this,this.ABq]);A._GetAutoObject(A.Device.
Helper).W.Gu();A._GetAutoObject(A.Device.Helper).Aqy(A._GetAutoObject(A.Device.Helper
).W);A._GetAutoObject(A.Device.Helper).W.NA(this.Atb.AeA(6));this.Lc.L3(this);if(
!A._GetAutoObject(A.Device.Helper).W.NaisIdMother)this.Ey(this);}},Aja:function(
){A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var
Ml=A._GetAutoObject(A.Device.Device).Am.L8(0,A._GetAutoObject(A.Device.Helper).W.
Id);A._GetAutoObject(A.Device.Device).S8(Ml);if(A._GetAutoObject(A.Device.Helper
).Anh()){if(A._GetAutoObject(A.Device.Device).Bt.Lq())A._GetAutoObject(A.Device.
Device).AW(50,true,A._GetAutoObject(A.Device.Device).Bt.HN().toFixed(),0,null);else{
var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.Id);B3.OnSetBodyWeight(this.KV);B3.OnSetTimestamp(A._GetAutoObject(
A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}A.
_GetAutoObject(A.Device.Helper).A7X(A._GetAutoObject(A.Device.Helper).W.DateOfBirth
,true);},Aqi:function(G){var B;if(!!this.Lc)this.Lc.Aqi(this);},GK:function(G){if(
A._GetAutoObject(A.Device.Helper).Anh())this.Da.Y(true);else this.Da.Y(false);},
ApW:function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!As)return;
switch(As.Id){case 41:break;default:A.ab5("%s%e",Ats,As.Id);}},ABq:function(G){this.
L3(this);this.Afc(A._GetAutoObject(A.Device.Helper).AbK(A._GetAutoObject(A.Device.
Helper).W.AnimalType));this.JS(this.Dc);},ApX:function(G){var F;C.H3.ApX.call(this
,G);(F=this.Da.Q,F[2].call(F[0],this.Da.An$));},A4E:function(G){A._GetAutoObject(
C.A7).Cc(79);},_Init:function(aArg){C.H3._Init.call(this,aArg);C.EaseOfDelivery.
_Init.call(this.EaseOfDelivery={I:this},0);C.BirthType._Init.call(this.BirthType={
I:this},0);C.Ac3._Init.call(this.Ac3={I:this},0);C.Rq._Init.call(this.Lt={I:this
},0);C.S9._Init.call(this.Cq={I:this},0);C.BW._Init.call(this.G9={I:this},0);C.BW.
_Init.call(this.Lr={I:this},0);this.__proto__=C.ASI;var B;this.Du(C.AP0);this.Lt.
H(Als);this.Lt.Af(true);this.Lt.T(A.aaR(A.acf.ACW));this.CJ.H(Ac9);this.Cq.H(Ac9
);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.Aev));this.Cq.AF9(true);this.G9.H(Ac9);
this.G9.Af(true);this.G9.T(A.aaR(A.acf.ArM));this.Lr.H(Ac9);this.Lr.Af(true);this.
Lr.T(A.aaR(A.acf.AgZ));this.J(this.Lt,-4);this.J(this.Cq,-2);this.Iw(this.Ay,-1);
this.J(this.G9,-1);this.J(this.Lr,-1);this.EaseOfDelivery.Mc(A._GetAutoObject(A.
Device.Helper).W);this.BirthType.Mc(A._GetAutoObject(A.Device.Helper).W);this.Ac3.
Mc(A._GetAutoObject(A.Device.Helper).W);this.Lt.FU([this,this.D2,this.Gv]);this.
Lt.Au([B=A._GetAutoObject(A.Device.Helper).W,B.ATk,B.AnT]);this.Gq.Au([B=this.Ac3
,B.Cb,B.Cd]);this.Gq.CI(this.Ac3);this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Ly([
B=this.Cq,B.F0]);this.Cq.KD(A.aaL(A.ach.Edit));this.Cq.Aco([B=A._GetAutoObject(A.
Device.Helper).W,B.Awt,B.Rj]);this.G9.Au([B=this.BirthType,B.Cb,B.Cd]);this.G9.CI(
this.BirthType);this.Lr.Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.Lr.CI(this.EaseOfDelivery
);this.Init(aArg);},_Done:function(){this.__proto__=C.H3;this.EaseOfDelivery._Done(
);this.BirthType._Done();this.Ac3._Done();this.Lt._Done();this.Cq._Done();this.G9.
_Done();this.Lr._Done();C.H3._Done.call(this);},_ReInit:function(){C.H3._ReInit.
call(this);this.EaseOfDelivery._ReInit();this.BirthType._ReInit();this.Ac3._ReInit(
);this.Lt._ReInit();this.Cq._ReInit();this.G9._ReInit();this.Lr._ReInit();this.Lt.
T(A.aaR(A.acf.ACW));this.Cq.T(A.aaR(A.acf.Aev));this.G9.T(A.aaR(A.acf.ArM));this.
Lr.T(A.aaR(A.acf.AgZ));},_Mark:function(D){var B;C.H3._Mark.call(this,D);if((B=this.
Lc)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.EaseOfDelivery)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.BirthType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac3).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Lt)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Cq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.G9)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Lr)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalLossDataScreen"
};C.AM9={Init:function(aArg){var B;A.zX([this,this.ALY],[B=A._GetAutoObject(A.Device.
Device),B.AE$,B.AJq],0);A.pe([this,this.ALY],this);},ALq:function(){var Be=null;
switch(A._GetAutoObject(A.Device.Device).Acb){case 0:Be=A._GetAutoObject(A.Device.
Helper).ADr();break;case 1:Be=A._GetAutoObject(A.Device.Helper).APi();break;case
2:Be=A._GetAutoObject(A.Device.Helper).MJ();break;default:throw new Error(A04+A.
_GetAutoObject(A.Device.Device).Acb.toFixed());}A._GetAutoObject(A.Device.Device
).Am.Bk(Be);},ALY:function(G){switch(A._GetAutoObject(A.Device.Device).Acb){case
0:this.Dm(A.aaR(A.acf.ASO));break;case 1:this.Dm(A.aaR(A.acf.Blv));break;case 2:
this.Dm(A.aaR(A.acf.Awk));break;default:A.ab5("%s",A04+A._GetAutoObject(A.Device.
Device).Acb.toFixed());}},_Init:function(aArg){C.AmK._Init.call(this,aArg);this.
__proto__=C.AM9;this.Boi(C.AQe);this.Eo.Ack(A._NewObject(C.AP5,0));this.Init(aArg
);},_className:"Application::AnimalSearchDriedOffOverlay"};C.ASJ={AAM:0,Ady:null
,Avi:null,Bfj:0,A4S:0,A3M:0,Init:function(aArg){this.Bfj=A._GetAutoObject(A.Device.
Helper).W.Id;this.Ady=A._GetAutoObject(A.Device.Device).Am.Filter;this.AAM=A._GetAutoObject(
A.Device.Helper).W.NaisId;this.A3M=A._GetAutoObject(A.Device.Helper).W.AnimalType;
},L3:function(G){A._GetAutoObject(A.Device.Helper).W.AnT(this.AAM);A._GetAutoObject(
A.Device.Helper).W.O4(true);switch(this.A3M){case 0:case 1:A._GetAutoObject(A.Device.
Helper).W.EF(0);break;case 2:A._GetAutoObject(A.Device.Helper).W.EF(2);break;default:
A.ab5("%s%e",AyY,this.A3M);}},Ey:function(G){A._GetAutoObject(A.Device.Device).Am.
Bk(this.Ady);if(!!this.A4S)this.BhV();},Agw:function(G){A._GetAutoObject(A.Device.
Device).Am.Bk(null);},BhV:function(){var Auj=A._NewObject(A.Device.Animal,0);var
Ad=A._GetAutoObject(A.Device.Device).Am.L8(0,this.Bfj);Auj.EX(Ad,A._GetAutoObject(
A.Device.Device).Am);Auj.AwV(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);Auj.
Asb(false);Auj.Aw_(Auj.LactationNumber+1);Auj.Cj(A._GetAutoObject(A.Device.Device
).Am);},Aqi:function(G){this.A4S++;var Bzy=A._GetAutoObject(A.Device.Converter).
BiC(A._GetAutoObject(A.Device.Helper).W.BirthType);if((this.A4S<Bzy)&&(A._GetAutoObject(
A.Device.Helper).Akf(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)===false))A.
_GetAutoObject(A.Device.Device).AW(59,true,A.jV,0,[this,this.VA]);else this.Bec(
this);},VA:function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(
!!As&&(As.PopupState===8))this.Bec(this);else if(!!As&&(As.PopupState===7))this.
ABq(this);},ABq:function(G){var B;var Ih=A._GetAutoObject(A.Device.Helper).W.AnimalType;
var Agb=A._GetAutoObject(A.Device.Helper).W.BirthType;var Bv=A._GetAutoObject(A.
Device.Helper).W.Breed;var Ps=A._GetAutoObject(A.Device.Helper).W.DateOfBirth;var
AKy=A._GetAutoObject(A.Device.Helper).W.EaseOfDelivery;if(!!this.Avi)(B=this.Avi
)?B[1].call(B[0],this):null;A._GetAutoObject(A.Device.Helper).W.EF(Ih);A._GetAutoObject(
A.Device.Helper).W.AkF(Agb);A._GetAutoObject(A.Device.Helper).W.Od(Bv);A._GetAutoObject(
A.Device.Helper).W.Rj(Ps);A._GetAutoObject(A.Device.Helper).W.AkH(AKy);},Bec:function(
G){this.BhV();A._GetAutoObject(C.A7).FD();A._GetAutoObject(A.Device.Device).Am.Bk(
this.Ady);},A_V:function(E){if(A.aa0(this.Avi,E))return;this.Avi=E;},_Init:function(
aArg){this.__proto__=C.ASJ;this.Init(aArg);A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ady)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Avi)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::NewAnimalMotherHelper"};C.ANn={Init:function(aArg){
var B;A.zX([this,this.BfH],[B=A._GetAutoObject(A.Device.Device),B.AS6,B.A05],0);
this.BfH(this);},Cj:function(){A.ab5("%s",Bt6);},EX:function(Adc){C.VO.EX.call(this
,Adc);var O;for(O=16;O>0;O--)this.Ig.Set(O,this.Ig.Get(O-1));this.Ig.Set(0,0);if(
this.CB<17)this.CB++;else A.ab5("%s",Bt7);},AEn:function(Ek){switch(Ek){case 2048:
case 8192:case 1024:case 16384:case 131072:return false;default:return true;}},BfH:
function(G){this.EX(A._GetAutoObject(A.Device.Device).AuZ);A.we(this,0);},_Init:
function(aArg){C.VO._Init.call(this,aArg);this.__proto__=C.ANn;this.Init(aArg);}
,_className:"Application::AutoActionsSelectableClass"};C.Avb={_Init:function(){C.
ANn._Init.call(this,0);},_ReInit:function(){},_variants:function(){return this;}
,_this:null};C.JV={C_:null,V:null,A8L:true,T:function(E){C.Jb.T.call(this,E);this.
V.R(E);},Dh:function(E){C.Jb.Dh.call(this,E);this.V.L(E);},Bon:function(E){if(this.
A8L===E)return;this.A8L=E;this.C_.Y(E);},_Init:function(aArg){C.Jb._Init.call(this
,aArg);A.acg.C_._Init.call(this.C_={I:this},0);C.CG._Init.call(this.V={I:this},0
);this.__proto__=C.JV;this.C_.DE(Bt8);this.C_.DO(Bt9);this.C_.L(A.jb.Bc);this.V.
A1(0x3F);this.V.H(Bt_);this.V.A6(0x11);this.V.L(A.jb.Text);this.J(this.C_,0);this.
J(this.V,0);this.V.S(A.aaL(A.fl.Kw));this.V.AZ(A.aaL(A.fl.HM));this.V.Co(A.aaL(A.
fl.Bh));},_Done:function(){this.__proto__=C.Jb;this.C_._Done();this.V._Done();C.
Jb._Done.call(this);},_ReInit:function(){C.Jb._ReInit.call(this);this.C_._ReInit(
);this.V._ReInit();this.V.S(A.aaL(A.fl.Kw));this.V.AZ(A.aaL(A.fl.HM));this.V.Co(
A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.Jb._Mark.call(this,D);if((B=this.C_).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoTableItem"};C.AP5={Aha:null,Dg:null,AbI:null,Fq:null,Fe:
null,Init:function(aArg){var B;A.zX([this,this.A5v],[B=A._GetAutoObject(A.Device.
Device),B.AE$,B.AJq],0);A.pe([this,this.A5v],this);},Dh:function(E){C.YJ.Dh.call(
this,E);this.Dg.L(E);},AFf:function(G){A.pe([this,this.A5v],this);},ABs:function(
G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q){Filter=(F=this.Q,F[1].
call(F[0])).Fc();FilterCriterion=(A.Device.Int32FilterCriterion.isPrototypeOf(B=
Filter.DN(1,4))?B:null);if(!!FilterCriterion)Filter.ND(FilterCriterion);A._GetAutoObject(
A.Device.Device).Am.Bk(Filter);}},C7:function(G){var B;var F;C.YJ.C7.call(this,G
);if(!(F=this.Q,F[1].call(F[0]))){this.Dg.Ax(A.aaL(A.ach.Aj6));return;}var BAe=(
A.Device.BoolFilterCriterion.isPrototypeOf(B=(F=this.Q,F[1].call(F[0])).DN(38,0)
)?B:null);var BcP=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(B=(F=this.Q,
F[1].call(F[0])).DN(14,0))?B:null);if(!!BAe)this.Dg.Ax(A.aaL(A.ach.ADG));else if(
!!BcP&&(BcP.A4===1))this.Dg.Ax(A.aaL(A.ach.AQI));else this.Dg.Ax(A.aaL(A.ach.Aj6
));},A5v:function(G){var F;var Filter=null;var AO8;switch(A._GetAutoObject(A.Device.
Device).Acb){case 0:Filter=A._GetAutoObject(A.Device.Helper).ADr();break;case 1:
Filter=A._GetAutoObject(A.Device.Helper).APi();break;case 2:Filter=A._GetAutoObject(
A.Device.Helper).MJ();break;default:throw new Error(A04+A._GetAutoObject(A.Device.
Device).Acb.toFixed());}var Aje=this.Akz();if(Aje>0){AO8=A._NewObject(A.Device.Int32FilterCriterion
,0);AO8.Initialize(1,4,Aje,false);Filter.CX(AO8);}if(!!this.Q)(F=this.Q,F[2].call(
F[0],Filter));this.AX.Afd(false);},OD:function(G){if(!this.Akz())this.AX.Afd(true
);this.Bb(this.AX);this.An();},Nb:function(G){this.AX.Afd(false);this.Bb(this.Aha
);this.An();},_Init:function(aArg){C.YJ._Init.call(this,aArg);C.Arv._Init.call(this.
Aha={I:this},0);A.acg.Ap._Init.call(this.Dg={I:this},0);C.AbI._Init.call(this.AbI={
I:this},0);A.Core.BG._Init.call(this.Fq={I:this},0);A.Core.BG._Init.call(this.Fe={
I:this},0);this.__proto__=C.AP5;var B;this.H(Bt$);this.AX.H(Bua);this.Ui.H(Bub);
this.Gy.Y(false);this.Aha.H(Buc);this.Dg.H(Bud);this.AbI.Au(A._GetAutoObject(A.Device.
Device).Acb);this.Fq.Filter=6;this.Fe.Filter=7;this.Iw(this.A$,-1);this.J(this.Aha
,-1);this.J(this.Dg,-1);this.Aha.CI(this.AbI);this.Aha.Au([B=this.AbI,B.Cb,B.Cd]
);this.Dg.Ax(A.aaL(A.ach.Aj6));this.Fq.BH=[this,this.OD];this.Fe.BH=[this,this.Nb
];this.Init(aArg);},_Done:function(){this.__proto__=C.YJ;this.Aha._Done();this.Dg.
_Done();this.AbI._Done();this.Fq._Done();this.Fe._Done();C.YJ._Done.call(this);}
,_ReInit:function(){C.YJ._ReInit.call(this);this.Aha._ReInit();this.Dg._ReInit();
this.AbI._ReInit();this.Fq._ReInit();this.Fe._ReInit();},_Mark:function(D){var B;
C.YJ._Mark.call(this,D);if((B=this.Aha)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbI)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::HeaderSearchAnimalDriedOff"};C.AbI={Ae_:null
,Init:function(aArg){var B;A.zX([this,this.Bfl],[B=A._GetAutoObject(A.Device.Device
),B.AE$,B.AJq],0);A.pe([this,this.Bfl],this);},Dx:function(){return 3;},Au:function(
E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axf(E);},ADq:function(
aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return null;return this.Ae_.As1(aIndex
);},ADs:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return-1;return this.
Ae_.As2(aIndex);},Bfl:function(G){this.Q=A._GetAutoObject(A.Device.Device).Acb;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.Ae_._Init.call(this.Ae_={I:this},0);this.__proto__=C.AbI;this.BK.Set(0,
0);this.BK.Set(1,1);this.BK.Set(2,2);this.Init(aArg);},_Done:function(){this.__proto__=
C.Cp;this.Ae_._Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(
this);this.Ae_._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=
this.Ae_)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::FilterDriedOffSelection"
};C.AQe={Eu:null,IZ:null,_Init:function(aArg){C.EE._Init.call(this,aArg);C.CG._Init.
call(this.Eu={I:this},0);A.acg.Text._Init.call(this.IZ={I:this},0);this.__proto__=
C.AQe;this.H(Or);this.Background.H(Or);this.Eu.H(AIV);this.Eu.R(A.aaR(A.acf.A73)
);this.Eu.A6(0x12);this.Eu.L(A.jb.Text);this.IZ.A1(0x3F);this.IZ.H(AIW);this.IZ.
Hp(5);this.IZ.A6(0x14);this.IZ.R(A.aaR(A.acf.AHh));this.IZ.L(A.jb.Text);this.J(this.
Eu,0);this.J(this.IZ,0);this.Eu.S(A.aaL(A.fl.Ag));this.Eu.AZ(A.aaL(A.fl.HM));this.
Eu.Co(A.aaL(A.fl.Bh));this.IZ.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=
C.EE;this.Eu._Done();this.IZ._Done();C.EE._Done.call(this);},_ReInit:function(){
C.EE._ReInit.call(this);this.Eu._ReInit();this.IZ._ReInit();this.Eu.R(A.aaR(A.acf.
A73));this.IZ.R(A.aaR(A.acf.AHh));this.Eu.S(A.aaL(A.fl.Ag));this.Eu.AZ(A.aaL(A.fl.
HM));this.Eu.Co(A.aaL(A.fl.Bh));this.IZ.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;C.EE._Mark.call(this,D);if((B=this.Eu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
IZ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineMotherSelectSmall"
};C.MotherScanScreen={Ka:null,Bhr:function(){if(A._GetAutoObject(A.Device.Helper
).W.NaisId>0)this.Bf7(this);else A._GetAutoObject(A.Device.Device).AW(63,true,A.
jV,0,[this,this.VA]);},Bf7:function(G){A._GetAutoObject(C.A7).FD();},VA:function(
G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if((!!As&&(As.Id===63)
)&&(As.PopupState===7))this.Bf7(this);},_Init:function(aArg){C.Mx._Init.call(this
,aArg);A.acg.Text._Init.call(this.Ka={I:this},0);this.__proto__=C.MotherScanScreen;
this.Du(C.AP4);this.Jq.H(Bue);this.Jq.AkQ(2);this.AcR.Y(false);this.ASo=12;this.
Number.H(Buf);this.Number.R(A.aaR(A.acf.Ban));this.A52=false;this.Ka.H(Bug);this.
Ka.Hp(5);this.Ka.LB(true);this.Ka.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.
aaR(A.acf.ACb));this.Ka.L(A.jb.Text);this.Iw(this.Jq,-1);this.Iw(this.I4,-1);this.
Iw(this.AcR,-1);this.J(this.Ka,0);this.Ka.S(A.aaL(A.fl.Ag));},_Done:function(){this.
__proto__=C.Mx;this.Ka._Done();C.Mx._Done.call(this);},_ReInit:function(){C.Mx._ReInit.
call(this);this.Ka._ReInit();this.Number.R(A.aaR(A.acf.Ban));this.Ka.R(((A.aaR(A.
acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.ACb));this.Ka.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.Mx._Mark.call(this,D);if((B=this.Ka)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::MotherScanScreen"};C.AP4={_Init:function(aArg){C.Arg.
_Init.call(this,aArg);this.__proto__=C.AP4;this.DT.EF(1);},_className:"Application::HeaderScannedCowId"
};C.Jq={Ab4:null,Ab3:null,Ab2:null,QW:null,CountryToString:null,As4:0,CS:function(
){this.An();},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.QW.R(this.CountryToString.
LI(A._GetAutoObject(A.Device.Converter).A8p(A._GetAutoObject(A.Device.Device).Language
))+Buh);},AkQ:function(E){if(this.As4===E)return;this.As4=E;var bitmap=null;var A2Q=
Bui;var A2P=null;var A2R=false;switch(E){case 0:bitmap=A.aaL(A.ach.Art);break;case
1:{bitmap=A.aaL(A.ach.ARl);A2Q=Buj;A2P=A.aaL(A.fl.Ak);A2R=true;}break;case 2:{bitmap=
A.aaL(A.ach.ARm);A2Q=Buk;A2P=A.aaL(A.fl.Bh);A2R=true;}break;default:throw new Error(
Bul+E.toFixed());}this.Ab2.Ax(bitmap);this.Ab3.Ax(bitmap);this.Ab4.Ax(bitmap);this.
QW.H(A.abJ(this.QW.M,A2Q));this.QW.S(A2P);this.QW.Y(A2R);this.H(A.abK(this.M,bitmap.
FrameSize));},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Ab4={I:this},0);A.acg.Ap._Init.call(this.Ab3={I:this},0);A.acg.Ap._Init.
call(this.Ab2={I:this},0);A.acg.Text._Init.call(this.QW={I:this},0);A.Device.CountryToString.
_Init.call(this.CountryToString={I:this},0);this.__proto__=C.Jq;this.H(AJg);this.
Ab4.A1(0x3);this.Ab4.H(AJg);this.Ab4.L(A.jb.Ib);this.Ab4.Cx(2);this.Ab3.A1(0x3);
this.Ab3.H(AJg);this.Ab3.L(A.jb.Aeq);this.Ab3.Cx(1);this.Ab2.A1(0x3);this.Ab2.H(
AJg);this.Ab2.L(A.jb.Text);this.Ab2.Cx(0);this.QW.A1(0x14);this.QW.H(Bum);this.QW.
L(0xFF020202);this.QW.Y(false);this.J(this.Ab4,0);this.J(this.Ab3,0);this.J(this.
Ab2,0);this.J(this.QW,0);this.Ab4.Ax(A.aaL(A.ach.Art));this.Ab3.Ax(A.aaL(A.ach.Art
));this.Ab2.Ax(A.aaL(A.ach.Art));this.QW.S(A.aaL(A.fl.Ak));},_Done:function(){this.
__proto__=A.Core.P;this.Ab4._Done();this.Ab3._Done();this.Ab2._Done();this.QW._Done(
);this.CountryToString._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Ab4._ReInit();this.Ab3._ReInit();this.Ab2._ReInit(
);this.QW._ReInit();this.CountryToString._ReInit();this.QW.S(A.aaL(A.fl.Ak));this.
CS();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ab4)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ab3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ab2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.QW)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderImage"
};C.As4={Transponder:0,BHr:1,BHs:2};C.AP0={Ap:null,Dh:function(E){C.BS.Dh.call(this
,E);this.Ap.L(E);},_Init:function(aArg){C.BS._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Ap={I:this},0);this.__proto__=C.AP0;this.Ap.H(AyZ);this.J(this.Ap,0);this.
Ap.Ax(A.aaL(A.ach.APR));},_Done:function(){this.__proto__=C.BS;this.Ap._Done();C.
BS._Done.call(this);},_ReInit:function(){C.BS._ReInit.call(this);this.Ap._ReInit(
);},_Mark:function(D){var B;C.BS._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderNewAnimalLoss"};C.SetSaveNaisIdScreen={
Im:0,AaW:4,Ami:function(G){C.Rp.Ami.call(this,G);if(A._GetAutoObject(A.Device.Helper
).BeS()){this.Im=A._GetAutoObject(A.Device.Helper).W5.Id;var AiK=A._GetAutoObject(
A.Device.Helper).A8n(this.Im,A._GetAutoObject(A.Device.Helper).W);if(AiK){A._GetAutoObject(
A.Device.Device).AW(21,true,A._GetAutoObject(A.Device.Converter).Acc(this.Im),0,[
this,this.VA]);return;}AiK=A._GetAutoObject(A.Device.Helper).BkW(this.Im,A._GetAutoObject(
A.Device.Helper).W);if(AiK&&(A._GetAutoObject(A.Device.Helper).W.TransponderId!==
this.Im)){A._GetAutoObject(A.Device.Device).AW(25,true,A._GetAutoObject(A.Device.
Converter).Aye(this.Im),0,[this,this.VA]);return;}this.AaW=A._GetAutoObject(A.Device.
Helper).ARZ(this.Im);switch(this.AaW){case 0:A._GetAutoObject(A.Device.Device).AW(
45,true,this.Im.toFixed().length.toFixed(),0,[this,this.VA]);break;case 1:case 2:{
var BJ=A._GetAutoObject(A.Device.Converter).As6(this.Im);A._GetAutoObject(A.Device.
Device).AW(46,true,BJ.toFixed(),0,[this,this.VA]);}break;case 3:this.Bhj();break;
default:throw new Error(AIJ+this.AaW.toFixed());}}},Ey:function(G){A._GetAutoObject(
C.A7).FD();},VA:function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null
);if(!!As)switch(As.PopupState){case 4:if(this.AaW===2)this.Bhj();else A._GetAutoObject(
A.Device.Device).AhX();break;case 5:this.Ey(this);break;default:;}},Bhj:function(
){A._GetAutoObject(A.Device.Helper).W.Nx(this.Im);if(!A._GetAutoObject(A.Device.
Helper).W.TransponderId)A._GetAutoObject(A.Device.Helper).W.Nz(this.Im);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(A.Device.
Device).AW(68,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),0,null
);this.Ey(this);},_Init:function(aArg){C.Rp._Init.call(this,aArg);this.__proto__=
C.SetSaveNaisIdScreen;this.N.Y(true);this.Du(C.IU);this.Number.R(A.aaR(A.acf.Bah
));this.Jq.H(Bun);this.I4.H(Buo);this.AkQ(1);this.N.CE=[this,this.Ey];this.N.C5(
A.aaL(A.ach.E6));},_ReInit:function(){C.Rp._ReInit.call(this);this.Number.R(A.aaR(
A.acf.Bah));},_className:"Application::SetSaveNaisIdScreen"};C.AOD={L3:function(
G){C.Aq0.L3.call(this,G);A.pe([this,this.BC9],this);},BC9:function(G){this.JS(this.
Ei);},_Init:function(aArg){C.Aq0._Init.call(this,aArg);this.__proto__=C.AOD;},_className:
"Application::EditAnimalDataNaisIdScreen"};C.U4={Animal:null,WhereAboutsToString:
null,Ge:function(aIndex){return this.WhereAboutsToString.BT(this.C9(aIndex));},Au:
function(E){C.Cp.Au.call(this,E);if(!!this.Animal)this.Animal.NA(E);},A5D:function(
G){if(!!this.Animal)this.Q=this.Animal.WhereAbouts;else this.Q=0;A.abo([this,this.
Cb,this.Cd],0);},Mc:function(E){var B;if(this.Animal===E)return;if(!!this.Animal
)A.z$([this,this.A5D],[B=this.Animal,B.AwG,B.NA],0);this.Animal=E;if(!!this.Animal
)A.zX([this,this.A5D],[B=this.Animal,B.AwG,B.NA],0);A.pe([this,this.A5D],this);}
,_Init:function(aArg){C.Cp._Init.call(this,aArg);A.Device.WhereAboutsToString._Init.
call(this.WhereAboutsToString={I:this},0);this.__proto__=C.U4;this.BK.Set(0,1);this.
BK.Set(1,2);this.BK.Set(2,3);this.BK.Set(3,4);this.BK.Set(4,5);},_Done:function(
){this.__proto__=C.Cp;this.WhereAboutsToString._Done();C.Cp._Done.call(this);},_ReInit:
function(){C.Cp._ReInit.call(this);this.WhereAboutsToString._ReInit();},_Mark:function(
D){var B;C.Cp._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.WhereAboutsToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WhereaboutsArray"
};C.U5={Dx:function(){return 6;},_Init:function(aArg){C.U4._Init.call(this,aArg);
this.__proto__=C.U5;this.BK.Set(0,0);this.BK.Set(1,1);this.BK.Set(2,2);this.BK.Set(
3,3);this.BK.Set(4,4);this.BK.Set(5,5);},_className:"Application::WhereaboutsLiving"
};C.Ac3={Dx:function(){return 5;},_Init:function(aArg){C.U4._Init.call(this,aArg
);this.__proto__=C.Ac3;this.BK.Set(0,6);this.BK.Set(1,7);this.BK.Set(2,8);this.BK.
Set(3,9);this.BK.Set(4,10);},_className:"Application::WhereaboutsLoss"};C.Ad$={AnimalIdAutoGenerationMethodToString:
null,Init:function(aArg){var B;A.zX([this,this.Bdx],[B=A._GetAutoObject(A.Device.
Device),B.AS7,B.A06],0);A.pe([this,this.Bdx],this);},Dx:function(){return 2;},C9:
function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.AnimalIdAutoGenerationMethodToString.
BT(aIndex);},D0:function(A8){return A8;},H8:function(){return 1;},Au:function(E){
C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).AwJ(E);},Bdx:function(G){
this.Q=A._GetAutoObject(A.Device.Device).AgP;A.abo([this,this.Cb,this.Cd],0);},_Init:
function(aArg){C.AC._Init.call(this,aArg);A.Device.AnimalIdAutoGenerationMethodToString.
_Init.call(this.AnimalIdAutoGenerationMethodToString={I:this},0);this.__proto__=
C.Ad$;this.Init(aArg);},_Done:function(){this.__proto__=C.AC;this.AnimalIdAutoGenerationMethodToString.
_Done();C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.
AnimalIdAutoGenerationMethodToString._ReInit();},_Mark:function(D){var B;C.AC._Mark.
call(this,D);if((B=this.AnimalIdAutoGenerationMethodToString)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalIDAutoAssigmentMode"};C.AG7={FQ:null
,ED:null,EartagNrAssignmentMode:null,Fq:null,Fe:null,HK:null,AX:null,Ku:null,Nr:
null,A_:0,AM:0,Init:function(aArg){},Aj:function(Ae){C.Ej.Aj.call(this,Ae);if(this.
A_===1){if(this.Hn){this.AX.FT(A.jb.CM);this.HK.CW(A.jb.CM);this.Background.L(A.
jb.CV);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CV);this.HK.CW(A.jb.CV);this.Background.
L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Hn){this.AX.FT(A.jb.CM);this.HK.CW(
A.jb.CM);}else{this.AX.FT(A.jb.CV);this.HK.CW(A.jb.CV);}this.Bb(null);}this.Nr.L(
this.V.AR);},H1:function(G){C.Ej.H1.call(this,G);if(!this.A_)this.F0(this);else this.
Hf(this);},DL:function(G){var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.
N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.
N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(
F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=
null;}break;default:this.FQ.Ak2((F=this.N,F[1].call(F[0])));}},F0:function(G){this.
Ez(1);},Hf:function(G){this.Ez(0);},Ez:function(EP){var F;if(!this.A_&&!!this.N)
this.FQ.AjM((F=this.N,F[1].call(F[0])));this.A_=EP;if(this.A_<0)this.A_=0;else if(
this.A_>1)this.A_=1;switch(this.A_){case 0:this.Bb(null);break;case 1:{this.Bb(this.
AX);if(!this.AM)this.AX.S7(2);else this.AX.S7(7);}break;default:throw new Error(
AtE+this.A_.toFixed());}this.DL(this);this.An();},By:function(E){if(this.AM===E)
return;this.AM=E;},OD:function(G){this.ABB(2);},Nb:function(G){this.ABB(7);},ABB:
function(GD){var B;var AzV=(A.Core.P.isPrototypeOf(B=this.AV)?B:null);if(!!AzV){
var AAO=(A.Core.P.isPrototypeOf(B=this.QY(AzV,GD,0x15))?B:null);if(!!AAO){this.Bb(
AAO);return true;}}return false;},Agi:function(G){var F;if(!this.ED||!this.EartagNrAssignmentMode
)return;switch((F=this.EartagNrAssignmentMode,F[1].call(F[0]))){case 0:this.Nr.Ax(
A._GetAutoObject(A.Device.Converter).Am9(2));break;case 1:this.Nr.Ax(A._GetAutoObject(
A.Device.Converter).Am9((F=this.ED,F[1].call(F[0]))));break;default:throw new Error(
BbD+(F=this.EartagNrAssignmentMode,F[1].call(F[0])).toFixed());}A.pe([this,this.
A4$],this);},A4$:function(G){var B;var F;if(!this.ED||!this.EartagNrAssignmentMode
){this.Ku.Aff(null);return;}switch((F=this.EartagNrAssignmentMode,F[1].call(F[0]
))){case 0:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.AnF,B.AoO]);this.Ku.
Aff([B=A._GetAutoObject(A.Device.Device),B.AE7,B.AJn]);}break;case 1:switch((F=this.
ED,F[1].call(F[0]))){case 1:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.Aww
,B.Ay_]);this.Ku.Aff([B=A._GetAutoObject(A.Device.Device),B.ATa,B.A07]);}break;case
0:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.Awx,B.Ay$]);this.Ku.Aff([B=
A._GetAutoObject(A.Device.Device),B.ATb,B.A08]);}break;case 2:{this.AX.Au([B=A._GetAutoObject(
A.Device.Device),B.AnF,B.AoO]);this.Ku.Aff([B=A._GetAutoObject(A.Device.Device),
B.AE7,B.AJn]);}break;default:throw new Error(Bup+(F=this.ED,F[1].call(F[0])).toFixed(
));}break;default:throw new Error(BbD+(F=this.EartagNrAssignmentMode,F[1].call(F[
0])).toFixed());}},UE:function(E){if(A.aaZ(this.ED,E))return;if(!!this.ED)A.z$([
this,this.Agi],this.ED,0);this.ED=E;if(!!E)A.zX([this,this.Agi],this.ED,0);if(!!
E)A.pe([this,this.Agi],this);},AkG:function(E){if(A.aaZ(this.EartagNrAssignmentMode
,E))return;if(!!this.EartagNrAssignmentMode)A.z$([this,this.Agi],this.EartagNrAssignmentMode
,0);this.EartagNrAssignmentMode=E;if(!!E)A.zX([this,this.Agi],this.EartagNrAssignmentMode
,0);if(!!E)A.pe([this,this.Agi],this);},Uy:function(){return this.AM;},_Init:function(
aArg){C.Ej._Init.call(this,aArg);A.Core.BG._Init.call(this.Fq={I:this},0);A.Core.
BG._Init.call(this.Fe={I:this},0);C.Arv._Init.call(this.HK={I:this},0);C.Av8._Init.
call(this.AX={I:this},0);C.Avm._Init.call(this.Ku={I:this},0);A.acg.Ap._Init.call(
this.Nr={I:this},0);this.__proto__=C.AG7;var B;this.H(Va);this.V.Aq(false);this.
V.R(Atu);this.V.L(A.jb.Bm);this.Fq.Filter=6;this.Fe.Filter=7;this.HK.H(Buq);this.
AX.H(Bur);this.Nr.H(Bus);this.J(this.HK,0);this.J(this.AX,0);this.J(this.Nr,0);this.
FQ=A._NewObject(C.AeK,0);this.Fq.BH=[this,this.OD];this.Fe.BH=[this,this.Nb];this.
HK.CI(this.Ku);this.HK.Au([B=this.Ku,B.Cb,B.Cd]);this.AX.Au([this,this.Uy,this.By
]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.Fq._Done();this.Fe.
_Done();this.HK._Done();this.AX._Done();this.Ku._Done();this.Nr._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.Fq._ReInit();this.Fe.
_ReInit();this.HK._ReInit();this.AX._ReInit();this.Ku._ReInit();this.Nr._ReInit(
);},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.ED)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.EartagNrAssignmentMode)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ku)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nr)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemIDAutoGeneration"};C.AOt={WI:
null,Zs:null,Zp:null,Uq:null,Init:function(aArg){this.Bb(this.WI);},AEZ:function(
G){var Bfh=(C.Anv.isPrototypeOf(G)?G:null);if(!!Bfh)A._GetAutoObject(A.Device.Device
).AW(Bfh.AdS,true,A.jV,0,null);},DG:function(G){if((this.Cs.CR===7)&&(this.AV===
this.Uq))A._GetAutoObject(A.Device.Device).AW(10,true,A.jV,0,null);else if((this.
Cs.CR===6)&&(this.AV===this.Uq))A._GetAutoObject(C.A7).Cc(91);C.En.DG.call(this,
G);},_Init:function(aArg){C.En._Init.call(this,aArg);C.Anv._Init.call(this.WI={I:
this},0);C.Anv._Init.call(this.Zs={I:this},0);C.Anv._Init.call(this.Zp={I:this},
0);C.Anv._Init.call(this.Uq={I:this},0);this.__proto__=C.AOt;this.Du(C.APF);this.
WI.H(IA);this.WI.Af(true);this.WI.T(A.aaR(A.acf.AhW));this.WI.Bi(false);this.WI.
AdS=79;this.Zs.H(Qt);this.Zs.Af(true);this.Zs.T(A.aaR(A.acf.BaA));this.Zs.Bi(true
);this.Zs.AdS=77;this.Zp.H(Aaw);this.Zp.Af(true);this.Zp.T(A.aaR(A.acf.A7Y));this.
Zp.Bi(false);this.Zp.AdS=78;this.Uq.H(Alt);this.Uq.Af(true);this.Uq.T(A.aaR(A.acf.
About));this.Uq.Bi(true);this.Uq.AdS=3;this.J(this.WI,-1);this.J(this.Zs,-1);this.
J(this.Zp,-1);this.J(this.Uq,-1);this.WI.AQ=[this,this.AEZ];this.Zs.AQ=[this,this.
AEZ];this.Zp.AQ=[this,this.AEZ];this.Uq.AQ=[this,this.AEZ];this.Init(aArg);},_Done:
function(){this.__proto__=C.En;this.WI._Done();this.Zs._Done();this.Zp._Done();this.
Uq._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this);this.
WI._ReInit();this.Zs._ReInit();this.Zp._ReInit();this.Uq._ReInit();this.WI.T(A.aaR(
A.acf.AhW));this.Zs.T(A.aaR(A.acf.BaA));this.Zp.T(A.aaR(A.acf.A7Y));this.Uq.T(A.
aaR(A.acf.About));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=this.WI
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zs)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Zp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Uq)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceInfoScreen"};C.APF={_Init:function(aArg){C.Kx.
_Init.call(this,aArg);this.__proto__=C.APF;this.Text.R(A.aaR(A.acf.Info));},_ReInit:
function(){C.Kx._ReInit.call(this);this.Text.R(A.aaR(A.acf.Info));},_className:"Application::HeaderDeviceInfoMenu"
};C.AOr={FactoryResetScope:null,Ut:null,WF:null,Uv:null,Init:function(aArg){this.
Bb(this.Ut);A.pe([this,this.M2],this);},BlF:function(G){switch(this.FactoryResetScope.
C9(this.FactoryResetScope.Q)){case 1:A._GetAutoObject(A.Device.Device).AW(33,true
,A.jV,0,[this,this.A4U]);break;case 0:A._GetAutoObject(A.Device.Device).AW(7,true
,A.jV,0,[this,this.A4U]);break;case 2:A._GetAutoObject(A.Device.Device).AW(115,true
,A.jV,0,[this,this.A4U]);break;default:A.ab5("%s%i",But,this.FactoryResetScope.Q
);}},A4U:function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!
!As&&(As.PopupState===7))switch(As.Id){case 7:{A._GetAutoObject(A.Device.Device).
BpL();A._GetAutoObject(A.Device.Device).AW(8,true,A.jV,0,null);A._GetAutoObject(
C.A7).Cc(37);}break;case 33:{A._GetAutoObject(A.Device.Helper).BpK();A._GetAutoObject(
A.Device.Device).Ar_(0);A._GetAutoObject(A.Device.Device).Ar$(0);A._GetAutoObject(
A.Device.Device).Asa(0);A._GetAutoObject(A.Device.Device).Ase(0);A._GetAutoObject(
A.Device.Device).Asf(0);A._GetAutoObject(A.Device.Device).Asg(0);A._GetAutoObject(
A.Device.Device).UC(5);A._GetAutoObject(A.Device.Device).AwY(0);A._GetAutoObject(
A.Device.Device).AwZ(0);A._GetAutoObject(A.Device.Device).Aw0(0);A._GetAutoObject(
A.Device.Device).Axg(1);A._GetAutoObject(A.Device.Device).Axh(1);A._GetAutoObject(
A.Device.Device).Axi(1);A._GetAutoObject(A.Device.Device).AW(34,true,A.jV,0,null
);}break;case 115:{A._GetAutoObject(A.Device.Device).BpJ();A._GetAutoObject(A.Device.
Device).AW(116,true,A.jV,0,null);A._GetAutoObject(C.A7).Cc(37);}break;default:A.
ab5("%s%e",AIK,As.Id);}},_Init:function(aArg){C.En._Init.call(this,aArg);C.FactoryResetScope.
_Init.call(this.FactoryResetScope={I:this},0);C.Nw._Init.call(this.Ut={I:this},0
);C.Nw._Init.call(this.WF={I:this},0);C.BW._Init.call(this.Uv={I:this},0);this.__proto__=
C.AOr;var B;this.Du(C.APD);this.Ut.H(IA);this.Ut.Af(true);this.Ut.T(A.aaR(A.acf.
ACY));this.Ut.Bi(false);this.Ut.Ny(93);this.WF.H(Qt);this.WF.Af(true);this.WF.T(
A.aaR(A.acf.Ad_));this.WF.Bi(true);this.WF.Ny(92);this.Uv.H(A03);this.Uv.Af(true
);this.Uv.Bm1(true);this.Uv.T(A.aaR(A.acf.A7p));this.Uv.Bi(false);this.J(this.Ut
,-1);this.J(this.WF,-1);this.J(this.Uv,-1);this.Ut.AQ=[B=this.Ut,B.NC];this.WF.AQ=[
B=this.WF,B.NC];this.Uv.AQ=[this,this.BlF];this.Uv.Au([B=this.FactoryResetScope,
B.Cb,B.Cd]);this.Uv.CI(this.FactoryResetScope);this.Init(aArg);},_Done:function(
){this.__proto__=C.En;this.FactoryResetScope._Done();this.Ut._Done();this.WF._Done(
);this.Uv._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this
);this.FactoryResetScope._ReInit();this.Ut._ReInit();this.WF._ReInit();this.Uv._ReInit(
);this.Ut.T(A.aaR(A.acf.ACY));this.WF.T(A.aaR(A.acf.Ad_));this.Uv.T(A.aaR(A.acf.
A7p));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=this.FactoryResetScope
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ut)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.WF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Uv)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceDataManagementScreen"};C.APD={_Init:function(
aArg){C.Kx._Init.call(this,aArg);this.__proto__=C.APD;this.Text.R(A.aaR(A.acf.ACZ
));},_ReInit:function(){C.Kx._ReInit.call(this);this.Text.R(A.aaR(A.acf.ACZ));},
_className:"Application::HeaderDeviceDatamanagementMenu"};C.Ari={Q_:null,Wu:null
,_Init:function(aArg){C.Ua._Init.call(this,aArg);C.CG._Init.call(this.Q_={I:this
},0);C.CG._Init.call(this.Wu={I:this},0);this.__proto__=C.Ari;this.Q_.H(Buu);this.
Q_.R(A.aaR(A.acf.Bas));this.Q_.A6(0x12);this.Q_.L(A.jb.Text);this.Wu.H(Bby);this.
Wu.R(A.aaR(A.acf.Aoj));this.Wu.L(A.jb.Text);this.J(this.Q_,0);this.J(this.Wu,0);
this.Q_.S(A.aaL(A.fl.Ag));this.Q_.AZ(A.aaL(A.fl.Ak));this.Q_.Co(A.aaL(A.fl.Bh));
this.Wu.S(A.aaL(A.fl.Ag));this.Wu.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=
C.Ua;this.Q_._Done();this.Wu._Done();C.Ua._Done.call(this);},_ReInit:function(){
C.Ua._ReInit.call(this);this.Q_._ReInit();this.Wu._ReInit();this.Q_.R(A.aaR(A.acf.
Bas));this.Wu.R(A.aaR(A.acf.Aoj));this.Q_.S(A.aaL(A.fl.Ag));this.Q_.AZ(A.aaL(A.fl.
Ak));this.Q_.Co(A.aaL(A.fl.Bh));this.Wu.S(A.aaL(A.fl.Ag));this.Wu.AZ(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.Ua._Mark.call(this,D);if((B=this.Q_)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Wu)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdAnimalInfosGenderType"
};C.AP$={Q$:null,_Init:function(aArg){C.Ua._Init.call(this,aArg);C.CG._Init.call(
this.Q$={I:this},0);this.__proto__=C.AP$;this.Q$.H(Buv);this.Q$.R(A.aaR(A.acf.Ux
));this.Q$.A6(0x12);this.Q$.L(A.jb.Text);this.J(this.Q$,0);this.Q$.S(A.aaL(A.fl.
Ag));this.Q$.AZ(A.aaL(A.fl.Ak));this.Q$.Co(A.aaL(A.fl.Bh));},_Done:function(){this.
__proto__=C.Ua;this.Q$._Done();C.Ua._Done.call(this);},_ReInit:function(){C.Ua._ReInit.
call(this);this.Q$._ReInit();this.Q$.R(A.aaR(A.acf.Ux));this.Q$.S(A.aaL(A.fl.Ag)
);this.Q$.AZ(A.aaL(A.fl.Ak));this.Q$.Co(A.aaL(A.fl.Bh));},_Mark:function(D){var B;
C.Ua._Mark.call(this,D);if((B=this.Q$)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdAnimalInfosShortNaisId"};C.AqM={IV:null,AbV:null,Ec:null
,Bl:function(aSize){C.Ni.Bl.call(this,aSize);this.IV.H([this.GC.M[2],0,this.GC.M[
2]+(((aSize[0]*20)/100)|0),aSize[1]]);this.Ec.H([this.IV.M[2]-1,0,this.IV.M[2]+1
,aSize[1]]);this.AbV.H([this.IV.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ni.
Aj.call(this,Ae);this.AbV.L(this.GC.AR);this.IV.L(this.GC.AR);},Ci:function(Ad){
C.Ni.Ci.call(this,Ad);if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Ih=this.AY.
Am_(Ad,14);var Auc=this.AY.APm(Ad,7);this.IV.Ax(A._GetAutoObject(A.Device.Converter
).Am9(Auc));this.AbV.Ax(A._GetAutoObject(A.Device.Converter).A57(Ih));this.An();
}},_Init:function(aArg){C.Ni._Init.call(this,aArg);A.acg.Ap._Init.call(this.IV={
I:this},0);A.acg.Ap._Init.call(this.AbV={I:this},0);A.acg.AL._Init.call(this.Ec={
I:this},0);this.__proto__=C.AqM;this.IV.H(BbA);this.IV.L(A.jb.Text);this.AbV.H(Buw
);this.AbV.L(A.jb.Text);this.Ec.H(Bux);this.Ec.L(A.jb.Bc);this.J(this.IV,0);this.
J(this.AbV,0);this.J(this.Ec,0);this.IV.Ax(A.aaL(A.aci.T4));this.AbV.Ax(A.aaL(A.
aci.T4));},_Done:function(){this.__proto__=C.Ni;this.IV._Done();this.AbV._Done();
this.Ec._Done();C.Ni._Done.call(this);},_ReInit:function(){C.Ni._ReInit.call(this
);this.IV._ReInit();this.AbV._ReInit();this.Ec._ReInit();},_Mark:function(D){var
B;C.Ni._Mark.call(this,D);if((B=this.IV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AbV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::CalfListAnimalInfosGenderTypeItem"};C.ANH={Z6:null,Bl:
function(aSize){C.Ni.Bl.call(this,aSize);this.Z6.H([this.GC.M[2],0,aSize[0],aSize[
1]]);},Aj:function(Ae){C.Ni.Aj.call(this,Ae);this.Z6.L(this.GC.AR);},Ci:function(
Ad){C.Ni.Ci.call(this,Ad);if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Kl=this.
AY.KZ(Ad,26);if(Kl>0)this.Z6.R(A.ab2(Kl.toFixed(),5));else this.Z6.R(RE);this.An(
);}},_Init:function(aArg){C.Ni._Init.call(this,aArg);A.acg.Text._Init.call(this.
Z6={I:this},0);this.__proto__=C.ANH;this.Z6.H(Buy);this.J(this.Z6,0);this.Z6.S(A.
aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Ni;this.Z6._Done();C.Ni._Done.
call(this);},_ReInit:function(){C.Ni._ReInit.call(this);this.Z6._ReInit();this.Z6.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ni._Mark.call(this,D);if((B=this.Z6
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListAnimalInfosShortNaisIdItem"
};C.ASB={Ap:null,Aj:function(Ae){C.Ae$.Aj.call(this,Ae);this.Ap.L(this.Text.AR);
},_Init:function(aArg){C.Ae$._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={
I:this},0);this.__proto__=C.ASB;this.Text.H(Buz);this.Ap.H(A0Y);this.J(this.Ap,0
);this.Ap.Ax(A.aaL(A.ach.Acv));},_Done:function(){this.__proto__=C.Ae$;this.Ap._Done(
);C.Ae$._Done.call(this);},_ReInit:function(){C.Ae$._ReInit.call(this);this.Ap._ReInit(
);},_Mark:function(D){var B;C.Ae$._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::NaisIDReadonlyElectronic"};C.YI={Text:
null,Dg:null,AP:null,Gy:null,D4:null,A$:null,Init:function(aArg){var B;A.zX([this
,this.NH],[B=A._GetAutoObject(A.Device.Device),B.AE3,B.AJk],0);A.zV([this,this.NH
],A._GetAutoObject(A.Device.Device).Am,0);A.pe([this,this.NH],this);},Dh:function(
E){C.BS.Dh.call(this,E);this.Dg.L(E);this.Text.L(E);this.Gy.L(E);this.D4.ZH(E);}
,WW:function(E){C.BS.WW.call(this,E);this.D4.CW(E);},DY:function(G){this.D4.T(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},NH:function(s){this.DY(s);}
,_Init:function(aArg){C.BS._Init.call(this,aArg);C.CG._Init.call(this.Text={I:this
},0);A.acg.Ap._Init.call(this.Dg={I:this},0);A.acg.C_._Init.call(this.AP={I:this
},0);A.acg.Ap._Init.call(this.Gy={I:this},0);C.D4._Init.call(this.D4={I:this},0);
A.acg.C_._Init.call(this.A$={I:this},0);this.__proto__=C.YI;this.Text.H(BuA);this.
Text.A6(0x11);this.Dg.H(AyV);this.AP.DE(Bbu);this.AP.DO(Bbv);this.AP.L(A.jb.Bc);
this.Gy.H(BuB);this.Gy.L(A.jb.CV);this.D4.A1(0x14);this.D4.H(BuC);this.D4.ZH(A.jb.
Bm);this.D4.CW(A.jb.Rx);this.D4.Hp(2);this.A$.DE(BuD);this.A$.DO(BuE);this.A$.L(
A.jb.Bc);this.J(this.Text,0);this.J(this.Dg,0);this.J(this.AP,0);this.J(this.Gy,
0);this.J(this.D4,0);this.J(this.A$,0);this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(
A.aaL(A.fl.Ak));this.Dg.Ax(A.aaL(A.ach.Aj6));this.Gy.Ax(A.aaL(A.ach.Gy));this.D4.
S(A.aaL(A.fl.Bh));this.Init(aArg);},_Done:function(){this.__proto__=C.BS;this.Text.
_Done();this.Dg._Done();this.AP._Done();this.Gy._Done();this.D4._Done();this.A$.
_Done();C.BS._Done.call(this);},_ReInit:function(){C.BS._ReInit.call(this);this.
Text._ReInit();this.Dg._ReInit();this.AP._ReInit();this.Gy._ReInit();this.D4._ReInit(
);this.A$._ReInit();this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));this.
D4.S(A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.BS._Mark.call(this,D);if((B=this.
Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::HeaderAnimalList"};C.AcI={FQ:null
,J9:null,J8:null,AkY:null,AkZ:null,Rl:null,QV:null,AbU:null,Wh:null,P3:null,P4:null
,SQ:null,GA:null,GB:null,JE:null,Al2:0,Al7:0,D_:0,DX:0,A_:0,Bl:function(aSize){var
B;this.DC.H([this.Hz.M[2]-10,this.Hz.M[1],this.H9.M[0]+10,this.Hz.M[3]]);this.DC.
AFO((B=this.DC.M)[2]-B[0]);this.DC.HL(this.DC.Gw,true,null,null);},Aj:function(Ae
){var B;C.BW.Aj.call(this,Ae);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;if(!!this.
Q)this.GK(this);if((this.A_===1)||(this.A_===2)){var A2b=this.A3a(this.A_);if(!!
A2b){this.AbU.Y(true);this.AbU.H(A2b.M);this.AbU.L(this.V.AR);this.Wh.Y(true);this.
Wh.H(A2b.M);}else{this.AbU.Y(false);this.Wh.Y(false);}this.Hz.Y(false);this.H9.Y(
false);}else{this.AbU.Y(false);this.Wh.Y(false);this.Hz.Y(Fz||GH);this.H9.Y(Fz||
GH);}},QK:function(G){if(!!this.Q){if(this.FM===1)A.pe([this,this.Vr],this);else
if(this.FM===4)A.pe([this,this.A1u],this);else if(this.FM===5)A.pe([this,this.A1s
],this);}C.BW.QK.call(this,G);},Kk:function(G){switch(this.A_){case 0:C.BW.Kk.call(
this,G);break;case 2:break;default:this.AdM(this);}},Kf:function(G){switch(this.
A_){case 0:C.BW.Kf.call(this,G);break;default:this.AiC(this);}},A2H:function(G){
var F;if(this.A_===1){var BQ=this.D_;this.D_=this.D_-10;if(this.D_<this.Al7)this.
D_=this.Al7;if(this.D_<A._GetAutoObject(A.Device.Device).AcZ)this.D_=A._GetAutoObject(
A.Device.Device).AcZ;if(this.DX!==BQ){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.
D_));A.abo(this.J9,0);}}if(this.A_===2){var BQ=this.DX;this.DX=this.DX-10;if(this.
DX<this.D_)this.DX=this.D_;if(this.DX!==BQ){if(!!this.J8)(F=this.J8,F[2].call(F[
0],this.DX));A.abo(this.J8,0);}}this.DL(this);this.An();},A1s:function(s){this.A2H(
s);},Amg:function(G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.A1s],this
);this.Bo.Aq(false);}this.Bo.Aq(true);},A3h:function(G){var F;if(this.A_===1){var
BQ=this.D_;this.D_=this.D_+10;if(this.D_>this.DX)this.D_=this.DX;if(this.D_!==BQ
){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.D_));A.abo(this.J9,0);}}if(this.A_===
2){var BQ=this.DX;this.DX=this.DX+10;if(this.DX>this.Al2)this.DX=this.Al2;if(this.
DX!==BQ){if(!!this.J8)(F=this.J8,F[2].call(F[0],this.DX));A.abo(this.J8,0);}}this.
DL(this);this.An();},A1u:function(s){this.A3h(s);},Amh:function(G){this.FM=4;this.
An();if(this.Bo.Bw){A.pe([this,this.A1u],this);this.Bo.Aq(false);}this.Bo.Aq(true
);return;},Vr:function(G){this.Ez(this.A_+1);},AdM:function(G){this.FM=1;this.An(
);if(this.Bo.Bw){A.pe([this,this.Vr],this);this.Bo.Aq(false);}this.Bo.Aq(true);}
,GK:function(G){},AfY:function(s){this.GK(s);},DL:function(G){var F;if(!this.N)return;
switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N
,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeR));(F=this.N,F[1].call(
F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vr];}break;case 2:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.
N,F[1].call(F[0])).CE=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Ane
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiC];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Ak2((F=this.N,F[1].call(F[
0])));}},A$m:function(E){if(A.aaZ(this.J9,E))return;if(!!this.J9)A.z$([this,this.
A4G],this.J9,0);this.J9=E;if(!!this.J9)A.zX([this,this.A4G],this.J9,0);A.pe([this
,this.A4G],this);},A4G:function(G){var F;this.D_=(F=this.J9,F[1].call(F[0]));this.
An();},A$l:function(E){if(A.aaZ(this.J8,E))return;if(!!this.J8)A.z$([this,this.A4F
],this.J8,0);this.J8=E;if(!!this.J8)A.zX([this,this.A4F],this.J8,0);A.pe([this,this.
A4F],this);},A4F:function(G){var F;this.DX=(F=this.J8,F[1].call(F[0]));this.An();
},F0:function(G){this.Ez(1);},Hf:function(G){this.Ez(0);},Ez:function(EP){var F;
if(!this.A_)this.FQ.AjM((F=this.N,F[1].call(F[0])));this.A_=EP;if((this.A_<0)||(
this.A_>2))this.A_=0;this.DL(this);this.GB.Bw=!!this.A_;this.GA.Bw=!!this.A_;this.
An();},AiC:function(G){if(this.A_>1)this.Ez(this.A_-1);},A4T:function(G){},Azh:function(
s){this.A4T(s);},A4s:function(G){},BcK:function(s){this.A4s(s);},A3a:function(AtM
){return null;},_Init:function(aArg){C.BW._Init.call(this,aArg);A.acg.AL._Init.call(
this.AkY={I:this},0);A.acg.AL._Init.call(this.AkZ={I:this},0);A.acg.AL._Init.call(
this.Rl={I:this},0);A.acg.Ap._Init.call(this.QV={I:this},0);A.acg.AL._Init.call(
this.AbU={I:this},0);A.acg.BY._Init.call(this.Wh={I:this},0);A.acg.Text._Init.call(
this.P3={I:this},0);A.acg.Text._Init.call(this.P4={I:this},0);A.acg.Text._Init.call(
this.SQ={I:this},0);A.Core.BG._Init.call(this.GA={I:this},0);A.Core.BG._Init.call(
this.GB={I:this},0);A.Core.BG._Init.call(this.JE={I:this},0);this.__proto__=C.AcI;
this.H(AfV);this.T(A.aaR(A.acf.ArK));this.Background.H(AfV);this.V.H(BC);this.V.
R(A.aaR(A.acf.AHq));this.V.A6(0x12);this.AkY.H(BuF);this.AkY.L(A.jb.Gn);this.AkZ.
H(BuG);this.AkZ.L(A.jb.Ib);this.Rl.H(BuH);this.Rl.L(A.jb.E5);this.QV.H(BuI);this.
AbU.H(BuJ);this.Wh.H(BuK);this.Wh.NB(3);this.Wh.L(A.jb.AV);this.Wh.Y(false);this.
P3.H(BuL);this.P3.Hp(8);this.P3.Jj(true);this.P3.A6(0x11);this.P3.L(0xFF000000);
this.P4.H(BuM);this.P4.Hp(8);this.P4.Jj(true);this.P4.A6(0x11);this.P4.L(0xFF000000
);this.SQ.H(BuN);this.SQ.Jj(false);this.SQ.A6(0x12);this.SQ.L(0xFF000000);this.GA.
Filter=5;this.GA.Bw=false;this.GB.Filter=4;this.GB.Bw=false;this.JE.Filter=1;this.
Iw(this.V,-1);this.Iw(this.DC,-2);this.J(this.AkY,-1);this.J(this.AkZ,-1);this.J(
this.Rl,-1);this.J(this.QV,-1);this.J(this.AbU,-1);this.J(this.Wh,-1);this.J(this.
P3,-1);this.J(this.P4,0);this.J(this.SQ,0);this.QV.Ax(A.aaL(A.ach.AD4));this.P3.
S(A.aaL(A.fl.Ag));this.P4.S(A.aaL(A.fl.Ag));this.SQ.S(A.aaL(A.fl.Ak));this.GA.BH=[
this,this.Amg];this.GA.D3=[this,this.A1s];this.GB.BH=[this,this.Amh];this.GB.D3=[
this,this.A1u];this.JE.BH=[this,this.AdM];this.FQ=A._NewObject(C.AeK,0);},_Done:
function(){this.__proto__=C.BW;this.AkY._Done();this.AkZ._Done();this.Rl._Done();
this.QV._Done();this.AbU._Done();this.Wh._Done();this.P3._Done();this.P4._Done();
this.SQ._Done();this.GA._Done();this.GB._Done();this.JE._Done();C.BW._Done.call(
this);},_ReInit:function(){C.BW._ReInit.call(this);this.AkY._ReInit();this.AkZ._ReInit(
);this.Rl._ReInit();this.QV._ReInit();this.AbU._ReInit();this.Wh._ReInit();this.
P3._ReInit();this.P4._ReInit();this.SQ._ReInit();this.GA._ReInit();this.GB._ReInit(
);this.JE._ReInit();this.T(A.aaR(A.acf.ArK));this.V.R(A.aaR(A.acf.AHq));this.P3.
S(A.aaL(A.fl.Ag));this.P4.S(A.aaL(A.fl.Ag));this.SQ.S(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;C.BW._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.J9)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.J8)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AkY)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AkZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Rl)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.QV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbU)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Wh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P3
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.SQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.GB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JE)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemThresholds"};C.FP={X$:null,AcJ:
null,Aon:0,Aoo:0,Dx:function(){if(!this.X$)return 0;return this.X$.MV;},C9:function(
aIndex){if(!this.X$||(aIndex>=this.X$.MV))return-1;return this.X$.Get(aIndex);},
Ge:function(aIndex){return this.A7H().BT(this.C9(aIndex));},D0:function(A8){if(!
this.X$)return-1;return this.X$.AvL(A8);},H8:function(){if(!this.X$)return-1;return this.
X$.H8();},AnX:function(E){if(this.Aon===E)return;this.Aon=E;A.pe([this,this.AWr]
,this);},A1n:function(Ar){this.AnX(Ar);},AnY:function(E){if(this.Aoo===E)return;
this.Aoo=E;A.pe([this,this.AWs],this);},A1o:function(Ar){this.AnY(Ar);},AWs:function(
G){A.abo([this,this.ATB,this.A1o],0);},AWr:function(G){A.abo([this,this.ATA,this.
A1n],0);},A7H:function(){return this.AcJ;},ATA:function(){return this.Aon;},ATB:
function(){return this.Aoo;},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
AnimalTypeToString._Init.call(this.AcJ={I:this},0);this.__proto__=C.FP;},_Done:function(
){this.__proto__=C.AC;this.AcJ._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.AcJ._ReInit();},_Mark:function(D){var B;C.AC._Mark.
call(this,D);if((B=this.X$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AcJ)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalThresholds"};C.ANb={Init:
function(aArg){A.zV([this,this.Bgi],A._GetAutoObject(A.Device.Helper).UV,0);A.zV([
this,this.Bgg],A._GetAutoObject(A.Device.Helper).UU,0);this.Bgi(this);this.Bgg(this
);},Au:function(E){C.FP.Au.call(this,E);this.AnY(A._GetAutoObject(A.Device.Helper
).UV.Get(this.D0(E)));this.AnX(A._GetAutoObject(A.Device.Helper).UU.Get(this.D0(
E)));},AnX:function(E){if(this.Aon===E)return;C.FP.AnX.call(this,E);A._GetAutoObject(
A.Device.Helper).UU.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).UU.
Cj();},AnY:function(E){if(this.Aoo===E)return;C.FP.AnY.call(this,E);A._GetAutoObject(
A.Device.Helper).UV.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).UV.
Cj();},Bgi:function(G){this.Aoo=A._GetAutoObject(A.Device.Helper).UV.Get(this.D0(
this.Q));A.pe([this,this.AWs],this);},Bgg:function(G){this.Aon=A._GetAutoObject(
A.Device.Helper).UU.Get(this.D0(this.Q));A.pe([this,this.AWr],this);},_Init:function(
aArg){C.FP._Init.call(this,aArg);this.__proto__=C.ANb;this.X$=A._GetAutoObject(A.
Device.Helper).Aee;this.Init(aArg);},_className:"Application::AnimalThresholdsTemperatures"
};C.ANc={AgU:null,ACq:0,ACo:0,Init:function(aArg){A.zV([this,this.Bgv],A._GetAutoObject(
A.Device.Helper).AfP,0);A.zV([this,this.Bgt],A._GetAutoObject(A.Device.Helper).AfO
,0);A.zV([this,this.Bgr],A._GetAutoObject(A.Device.Helper).AfN,0);A.zV([this,this.
Bgx],A._GetAutoObject(A.Device.Helper).AfQ,0);this.Bgv(this);this.Bgt(this);this.
Bgr(this);this.Bgx(this);},Au:function(E){C.FP.Au.call(this,E);this.AnY(A._GetAutoObject(
A.Device.Helper).AfP.Get(this.D0(E)));this.AnX(A._GetAutoObject(A.Device.Helper).
AfO.Get(this.D0(E)));this.ATG(A._GetAutoObject(A.Device.Helper).AfN.Get(this.D0(
E)));this.ATI(A._GetAutoObject(A.Device.Helper).AfQ.Get(this.D0(E)));},AnX:function(
E){if(this.Aon===E)return;C.FP.AnX.call(this,E);A._GetAutoObject(A.Device.Helper
).AfO.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfO.Cj();},AnY:function(
E){if(this.Aoo===E)return;C.FP.AnY.call(this,E);A._GetAutoObject(A.Device.Helper
).AfP.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfP.Cj();},A7H:function(
){return this.AgU;},Bgv:function(G){this.Aoo=A._GetAutoObject(A.Device.Helper).AfP.
Get(this.D0(this.Q));A.pe([this,this.AWs],this);},Bgt:function(G){this.Aon=A._GetAutoObject(
A.Device.Helper).AfO.Get(this.D0(this.Q));A.pe([this,this.AWr],this);},ATI:function(
E){if(this.ACq===E)return;this.ACq=E;A._GetAutoObject(A.Device.Helper).AfQ.Set(this.
D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfQ.Cj();A.pe([this,this.Ba2],this
);},ATG:function(E){if(this.ACo===E)return;this.ACo=E;A._GetAutoObject(A.Device.
Helper).AfN.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfN.Cj();A.
pe([this,this.Ba1],this);},Ba1:function(G){A.abo([this,this.A9u,this.ATG],0);},Ba2:
function(G){A.abo([this,this.A9w,this.ATI],0);},Bgr:function(G){this.ACo=A._GetAutoObject(
A.Device.Helper).AfN.Get(this.D0(this.Q));A.pe([this,this.Ba1],this);},Bgx:function(
G){this.ACq=A._GetAutoObject(A.Device.Helper).AfQ.Get(this.D0(this.Q));A.pe([this
,this.Ba2],this);},A9w:function(){return this.ACq;},A9u:function(){return this.ACo;
},_Init:function(aArg){C.FP._Init.call(this,aArg);A.Device.AgU._Init.call(this.AgU={
I:this},0);this.__proto__=C.ANc;this.X$=A._GetAutoObject(A.Device.Helper).AgV;this.
Init(aArg);},_Done:function(){this.__proto__=C.FP;this.AgU._Done();C.FP._Done.call(
this);},_ReInit:function(){C.FP._ReInit.call(this);this.AgU._ReInit();},_Mark:function(
D){var B;C.FP._Mark.call(this,D);if((B=this.AgU)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::AnimalThresholdsWeightGain"};C.AMU={R5:null,Init:function(
aArg){var B;A.zX([this,this.AiZ],[B=this.AnimalType,B.Cb,B.Cd],0);A.pe([this,this.
AiZ],this);this.Bb(this.R5);},Bk:function(E){C.Jc.Bk.call(this,E);this.R5.By(this.
Ip.AM);},AiZ:function(G){A._GetAutoObject(A.Device.Device).Aw1(this.AnimalType.Q
);},_Init:function(aArg){C.Jc._Init.call(this,aArg);C.TX._Init.call(this.R5={I:this
},0);this.__proto__=C.AMU;var B;this.Ip.Aq(false);this.Ip.Af(false);this.Ip.Y(false
);this.R5.H(Ay5);this.R5.Af(true);this.R5.MP(14);this.R5.Afq(0);this.R5.Of(0);this.
J(this.R5,-4);this.R5.AQ=[this,this.AAW];this.R5.Au([B=this.AnimalType,B.Cb,B.Cd
]);this.R5.CI(this.AnimalType);this.Init(aArg);},_Done:function(){this.__proto__=
C.Jc;this.R5._Done();C.Jc._Done.call(this);},_ReInit:function(){C.Jc._ReInit.call(
this);this.R5._ReInit();},_Mark:function(D){var B;C.Jc._Mark.call(this,D);if((B=
this.R5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalEvaluationFilterScreen"
};C.TX={Filter:null,Eg:0,TableId:0,Operator:1,CS:function(){var F;this.TH((F=this.
Filter,F[1].call(F[0])).DN(this.Eg,this.Operator));},Bl:function(aSize){var B;C.
BW.Bl.call(this,aSize);this.V.H([10,0,((B=this.M)[2]-B[0])-10,40]);this.Hz.H(Ah9
);this.H9.H([aSize[0]-40,40,aSize[0],80]);this.DC.H([this.Hz.M[2]-5,this.Hz.M[1]
,this.H9.M[0]+5,this.Hz.M[3]]);this.DC.AFO((B=this.DC.M)[2]-B[0]);this.DC.HL(this.
DC.Gw,true,null,null);},Bk:function(E){if(A.aaZ(this.Filter,E))return;if(!!this.
Filter)A.z$([this,this.Mr],this.Filter,0);this.Filter=E;if(!!E)A.zX([this,this.Mr
],E,0);A.pe([this,this.Mr],this);},Mr:function(G){var F;if(!!this.Filter&&!!(F=this.
Filter,F[1].call(F[0])))this.TH((F=this.Filter,F[1].call(F[0])).DN(this.Eg,this.
Operator));else this.TH(null);},Afq:function(E){if(this.TableId===E)return;this.
TableId=E;A.pe([this,this.Mr],this);},MP:function(E){if(this.Eg===E)return;this.
Eg=E;A.pe([this,this.Mr],this);},TH:function(AI){this.T(A._GetAutoObject(A.Device.
Helper).Am$(this.TableId,this.Eg));this.An();},Of:function(E){if(this.Operator===
E)return;this.Operator=E;A.pe([this,this.Mr],this);},_Init:function(aArg){C.BW._Init.
call(this,aArg);this.__proto__=C.TX;this.H(KL);this.V.A6(0x11);this.V.Co(A.aaL(A.
fl.Bh));},_ReInit:function(){C.BW._ReInit.call(this);this.V.Co(A.aaL(A.fl.Bh));this.
CS();},_Mark:function(D){var B;C.BW._Mark.call(this,D);if((B=this.Filter)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::BaseGroupFilterItem"
};C.ASK={FI:null,LZ:null,DZ:null,Z:null,Ei:null,Cq:null,CJ:null,Dc:null,Gq:null,
Eh:null,Da:null,B1:null,Bx:null,Ay:null,Breed:null,Jr:null,AnimalType:null,Gender:
null,PF:null,K7:null,Jp:null,K0:null,Amx:null,KV:0,Nj:0,A42:false,Init:function(
aArg){var B;A.zX([this,this.BB1],[B=A._GetAutoObject(A.Device.Device),B.AE8,B.AJo
],0);A.zV([this,this.Auo],this.LZ,0);A.zX([this,this.Auo],[B=A._GetAutoObject(A.
Device.Device),B.AwF,B.Azd],0);A.zX([this,this.GK],[B=A._GetAutoObject(A.Device.
Device),B.AE8,B.AJo],0);A.zV([this,this.GK],this.LZ,0);A.zX([this,this.AiZ],this.
B1.Q,0);A.pe([this,this.AiZ],this);A.pe([this,this.BfX],this);A.pe([this,this.Auo
],this);A.pe([this,this.GK],this);A.pe([this,this.A4t],this);},Bb:function(E){C.
AB.Bb.call(this,E);A.pe([this,this.Aqm],this);A.pe([this,this.DL],this);},Aj:function(
Ae){var F;C.AB.Aj.call(this,Ae);if(!!(F=this.Ei.Q,F[1].call(F[0])))this.Ei.AnL(A.
jb.E5);else this.Ei.AnL(A.jb.Gn);if(A._GetAutoObject(A.Device.Device).Ae5){if(!!(
F=this.Cq.Dn,F[1].call(F[0])))this.Cq.AnL(A.jb.E5);else this.Cq.AnL(A.jb.Gn);}else
this.Cq.AnL(A.jb.Rx);A.pe([this,this.DL],this);},DG:function(G){var B;C.AB.DG.call(
this,G);if(!!this.AV&&((this.AV.U&0x400)===0x400))this.Z.HL(this.AV,true,null,null
);},L3:function(G){if(A._GetAutoObject(A.Device.Device).Am.Lq())A._GetAutoObject(
A.Device.Device).AW(41,true,A._GetAutoObject(A.Device.Device).Am.HN().toFixed(),
0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(A.Device.Helper
).Aqy(A._GetAutoObject(A.Device.Helper).W);this.ApQ();},CC:function(G){C.AB.CC.call(
this,G);A._GetAutoObject(A.Device.Device).AFV(0);},E7:function(G){C.AB.E7.call(this
,G);this.Jp.Aq(false);A._GetAutoObject(A.Device.Device).UI(false);},Ey:function(
G){A._GetAutoObject(A.Device.Helper).W.E9();A._GetAutoObject(C.A7).FD();},Fo:function(
G){var B;this.Ay.MO((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);
this.Ay.MQ(-this.Z.Bs[1]);},Auo:function(G){var F,Cv;if(!!A._GetAutoObject(A.Device.
Device).OverlayMenu)return;this.Aqm(this);this.An();if((this.AV===this.Ei)&&!!(F=
this.Ei.Q,F[1].call(F[0]))){if(A._GetAutoObject(A.Device.Device).Am.AeB(26,(F=this.
Ei.Q,F[1].call(F[0])))){A._GetAutoObject(A.Device.Device).AW(21,true,A._GetAutoObject(
A.Device.Converter).Acc((F=this.Ei.Q,F[1].call(F[0]))),0,[this,this.A4h]);(F=this.
Ei.Q,F[2].call(F[0],0));A.pe([this,this.A4g],this);return;}else if(A._GetAutoObject(
A.Device.Device).Ae5)this.JS(this.Cq);}var Bfa=!!(F=this.Ei.Q,F[1].call(F[0]))&&(
!A._GetAutoObject(A.Device.Device).Ae5||!!(Cv=this.Cq.Dn,Cv[1].call(Cv[0])));if(
this.LZ.APh()>0){if((this.AV===this.Cq)&&Bfa)this.Bb(this.Z.T5(this.Cq,0x415));return;
}if((A._GetAutoObject(A.Device.Device).Ae5&&(this.AV===this.Cq))&&!!(F=this.Cq.Dn
,F[1].call(F[0])))this.JS(this.Ei);if(Bfa)this.BdU(this);},AdK:function(G){A._GetAutoObject(
A.Device.Device).Dq(13);},Aja:function(){var F;this.FI.Cj(A._GetAutoObject(A.Device.
Device).Am);if(this.LZ.ML(23)){if(A._GetAutoObject(A.Device.Device).Bt.Lq())A._GetAutoObject(
A.Device.Device).AW(50,true,A._GetAutoObject(A.Device.Device).Bt.HN().toFixed(),
0,null);else{var Ml=A._GetAutoObject(A.Device.Device).Am.L8(0,this.FI.Id);A._GetAutoObject(
A.Device.Device).S8(Ml);var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(
this.FI.Id);B3.OnSetBodyWeight(this.KV);B3.OnSetTimestamp(this.FI.DateOfBirth);B3.
Cj(A._GetAutoObject(A.Device.Device).Bt);}}if(this.LZ.ML(18)){if(A._GetAutoObject(
A.Device.Device).Bt.Lq())A._GetAutoObject(A.Device.Device).AW(50,true,A._GetAutoObject(
A.Device.Device).Bt.HN().toFixed(),0,null);else{var Ml=A._GetAutoObject(A.Device.
Device).Am.L8(0,this.FI.Id);A._GetAutoObject(A.Device.Device).S8(Ml);var B3=A._NewObject(
A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(this.FI.Id);B3.OnSetBodyWeight(this.
Nj);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).Dt());B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}A._GetAutoObject(A.Device.Device).WY(65280);this.Jp.Aq(true
);(F=A._GetAutoObject(A.Device.Device),F.AFV(F.Awd+1));this.A42=true;A.pe([this,
this.Aqm],this);this.ApQ();},GK:function(G){this.Cq.AUi(A._GetAutoObject(A.Device.
Device).Ae5);A._GetAutoObject(A.Device.Helper).JH(this.B1,this.LZ.ML(14));A._GetAutoObject(
A.Device.Helper).JH(this.Da,this.LZ.ML(23));A._GetAutoObject(A.Device.Helper).JH(
this.CJ,this.LZ.ML(32));A._GetAutoObject(A.Device.Helper).JH(this.Eh,this.LZ.ML(
18));A._GetAutoObject(A.Device.Helper).JH(this.Dc,this.LZ.ML(7));A._GetAutoObject(
A.Device.Helper).JH(this.Gq,this.LZ.ML(34));A._GetAutoObject(A.Device.Helper).JH(
this.Bx,this.LZ.ML(22));this.K0.Y(!this.LZ.APh());var O;var Aa=null;var Apw=this.
AV;for(O=0;O<this.LZ.Af7.Nn();O++){Aa=this.BAS(this.LZ.Af7.OV(O));if(!!Aa)this.ZT(
Aa);}this.JS(Apw);A._GetAutoObject(A.Device.Helper).AN4(this.Z);A.pe([this,this.
A4t],this);this.An();},Afc:function(E){if(this.KV===E)return;this.KV=E;A.abo([this
,this.Awq,this.Afc],0);},AhF:function(E){if(this.Nj===E)return;this.Nj=E;A.abo([
this,this.AnD,this.AhF],0);},BdU:function(G){this.FI.Gu();A._GetAutoObject(A.Device.
Helper).Aqy(this.FI);this.FI.Rj(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);
this.FI.Nx(A._GetAutoObject(A.Device.Helper).W.NaisId);this.FI.S1(A._GetAutoObject(
A.Device.Helper).AMV(0,this.FI));this.FI.O4(true);if(this.LZ.ML(14))this.FI.EF(A.
_GetAutoObject(A.Device.Helper).W.AnimalType);if(this.LZ.ML(32))this.FI.Od(A._GetAutoObject(
A.Device.Helper).W.Breed);if(this.LZ.ML(7))this.FI.J6(A._GetAutoObject(A.Device.
Helper).W.Gender);if(this.LZ.ML(34))this.FI.NA(A._GetAutoObject(A.Device.Helper).
W.WhereAbouts);if(this.LZ.ML(22))this.FI.Nz(A._GetAutoObject(A.Device.Helper).W.
TransponderId);var AlH=A._GetAutoObject(A.Device.Helper).A2v(this.FI,0,A._GetAutoObject(
A.Device.Device).Am);if(!AlH)this.Aja();else A._GetAutoObject(A.Device.Helper).AKU(
this.FI,AlH,0,0,[this,this.ApW]);},ApQ:function(){A._GetAutoObject(A.Device.Helper
).W.Nx(0);A._GetAutoObject(A.Device.Helper).W.Nz(0);if(A._GetAutoObject(A.Device.
Device).Ae5)A._GetAutoObject(A.Device.Helper).W.Rj(0);this.Afc(0);this.AhF(0);this.
JS(this.Ei);this.An();},ApW:function(G){var As=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!As)return;switch(As.Id){case 22:case 21:case 48:this.ApQ();break;
case 43:this.JS(this.Ei);break;case 41:break;default:A.ab5("%s%e",Ats,As.Id);}},
JS:function(Ah){this.Bb(Ah);this.Z.HL(Ah,true,null,null);this.Z.VP(null,null);},
BfX:function(G){this.Eh.AhI(A._GetAutoObject(A.Device.Helper).W.Ah7(1));this.Auo(
this);},AiZ:function(G){this.Da.AhI(A._GetAutoObject(A.Device.Helper).AbK(this.AnimalType.
Q));},A4t:function(G){var B;var BC7=this.Ay.Background.Ft();var width=(BC7?((B=this.
M)[2]-B[0])-((B=this.Ay.M)[2]-B[0]):(B=this.M)[2]-B[0]);var Aa;var XJ=this.Z.T5(
null,0x401);while(!!XJ&&(((B=XJ)?B.__proto__:null)!==A.Core.Z)){Aa=(C.Pa.isPrototypeOf(
XJ)?XJ:null);if(!!Aa)Aa.H(A.abL(Aa.M,width));XJ=this.Z.T5(XJ,0x1);}},BAS:function(
AaA){var Aa=null;switch(AaA){case 14:Aa=this.B1;break;case 32:Aa=this.CJ;break;case
23:Aa=this.Da;break;case 7:Aa=this.Dc;break;case 18:Aa=this.Eh;break;case 34:Aa=
this.Gq;break;case 22:Aa=this.Bx;break;default:A.ab5("%s%e",BuO,AaA);}return Aa;
},BB1:function(G){var F;if(A._GetAutoObject(A.Device.Device).Ae5)A._GetAutoObject(
A.Device.Helper).W.Rj(0);else if(!(F=this.Cq.Dn,F[1].call(F[0])))A._GetAutoObject(
A.Device.Helper).W.Rj(A._GetAutoObject(A.Device.Helper).Dt()-A._GetAutoObject(A.
Device.Helper).AmX(A._GetAutoObject(A.Device.Device).Ad8));this.Auo(this);},Aqm:
function(G){var B;var AKX=A.jV;var Azz=A.jb.CM;var Bd$=A.jb.AV;this.Amx.Ax6(this
);if(this.A42){this.A42=false;AKX=A._GetAutoObject(A.Device.Helper).MX(A.aaR(A.acf.
BqG),Pn,A._GetAutoObject(A.Device.Converter).Acc(this.FI.NaisId));A.pe([B=this.Amx
,B.StartTimer],this);Azz=A.jb.E5;Bd$=A.jb.Text;}else if((this.AV===this.Ei)&&!A.
_GetAutoObject(A.Device.Helper).W.NaisId)AKX=A.aaR(A.acf.AVi);else if((this.AV===
this.Cq)&&!A._GetAutoObject(A.Device.Helper).W.DateOfBirth)AKX=A.aaR(A.acf.BpW);
this.K0.T(AKX);this.K0.Bnb(Azz);this.K0.A_L(Bd$);},A4h:function(G){var As=(A.Device.
PopupContext.isPrototypeOf(G)?G:null);if(!!As){if(As.PopupState===4)A._GetAutoObject(
A.Device.Device).Ye();else if(As.Id===105){if(As.PopupState===8)A._GetAutoObject(
A.Device.Device).Ye();else if(As.PopupState===7){A._GetAutoObject(C.A7).Cc(76);A.
_GetAutoObject(A.Device.Device).Ye();}}}else A._GetAutoObject(A.Device.Device).Ye(
);},A4g:function(G){A._GetAutoObject(A.Device.Device).AqG();},DL:function(G){var
B;if(!this.LZ.APh()){this.N.Ln.C0(255);if(this.AV===this.Ei){this.N.C6(A.aaL(A.ach.
Edit));this.N.Ce=[B=this.Ei,B.F0];}else if(this.AV===this.Cq){this.N.C6(A.aaL(A.
ach.Edit));this.N.Ce=[B=this.Cq,B.F0];}else{this.N.C6(null);this.N.Ce=null;}}else{
this.N.C6(A.aaL(A.ach.Anf));if((this.Ei.AqN===A.jb.Gn)||(this.Cq.AqN===A.jb.Gn)){
this.N.Ln.C0(100);this.N.Ce=null;}else{this.N.Ln.C0(255);this.N.Ce=[this,this.BdU
];}}},Amd:function(G){A._GetAutoObject(C.A7).Cc(32);},Awq:function(){return this.
KV;},AnD:function(){return this.Nj;},_Init:function(aArg){C.AB._Init.call(this,aArg
);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);
C.AVw._Init.call(this.Ei={I:this},0);C.AVs._Init.call(this.Cq={I:this},0);C.AxV.
_Init.call(this.CJ={I:this},0);C.BW._Init.call(this.Dc={I:this},0);C.AsR._Init.call(
this.Gq={I:this},0);C.Ak7._Init.call(this.Eh={I:this},0);C.Ak7._Init.call(this.Da={
I:this},0);C.BW._Init.call(this.B1={I:this},0);C.ArL._Init.call(this.Bx={I:this}
,0);C.Ay._Init.call(this.Ay={I:this},0);C.Breed._Init.call(this.Breed={I:this},0
);C.U5._Init.call(this.Jr={I:this},0);C.AnimalType._Init.call(this.AnimalType={I:
this},0);C.Gender._Init.call(this.Gender={I:this},0);A.Device.Nh._Init.call(this.
PF={I:this},0);A.Device.K7._Init.call(this.K7={I:this},0);A.Device.TY._Init.call(
this.Jp={I:this},0);C.AHp._Init.call(this.K0={I:this},0);A.Core.Timer._Init.call(
this.Amx={I:this},0);this.__proto__=C.ASK;var B;this.Background.L(A.jb.CV);this.
N.Y(true);this.Eo.Aq(false);this.Du(C.APZ);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.
L(A.jb.CM);this.Z.H(Fi);this.Z.J5(9);this.Ei.H(Ay5);this.Ei.Af(true);this.Ei.T(A.
aaR(A.acf.AC9));this.Ei.AUi(true);this.Ei.AGc(false);this.Cq.H(A03);this.Cq.Af(true
);this.Cq.T(A.aaR(A.acf.Aev));this.Cq.AUi(true);this.Cq.AF9(true);this.CJ.H(Atq);
this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.Dc.H(Atq);this.Dc.Af(true);this.
Dc.T(A.aaR(A.acf.AfF));this.Gq.H(BbE);this.Gq.Af(true);this.Gq.T(A.aaR(A.acf.Jr)
);this.Eh.H(BuP);this.Eh.Af(true);this.Eh.T(A.aaR(A.acf.Nj));this.Eh.Gh(1000);this.
Eh.EY(999000);this.Eh.AhI(A._GetAutoObject(A.Device.Helper).AbK(this.AnimalType.
Q));this.Da.H(BbE);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KV));this.Da.Gh(1000);
this.Da.EY(99000);this.Da.AhI(A._GetAutoObject(A.Device.Helper).AbK(this.AnimalType.
Q));this.B1.H(AoF);this.B1.Af(true);this.B1.T(A.aaR(A.acf.AfK));this.Bx.H(BuQ);this.
Bx.Af(true);this.Bx.T(A.aaR(A.acf.AcV));this.Bx.AkI(((A.aaR(A.acf.Ok)+A.aaR(A.acf.
Colon))+CK)+A.aaR(A.acf.Ak3));this.Bx.AkJ(A.aaR(A.acf.Afa));this.Ay.H(Iz);this.Jp.
B5=false;this.Jp.Cy=true;this.Jp.HR(1);this.Jp.Fu(1000);this.Jp.UF(0);this.K0.H(
Aax);this.K0.Af(true);this.K0.AnL(A.jb.Text);this.Amx.P$(3000);this.J(this.DZ,0);
this.J(this.Z,0);this.J(this.Ei,0);this.J(this.Cq,0);this.J(this.CJ,0);this.J(this.
Dc,0);this.J(this.Gq,0);this.J(this.Eh,0);this.J(this.Da,0);this.J(this.B1,0);this.
J(this.Bx,0);this.J(this.Ay,0);this.J(this.K0,0);this.N.CE=[this,this.Ey];this.N.
Cf=[this,this.AdK];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.AeT));this.Z.
Eq=[this,this.Fo];this.Ei.FU([this,this.D2,this.Gv]);this.Ei.Au([B=A._GetAutoObject(
A.Device.Helper).W,B.AnG,B.Nx]);this.Ei.AFJ([this,this.Auo]);this.Ei.AT6([this,this.
A4g]);this.Ei.AT7([this,this.A4h]);this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Aco([
B=A._GetAutoObject(A.Device.Helper).W,B.Awt,B.Rj]);this.Cq.OX=[this,this.BfX];this.
Cq.AT6([this,this.A4g]);this.Cq.AT7([this,this.A4h]);this.CJ.FU([this,this.D2,this.
Gv]);this.CJ.Ly([B=this.CJ,B.F0]);this.CJ.KD(A.aaL(A.ach.Edit));this.CJ.Au([B=this.
Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed);this.CJ.AnM(this.PF);this.Dc.Au([B=this.
Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.Gq.FU([this,this.D2,this.Gv]);this.
Gq.Ly([B=this.Gq,B.F0]);this.Gq.KD(A.aaL(A.ach.Edit));this.Gq.Au([B=this.Jr,B.Cb
,B.Cd]);this.Gq.CI(this.Jr);this.Gq.AnM(this.K7);this.Eh.Au([this,this.AnD,this.
AhF]);this.Da.Au([this,this.Awq,this.Afc]);this.B1.Au([B=this.AnimalType,B.Cb,B.
Cd]);this.B1.CI(this.AnimalType);this.Bx.AQ=[this,this.Amd];this.Bx.Ly([this,this.
Amd]);this.Bx.KD(A.aaL(A.ach.Acv));this.Bx.Au([B=A._GetAutoObject(A.Device.Helper
).W,B.AnI,B.Nz]);this.Ay.Bou([this,this.A4t]);this.Breed.Mc(A._GetAutoObject(A.Device.
Helper).W);this.Jr.Mc(A._GetAutoObject(A.Device.Helper).W);this.AnimalType.Mc(A.
_GetAutoObject(A.Device.Helper).W);this.Gender.Mc(A._GetAutoObject(A.Device.Helper
).W);this.FI=A._NewObject(A.Device.Animal,0);this.LZ=A._GetAutoObject(C.AmF);this.
Jp.Q=[B=A._GetAutoObject(A.Device.Device),B.ATw,B.A1j];this.Amx.MS=[this,this.Aqm
];this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.Z.
_Done();this.Ei._Done();this.Cq._Done();this.CJ._Done();this.Dc._Done();this.Gq.
_Done();this.Eh._Done();this.Da._Done();this.B1._Done();this.Bx._Done();this.Ay.
_Done();this.Breed._Done();this.Jr._Done();this.AnimalType._Done();this.Gender._Done(
);this.PF._Done();this.K7._Done();this.Jp._Done();this.K0._Done();this.Amx._Done(
);C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.DZ._ReInit(
);this.Z._ReInit();this.Ei._ReInit();this.Cq._ReInit();this.CJ._ReInit();this.Dc.
_ReInit();this.Gq._ReInit();this.Eh._ReInit();this.Da._ReInit();this.B1._ReInit(
);this.Bx._ReInit();this.Ay._ReInit();this.Breed._ReInit();this.Jr._ReInit();this.
AnimalType._ReInit();this.Gender._ReInit();this.PF._ReInit();this.K7._ReInit();this.
Jp._ReInit();this.K0._ReInit();this.Amx._ReInit();this.Ei.T(A.aaR(A.acf.AC9));this.
Cq.T(A.aaR(A.acf.Aev));this.CJ.T(A.aaR(A.acf.Breed));this.Dc.T(A.aaR(A.acf.AfF));
this.Gq.T(A.aaR(A.acf.Jr));this.Eh.T(A.aaR(A.acf.Nj));this.Da.T(A.aaR(A.acf.KV));
this.B1.T(A.aaR(A.acf.AfK));this.Bx.T(A.aaR(A.acf.AcV));this.Bx.AkI(((A.aaR(A.acf.
Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ak3));this.Bx.AkJ(A.aaR(A.acf.Afa));},_Mark:
function(D){var B;C.AB._Mark.call(this,D);if((B=this.FI)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.LZ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DZ)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ei
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.CJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Da)._cycle!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Jr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnimalType)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Gender)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PF
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K7)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Jp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K0)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Amx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalsMassRecording"
};C.AsQ={ST:null,_Init:function(aArg){C.SetTransponderScreen._Init.call(this,aArg
);C.CG._Init.call(this.ST={I:this},0);this.__proto__=C.AsQ;this.N.CT(A.aaR(A.acf.
A7g));this.Number.H(BuR);this.Jq.H(BuS);this.I4.H(BuT);this.AkQ(2);this.BdR=false;
this.Be1=true;this.Be2=false;this.ST.H(BuU);this.ST.R(A.aaR(A.acf.Baz));this.ST.
L(A.jb.Text);this.J(this.ST,0);this.N.CE=null;this.N.Ce=[this,this.AJu];this.N.C5(
null);this.ST.S(A.aaL(A.fl.Ag));this.ST.AZ(A.aaL(A.fl.Ak));this.ST.Co(A.aaL(A.fl.
Bh));},_Done:function(){this.__proto__=C.SetTransponderScreen;this.ST._Done();C.
SetTransponderScreen._Done.call(this);},_ReInit:function(){C.SetTransponderScreen.
_ReInit.call(this);this.ST._ReInit();this.N.CT(A.aaR(A.acf.A7g));this.ST.R(A.aaR(
A.acf.Baz));this.ST.S(A.aaL(A.fl.Ag));this.ST.AZ(A.aaL(A.fl.Ak));this.ST.Co(A.aaL(
A.fl.Bh));},_Mark:function(D){var B;C.SetTransponderScreen._Mark.call(this,D);if((
B=this.ST)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SetTransponderCancellableScreen"
};C.AEk={Cw:null,FT:function(E){if(this.Nl===E)return;C.HO.FT.call(this,E);this.
Cw.CW(E);},YG:function(HC){var B9=null;switch(HC){case-1:case 0:B9=this.Gd;break;
case 1:B9=this.Cw;break;case 2:B9=this.G4;break;default:A.ab5("%s",Aic);}return B9;
},_Init:function(aArg){C.HO._Init.call(this,aArg);C.DH._Init.call(this.Cw={I:this
},0);this.__proto__=C.AEk;this.H(BuV);this.Cw.H(Bbh);this.Gd.H(BuW);this.J(this.
Cw,-2);this.Cw.Dl=[this,this.G0];},_Done:function(){this.__proto__=C.HO;this.Cw.
_Done();C.HO._Done.call(this);},_ReInit:function(){C.HO._ReInit.call(this);this.
Cw._ReInit();},_Mark:function(D){var B;C.HO._Mark.call(this,D);if((B=this.Cw)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber3"};C.AsR={G7:null
,Bl:function(aSize){C.O9.Bl.call(this,aSize);this.V.H(A.abN(this.V.M,this.G7.M[0
]));},Aj:function(Ae){C.O9.Aj.call(this,Ae);if(this.Hn)this.G7.FT(A.jb.CM);else this.
G7.FT(A.jb.CV);},A26:function(){this.Bb(this.G7);},_Init:function(aArg){C.O9._Init.
call(this,aArg);C.HO._Init.call(this.G7={I:this},0);this.__proto__=C.AsR;this.G7.
H(BuX);this.J(this.G7,0);this.G7.Au([this,this.ATl,this.AF2]);},_Done:function(){
this.__proto__=C.O9;this.G7._Done();C.O9._Done.call(this);},_ReInit:function(){C.
O9._ReInit.call(this);this.G7._ReInit();},_Mark:function(D){var B;C.O9._Mark.call(
this,D);if((B=this.G7)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroupNumbered2"
};C.AxV={G7:null,Bl:function(aSize){C.O9.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,this.G7.M[0]));},Aj:function(Ae){C.O9.Aj.call(this,Ae);if(this.Hn)this.G7.FT(
A.jb.CM);else this.G7.FT(A.jb.CV);},A26:function(){this.Bb(this.G7);},_Init:function(
aArg){C.O9._Init.call(this,aArg);C.AEk._Init.call(this.G7={I:this},0);this.__proto__=
C.AxV;this.G7.A1(0x18);this.G7.H(BuY);this.J(this.G7,0);this.G7.Au([this,this.ATl
,this.AF2]);},_Done:function(){this.__proto__=C.O9;this.G7._Done();C.O9._Done.call(
this);},_ReInit:function(){C.O9._ReInit.call(this);this.G7._ReInit();},_Mark:function(
D){var B;C.O9._Mark.call(this,D);if((B=this.G7)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::SettingsItemGroupNumbered3"};C.AcK={ScreenTypeToString:
null,Dx:function(){return 4;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=96))return A.
jV;return this.ScreenTypeToString.BT(this.C9(aIndex));},_Init:function(aArg){C.Cp.
_Init.call(this,aArg);A.Device.ScreenTypeToString._Init.call(this.ScreenTypeToString={
I:this},0);this.__proto__=C.AcK;this.BK.Set(0,3);this.BK.Set(1,35);this.BK.Set(2
,34);this.BK.Set(3,43);},_Done:function(){this.__proto__=C.Cp;this.ScreenTypeToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
ScreenTypeToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((
B=this.ScreenTypeToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::StartScreenType"
};C.AWN={K0:null,HJ:null,L7:null,IS:null,KR:A.jV,AqD:false,ALS:false,A3n:false,Init:
function(aArg){var B;A.zX([this,this.Bgq],[B=A._GetAutoObject(A.Device.Device),B.
UB,B.Vj],0);A.pe([this,this.Bgq],this);A.pe([this,this.Aqm],this);},WU:function(
G){this.AgM();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.Settings),[this,this.A4y]);A.
_GetAutoObject(C.B4).F$();this.AMI();A._GetAutoObject(C.B4).NW(A.aaR(A.acf.LinkTransponder
));A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NW(A.aaR(A.acf.ASa)+A.aaR(
A.acf.Colon));A._GetAutoObject(A.Device.Device).Dq(6);},DG:function(G){},H1:function(
G){if((this.AqD===false)||!this.KR.length){C.Mw.H1.call(this,G);return;}if(!this.
KR.length)this.L7.MF=true;var FO=A._GetAutoObject(A.Device.AkU).BgH(this.KR);this.
KR=A.jV;if(!FO){if((this.KR.length<13)&&!A._GetAutoObject(A.Device.Device).Qb)A.
_GetAutoObject(A.Device.Device).AW(105,true,A.jV,0,[this,this.SX]);else A._GetAutoObject(
A.Device.Device).AW(103,true,A.jV,0,[this,this.SX]);A.pe([this,this.WV],this);return;
}if(A._GetAutoObject(A.Device.Helper).Bla(FO)){A.pe([this,this.Baq],this);A.pe([
this,this.Aaz],this);}else{A._GetAutoObject(A.Device.Device).AW(117,true,A.jV,0,[
this,this.SX]);A.pe([this,this.WV],this);}},CC:function(G){C.Mw.CC.call(this,G);
if(this.A3n){this.A3n=false;A.pe([this,this.A1p],this);}},Agv:function(G){if(this.
AqD&&(this.KR.length>0)){A.pe([this,this.Alx],this);return;}C.Mw.Agv.call(this,G
);this.A$S(true);},AbM:function(){return C.ACB;},AbN:function(){return C.ADV;},Rn:
function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper
).A7W(Math.max(A._GetAutoObject(A.Device.Device).Awf,A._GetAutoObject(A.Device.Helper
).A7O(A._GetAutoObject(A.Device.Device).Am))));},HT:function(G){C.Mw.HT.call(this
,G);if((((A._GetAutoObject(A.Device.Converter).Ti(A._GetAutoObject(A.Device.Device
).Qb)===10)&&this.ALS)&&!!this.Bg.AY)&&!this.Bg.AY.B8()){this.N.Cu(null);this.N.
E8(A.aaR(A.acf.No));this.N.Cf=[this,this.BCd];this.N.C6(null);this.N.CT(A.aaR(A.
acf.Yes));this.N.Ce=[this,this.BCe];}else if(A._GetAutoObject(A.Device.Helper).ARX(
)){this.N.Cu(A.aaL(A.ach.Arn));this.N.Cf=null;this.N.E8(A.jV);this.N.IX.C0(100);
}else if(this.Aks()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjC(
A._GetAutoObject(A.Device.Converter).AMD(this.Ma.ADw())));this.N.Cf=[this,this.Aaz
];this.N.E8(A.jV);}this.N.O5(false);this.N.O6(false);},AaX:function(G){C.Mw.AaX.
call(this,G);this.BhR(this);},Agy:function(){A._GetAutoObject(C.A7).Cc(86);},ABt:
function(G){var aFilter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();var Azn=
aFilter.DN(26,4);if(!!Azn){aFilter.ND(Azn);A._GetAutoObject(A.Device.Device).Am.
Bk(aFilter);if(!!this.Bg)this.Bg.GX(0);}},A7M:function(){return C.AP6;},Bg6:function(
){var B;var Filter;var FilterCriterion;if(!!A._GetAutoObject(A.Device.Device).Am.
Filter){Filter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();FilterCriterion=(
A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.DN(26,4))?B:null);if(
!!FilterCriterion)Filter.ND(FilterCriterion);A._GetAutoObject(A.Device.Device).Am.
Bk(Filter);}},A4y:function(G){A._GetAutoObject(A.Device.Device).Dq(0);this.A3n=true;
A._GetAutoObject(C.A7).Cc(89);},ALY:function(G){if(A._GetAutoObject(A.Device.Converter
).Ti(A._GetAutoObject(A.Device.Device).Qb)===10){if(this.ALS){this.Dm(A.aaR(A.acf.
BpA));this.Bg.N3.S(A.aaL(A.fl.Bh));}else{this.Dm(A.aaR(A.acf.AET));this.Bg.N3.S(
A.aaL(A.fl.Ag));}}else this.Dm(A.aaR(A.acf.AET));},A$S:function(E){if(this.ALS===
E)return;this.ALS=E;A.pe([this,this.AoP],this);A.pe([this,this.ALY],this);},BCe:
function(G){A._GetAutoObject(C.A7).Acr(90);},BCd:function(G){this.A$S(false);},Bgq:
function(G){this.BhR(this);},Bm5:function(E){if(this.AqD===E)return;this.AqD=E;A.
pe([this,this.Aag],this);A.pe([this,this.Aqm],this);},Aqm:function(G){this.K0.Y(
this.AqD);if(this.AqD)this.A$d(BbF);else this.A$d(Aln);},AA1:function(G){if(this.
KR.length<17)this.KR=this.KR+String.fromCharCode(this.HJ.Dz);},Awn:function(G){if((
this.IS.Dz===0x0D)||(this.IS.Dz===0x0A))this.H1(this);else this.IS.MF=true;},WV:
function(G){A._GetAutoObject(A.Device.Device).AqG();A.ab5("%s",BuZ);},SX:function(
G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As){if(As.PopupState===
4)A._GetAutoObject(A.Device.Device).Ye();else if(As.Id===105){if(As.PopupState===
8)A._GetAutoObject(A.Device.Device).Ye();else if(As.PopupState===7){A._GetAutoObject(
C.A7).Cc(76);A._GetAutoObject(A.Device.Device).Ye();}}}else A._GetAutoObject(A.Device.
Device).Ye();},BhR:function(G){this.Bm5(A._GetAutoObject(A.Device.Helper).ARX()&&(
A._GetAutoObject(A.Device.Device).Am.B8()>0));},_Init:function(aArg){C.Mw._Init.
call(this,aArg);C.AHp._Init.call(this.K0={I:this},0);A.Core.BG._Init.call(this.HJ={
I:this},0);A.Core.BG._Init.call(this.L7={I:this},0);A.Core.BG._Init.call(this.IS={
I:this},0);this.__proto__=C.AWN;this.Du(C.ADM);this.Dm(A.aaR(A.acf.AET));this.K0.
H(AoF);this.K0.T(A.aaR(A.acf.AVi));this.K0.AnL(A.jb.Text);this.K0.A_L(A.jb.AV);this.
HJ.Filter=143;this.L7.Filter=149;this.IS.Filter=145;this.J(this.K0,0);this.AT2(A.
_GetAutoObject(C.Ayp));this.HJ.BH=[this,this.AA1];this.L7.BH=[this,this.Alx];this.
IS.BH=[this,this.Awn];this.Init(aArg);},_Done:function(){this.__proto__=C.Mw;this.
K0._Done();this.HJ._Done();this.L7._Done();this.IS._Done();C.Mw._Done.call(this);
},_ReInit:function(){C.Mw._ReInit.call(this);this.K0._ReInit();this.HJ._ReInit();
this.L7._ReInit();this.IS._ReInit();this.Dm(A.aaR(A.acf.AET));this.K0.T(A.aaR(A.
acf.AVi));},_Mark:function(D){var B;C.Mw._Mark.call(this,D);if((B=this.K0)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.HJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
L7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IS)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::YoungNoTransponderListScreen"};C.AWM={_Init:function(aArg
){C.Jc._Init.call(this,aArg);this.__proto__=C.AWM;this.JJ.Aq(false);this.JJ.Af(false
);this.JJ.Y(false);},_className:"Application::YoungNoTransponderListFilterScreen"
};C.ARP={SK:null,Q:null,A86:0,Nl:0,Init:function(aArg){this.AT5(6);},Au:function(
E){if(A.aaZ(this.Q,E))return;this.Q=E;if(!!this.SK)this.SK.Au(E);},AT5:function(
E){if(this.A86===E)return;this.A86=E;var X;switch(E){case 2:X=A._NewObject(C.HO,
0);break;case 3:X=A._NewObject(C.AEk,0);break;case 4:X=A._NewObject(C.ARM,0);break;
case 5:X=A._NewObject(C.ARN,0);break;case 6:X=A._NewObject(C.Av8,0);break;default:{
X=null;A.ab5("%s%i",Bu0,E);}}this.Bn6(X);},Bn6:function(E){if(this.SK===E)return;
if(!!this.SK){this.SK.Au(null);this.HS(this.SK);}this.SK=E;if(!!this.SK){this.SK.
Au(this.Q);this.J(this.SK,0);}},FT:function(E){if(this.Nl===E)return;this.Nl=E;if(
!!this.SK)this.SK.FT(E);},S7:function(GD){if(!!this.SK)this.SK.S7(GD);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);this.__proto__=C.ARP;this.H(AyI);this.Init(
aArg);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.SK)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
},_className:"Application::InputNumberVariable_32"};C.ARM={CY:null,Cw:null,FT:function(
E){if(this.Nl===E)return;C.HO.FT.call(this,E);this.Cw.CW(E);this.CY.CW(E);},YG:function(
HC){var B9=null;switch(HC){case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;
case 2:B9=this.CY;break;case 3:B9=this.G4;break;default:A.ab5("%s",Aic);}return B9;
},_Init:function(aArg){C.HO._Init.call(this,aArg);C.DH._Init.call(this.CY={I:this
},0);C.DH._Init.call(this.Cw={I:this},0);this.__proto__=C.ARM;this.H(Bu1);this.G4.
H(Alw);this.CY.H(Bbi);this.Cw.H(Bbj);this.Gd.H(Bbk);this.J(this.CY,-2);this.J(this.
Cw,-2);this.CY.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(){this.
__proto__=C.HO;this.CY._Done();this.Cw._Done();C.HO._Done.call(this);},_ReInit:function(
){C.HO._ReInit.call(this);this.CY._ReInit();this.Cw._ReInit();},_Mark:function(D
){var B;C.HO._Mark.call(this,D);if((B=this.CY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber4"
};C.ADg={Tj:null,Aj:function(Ae){C.AbJ.Aj.call(this,Ae);this.Tj.L(this.V.AR);},_Init:
function(aArg){C.AbJ._Init.call(this,aArg);C.CG._Init.call(this.Tj={I:this},0);this.
__proto__=C.ADg;this.V.Y(false);this.AX.H(Bu2);this.AX.AT5(4);this.Tj.H(Bu3);this.
Tj.R(A.aaR(A.acf.Kt));this.Tj.L(A.jb.Bm);this.J(this.Tj,0);this.Tj.S(A.aaL(A.fl.
Ag));this.Tj.AZ(A.aaL(A.fl.Ak));this.Tj.Co(null);},_Done:function(){this.__proto__=
C.AbJ;this.Tj._Done();C.AbJ._Done.call(this);},_ReInit:function(){C.AbJ._ReInit.
call(this);this.Tj._ReInit();this.Tj.R(A.aaR(A.acf.Kt));this.Tj.S(A.aaL(A.fl.Ag)
);this.Tj.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.AbJ._Mark.call(this,D);
if((B=this.Tj)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::FilterItemNumericAge"
};C.Mb={Ze:null,Ul:null,AR:0,A8l:false,L:function(E){if(this.AR===E)return;this.
AR=E;this.Ze.L(this.AR);this.Ul.L(this.AR);},A_$:function(E){var B;if(this.A8l===
E)return;this.A8l=E;if(E){this.Ze.Y(true);this.Ul.DE([this.Ul.EG[0],(((B=this.M)[
3]-B[1])/2)|0]);}else{this.Ze.Y(false);this.Ul.DE([this.Ul.EG[0],(B=this.M)[3]-B[
1]]);}},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.C_._Init.call(
this.Ze={I:this},0);A.acg.C_._Init.call(this.Ul={I:this},0);this.__proto__=C.Mb;
this.H(A0Z);this.Ze.A1(0x2D);this.Ze.DE(Ah$);this.Ze.DO(BbG);this.Ze.L(A.jb.Text
);this.Ul.A1(0x36);this.Ul.DE(BbG);this.Ul.DO(Bu4);this.Ul.L(A.jb.Text);this.AR=
A.jb.Text;this.J(this.Ze,0);this.J(this.Ul,0);},_Done:function(){this.__proto__=
A.Core.P;this.Ze._Done();this.Ul._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Ze._ReInit();this.Ul._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ze)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Ul)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuTreeElement"
};C.AU$={SP:null,PW:null,Dc:null,B1:null,CJ:null,GU:null,AnimalType:null,WeightRecordingScope:
null,Gender:null,Breed:null,PF:null,U5:null,K7:null,Jh:null,D5:null,Init:function(
aArg){A.zX([this,this.Au8],this.B1.Q,0);A.zX([this,this.ANA],this.CJ.Q,0);A.zX([
this,this.Br2],this.SP.Q,0);A.zX([this,this.AvJ],this.Dc.Q,0);A.zX([this,this.AWJ
],this.GU.Q,0);},Au8:function(G){var F;A._GetAutoObject(A.Device.Device).EF((F=this.
B1.Q,F[1].call(F[0])));},Br2:function(G){var F;A._GetAutoObject(A.Device.Device).
AxB((F=this.SP.Q,F[1].call(F[0])));},AvJ:function(G){var F;A._GetAutoObject(A.Device.
Device).J6((F=this.Dc.Q,F[1].call(F[0])));},AWJ:function(G){var F;A._GetAutoObject(
A.Device.Device).NA((F=this.GU.Q,F[1].call(F[0])));},ANA:function(G){var F;A._GetAutoObject(
A.Device.Device).Od((F=this.CJ.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch._Init.
call(this,aArg);C.BW._Init.call(this.SP={I:this},0);C.Ix._Init.call(this.PW={I:this
},0);C.BW._Init.call(this.Dc={I:this},0);C.BW._Init.call(this.B1={I:this},0);C.AxV.
_Init.call(this.CJ={I:this},0);C.AsR._Init.call(this.GU={I:this},0);C.AnimalType.
_Init.call(this.AnimalType={I:this},0);C.WeightRecordingScope._Init.call(this.WeightRecordingScope={
I:this},0);C.Gender._Init.call(this.Gender={I:this},0);C.Breed._Init.call(this.Breed={
I:this},0);A.Device.Nh._Init.call(this.PF={I:this},0);C.U5._Init.call(this.U5={I:
this},0);A.Device.K7._Init.call(this.K7={I:this},0);C.Z1._Init.call(this.Jh={I:this
},0);C.D5._Init.call(this.D5={I:this},0);this.__proto__=C.AU$;var B;this.Jk((A.aaR(
A.acf.AsF)+AyS)+A.aaR(A.acf.AjR));this.SP.H(Aib);this.SP.Af(true);this.SP.T(A.aaR(
A.acf.Bba));this.SP.Bi(true);this.SP.By(0);this.PW.H(AyG);this.PW.Af(true);this.
PW.Y(true);this.PW.T(A.aaR(A.acf.Ad8));this.PW.Gh(0);this.PW.EY(99);this.PW.I1(A.
aaR(A.acf.Kt));this.PW.Jl(A.aaR(A.acf.GO));this.Dc.H(Aax);this.Dc.Af(true);this.
Dc.T(A.aaR(A.acf.AfF));this.Dc.Bi(true);this.Dc.By(0);this.B1.H(Alu);this.B1.Af(
true);this.B1.T(A.aaR(A.acf.AfK));this.B1.Bi(true);this.B1.By(0);this.CJ.H(Ac8);
this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.CJ.Bi(false);this.GU.H(Ac8);
this.GU.Af(true);this.GU.T(A.aaR(A.acf.Jr));this.GU.Bi(true);this.AnimalType.Au(
A._GetAutoObject(A.Device.Device).AnimalType);this.WeightRecordingScope.Au(A._GetAutoObject(
A.Device.Device).WeightRecordingScope);this.Gender.Au(A._GetAutoObject(A.Device.
Device).Gender);this.Breed.Au(A._GetAutoObject(A.Device.Device).Breed);this.U5.Au(
A._GetAutoObject(A.Device.Device).WhereAbouts);this.Jh.H(Bu5);this.Jh.Af(true);this.
Jh.T(A.aaR(A.acf.AGI));this.Jh.Bi(false);this.J(this.SP,0);this.J(this.PW,0);this.
J(this.Dc,0);this.J(this.B1,0);this.J(this.CJ,0);this.J(this.GU,0);this.J(this.Jh
,0);this.SP.Au([B=this.WeightRecordingScope,B.Cb,B.Cd]);this.SP.CI(this.WeightRecordingScope
);this.PW.Au([B=A._GetAutoObject(A.Device.Device),B.A9n,B.Bb3]);this.Dc.Au([B=this.
Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.B1.Au([B=this.AnimalType,B.Cb,B.
Cd]);this.B1.CI(this.AnimalType);this.CJ.FU([this,this.D2,this.Gv]);this.CJ.Ly([
B=this.CJ,B.F0]);this.CJ.KD(A.aaL(A.ach.Edit));this.CJ.Au([B=this.Breed,B.Cb,B.Cd
]);this.CJ.CI(this.Breed);this.CJ.AnM(this.PF);this.GU.FU([this,this.D2,this.Gv]
);this.GU.Ly([B=this.GU,B.F0]);this.GU.KD(A.aaL(A.ach.Edit));this.GU.Au([B=this.
U5,B.Cb,B.Cd]);this.GU.CI(this.U5);this.GU.AnM(this.K7);this.Jh.FU([this,this.D2
,this.Gv]);this.Jh.KD(A.aaL(A.ach.Edit));this.Jh.CI(this.D5);this.Jh.Afo([B=A._GetAutoObject(
A.Device.Device),B.AwA,B.Bch]);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ch;this.SP._Done();this.PW._Done();this.Dc._Done();this.B1._Done();this.CJ._Done(
);this.GU._Done();this.AnimalType._Done();this.WeightRecordingScope._Done();this.
Gender._Done();this.Breed._Done();this.PF._Done();this.U5._Done();this.K7._Done(
);this.Jh._Done();this.D5._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch.
_ReInit.call(this);this.SP._ReInit();this.PW._ReInit();this.Dc._ReInit();this.B1.
_ReInit();this.CJ._ReInit();this.GU._ReInit();this.AnimalType._ReInit();this.WeightRecordingScope.
_ReInit();this.Gender._ReInit();this.Breed._ReInit();this.PF._ReInit();this.U5._ReInit(
);this.K7._ReInit();this.Jh._ReInit();this.D5._ReInit();this.Jk((A.aaR(A.acf.AsF
)+AyS)+A.aaR(A.acf.AjR));this.SP.T(A.aaR(A.acf.Bba));this.PW.T(A.aaR(A.acf.Ad8));
this.PW.I1(A.aaR(A.acf.Kt));this.PW.Jl(A.aaR(A.acf.GO));this.Dc.T(A.aaR(A.acf.AfF
));this.B1.T(A.aaR(A.acf.AfK));this.CJ.T(A.aaR(A.acf.Breed));this.GU.T(A.aaR(A.acf.
Jr));this.Jh.T(A.aaR(A.acf.AGI));},_Mark:function(D){var B;C.Ch._Mark.call(this,
D);if((B=this.SP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PW)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GU
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.WeightRecordingScope)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.PF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U5)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.K7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Jh)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RegistrationPresettingsSettingsScreen"
};C.AU_={Q5:null,FF:null,Is:null,Db:null,Do:null,EN:null,AutoRegistrationMode:null
,Ad$:null,Init:function(aArg){var B;A.zX([this,this.Bis],this.Q5.Q,0);A.zX([this
,this.BfI],[B=A._GetAutoObject(A.Device.Device),B.AS7,B.A06],0);A.zX([this,this.
AdL],[B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg],0);A.zX([this,this.AdL],[B=
A._GetAutoObject(A.Device.Device),B.UA,B.Vh],0);A.pe([this,this.BfI],this);A.pe([
this,this.AdL],this);},Bis:function(G){var F;A._GetAutoObject(A.Device.Device).AwM((
F=this.Q5.Q,F[1].call(F[0])));},BfI:function(G){switch(A._GetAutoObject(A.Device.
Device).AgP){case 0:A._GetAutoObject(A.Device.Helper).JH(this.Is,true);break;case
1:A._GetAutoObject(A.Device.Helper).JH(this.Is,false);break;default:throw new Error(
Bu6+A._GetAutoObject(A.Device.Device).AgP.toFixed());}},AdL:function(G){var F,Cv;
if(((F=this.Db.Q,F[1].call(F[0]))+(Cv=this.Do.Q,Cv[1].call(Cv[0])))>12)(Cv=this.
Do.Q,Cv[2].call(Cv[0],12-(F=this.Db.Q,F[1].call(F[0]))));},_Init:function(aArg){
C.Ch._Init.call(this,aArg);C.BW._Init.call(this.Q5={I:this},0);C.BW._Init.call(this.
FF={I:this},0);C.AG7._Init.call(this.Is={I:this},0);C.Ix._Init.call(this.Db={I:this
},0);C.Ix._Init.call(this.Do={I:this},0);C.Awg._Init.call(this.EN={I:this},0);C.
AutoRegistrationMode._Init.call(this.AutoRegistrationMode={I:this},0);C.Ad$._Init.
call(this.Ad$={I:this},0);this.__proto__=C.AU_;var B;this.Jk(A.aaR(A.acf.AqC));this.
Q5.H(Ay5);this.Q5.Af(true);this.Q5.T(A.aaR(A.acf.AqC));this.Q5.Bi(false);this.Q5.
Gh(-1);this.Q5.EY(1);this.FF.H(Vd);this.FF.Af(true);this.FF.Y(true);this.FF.T(A.
aaR(A.acf.Aqz));this.FF.Bi(true);this.Is.H(Aax);this.Is.Af(true);this.Is.Y(true);
this.Is.T(A.aaR(A.acf.AER));this.Is.Bi(true);this.Db.H(Alu);this.Db.Af(true);this.
Db.Y(true);this.Db.T(A.aaR(A.acf.AqW));this.Db.Bi(false);this.Db.Gh(2);this.Db.EY(
6);this.Db.I1(A.aaR(A.acf.OT));this.Db.Jl(A.aaR(A.acf.EB));this.Do.H(Ac8);this.Do.
Af(true);this.Do.T(A.aaR(A.acf.ZA));this.Do.Bi(true);this.Do.Gh(0);this.Do.EY(12
);this.Do.I1(A.aaR(A.acf.OT));this.Do.Jl(A.aaR(A.acf.EB));this.EN.H(Bu7);this.EN.
Aq(true);this.EN.Af(true);this.EN.Bi(false);this.EN.Ash(A.aaR(A.acf.AqB));this.AutoRegistrationMode.
Au(A._GetAutoObject(A.Device.Device).AutoRegistrationMode);this.J(this.Q5,0);this.
J(this.FF,0);this.J(this.Is,0);this.J(this.Db,0);this.J(this.Do,0);this.J(this.EN
,0);this.Q5.Au([B=this.AutoRegistrationMode,B.Cb,B.Cd]);this.Q5.CI(this.AutoRegistrationMode
);this.FF.Au([B=this.Ad$,B.Cb,B.Cd]);this.FF.CI(this.Ad$);this.Is.UE([B=A._GetAutoObject(
A.Device.Device),B.WT,B.A09]);this.Is.AkG([B=A._GetAutoObject(A.Device.Device),B.
Awv,B.Ay9]);this.Db.Au([B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg]);this.Do.
Au([B=A._GetAutoObject(A.Device.Device),B.UA,B.Vh]);this.EN.DD(A.aaL(A.ach.Aj8));
this.EN.O3([B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg]);this.EN.P_([B=A._GetAutoObject(
A.Device.Device),B.UA,B.Vh]);this.Init(aArg);},_Done:function(){this.__proto__=C.
Ch;this.Q5._Done();this.FF._Done();this.Is._Done();this.Db._Done();this.Do._Done(
);this.EN._Done();this.AutoRegistrationMode._Done();this.Ad$._Done();C.Ch._Done.
call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.Q5._ReInit();this.FF.
_ReInit();this.Is._ReInit();this.Db._ReInit();this.Do._ReInit();this.EN._ReInit(
);this.AutoRegistrationMode._ReInit();this.Ad$._ReInit();this.Jk(A.aaR(A.acf.AqC
));this.Q5.T(A.aaR(A.acf.AqC));this.FF.T(A.aaR(A.acf.Aqz));this.Is.T(A.aaR(A.acf.
AER));this.Db.T(A.aaR(A.acf.AqW));this.Db.I1(A.aaR(A.acf.OT));this.Db.Jl(A.aaR(A.
acf.EB));this.Do.T(A.aaR(A.acf.ZA));this.Do.I1(A.aaR(A.acf.OT));this.Do.Jl(A.aaR(
A.acf.EB));this.EN.Ash(A.aaR(A.acf.AqB));},_Mark:function(D){var B;C.Ch._Mark.call(
this,D);if((B=this.Q5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FF)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Is)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Db)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Do)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
EN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AutoRegistrationMode)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ad$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RegistrationAutomaticSettingsScreen"
};C.AWd={OY:null,FF:null,Is:null,Db:null,Do:null,EN:null,AfJ:null,Init:function(
aArg){var B;A.zX([this,this.Bgk],[B=A._GetAutoObject(A.Device.Device),B.ATy,B.A1l
],0);A.zX([this,this.AdL],[B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg],0);A.zX([
this,this.AdL],[B=A._GetAutoObject(A.Device.Device),B.UA,B.Vh],0);A.pe([this,this.
Bgk],this);A.pe([this,this.AdL],this);},Bgk:function(G){var ALE=false;var Aa6=false;
switch(A._GetAutoObject(A.Device.Device).Alf){case 0:{ALE=false;Aa6=false;}break;
case 1:{ALE=true;Aa6=false;}break;case 2:{ALE=false;Aa6=true;}break;default:throw new
Error(Bu8+A._GetAutoObject(A.Device.Device).Alf.toFixed());}A._GetAutoObject(A.Device.
Helper).JH(this.Is,ALE);A._GetAutoObject(A.Device.Helper).JH(this.Db,Aa6);A._GetAutoObject(
A.Device.Helper).JH(this.Do,Aa6);A._GetAutoObject(A.Device.Helper).JH(this.EN,Aa6
);},AdL:function(G){var F,Cv;if(((F=this.Db.Q,F[1].call(F[0]))+(Cv=this.Do.Q,Cv[
1].call(Cv[0])))>12)(Cv=this.Do.Q,Cv[2].call(Cv[0],12-(F=this.Db.Q,F[1].call(F[0
]))));},_Init:function(aArg){C.Ch._Init.call(this,aArg);C.Ix._Init.call(this.OY={
I:this},0);C.BW._Init.call(this.FF={I:this},0);C.AG7._Init.call(this.Is={I:this}
,0);C.Ix._Init.call(this.Db={I:this},0);C.Ix._Init.call(this.Do={I:this},0);C.Awg.
_Init.call(this.EN={I:this},0);C.AfJ._Init.call(this.AfJ={I:this},0);this.__proto__=
C.AWd;var B;this.Jk(A.aaR(A.acf.LinkTransponder));this.OY.H(Ay5);this.OY.Af(true
);this.OY.Y(true);this.OY.T(A.aaR(A.acf.A8F));this.OY.Bi(false);this.OY.Gh(1);this.
OY.EY(365);this.OY.I1(A.aaR(A.acf.Kt));this.OY.Jl(A.aaR(A.acf.GO));this.FF.H(Vd);
this.FF.Af(true);this.FF.Y(true);this.FF.T(A.aaR(A.acf.Aqz));this.FF.Bi(true);this.
Is.H(Aax);this.Is.Af(true);this.Is.Y(true);this.Is.T(A.aaR(A.acf.AER));this.Is.Bi(
false);this.Db.H(Alu);this.Db.Af(true);this.Db.Y(true);this.Db.T(A.aaR(A.acf.AqW
));this.Db.Bi(false);this.Db.Gh(2);this.Db.EY(6);this.Db.I1(A.aaR(A.acf.OT));this.
Db.Jl(A.aaR(A.acf.EB));this.Do.H(Ac8);this.Do.Af(true);this.Do.T(A.aaR(A.acf.ZA)
);this.Do.Bi(true);this.Do.Gh(0);this.Do.EY(12);this.Do.I1(A.aaR(A.acf.OT));this.
Do.Jl(A.aaR(A.acf.EB));this.EN.H(AoE);this.EN.Aq(true);this.EN.Af(true);this.EN.
Bi(false);this.EN.Ash(A.aaR(A.acf.AqB));this.J(this.OY,0);this.J(this.FF,0);this.
J(this.Is,0);this.J(this.Db,0);this.J(this.Do,0);this.J(this.EN,0);this.OY.Au([B=
A._GetAutoObject(A.Device.Device),B.A9V,B.Bck]);this.FF.Au([B=this.AfJ,B.Cb,B.Cd
]);this.FF.CI(this.AfJ);this.Is.UE([B=A._GetAutoObject(A.Device.Device),B.WT,B.A09
]);this.Is.AkG([B=A._GetAutoObject(A.Device.Device),B.Awv,B.Ay9]);this.Db.Au([B=
A._GetAutoObject(A.Device.Device),B.Uz,B.Vg]);this.Do.Au([B=A._GetAutoObject(A.Device.
Device),B.UA,B.Vh]);this.EN.DD(A.aaL(A.ach.Aj8));this.EN.O3([B=A._GetAutoObject(
A.Device.Device),B.Uz,B.Vg]);this.EN.P_([B=A._GetAutoObject(A.Device.Device),B.UA
,B.Vh]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.OY._Done();this.
FF._Done();this.Is._Done();this.Db._Done();this.Do._Done();this.EN._Done();this.
AfJ._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.
OY._ReInit();this.FF._ReInit();this.Is._ReInit();this.Db._ReInit();this.Do._ReInit(
);this.EN._ReInit();this.AfJ._ReInit();this.Jk(A.aaR(A.acf.LinkTransponder));this.
OY.T(A.aaR(A.acf.A8F));this.OY.I1(A.aaR(A.acf.Kt));this.OY.Jl(A.aaR(A.acf.GO));this.
FF.T(A.aaR(A.acf.Aqz));this.Is.T(A.aaR(A.acf.AER));this.Db.T(A.aaR(A.acf.AqW));this.
Db.I1(A.aaR(A.acf.OT));this.Db.Jl(A.aaR(A.acf.EB));this.Do.T(A.aaR(A.acf.ZA));this.
Do.I1(A.aaR(A.acf.OT));this.Do.Jl(A.aaR(A.acf.EB));this.EN.Ash(A.aaR(A.acf.AqB));
},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.OY)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.FF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Is)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Db)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Do
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EN)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AfJ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderAssignmentSettingsScreen"
};C.AfJ={TransponderLinkageIdChangeMethodToString:null,Init:function(aArg){var B;
A.zX([this,this.BhK],[B=A._GetAutoObject(A.Device.Device),B.ATy,B.A1l],0);A.pe([
this,this.BhK],this);},Dx:function(){return 3;},Ge:function(aIndex){if((aIndex<0
)||(aIndex>=4))return A.jV;return this.TransponderLinkageIdChangeMethodToString.
BT(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).Axw(E);},BhK:function(G){this.Q=A._GetAutoObject(A.Device.Device).Alf;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.TransponderLinkageIdChangeMethodToString._Init.call(this.TransponderLinkageIdChangeMethodToString={
I:this},0);this.__proto__=C.AfJ;this.BK.Set(0,0);this.BK.Set(1,1);this.BK.Set(2,
2);this.Init(aArg);},_Done:function(){this.__proto__=C.Cp;this.TransponderLinkageIdChangeMethodToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
TransponderLinkageIdChangeMethodToString._ReInit();},_Mark:function(D){var B;C.Cp.
_Mark.call(this,D);if((B=this.TransponderLinkageIdChangeMethodToString)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::TransponderAssignmentIdChangeMode"
};C.Jn={B_:null,I6:null,Cs:null,AmN:null,Sv:null,Anx:null,AjO:null,Text:null,CZ:
null,D9:0,LP:false,Aj:function(Ae){var B;A.acn.Jn.Aj.call(this,Ae);if(((Ae&0x40)===
0x40))this.I6.Aq(true);else{this.I6.Aq(false);this.CZ.Y(false);}},A5x:function(G
){var B;var Bf=this.Text.M;var NO=0;var NP=0;if(this.CZ.Ev[0]<Bf[0])NO=Bf[0]-this.
CZ.Ev[0];if(this.CZ.Ev[0]>Bf[2])NO=Bf[2]-this.CZ.Ev[0];if(this.CZ.Ev[1]<Bf[1])NP=
Bf[1]-this.CZ.Ev[1];if(this.CZ.EG[1]>Bf[3])NP=Bf[3]-this.CZ.EG[1];if(!!NO||!!NP)
this.Text.Gi(A.abf(this.Text.Bs,[NO,NP]));NO=this.Text.Bs[0];NP=this.Text.Bs[1];
var C8=[(B=this.Text.De())[2]-B[0],B[3]-B[1]];if(C8[0]<=((B=this.Text.M)[2]-B[0]
))NO=0;if(C8[1]<=((B=this.Text.M)[3]-B[1]))NP=0;this.Text.Gi([NO,NP]);},AmA:function(
G){if(!this.B_)return;var A4Y=this.Text.AHi(this.D9);var pos=this.Text.Afx(A4Y);
this.CZ.DO(A.abe(pos,[0,this.B_.Ascent]));this.CZ.DE(A.abf(pos,[0,this.B_.Descent
]));if(this.I6.Bw){this.I6.Aq(false);this.I6.Aq(true);}if(this.LP){A.pe([this,this.
A5x],this);this.LP=false;}},AAZ:function(G){if(!this.B_)return;var EK=this.Text.
AHi(this.D9);if(this.Cs.CR===6){EK=[EK[0]-1,EK[1]];if(this.Text.An5(EK)===this.D9
){EK=[EK[0],EK[1]-1];EK=[this.Text.ADy(EK[1]).length,EK[1]];}}if(this.Cs.CR===7){
EK=[EK[0]+1,EK[1]];if(this.Text.An5(EK)===this.D9){EK=[EK[0],EK[1]+1];EK=[0,EK[1
]];}}if(this.Cs.CR===4){var pos=this.Text.Afx(EK);var Aa5=(this.B_.Ascent+this.B_.
Descent)+this.B_.Leading;EK=this.Text.AUL(A.abe(pos,[0,Aa5]));}if(this.Cs.CR===5
){var pos=this.Text.Afx(EK);var Aa5=(this.B_.Ascent+this.B_.Descent)+this.B_.Leading;
EK=this.Text.AUL(A.abf(pos,[0,Aa5]));}var Vx=this.Text.An5(EK);var IG=this.Text.
String.charCodeAt(Vx)||0;if(((IG===0x5E)||(IG===0x7E))||(IG===0x25))Vx=Vx-1;if(Vx
!==this.D9){this.D9=Vx;A.pe([this,this.AmA],this);this.LP=true;}},BfR:function(G
){if(!this.D9)return;var IG=this.Text.String.charCodeAt(this.D9-1)||0;var CB=1;if(((
IG===0x5E)||(IG===0x7E))||(IG===0x25))CB=2;this.Text.R(A.ab1(this.Text.String,this.
D9-CB,CB));this.D9=this.D9-CB;this.LP=true;},AA0:function(G){if(this.D9>=(this.Text.
String.length-1))return;var IG=this.Text.String.charCodeAt(this.D9)||0;var CB=1;
if(IG===0x25)CB=2;this.Text.R(A.ab1(this.Text.String,this.D9,CB));this.LP=true;}
,Bf5:function(G){this.Text.R(A.abU(this.Text.String,Bu9,this.D9));this.D9=this.D9+
1;this.LP=true;},BfT:function(G){var IG=this.AjO.Dz;var AuJ=String.fromCharCode(
IG);A.ab5("%c",IG);if((((IG===0x5E)||(IG===0x7E))||(IG===0xAD))||(IG===0x25))AuJ=
Bu_+String.fromCharCode(IG);this.Text.R(A.abU(this.Text.String,AuJ,this.D9));this.
D9=this.D9+AuJ.length;this.LP=true;},_Init:function(aArg){A.acn.Jn._Init.call(this
,aArg);A.acl.TY._Init.call(this.I6={I:this},0);A.Core.BG._Init.call(this.Cs={I:this
},0);A.Core.BG._Init.call(this.AmN={I:this},0);A.Core.BG._Init.call(this.Sv={I:this
},0);A.Core.BG._Init.call(this.Anx={I:this},0);A.Core.BG._Init.call(this.AjO={I:
this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.C_._Init.call(this.CZ={
I:this},0);this.__proto__=C.Jn;var B;this.H(Bu$);this.I6.B5=false;this.I6.Cy=true;
this.I6.Fu(500);this.I6.UF(500);this.Cs.Filter=147;this.Cs.Bw=false;this.AmN.Filter=
151;this.Sv.Filter=44;this.Anx.Filter=149;this.AjO.Filter=145;this.Text.A1(0x3F);
this.Text.H(Bva);this.Text.LB(true);this.Text.A6(0x11);this.Text.R(A.jV);this.Text.
L(0xFF000000);this.CZ.DE(Bvb);this.CZ.DO(Bvc);this.CZ.A$N(2);this.CZ.A$M(2);this.
CZ.L(0xFF000000);this.CZ.Y(false);this.J(this.Text,0);this.J(this.CZ,0);this.I6.
Q=[B=this.CZ,B.Ft,B.Y];this.Cs.BH=[this,this.AAZ];this.Cs.D3=[this,this.AAZ];this.
AmN.BH=[this,this.BfR];this.AmN.D3=[this,this.BfR];this.Sv.BH=[this,this.AA0];this.
Sv.D3=[this,this.AA0];this.Anx.BH=[this,this.Bf5];this.Anx.D3=[this,this.Bf5];this.
AjO.BH=[this,this.BfT];this.AjO.D3=[this,this.BfT];this.Text.Rk([this,this.AmA]);
this.Text.S(A.aaL(A.aci.ADk));this.B_=A.aaL(A.aci.ADk);},_Done:function(){this.__proto__=
A.acn.Jn;this.I6._Done();this.Cs._Done();this.AmN._Done();this.Sv._Done();this.Anx.
_Done();this.AjO._Done();this.Text._Done();this.CZ._Done();A.acn.Jn._Done.call(this
);},_ReInit:function(){A.acn.Jn._ReInit.call(this);this.I6._ReInit();this.Cs._ReInit(
);this.AmN._ReInit();this.Sv._ReInit();this.Anx._ReInit();this.AjO._ReInit();this.
Text._ReInit();this.CZ._ReInit();},_Mark:function(D){var B;A.acn.Jn._Mark.call(this
,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I6)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AmN)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Sv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Anx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AjO)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::TextEditor"};C.AV3={Jn:null,DG:function(G
){switch(this.Cs.CR){case 6:A._GetAutoObject(A.Device.Device).AqG();break;case 7:
A._GetAutoObject(A.Device.Device).AqE();break;case 4:A._GetAutoObject(A.Device.Device
).Ye();break;case 5:A._GetAutoObject(A.Device.Device).AqF();break;default:;}},Ey:
function(G){A._GetAutoObject(C.A7).FD();},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.Jn._Init.call(this.Jn={I:this},0);this.__proto__=C.AV3;this.H(Cg);this.
N.Y(true);this.Du(C.Arh);this.Jn.H(Fi);this.J(this.Jn,0);this.Bb(this.Jn);this.N.
CE=[this,this.Ey];this.N.C5(A.aaL(A.ach.E6));},_Done:function(){this.__proto__=C.
AB;this.Jn._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(
this);this.Jn._ReInit();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=
this.Jn)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TextInputScreen"
};C.AUT={WU:function(G){this.A5R();if((!!this.Bg&&!!this.Bg.AY)&&(this.Bg.AY.B8(
)>0)){A._GetAutoObject(C.B4).TN(A.aaR(A.acf.ACG),[this,this.BbT]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.AHC),[this,this.A9e]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.A6G),[this,this.BbS]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.UnlinkTransponder),[this,this.Bo$
]);}else{A._GetAutoObject(C.B4).Abb(A.aaR(A.acf.ACG));A._GetAutoObject(C.B4).F$(
);A._GetAutoObject(C.B4).Abb(A.aaR(A.acf.AHC));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).Abb(A.aaR(A.acf.A6G));A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).Abb(
A.aaR(A.acf.UnlinkTransponder));}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.
B4).NW(A.aaR(A.acf.A66)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();this.Au0(
A.aaR(A.acf.A6Y),[this,this.BhH],this.MG);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NW(A.aaR(A.acf.Options)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device
).Dq(6);},AbM:function(){return C.ACC;},AbN:function(){return C.ADT;},Rn:function(
G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).AvM(
));},HT:function(G){C.Ak0.HT.call(this,G);this.N.Cu(null);this.N.E8(A.aaR(A.acf.
A6w));if(this.AKd()){this.N.Cf=[this,this.AJh];this.N.JI.C0(255);}else{this.N.Cf=
null;this.N.JI.C0(100);}this.N.C6(A.aaL(A.ach.Options));this.N.CT(A.jV);this.N.O5(
false);this.N.O6(false);this.N.IX.C0(255);},AS0:function(G){A._GetAutoObject(A.Device.
Device).Dq(0);var Ai9=A._GetAutoObject(A.Device.Device).BatchResetPurchasedNoticePending(
);A._GetAutoObject(A.Device.Device).AW(96,true,Ai9.toFixed(),0,null);},AS1:function(
G){A._GetAutoObject(A.Device.Device).Dq(0);this.A7a(this);},AS5:function(G){var B;
if(!A._GetAutoObject(A.Device.Device).ER.EH){A.zX([this,this.Ai0],[B=A._GetAutoObject(
A.Device.Device).ER,B.SW,B.EZ],0);A._GetAutoObject(A.Device.Device).Dq(17);}else
if(A._GetAutoObject(A.Device.Device).ER.EH===1)A.pe([this,this.Ai0],this);},AKd:
function(){if(!this.Bg)return false;var At3=this.Bg.AY;if(!At3)return false;if(!
At3.B8())return false;return true;},Ai0:function(G){var B;var F;switch(A._GetAutoObject(
A.Device.Device).ER.EH){case 0:A.z$([this,this.Ai0],[B=A._GetAutoObject(A.Device.
Device).ER,B.SW,B.EZ],0);break;case 1:{if(!A._GetAutoObject(A.Device.Device).BU){
A._GetAutoObject(A.Device.Device).AW(118,true,A.jV,0,[this,this.A4k]);return;}if((
A._GetAutoObject(A.Device.Device).BU!==1)&&!A._GetAutoObject(A.Device.Device).Qb
){A._GetAutoObject(A.Device.Device).AW(73,true,A.jV,0,[this,this.A4k]);return;}if(
A._GetAutoObject(A.Device.Device).ArA()===false){A.zX([this,this.XU],[B=A._GetAutoObject(
A.Device.Device),B.UB,B.Vj],0);A._GetAutoObject(A.Device.Device).AW(74,true,A.jV
,0,[this,this.Agx]);return;}A._GetAutoObject(A.Device.Device).AsM();}break;case 3:{
if(!!this.MG&&(F=this.MG,F[1].call(F[0])))A._GetAutoObject(A.Device.Device).BatchResetPurchasedNoticePending(
);if(A._GetAutoObject(A.Device.Converter).Ti(A._GetAutoObject(A.Device.Device).Qb
)===10){this.Dm(A.aaR(A.acf.BkA));this.Bg.N3.S(A.aaL(A.fl.Bh));}else this.Dm(A.aaR(
A.acf.A$3));A._GetAutoObject(A.Device.Device).AqU();}break;case 4:{switch(A._GetAutoObject(
A.Device.Device).ER.Abw){case 3:A._GetAutoObject(A.Device.Device).AW(97,true,A.jV
,0,null);break;case 4:A._GetAutoObject(A.Device.Device).AW(121,true,A.jV,0,null);
break;default:A.ab5("%s",Bvd+A._GetAutoObject(A.Device.Device).ER.Abw.toFixed());
}A._GetAutoObject(A.Device.Device).ER.E9();}break;default:;}},_Init:function(aArg
){C.Ak0._Init.call(this,aArg);this.__proto__=C.AUT;var B;this.Du(C.AP2);this.A_Y([
B=A._GetAutoObject(A.Device.Device),B.ATp,B.A1e]);},_className:"Application::PurchasedAnimalsListScreen"
};C.ADT={PU:null,Jf:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap.
_Init.call(this.PU={I:this},0);A.acg.Ap._Init.call(this.Jf={I:this},0);this.__proto__=
C.ADT;this.Eu.Y(false);this.DT.Y(false);this.PU.H(Bve);this.PU.L(A.jb.Text);this.
Jf.H(Bvf);this.Jf.L(A.jb.Text);this.J(this.PU,0);this.J(this.Jf,0);this.PU.Ax(A.
aaL(A.ach.AvZ));this.Jf.Ax(A.aaL(A.ach.AvU));},_Done:function(){this.__proto__=C.
Df;this.PU._Done();this.Jf._Done();C.Df._Done.call(this);},_ReInit:function(){C.
Df._ReInit.call(this);this.PU._ReInit();this.Jf._ReInit();},_Mark:function(D){var
B;C.Df._Mark.call(this,D);if((B=this.PU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jf)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdPurchasedAnimal"
};C.ANv={Init:function(aArg){var B;A.zX([this,this.AA4],[B=A._GetAutoObject(A.Device.
Device),B.AE4,B.AJl],0);A.pe([this,this.AA4],this);},WU:function(G){if((!!this.Bg&&
!!this.Bg.AY)&&(this.Bg.AY.B8()>0)){if(this.AKd())A._GetAutoObject(C.B4).TN(A.aaR(
A.acf.AOW),[this,this.AJh]);else A._GetAutoObject(C.B4).Abb(A.aaR(A.acf.AOW));A.
_GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.ACE),[this,this.
BbT]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.AHC),[this
,this.A9e]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TN(A.aaR(A.acf.A6F
),[this,this.BbS]);}else{A._GetAutoObject(C.B4).Abb(A.aaR(A.acf.AOW));A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).Abb(A.aaR(A.acf.ACE));A._GetAutoObject(C.B4).F$(
);A._GetAutoObject(C.B4).Abb(A.aaR(A.acf.AHC));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).Abb(A.aaR(A.acf.A6F));}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).
NW(A.aaR(A.acf.A66)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();this.Au0(A.aaR(
A.acf.A6Y),[this,this.BhH],this.MG);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NW(A.aaR(A.acf.Options)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();A.
_GetAutoObject(C.B4).NW(A.aaR(A.acf.BjE));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NW(A.aaR(A.acf.ArI)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dq(6);},AbM:function(){return C.ACy;},AbN:function(){return C.ADR;},Rn:function(
G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).APg(
));},HT:function(G){C.Ak0.HT.call(this,G);this.N.Cu(A.aaL(A.ach.AeT));this.N.Cf=[
this,this.AdK];this.N.E8(A.jV);this.N.C6(null);this.N.CT((A.aaR(A.acf.A6w)+String.
fromCharCode(0x0A))+A.aaR(A.acf.BiA));this.N.O5(false);this.N.O6(false);this.N.IX.
C0(255);},AS0:function(G){A._GetAutoObject(A.Device.Device).Dq(0);var Ai9=A._GetAutoObject(
A.Device.Device).BatchResetBirthNoticePending();A._GetAutoObject(A.Device.Device
).AW(96,true,Ai9.toFixed(),0,null);},AS1:function(G){A._GetAutoObject(A.Device.Device
).Dq(0);this.A6$(this);},AS5:function(G){var B;var F;A._GetAutoObject(A.Device.Device
).Dq(0);A.zX([this,this.Ai0],[B=A._GetAutoObject(A.Device.Device).ER,B.SW,B.EZ],
0);var A5d=!!this.MG&&!(F=this.MG,F[1].call(F[0]));A._GetAutoObject(A.Device.Device
).AqQ(A._GetAutoObject(A.Device.Device).BU,1,A5d);},AKd:function(){var At3=this.
Bg.AY;if(!At3)return false;var O;for(O=0;O<At3.B8();O++)if(A._GetAutoObject(A.Device.
Helper).Akf(At3.APu(O,34))===false)return true;return false;},AdK:function(G){A.
_GetAutoObject(A.Device.Device).UpdateOverlayMenu(16);},AA4:function(G){if(A._GetAutoObject(
A.Device.Device).AqI===1)A.pe([this,this.A7d],this);},Ai0:function(G){var B;var F;
switch(A._GetAutoObject(A.Device.Device).ER.EH){case 0:A.z$([this,this.Ai0],[B=A.
_GetAutoObject(A.Device.Device).ER,B.SW,B.EZ],0);break;case 1:{if(!A._GetAutoObject(
A.Device.Device).Qb){A._GetAutoObject(A.Device.Device).AW(73,true,A.jV,0,[this,this.
A4k]);return;}if(A._GetAutoObject(A.Device.Device).ArA()===false){A.zX([this,this.
XU],[B=A._GetAutoObject(A.Device.Device),B.UB,B.Vj],0);A._GetAutoObject(A.Device.
Device).AW(74,true,A.jV,0,[this,this.Agx]);return;}A._GetAutoObject(A.Device.Device
).AsM();}break;case 3:{if(!!this.MG&&(F=this.MG,F[1].call(F[0])))A._GetAutoObject(
A.Device.Device).BatchResetBirthNoticePending();this.Dm(A.aaR(A.acf.BiB));A._GetAutoObject(
A.Device.Device).AqU();}break;case 4:{A._GetAutoObject(A.Device.Device).AW(70,true
,A.jV,0,null);A._GetAutoObject(A.Device.Device).ER.E9();}break;default:;}},_Init:
function(aArg){C.Ak0._Init.call(this,aArg);this.__proto__=C.ANv;var B;this.Du(C.
APz);this.A_Y([B=A._GetAutoObject(A.Device.Device),B.A9v,B.Bb8]);this.Init(aArg);
},_className:"Application::BirthRegistrationsListScreen"};C.APz={DY:function(G){
C.AeL.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aed(11));}
,_Init:function(aArg){C.AeL._Init.call(this,aArg);this.__proto__=C.APz;this.Text.
R(A.aaR(A.acf.ACr));},_ReInit:function(){C.AeL._ReInit.call(this);this.Text.R(A.
aaR(A.acf.ACr));},_className:"Application::HeaderBirthRegistrationsList"};C.AP2={
DY:function(G){C.AeL.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aed(12));},_Init:function(aArg){C.AeL._Init.call(this,aArg);this.__proto__=C.AP2;
this.Text.R(A.aaR(A.acf.AGJ));},_ReInit:function(){C.AeL._ReInit.call(this);this.
Text.R(A.aaR(A.acf.AGJ));},_className:"Application::HeaderPurchasedAnimalsList"};
C.ACC={Kl:0,AP:null,Ta:null,Ps:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(
this.V.M,((aSize[0]*70)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[
1]]);this.Ta.H([this.V.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(
this,Ae);this.Ta.L(this.V.AR);this.T(A._GetAutoObject(A.Device.Converter).Acc(this.
Kl));this.Ta.R(A._GetAutoObject(A.acj.KX).ADm(this.Ps));},Ci:function(Ad){if(!this.
AY)return;this.Hu=Ad;if(!!this.AY){this.Kl=this.AY.KZ(Ad,26);this.Ps=this.AY.Hx(
Ad,4);this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.
call(this.AP={I:this},0);C.CG._Init.call(this.Ta={I:this},0);this.__proto__=C.ACC;
this.AP.H(A01);this.AP.L(A.jb.Bc);this.Ta.H(A02);this.J(this.AP,0);this.J(this.Ta
,0);this.V.S(A.aaL(A.fl.Ak));this.V.AZ(A.aaL(A.fl.Bh));this.Ta.S(A.aaL(A.fl.Ak));
this.Ta.AZ(A.aaL(A.fl.Bh));this.Ta.Co(A.aaL(A.fl.Bh));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.AP._Done();this.Ta._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.Ta._ReInit();this.V.S(
A.aaL(A.fl.Ak));this.V.AZ(A.aaL(A.fl.Bh));this.Ta.S(A.aaL(A.fl.Ak));this.Ta.AZ(A.
aaL(A.fl.Bh));this.Ta.Co(A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.Ba._Mark.call(
this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ta)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::CalfListPurchasedAnimalItem"};C.AVs={
WV:null,SX:null,T6:null,HJ:null,L7:null,IS:null,KR:A.jV,Aj:function(Ae){var F;C.
S9.Aj.call(this,Ae);this.T6.L(this.V.AR);var ApJ=false;if((!this.Dn||!(F=this.Dn
,F[1].call(F[0])))&&!this.A_)ApJ=true;this.T6.Y(ApJ);this.PM.Y(!ApJ);this.V$.Y(!
ApJ);this.Rf.Y(!ApJ);this.YB.Y(!ApJ);this.Qm.Y(!ApJ);},AdM:function(G){var B;var
F;if(!this.KR.length){C.S9.AdM.call(this,G);return;}var BQ=this.Gb;var FO=A._GetAutoObject(
A.Device.AkU).BgG(this.KR);this.KR=A.jV;if(!FO){A._GetAutoObject(A.Device.Device
).AW(101,true,A.jV,0,this.SX);A.pe(this.WV,this);return;}if(this.AsE&&(FO>A._GetAutoObject(
A.Device.Helper).Dt())){A._GetAutoObject(A.Device.Device).AW(102,true,A.jV,0,this.
SX);A.pe(this.WV,this);return;}this.UD(((B=(FO|0))<0)?B+0x100000000:B);if(this.Gb
!==BQ){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}if(!!this.
OX)A.pe(this.OX,this);},AA1:function(G){if(this.KR.length<10)this.KR=this.KR+String.
fromCharCode(this.HJ.Dz);},Awn:function(G){if((this.IS.Dz===0x0D)||(this.IS.Dz===
0x0A))this.AdM(this);else this.IS.MF=true;},AT6:function(E){if(A.aa0(this.WV,E))
return;this.WV=E;},AT7:function(E){if(A.aa0(this.SX,E))return;this.SX=E;},_Init:
function(aArg){C.S9._Init.call(this,aArg);A.acg.Text._Init.call(this.T6={I:this}
,0);A.Core.BG._Init.call(this.HJ={I:this},0);A.Core.BG._Init.call(this.L7={I:this
},0);A.Core.BG._Init.call(this.IS={I:this},0);this.__proto__=C.AVs;this.T6.H(Bvg
);this.T6.Jj(true);this.T6.A6(0x12);this.T6.R(A.aaR(A.acf.A6T));this.HJ.Filter=143;
this.L7.Filter=149;this.IS.Filter=145;this.J(this.T6,0);this.T6.S(A.aaL(A.fl.EM)
);this.HJ.BH=[this,this.AA1];this.L7.BH=[this,this.BcJ];this.IS.BH=[this,this.Awn
];},_Done:function(){this.__proto__=C.S9;this.T6._Done();this.HJ._Done();this.L7.
_Done();this.IS._Done();C.S9._Done.call(this);},_ReInit:function(){C.S9._ReInit.
call(this);this.T6._ReInit();this.HJ._ReInit();this.L7._ReInit();this.IS._ReInit(
);this.T6.R(A.aaR(A.acf.A6T));this.T6.S(A.aaL(A.fl.EM));},_Mark:function(D){var B;
C.S9._Mark.call(this,D);if((B=this.WV)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.SX)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.T6)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.HJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.L7
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IS)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemDateHid"};C.AVw={WV:null,SX:null,HJ:null,L7:null,IS:null
,KR:A.jV,H1:function(G){var F;if(!this.KR.length){C.Rq.H1.call(this,G);return;}if(
this.AsD)return;if(!this.KR.length)this.L7.MF=true;var BQ=this.AM;var FO=A._GetAutoObject(
A.Device.AkU).BgH(this.KR);this.KR=A.jV;if(!FO){if((this.KR.length<13)&&!A._GetAutoObject(
A.Device.Device).Qb)A._GetAutoObject(A.Device.Device).AW(105,true,A.jV,0,this.SX
);else A._GetAutoObject(A.Device.Device).AW(103,true,A.jV,0,this.SX);A.pe(this.WV
,this);return;}this.By(FO);if(this.AM!==BQ){if(!!this.Q)(F=this.Q,F[2].call(F[0]
,this.AM));A.abo(this.Q,0);}if(!!this.OX)A.pe(this.OX,this);},AA1:function(G){if(
this.AsD)return;if(this.KR.length<17)this.KR=this.KR+String.fromCharCode(this.HJ.
Dz);},Awn:function(G){if((this.IS.Dz===0x0D)||(this.IS.Dz===0x0A))this.H1(this);
else this.IS.MF=true;},AT6:function(E){if(A.aa0(this.WV,E))return;this.WV=E;},AT7:
function(E){if(A.aa0(this.SX,E))return;this.SX=E;},_Init:function(aArg){C.Rq._Init.
call(this,aArg);A.Core.BG._Init.call(this.HJ={I:this},0);A.Core.BG._Init.call(this.
L7={I:this},0);A.Core.BG._Init.call(this.IS={I:this},0);this.__proto__=C.AVw;this.
Asi(false);this.HJ.Filter=143;this.L7.Filter=149;this.IS.Filter=145;this.HJ.BH=[
this,this.AA1];this.L7.BH=[this,this.Alx];this.IS.BH=[this,this.Awn];},_Done:function(
){this.__proto__=C.Rq;this.HJ._Done();this.L7._Done();this.IS._Done();C.Rq._Done.
call(this);},_ReInit:function(){C.Rq._ReInit.call(this);this.HJ._ReInit();this.L7.
_ReInit();this.IS._ReInit();},_Mark:function(D){var B;C.Rq._Mark.call(this,D);if((
B=this.WV)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.SX)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.HJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
L7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IS)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::SettingsItemNaisdHid"};C.APZ={Akb:null,Aj$:null,Gy:null
,Ro:null,S6:null,C_:null,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Device),B.A9T,B.AFV],0);A.pe([this,this.DY],this);},Dh:function(E){C.BS.
Dh.call(this,E);this.Akb.L(E);this.Aj$.L(E);this.Ro.ZH(E);this.Gy.L(E);this.S6.ZH(
E);},WW:function(E){this.Ro.CW(E);this.S6.CW(E);},DY:function(G){this.Ro.T(A._GetAutoObject(
A.Device.Device).Awd.toFixed());A.pe([this,this.BDX],this);},BDX:function(G){var
XG=A._GetAutoObject(A.Device.Device).Am.Filter;A._GetAutoObject(A.Device.Device).
Am.Bk(A._GetAutoObject(A.Device.Helper).AvM());this.S6.T(A._GetAutoObject(A.Device.
Device).Am.B8().toFixed());A._GetAutoObject(A.Device.Device).Am.Bk(XG);},_Init:function(
aArg){C.BS._Init.call(this,aArg);A.acg.Ap._Init.call(this.Akb={I:this},0);A.acg.
Ap._Init.call(this.Aj$={I:this},0);A.acg.Ap._Init.call(this.Gy={I:this},0);C.D4.
_Init.call(this.Ro={I:this},0);C.D4._Init.call(this.S6={I:this},0);A.acg.C_._Init.
call(this.C_={I:this},0);this.__proto__=C.APZ;this.Akb.H(Pl);this.Aj$.H(Bvh);this.
Gy.H(Bvi);this.Gy.L(A.jb.CV);this.Ro.A1(0x14);this.Ro.H(Bvj);this.Ro.ZH(A.jb.Bm);
this.Ro.CW(A.jb.Rx);this.Ro.Hp(2);this.Ro.Bm7(0x11);this.S6.A1(0x14);this.S6.H(Bvk
);this.S6.ZH(A.jb.Bm);this.S6.CW(A.jb.Rx);this.S6.Hp(2);this.C_.DE(Ah8);this.C_.
DO(Bvl);this.C_.L(A.jb.Bc);this.J(this.Akb,0);this.J(this.Aj$,0);this.J(this.Gy,
0);this.J(this.Ro,0);this.J(this.S6,0);this.J(this.C_,0);this.Akb.Ax(A.aaL(A.ach.
Arn));this.Aj$.Ax(A.aaL(A.ach.AQx));this.Gy.Ax(A.aaL(A.ach.Gy));this.Ro.S(A.aaL(
A.fl.Bh));this.S6.S(A.aaL(A.fl.Bh));this.Init(aArg);},_Done:function(){this.__proto__=
C.BS;this.Akb._Done();this.Aj$._Done();this.Gy._Done();this.Ro._Done();this.S6._Done(
);this.C_._Done();C.BS._Done.call(this);},_ReInit:function(){C.BS._ReInit.call(this
);this.Akb._ReInit();this.Aj$._ReInit();this.Gy._ReInit();this.Ro._ReInit();this.
S6._ReInit();this.C_._ReInit();this.Ro.S(A.aaL(A.fl.Bh));this.S6.S(A.aaL(A.fl.Bh
));},_Mark:function(D){var B;C.BS._Mark.call(this,D);if((B=this.Akb)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Aj$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ro)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
S6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderMassRecordings"};C.ASs={AbA:null,AeE:null,V9:null
,Init:function(aArg){this.Bb(this.AbA);},Lw:function(){if(!this.BR){this.BR=A._NewObject(
C.N,0);this.BR.CE=[this,this.AaZ];this.BR.Cf=null;this.BR.Ce=[this,this.A3$];this.
BR.CT(A.jV);this.BR.Cu(null);this.BR.C5(A.aaL(A.ach.YO));}return this.BR;},AAX:function(
G){var Aa=(C.Ajv.isPrototypeOf(G)?G:null);if(Aa===this.AbA)A._GetAutoObject(A.Device.
Device).UpdateOverlayMenu(14);else if(Aa===this.AeE)A._GetAutoObject(A.Device.Device
).UpdateOverlayMenu(15);else throw new Error(AI$);},_Init:function(aArg){C.Fv._Init.
call(this,aArg);C.Ajv._Init.call(this.AbA={I:this},0);C.Ajv._Init.call(this.AeE={
I:this},0);C.ASw._Init.call(this.V9={I:this},0);this.__proto__=C.ASs;var B;this.
H(Qs);this.Text.R(A.aaR(A.acf.ACw));this.AbA.H(IA);this.AbA.T(A.aaR(A.acf.AjR));
this.AeE.H(Qt);this.AeE.T(A.aaR(A.acf.AGQ));this.V9.H(Aaw);this.V9.T(A.aaR(A.acf.
A6o));this.J(this.AbA,0);this.J(this.AeE,0);this.J(this.V9,0);this.Text.S(A.aaL(
A.fl.Ak));this.AbA.AQ=[this,this.AAX];this.AeE.AQ=[this,this.AAX];this.V9.ATJ([B=
A._GetAutoObject(A.Device.Device),B.AE8,B.AJo]);this.Init(aArg);},_Done:function(
){this.__proto__=C.Fv;this.AbA._Done();this.AeE._Done();this.V9._Done();C.Fv._Done.
call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.AbA._ReInit();this.
AeE._ReInit();this.V9._ReInit();this.Text.R(A.aaR(A.acf.ACw));this.AbA.T(A.aaR(A.
acf.AjR));this.AeE.T(A.aaR(A.acf.AGQ));this.V9.T(A.aaR(A.acf.A6o));this.Text.S(A.
aaL(A.fl.Ak));},_Mark:function(D){var B;C.Fv._Mark.call(this,D);if((B=this.AbA).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.AeE)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.V9)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingOverlayMenu"
};C.ASr={AnimalTableFields:null,Ay:null,Z:null,J1:null,CS:function(){this.AiV(this
);},Init:function(aArg){A.zV([this,this.AiV],this.AnimalTableFields,0);A.pe([this
,this.AiV],this);},DG:function(G){C.Fv.DG.call(this,G);this.M8(this);},Lw:function(
){if(!this.BR){this.BR=A._NewObject(C.N,0);this.BR.CE=[this,this.Ey];this.BR.Cf=[
this,this.A39];this.BR.Ce=[this,this.A4C];this.BR.C6(A.aaL(A.ach.Arw));this.BR.Cu(
A.aaL(A.ach.Aro));this.BR.C5(A.aaL(A.ach.YO));}return this.BR;},Ey:function(G){this.
ABy();this.AaZ(this);},AiV:function(G){this.Apg();var O;for(O=0;O<this.AnimalTableFields.
Nn();O=O+1){var AaF=A._GetAutoObject(C.AmF).OV(O);this.A2c(AaF);}this.J(this.J1,
0);A.aaS([this,this.M8],this);},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(0x1
))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},M8:function(
G){var B;this.Z.VP(null,null);if(!!this.AV&&((this.AV.U&0x400)===0x400))this.Z.HL(
this.AV,true,null,null);},A2c:function(Hb){var Azw=A._NewObject(A.Device.AnimalTableFieldsToString
,0);var Aa=A._NewObject(C.Sw,0);Aa.T(Azw.BT(Hb));Aa.Af(true);Aa.G8=Hb;Aa.A__(this.
AnimalTableFields.ML(Hb));this.J(Aa,0);this.ZT(Aa);},Apg:function(){var B;var X=
this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var Ad1=X;X=X.Ai;if(((Ad1.U&0x400)===
0x400))this.HS(Ad1);}},ABy:function(){var B;this.AnimalTableFields.Clear();var X=
this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.
J1)){var Aa=(C.Sw.isPrototypeOf(X)?X:null);if(!!Aa){this.AnimalTableFields.J(Aa.
G8);if(Aa.ATf())this.AnimalTableFields.AVo(Aa.G8);}else A.ab5("%s",AyM);}X=X.Ai;
}this.AnimalTableFields.Cj();},A39:function(G){var B;var Aa=(C.Sw.isPrototypeOf(
B=this.AV)?B:null);if(!!Aa){var AAP=(C.Sw.isPrototypeOf(B=Aa.Ai)?B:null);if(!!AAP
){this.AhQ(AAP,Aa);A.pe([this,this.M8],this);}}},A4C:function(G){var B;var Aa=(C.
Sw.isPrototypeOf(B=this.AV)?B:null);if(!!Aa){var ABk=(C.Sw.isPrototypeOf(B=Aa.AJ
)?B:null);if(!!ABk){this.AhQ(Aa,ABk);A.pe([this,this.M8],this);}}},Aq1:function(
G){var B;A._GetAutoObject(A.Device.Device).AsH(this);A.pe([this,this.AiV],this);
},_Init:function(aArg){C.Fv._Init.call(this,aArg);C.Ay._Init.call(this.Ay={I:this
},0);A.Core.Z._Init.call(this.Z={I:this},0);C.Avq._Init.call(this.J1={I:this},0);
this.__proto__=C.ASr;this.H(Qs);this.Text.R(A.aaR(A.acf.AGQ));this.Ay.H(Iz);this.
Z.H(BbH);this.Z.J5(1);this.J1.H(AyN);this.J1.Af(true);this.J1.T(A.aaR(A.acf.A67)
);this.J(this.Ay,0);this.J(this.Z,0);this.J(this.J1,0);this.Z.Eq=[this,this.Fo];
this.J1.AQ=[this,this.Aq1];this.AnimalTableFields=A._GetAutoObject(C.AmF);this.Init(
aArg);},_Done:function(){this.__proto__=C.Fv;this.Ay._Done();this.Z._Done();this.
J1._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.
Ay._ReInit();this.Z._ReInit();this.J1._ReInit();this.Text.R(A.aaR(A.acf.AGQ));this.
J1.T(A.aaR(A.acf.A67));this.CS();},_Mark:function(D){var B;C.Fv._Mark.call(this,
D);if((B=this.AnimalTableFields)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.J1)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingFieldSettingsMenu"
};C.ASq={Z:null,B1:null,Dc:null,CJ:null,GU:null,Ay:null,AnimalType:null,Gender:null
,Breed:null,U4:null,Init:function(aArg){A.zX([this,this.Au8],this.B1.Q,0);A.zX([
this,this.ANA],this.CJ.Q,0);A.zX([this,this.AWJ],this.GU.Q,0);A.zX([this,this.AvJ
],this.Dc.Q,0);this.Bb(this.B1);},DG:function(G){C.Fv.DG.call(this,G);this.M8(this
);},Lw:function(){if(!this.BR){this.BR=A._NewObject(C.N,0);this.BR.CE=[this,this.
AaZ];this.BR.Cf=null;this.BR.Ce=null;this.BR.CT(A.jV);this.BR.Cu(null);this.BR.C5(
A.aaL(A.ach.YO));}return this.BR;},Fo:function(G){var B;this.Ay.MO((B=this.Z.De(
0x1))[3]-B[1]);this.Ay.MR((B=this.Z.M)[3]-B[1]);this.Ay.MQ(-this.Z.Bs[1]);},M8:function(
G){var B;this.Z.VP(null,null);if(!!this.AV&&((this.AV.U&0x400)===0x400))this.Z.HL(
this.AV,true,null,null);},Au8:function(G){var F;A._GetAutoObject(A.Device.Device
).EF((F=this.B1.Q,F[1].call(F[0])));},AWJ:function(G){var F;A._GetAutoObject(A.Device.
Device).NA((F=this.GU.Q,F[1].call(F[0])));},AvJ:function(G){var F;A._GetAutoObject(
A.Device.Device).J6((F=this.Dc.Q,F[1].call(F[0])));},ANA:function(G){var F;A._GetAutoObject(
A.Device.Device).Od((F=this.CJ.Q,F[1].call(F[0])));},_Init:function(aArg){C.Fv._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Aba._Init.call(this.B1={
I:this},0);C.Aba._Init.call(this.Dc={I:this},0);C.Aba._Init.call(this.CJ={I:this
},0);C.Aba._Init.call(this.GU={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.
AnimalType._Init.call(this.AnimalType={I:this},0);C.Gender._Init.call(this.Gender={
I:this},0);C.Breed._Init.call(this.Breed={I:this},0);C.U5._Init.call(this.U4={I:
this},0);this.__proto__=C.ASq;var B;this.H(Qs);this.Text.R(A.aaR(A.acf.AjR));this.
Z.H(BbH);this.Z.J5(1);this.B1.H(Als);this.B1.Aq(true);this.B1.Af(true);this.B1.T(
A.aaR(A.acf.AfK));this.Dc.H(AyG);this.Dc.Aq(true);this.Dc.Af(true);this.Dc.T(A.aaR(
A.acf.AfF));this.CJ.H(AoB);this.CJ.Aq(true);this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.
Breed));this.GU.H(Atq);this.GU.Aq(true);this.GU.Af(true);this.GU.T(A.aaR(A.acf.Jr
));this.Ay.H(Iz);this.AnimalType.Au(A._GetAutoObject(A.Device.Device).AnimalType
);this.Gender.Au(A._GetAutoObject(A.Device.Device).Gender);this.Breed.Au(A._GetAutoObject(
A.Device.Device).Breed);this.U4.Au(A._GetAutoObject(A.Device.Device).WhereAbouts
);this.J(this.Z,0);this.J(this.B1,0);this.J(this.Dc,0);this.J(this.CJ,0);this.J(
this.GU,0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.B1.ZI(A.aaL(A.fl.H6));
this.B1.ZJ(A.aaL(A.fl.H6));this.B1.Au([B=this.AnimalType,B.Cb,B.Cd]);this.B1.CI(
this.AnimalType);this.Dc.ZI(A.aaL(A.fl.H6));this.Dc.ZJ(A.aaL(A.fl.H6));this.Dc.Au([
B=this.Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.CJ.ZI(A.aaL(A.fl.H6));this.
CJ.ZJ(A.aaL(A.fl.H6));this.CJ.Au([B=this.Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed
);this.GU.ZI(A.aaL(A.fl.H6));this.GU.ZJ(A.aaL(A.fl.H6));this.GU.Au([B=this.U4,B.
Cb,B.Cd]);this.GU.CI(this.U4);this.Init(aArg);},_Done:function(){this.__proto__=
C.Fv;this.Z._Done();this.B1._Done();this.Dc._Done();this.CJ._Done();this.GU._Done(
);this.Ay._Done();this.AnimalType._Done();this.Gender._Done();this.Breed._Done();
this.U4._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this
);this.Z._ReInit();this.B1._ReInit();this.Dc._ReInit();this.CJ._ReInit();this.GU.
_ReInit();this.Ay._ReInit();this.AnimalType._ReInit();this.Gender._ReInit();this.
Breed._ReInit();this.U4._ReInit();this.Text.R(A.aaR(A.acf.AjR));this.B1.T(A.aaR(
A.acf.AfK));this.Dc.T(A.aaR(A.acf.AfF));this.CJ.T(A.aaR(A.acf.Breed));this.GU.T(
A.aaR(A.acf.Jr));},_Mark:function(D){var B;C.Fv._Mark.call(this,D);if((B=this.Z).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Dc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.GU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.U4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingDefaultsSettingsOverlayMenu"
};C.AmJ={CB:0,AlJ:A.abi(17,0,null),OV:function(HC){return this.AlJ.Get(HC);},Nn:
function(){return this.CB;},Clear:function(){var O;for(O=0;O<17;O=O+1)this.AlJ.Set(
O,0);this.CB=0;},J:function(AaA){if(this.CB>=17)A.ab5("%s",Bvm);else{this.AlJ.Set(
this.CB,AaA);this.CB=this.CB+1;}},Cj:function(){},EX:function(Aid){var AKA=Aid.indexOf(
String.fromCharCode(0x2C),0);var A2C=A.jV;var O=0;this.CB=0;while(O<17)if(Aid===
A.jV)O++;else{if(AKA===-1){A2C=Aid;Aid=A.jV;}else{A2C=A.abV(Aid,AKA);Aid=A.ab1(Aid
,0,AKA+1);}var AaF=A.abZ(A2C,0,10)|0;if(this.BkR(AaF)){this.AlJ.Set(this.CB,AaF);
this.CB=this.CB+1;O++;}AKA=Aid.indexOf(String.fromCharCode(0x2C),0);}if(Aid!==A.
jV)A.ab5("%s",Bvn);},toString:function(){var B;var AAN=A.jV;var O;for(O=0;O<this.
CB;O=O+1){if(O>0)AAN=AAN+AID;AAN=AAN+(((B=this.AlJ.Get(O))<0)?B+0x100000000:B).toFixed(
);}return AAN;},Contains:function(AaA){var O;for(O=0;O<this.CB;O=O+1)if(this.AlJ.
Get(O)===AaA)return true;return false;},BkR:function(AaA){return true;},_Init:function(
aArg){(this.AlJ=[]).__proto__=C.AmJ.AlJ;this.__proto__=C.AmJ;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::AnimalDataFieldList"};C.AMH={Af7:null,Init:function(aArg){var B;A.
zX([this,this.BfM],[B=A._GetAutoObject(A.Device.Device),B.A9j,B.Bb0],0);A.zX([this
,this.BfN],[B=A._GetAutoObject(A.Device.Device),B.A9k,B.Bb1],0);A.pe([this,this.
BfM],this);A.pe([this,this.BfN],this);},Clear:function(){C.AmJ.Clear.call(this);
this.Af7.Clear();},Cj:function(){A._GetAutoObject(A.Device.Device).Ar1(this.Af7.
toString());A._GetAutoObject(A.Device.Device).Ar2(this.toString());},BfM:function(
G){this.Af7.EX(A._GetAutoObject(A.Device.Device).AB8);A.we(this,0);},BfN:function(
G){this.EX(A._GetAutoObject(A.Device.Device).AB9);A.we(this,0);},ML:function(AaA
){return this.Af7.Contains(AaA);},AVo:function(AaA){if(!this.ML(AaA))this.Af7.J(
AaA);},APh:function(){return this.Af7.Nn();},_Init:function(aArg){C.AmJ._Init.call(
this,aArg);this.__proto__=C.AMH;this.Af7=A._NewObject(C.AmJ,0);this.Init(aArg);}
,_Mark:function(D){var B;C.AmJ._Mark.call(this,D);if((B=this.Af7)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},_className:"Application::ActiveAnimalTableFieldsClass"};C.
AmF={_Init:function(){C.AMH._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.ASw={Init:function(aArg){this.V.S(A.aaL(A.
fl.Ak));this.V.Text.A6(0x11);this.V.Text.Hp(10);},Bl:function(aSize){C.Ur.Bl.call(
this,aSize);this.V.H(A.abN(this.V.M,this.MD.M[0]));},Aj:function(Ae){var B;C.Ur.
Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);var GH=this.
Bo.Bw;var FX=A.jb.Aeq;var G1=A.jb.Bm;if(this.Hn){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hg
){this.Background.L(FX);this.V.L(A.jb.CM);}else if(GH){this.Background.L(A.jb.AV
);this.V.L(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);}else{
this.Background.L(FX);this.V.L(G1);}this.LW=Hg;this.KS=Fz;this.QL=GH;},_Init:function(
aArg){C.Ur._Init.call(this,aArg);this.__proto__=C.ASw;this.Init(aArg);},_className:
"Application::MenuItemCheckBoxOverlay"};C.ANt={Y7:null,Ali:null,Lw:function(){if(
!this.BR){this.BR=A._NewObject(C.N,0);this.BR.CE=[this,this.AaZ];this.BR.Cf=null;
this.BR.Ce=null;this.BR.CT(A.jV);this.BR.Cu(null);this.BR.C5(A.aaL(A.ach.YO));}return this.
BR;},_Init:function(aArg){C.OverlayMenu._Init.call(this,aArg);C.Aba._Init.call(this.
Y7={I:this},0);C.AEE._Init.call(this.Ali={I:this},0);this.__proto__=C.ANt;var B;
this.H(KL);this.Y7.H(KL);this.Y7.T(A.aaR(A.acf.Display));this.Ali.Au(A._GetAutoObject(
A.Device.Device).AqI);this.J(this.Y7,0);this.Y7.ZI(A.aaL(A.fl.H6));this.Y7.ZJ(A.
aaL(A.fl.H6));this.Y7.Au([B=this.Ali,B.Cb,B.Cd]);this.Y7.CI(this.Ali);this.Ali.Boj([
B=A._GetAutoObject(A.Device.Device),B.AE4,B.AJl]);},_Done:function(){this.__proto__=
C.OverlayMenu;this.Y7._Done();this.Ali._Done();C.OverlayMenu._Done.call(this);},
_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Y7._ReInit();this.Ali._ReInit(
);this.Y7.T(A.aaR(A.acf.Display));},_Mark:function(D){var B;C.OverlayMenu._Mark.
call(this,D);if((B=this.Y7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ali)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::BirthRegistrationsListOverlayMenu"
};C.AEE={Ab7:null,ListViewScopeToString:null,Dx:function(){return 2;},C9:function(
aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(aIndex){
if((aIndex<0)||(aIndex>=2))return A.jV;return this.ListViewScopeToString.BT(aIndex
);},D0:function(A8){return A8;},H8:function(){return 1;},Au:function(E){var F;C.
AC.Au.call(this,E);if(!!this.Ab7)(F=this.Ab7,F[2].call(F[0],E));},Boj:function(E
){if(A.aaZ(this.Ab7,E))return;if(!!this.Ab7)A.z$([this,this.A4I],this.Ab7,0);this.
Ab7=E;if(!!this.Ab7)A.zX([this,this.A4I],this.Ab7,0);A.pe([this,this.A4I],this);
},A4I:function(G){var F;if(!!this.Ab7)this.Q=(F=this.Ab7,F[1].call(F[0]));else this.
Q=0;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.AC._Init.call(this,
aArg);A.Device.ListViewScopeToString._Init.call(this.ListViewScopeToString={I:this
},0);this.__proto__=C.AEE;},_Done:function(){this.__proto__=C.AC;this.ListViewScopeToString.
_Done();C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.
ListViewScopeToString._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D
);if((B=this.Ab7)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ListViewScopeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ListViewScope"};C.AHp={
ACJ:0,ACI:0,Aj:function(Ae){C.Pa.Aj.call(this,Ae);this.Background.L(this.ACI);this.
V.L(this.ACJ);},A_L:function(E){if(this.ACJ===E)return;this.ACJ=E;this.An();},Bnb:
function(E){if(this.ACI===E)return;this.ACI=E;this.An();},_Init:function(aArg){C.
Pa._Init.call(this,aArg);this.__proto__=C.AHp;this.Aq(false);this.ACJ=A.jb.Text;
this.ACI=A.jb.CM;},_className:"Application::TextCaptionItem"};C.AHM={WeightValuePrecisionToString:
null,Init:function(aArg){var B;A.zX([this,this.Bff],[B=A._GetAutoObject(A.Device.
Device),B.A9U,B.Bcj],0);A.pe([this,this.Bff],this);},Dx:function(){return 3;},Ge:
function(aIndex){return this.WeightValuePrecisionToString.BT(this.C9(aIndex));},
Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axc(E);},Bff:
function(G){this.Q=A._GetAutoObject(A.Device.Device).O2;A.abo([this,this.Cb,this.
Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);A.Device.WeightValuePrecisionToString.
_Init.call(this.WeightValuePrecisionToString={I:this},0);this.__proto__=C.AHM;this.
BK.Set(0,0);this.BK.Set(1,1);this.BK.Set(2,2);this.Init(aArg);},_Done:function(){
this.__proto__=C.Cp;this.WeightValuePrecisionToString._Done();C.Cp._Done.call(this
);},_ReInit:function(){C.Cp._ReInit.call(this);this.WeightValuePrecisionToString.
_ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=this.WeightValuePrecisionToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightValuePrecision"
};C.AVu={US:null,BaE:A.jV,Init:function(aArg){},Bl:function(aSize){C.BW.Bl.call(
this,[aSize[0],80]);this.Background.H(A.abK(this.Background.M,aSize));this.US.H([
0,80,aSize[0],aSize[1]]);},Aj:function(Ae){C.BW.Aj.call(this,Ae);this.US.L(this.
V.AR);},BoO:function(E){if(this.BaE===E)return;this.BaE=E;this.US.R(E);},_Init:function(
aArg){C.BW._Init.call(this,aArg);C.CG._Init.call(this.US={I:this},0);this.__proto__=
C.AVu;this.H(Ac7);this.US.H(Bvo);this.J(this.US,0);this.US.S(A.aaL(A.fl.Ag));this.
US.AZ(A.aaL(A.fl.Ak));this.US.Co(null);this.Init(aArg);},_Done:function(){this.__proto__=
C.BW;this.US._Done();C.BW._Done.call(this);},_ReInit:function(){C.BW._ReInit.call(
this);this.US._ReInit();this.US.S(A.aaL(A.fl.Ag));this.US.AZ(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.BW._Mark.call(this,D);if((B=this.US)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::SettingsItemGroupSubCaption"};C.WC={ACa:null,MassDeregistrationCriterionToString:
null,Dx:function(){return 2;},Ge:function(aIndex){var F;if((aIndex<0)||(aIndex>=
2))return A.jV;var A8=this.C9(aIndex);var Nd=this.MassDeregistrationCriterionToString.
BT(this.C9(aIndex));if(!!this.ACa&&!A8)Nd=A._GetAutoObject(A.Device.Helper).MX(Nd
,Pn,(F=this.ACa,F[1].call(F[0])).toFixed());return Nd;},_Init:function(aArg){C.Cp.
_Init.call(this,aArg);A.Device.MassDeregistrationCriterionToString._Init.call(this.
MassDeregistrationCriterionToString={I:this},0);this.__proto__=C.WC;this.BK.Set(
0,0);this.BK.Set(1,1);},_Done:function(){this.__proto__=C.Cp;this.MassDeregistrationCriterionToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
MassDeregistrationCriterionToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.
call(this,D);if((B=this.ACa)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
MassDeregistrationCriterionToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MassDeregistrationCriterion"};C.AOp={VB:null,WC:null,Zm:null,J2:null
,Aut:0,Abc:100,Init:function(aArg){this.Bb(this.Zm);},Aj:function(Ae){C.En.Aj.call(
this,Ae);var BDu=((A.aaR(A.acf.AqR)+A.aaR(A.acf.Colon))+CK)+this.Aut.toFixed();this.
J2.BoO(BDu);},CC:function(G){C.En.CC.call(this,G);A.zX([this,this.ABY],this.J2.Q
,0);A.pe([this,this.ABY],this);},E7:function(G){C.En.E7.call(this,G);A.z$([this,
this.ABY],this.J2.Q,0);},DL:function(G){var F;C.En.DL.call(this,G);this.N.E8(A.jV
);this.N.Cf=null;if((this.AV===this.J2)&&!!this.J2.Q){this.N.Ce=[this,this.Bf2];
switch((F=this.J2.Q,F[1].call(F[0]))){case 1:if(!this.Aut)this.N.GZ.C0(100);else
this.N.GZ.C0(255);break;case 0:{this.N.E8(A.aaR(A.acf.Bi7));this.N.Cf=[this,this.
Bz9];if(this.Abc<=1)this.N.GZ.C0(100);else this.N.GZ.C0(255);this.N.CT(A.aaR(A.acf.
Bi8));this.N.Ce=[this,this.BBa];if(this.Abc>=2147483647)this.N.GZ.C0(100);else this.
N.GZ.C0(255);this.N.W3=true;}break;default:throw new Error(Bvp+(F=this.J2.Q,F[1].
call(F[0])).toFixed());}this.J2.Aci(this.N.Ce);}},Bf2:function(G){if(this.Aut>0)
A._GetAutoObject(A.Device.Device).AW(108,true,this.Aut.toFixed(),0,[this,this.BBI
]);},ABY:function(G){var F;this.Aut=A._GetAutoObject(A.Device.Helper).Bke((F=this.
J2.Q,F[1].call(F[0])),this.Abc);this.An();A.pe([this,this.M2],this);},BfW:function(
G){var B;A.zX([this,this.Ai0],[B=A._GetAutoObject(A.Device.Device).ER,B.SW,B.EZ]
,0);A._GetAutoObject(A.Device.Device).AqQ(A._GetAutoObject(A.Device.Device).BU,2
,false);},Agx:function(G){var B;var As=(A.Device.PopupContext.isPrototypeOf(G)?G:
null);if(!!As&&(As.PopupState===5)){A.z$([this,this.XU],[B=A._GetAutoObject(A.Device.
Device),B.UB,B.Vj],0);this.VB=null;}},XU:function(G){var B;if(A._GetAutoObject(A.
Device.Device).Qi.Aaf===3){A._GetAutoObject(A.Device.Device).AW(74,false,A.jV,0,[
this,this.Agx]);A.z$([this,this.XU],[B=A._GetAutoObject(A.Device.Device),B.UB,B.
Vj],0);if(!!this.VB)A.pe(this.VB,this);this.VB=null;}},BBI:function(G){var As=(A.
Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===7))A.pe([
this,this.BDp],this);},BDp:function(G){A._GetAutoObject(A.Device.Helper).Bzz(this.
WC.Q,this.Abc);A._GetAutoObject(A.Device.Device).AW(109,true,this.Aut.toFixed(),
0,null);A.pe([this,this.M2],this);A.pe([this,this.ABY],this);},Ai0:function(G){var
B;switch(A._GetAutoObject(A.Device.Device).ER.EH){case 0:A.z$([this,this.Ai0],[B=
A._GetAutoObject(A.Device.Device).ER,B.SW,B.EZ],0);break;case 1:{if(!A._GetAutoObject(
A.Device.Device).Am.B8()){A._GetAutoObject(A.Device.Device).AW(30,true,A.jV,0,null
);return;}if(A._GetAutoObject(A.Device.Device).ArA()===false){this.VB=[this,this.
BfW];A.zX([this,this.XU],[B=A._GetAutoObject(A.Device.Device),B.UB,B.Vj],0);A._GetAutoObject(
A.Device.Device).AW(74,true,A.jV,0,[this,this.Agx]);return;}A._GetAutoObject(A.Device.
Device).AsM();}break;case 3:A._GetAutoObject(A.Device.Device).AqU();break;case 4:{
A._GetAutoObject(A.Device.Device).AW(88,true,A.jV,0,null);A._GetAutoObject(A.Device.
Device).ER.E9();}break;default:;}},BBa:function(G){if(this.Abc<2147483647)this.ATE(
this.Abc+1);},Bz9:function(G){if(this.Abc>1)this.ATE(this.Abc-1);},ATE:function(
E){if(this.Abc===E)return;this.Abc=E;A.pe([this,this.ABY],this);this.J2.An();},BlN:
function(){return this.Abc;},_Init:function(aArg){C.En._Init.call(this,aArg);C.WC.
_Init.call(this.WC={I:this},0);C.Cn._Init.call(this.Zm={I:this},0);C.AVu._Init.call(
this.J2={I:this},0);this.__proto__=C.AOp;var B;this.Du(C.APB);this.Zm.H(IA);this.
Zm.Af(true);this.Zm.T(A.aaR(A.acf.A7o));this.Zm.Bi(false);this.J2.H(BbF);this.J2.
Af(true);this.J2.T(A.aaR(A.acf.BaY));this.J2.Bi(true);this.J2.A$C(A.aaR(A.acf.Ok
));this.J(this.Zm,0);this.J(this.J2,0);this.WC.ACa=[this,this.BlN,this.ATE];this.
Zm.AQ=[this,this.BfW];this.J2.AQ=[this,this.Bf2];this.J2.Aci(this.N.Ce);this.J2.
Au([B=this.WC,B.Cb,B.Cd]);this.J2.CI(this.WC);this.Init(aArg);},_Done:function(){
this.__proto__=C.En;this.WC._Done();this.Zm._Done();this.J2._Done();C.En._Done.call(
this);},_ReInit:function(){C.En._ReInit.call(this);this.WC._ReInit();this.Zm._ReInit(
);this.J2._ReInit();this.Zm.T(A.aaR(A.acf.A7o));this.J2.T(A.aaR(A.acf.BaY));this.
J2.A$C(A.aaR(A.acf.Ok));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=
this.VB)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.WC)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Zm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.J2)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::DeviceAnimalDataMenuScreen"};C.
APB={_Init:function(aArg){C.Kx._Init.call(this,aArg);this.__proto__=C.APB;this.Text.
R(A.aaR(A.acf.Ad_));},_ReInit:function(){C.Kx._ReInit.call(this);this.Text.R(A.aaR(
A.acf.Ad_));},_className:"Application::HeaderDeviceAnimalDataMenu"};C.AOs={VB:null
,Zl:null,Ab$:null,Init:function(aArg){this.Bb(this.Zl);A.pe([this,this.M2],this);
},BfV:function(G){var B;var AAv=A._GetAutoObject(A.Device.Device).AEq();switch(AAv
){case 1:A._GetAutoObject(A.Device.Device).AW(84,true,A.jV,0,null);break;case 0:
A._GetAutoObject(A.Device.Device).AW(91,true,Ve,0,[this,this.Bgc]);break;case 2:{
this.VB=[this,this.BfV];A.zX([this,this.XU],[B=A._GetAutoObject(A.Device.Device)
,B.UB,B.Vj],0);A._GetAutoObject(A.Device.Device).AW(74,true,A.jV,0,[this,this.Agx
]);}break;default:throw new Error(BbI+AAv.toFixed());}},Agx:function(G){var B;var
As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===5)){
A.z$([this,this.XU],[B=A._GetAutoObject(A.Device.Device),B.UB,B.Vj],0);this.VB=null;
}},XU:function(G){var B;if(A._GetAutoObject(A.Device.Device).Qi.Aaf===3){A._GetAutoObject(
A.Device.Device).AW(74,false,A.jV,0,[this,this.Agx]);A.z$([this,this.XU],[B=A._GetAutoObject(
A.Device.Device),B.UB,B.Vj],0);if(!!this.VB)A.pe(this.VB,this);this.VB=null;}},Bge:
function(G){var B;var AAv=A._GetAutoObject(A.Device.Device).AEr();switch(AAv){case
1:A._GetAutoObject(A.Device.Device).AW(84,true,A.jV,0,null);break;case 0:A._GetAutoObject(
A.Device.Device).AW(95,true,A.jV,0,[this,this.BBJ]);break;case 2:{this.VB=[this,
this.Bge];A.zX([this,this.XU],[B=A._GetAutoObject(A.Device.Device),B.UB,B.Vj],0);
A._GetAutoObject(A.Device.Device).AW(74,true,A.jV,0,[this,this.Agx]);}break;case
3:A._GetAutoObject(A.Device.Device).AW(94,true,A.jV,0,null);break;case 4:A._GetAutoObject(
A.Device.Device).AW(93,true,A.jV,0,null);break;default:throw new Error(BbI+AAv.toFixed(
));}},Bgc:function(G){var As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);switch(
As.Id){case 91:if(As.PopupState===9)A.aaS([this,this.BAb],this);break;case 92:if(
As.PopupState===9)A.aaS([this,this.BAd],this);break;default:throw new Error(Bvq+
As.Id.toFixed());}},BAb:function(G){if(A._GetAutoObject(A.Device.Device).ACS()){
var A3X=A._GetAutoObject(A.Device.Device).Am.QZ();A._GetAutoObject(A.Device.Device
).AW(80,true,A3X.toFixed(),0,null);}else A._GetAutoObject(A.Device.Device).AW(82
,true,A.jV,0,null);A.aaS([this,this.BBE],this);},BAd:function(G){if(A._GetAutoObject(
A.Device.Device).AGU()){var A3X=A._GetAutoObject(A.Device.Device).Am.QZ();A._GetAutoObject(
A.Device.Device).AW(81,true,A3X.toFixed(),0,null);}else A._GetAutoObject(A.Device.
Device).AW(83,true,A.jV,0,null);A.aaS([this,this.BCj],this);},BBJ:function(G){var
As=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===7))
A.pe([this,this.BDq],this);},BDq:function(G){A._GetAutoObject(A.Device.Device).AW(
92,true,Ve,0,[this,this.Bgc]);},BCj:function(G){A._GetAutoObject(A.Device.Device
).AW(92,false,A.jV,0,null);},BBE:function(G){A._GetAutoObject(A.Device.Device).AW(
91,false,A.jV,0,null);},_Init:function(aArg){C.En._Init.call(this,aArg);C.Cn._Init.
call(this.Zl={I:this},0);C.Cn._Init.call(this.Ab$={I:this},0);this.__proto__=C.AOs;
this.Du(C.APE);this.Zl.H(IA);this.Zl.Af(true);this.Zl.T(A.aaR(A.acf.ACS));this.Zl.
Bi(false);this.Ab$.H(Qt);this.Ab$.Af(true);this.Ab$.T(A.aaR(A.acf.AGU));this.Ab$.
Bi(true);this.J(this.Zl,-1);this.J(this.Ab$,-1);this.Zl.AQ=[this,this.BfV];this.
Ab$.AQ=[this,this.Bge];this.Init(aArg);},_Done:function(){this.__proto__=C.En;this.
Zl._Done();this.Ab$._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.
call(this);this.Zl._ReInit();this.Ab$._ReInit();this.Zl.T(A.aaR(A.acf.ACS));this.
Ab$.T(A.aaR(A.acf.AGU));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=
this.VB)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Zl)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ab$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DeviceDeviceDataMenuScreen"
};C.APE={_Init:function(aArg){C.Kx._Init.call(this,aArg);this.__proto__=C.APE;this.
Text.R(A.aaR(A.acf.ACY));},_ReInit:function(){C.Kx._ReInit.call(this);this.Text.
R(A.aaR(A.acf.ACY));},_className:"Application::HeaderDeviceDeviceDataMenu"};C.Mw={
Ma:null,AUZ:0,AEt:false,AEp:false,AEu:false,Agv:function(G){this.A6_(this);},AT2:
function(E){if(this.Ma===E)return;this.Ma=E;if(!this.Ma)return;this.DR.AutoActions=
E;A.zV([this,this.Bhg],this.Ma,0);A.zV([this,this.AoP],this.Ma,0);A.pe([this,this.
Bhg],this);A.pe([this,this.AoP],this);},AMI:function(){this.AMK(A.aaR(A.acf.Ba6)
,[this,this.BDG],[this,this.A9O,this.AFM]);this.AMK(A.aaR(A.acf.AGK),[this,this.
BDE],[this,this.A9L,this.AFK]);this.AMK(A.aaR(A.acf.Aoc),[this,this.BDF],[this,this.
A9M,this.AFL]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NW(A.aaR(A.acf.
Bpk)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();},AMK:function(Bx3,Bzb,Byx){
if(!this.Ma)return;this.Au0(Bx3,Bzb,Byx);},BDG:function(G){this.AFM(!this.AEu);}
,BDE:function(G){this.AFK(!this.AEp);},BDF:function(G){this.AFL(!this.AEt);},A4_:
function(Ek,Byw){if(!this.Ma)return;if(Byw)this.Ma.Bic(Ek);else this.Ma.BpE(Ek);
this.Ma.Cj();},A5T:function(Aiq,Air,Bzu){A._GetAutoObject(C.B4).AB_(Aiq,Air,[this
,this.A94,this.AUd],Bzu);},AG5:function(Ek){if(!this.Ma)return;this.Ma.AG5(Ek);this.
Ma.Cj();},AFM:function(E){if(this.AEu===E)return;this.AEu=E;this.A4_(256,E);A.abo([
this,this.A9O,this.AFM],0);},AFK:function(E){if(this.AEp===E)return;this.AEp=E;this.
A4_(2,E);A.abo([this,this.A9L,this.AFK],0);},AFL:function(E){if(this.AEt===E)return;
this.AEt=E;this.A4_(1,E);A.abo([this,this.A9M,this.AFL],0);},Bhg:function(G){this.
AFM(this.Ma.Contains(256));this.AFK(this.Ma.Contains(2));this.AFL(this.Ma.Contains(
1));if(this.Ma.Nn()>0)this.AUd(this.Ma.ADw());},AUd:function(E){if(this.AUZ===E)
return;this.AUZ=E;A.abo([this,this.A94,this.AUd],0);},A9O:function(){return this.
AEu;},A9L:function(){return this.AEp;},A9M:function(){return this.AEt;},A94:function(
){return this.AUZ;},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=
C.Mw;},_Mark:function(D){var B;C.GM._Mark.call(this,D);if((B=this.Ma)&&(B._cycle
!=D))B._Mark(B._cycle=D);},_className:"Application::ActionListAnimalListScreen"};
C.Awc={Q:null,Cj:function(){var F;(F=this.Q,F[2].call(F[0],this.toString()));},AEn:
function(Ek){switch(Ek){case 16384:case 131072:case 1024:case 1:case 2:case 256:
return true;default:return false;}},Hh:function(G){var F;if(!!this.Q)this.EX((F=
this.Q,F[1].call(F[0])));A.we(this,0);},Au:function(E){if(A.aaZ(this.Q,E))return;
if(!!this.Q)A.z$([this,this.Hh],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Hh],E,
0);if(!!E)A.pe([this,this.Hh],this);},AG5:function(Ek){if(this.Nn()>0)this.AxT(this.
Nn()-1,Ek);},Bic:function(Ek){if(this.Contains(Ek))return;if(this.CB>=17){A.ab5(
"%s",Atr);return;}var AAo=0;for(;(AAo<=this.Nn())&&(this.OV(AAo)<Ek);AAo++);var ABD=
this.Nn()-1;this.J(this.OV(ABD));for(;ABD>AAo;ABD--)this.AxT(ABD,this.OV(ABD-1));
this.AxT(AAo,Ek);},BpE:function(Ek){var index=this.D0(Ek);if(index<0)return;for(;
index<(this.Nn()-1);index++)this.AxT(index,this.OV(index+1));this.AxT(index,0);this.
CB--;},ADw:function(){var Tv=0;if(this.Nn()>0)Tv=this.OV(this.Nn()-1);return Tv;
},_Init:function(aArg){C.VO._Init.call(this,aArg);this.__proto__=C.Awc;},_Mark:function(
D){var B;C.VO._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Application::ListActionsListClass"};C.Awl={_Init:function(){C.Awc.
_Init.call(this,0);var B;this.Au([B=A._GetAutoObject(A.Device.Device),B.A9Y,B.Bcn
]);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.Awm={
_Init:function(){C.Awc._Init.call(this,0);var B;this.Au([B=A._GetAutoObject(A.Device.
Device),B.A9Z,B.Bco]);},_ReInit:function(){},_variants:function(){return this;},
_this:null};C.Ayp={_Init:function(){C.Awc._Init.call(this,0);var B;this.Au([B=A.
_GetAutoObject(A.Device.Device),B.A_u,B.BcC]);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.ADV={Q9:null,Aj7:null,_Init:function(aArg){C.Df._Init.
call(this,aArg);C.CG._Init.call(this.Q9={I:this},0);A.acg.Ap._Init.call(this.Aj7={
I:this},0);this.__proto__=C.ADV;this.Eu.H(Bvr);this.DT.H(Bvs);this.Q9.H(Bvt);this.
Q9.R(A.aaR(A.acf.Ux));this.Q9.A6(0x11);this.Q9.L(A.jb.Text);this.Aj7.H(A0Y);this.
Aj7.L(A.jb.Text);this.J(this.Q9,0);this.J(this.Aj7,0);this.Q9.S(A.aaL(A.fl.Ag));
this.Q9.AZ(A.aaL(A.fl.Ak));this.Q9.Co(A.aaL(A.fl.Bh));this.Aj7.Ax(A.aaL(A.ach.AvT
));},_Done:function(){this.__proto__=C.Df;this.Q9._Done();this.Aj7._Done();C.Df.
_Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Q9._ReInit();
this.Aj7._ReInit();this.Q9.R(A.aaR(A.acf.Ux));this.Q9.S(A.aaL(A.fl.Ag));this.Q9.
AZ(A.aaL(A.fl.Ak));this.Q9.Co(A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.Df._Mark.
call(this,D);if((B=this.Q9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aj7)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineNaisIdAnimalId"};C.ACB={
AP:null,Tc:null,Pb:null,Bfo:A.jV,Bfp:A.jV,Mv:0,Init:function(aArg){},Bl:function(
aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize)
);this.V.H(A.abN(this.V.M,((aSize[0]*40)/100)|0));this.Pb.H([this.V.M[2]-1,0,((aSize[
0]*70)/100)|0,aSize[1]]);this.AP.H([this.Pb.M[2]-1,0,this.Pb.M[2]+1,aSize[1]]);this.
Tc.H([this.Pb.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);
this.Pb.L(this.V.AR);this.Tc.L(this.V.AR);this.T(this.Bfo);this.Pb.R(this.Bfp);this.
Tc.R(this.Mv.toFixed());},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.
AY){var Kl=this.AY.KZ(Ad,26);var A3P=A._GetAutoObject(A.Device.Converter).Acc(Kl
);this.Bfo=A.abV(A3P,A3P.length-5);this.Bfp=A.ab2(A3P,5);this.Mv=this.AY.CH(Ad,1
);this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.AP={I:this},0);C.CG._Init.call(this.Tc={I:this},0);C.CG._Init.call(this.Pb={
I:this},0);this.__proto__=C.ACB;this.V.H(Bvu);this.AP.H(A01);this.AP.L(A.jb.Bc);
this.Tc.H(A02);this.Pb.H(Bvv);this.J(this.AP,0);this.J(this.Tc,0);this.J(this.Pb
,0);this.V.S(A.aaL(A.fl.Bh));this.V.AZ(A.aaL(A.fl.Bh));this.Tc.S(A.aaL(A.fl.Ak));
this.Tc.AZ(A.aaL(A.fl.Bh));this.Tc.Co(A.aaL(A.fl.Bh));this.Pb.S(A.aaL(A.fl.Ag));
this.Pb.AZ(A.aaL(A.fl.Bh));this.Pb.Co(A.aaL(A.fl.Bh));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.AP._Done();this.Tc._Done();this.Pb._Done();C.Ba._Done.
call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.Tc.
_ReInit();this.Pb._ReInit();this.V.S(A.aaL(A.fl.Bh));this.V.AZ(A.aaL(A.fl.Bh));this.
Tc.S(A.aaL(A.fl.Ak));this.Tc.AZ(A.aaL(A.fl.Bh));this.Tc.Co(A.aaL(A.fl.Bh));this.
Pb.S(A.aaL(A.fl.Ag));this.Pb.AZ(A.aaL(A.fl.Bh));this.Pb.Co(A.aaL(A.fl.Bh));},_Mark:
function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Tc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pb)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListNaisIdAnimalIdItem"};C.AP6={Q:null
,Init:function(aArg){var B;this.ABs(this);this.Au([B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj]);},AFf:function(G){var B;var F;var Filter;var FilterCriterion;if(
!!this.Q&&!!(F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(
A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.DN(26,4))?B:null);}
else{Filter=A._NewObject(A.Device.Filter,0);FilterCriterion=null;}if(!!FilterCriterion
)Filter.ND(FilterCriterion);var Aje=this.Awy();if((Aje.length>0)&&(Aje!==Ve)){FilterCriterion=
A._NewObject(A.Device.UInt64PartialFilterCriterion,0);FilterCriterion.Initialize(
26,4,Aje,0,6,false);Filter.CX(FilterCriterion);}if(!!this.Q)(F=this.Q,F[2].call(
F[0],Filter));this.AX.Afd(false);},ABs:function(G){var B;var F;var Filter;var FilterCriterion;
if(!!this.Q&&!!(F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc(
);FilterCriterion=(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.
DN(26,4))?B:null);if(!!FilterCriterion)Filter.ND(FilterCriterion);(F=this.Q,F[2].
call(F[0],Filter));}},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([
this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this
,this.C7],this);},C7:function(G){var B;var F;if(!(F=this.Q,F[1].call(F[0]))){this.
AX.ATV(A.jV);return;}var Azn=(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(
B=(F=this.Q,F[1].call(F[0])).DN(26,4))?B:null);if(!Azn){this.AX.ATV(Ve);this.AX.
Afd(true);}else this.AX.ATV(Azn.A4);},_Init:function(aArg){C.Aj3._Init.call(this
,aArg);this.__proto__=C.AP6;this.AX.Aw7(0);this.AX.Bn7(true);this.AX.Dl=[this,this.
AFf];this.Init(aArg);},_Mark:function(D){var B;C.Aj3._Mark.call(this,D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::HeaderSearchNaisId"
};C.AWg={FF:null,Db:null,Do:null,EN:null,As5:null,Init:function(aArg){var B;A.zX([
this,this.Bgl],[B=A._GetAutoObject(A.Device.Device),B.ATz,B.A1m],0);A.zX([this,this.
AdL],[B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg],0);A.zX([this,this.AdL],[B=
A._GetAutoObject(A.Device.Device),B.UA,B.Vh],0);A.pe([this,this.Bgl],this);A.pe([
this,this.AdL],this);},Bgl:function(G){var Aa6=false;switch(A._GetAutoObject(A.Device.
Device).Aoh){case 0:Aa6=false;break;case 3:Aa6=true;break;default:throw new Error(
Bvw+A._GetAutoObject(A.Device.Device).Aoh.toFixed());}A._GetAutoObject(A.Device.
Helper).JH(this.Db,Aa6);A._GetAutoObject(A.Device.Helper).JH(this.Do,Aa6);A._GetAutoObject(
A.Device.Helper).JH(this.EN,Aa6);},AdL:function(G){var F,Cv;if(((F=this.Db.Q,F[1
].call(F[0]))+(Cv=this.Do.Q,Cv[1].call(Cv[0])))>12)(Cv=this.Do.Q,Cv[2].call(Cv[0
],12-(F=this.Db.Q,F[1].call(F[0]))));},_Init:function(aArg){C.Ch._Init.call(this
,aArg);C.BW._Init.call(this.FF={I:this},0);C.Ix._Init.call(this.Db={I:this},0);C.
Ix._Init.call(this.Do={I:this},0);C.Awg._Init.call(this.EN={I:this},0);C.AWf._Init.
call(this.As5={I:this},0);this.__proto__=C.AWg;var B;this.Jk(A.aaR(A.acf.UnlinkTransponder
));this.FF.H(Vd);this.FF.Af(true);this.FF.Y(true);this.FF.T(A.aaR(A.acf.Aqz));this.
FF.Bi(true);this.Db.H(Alu);this.Db.Af(true);this.Db.Y(true);this.Db.T(A.aaR(A.acf.
AqW));this.Db.Bi(false);this.Db.Gh(2);this.Db.EY(6);this.Db.I1(A.aaR(A.acf.OT));
this.Db.Jl(A.aaR(A.acf.EB));this.Do.H(Ac8);this.Do.Af(true);this.Do.T(A.aaR(A.acf.
ZA));this.Do.Bi(true);this.Do.Gh(0);this.Do.EY(12);this.Do.I1(A.aaR(A.acf.OT));this.
Do.Jl(A.aaR(A.acf.EB));this.EN.H(AoE);this.EN.Aq(true);this.EN.Af(true);this.EN.
Bi(false);this.EN.Ash(A.aaR(A.acf.AqB));this.J(this.FF,0);this.J(this.Db,0);this.
J(this.Do,0);this.J(this.EN,0);this.FF.Au([B=this.As5,B.Cb,B.Cd]);this.FF.CI(this.
As5);this.Db.Au([B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg]);this.Do.Au([B=A.
_GetAutoObject(A.Device.Device),B.UA,B.Vh]);this.EN.DD(A.aaL(A.ach.Aj8));this.EN.
O3([B=A._GetAutoObject(A.Device.Device),B.Uz,B.Vg]);this.EN.P_([B=A._GetAutoObject(
A.Device.Device),B.UA,B.Vh]);this.Init(aArg);},_Done:function(){this.__proto__=C.
Ch;this.FF._Done();this.Db._Done();this.Do._Done();this.EN._Done();this.As5._Done(
);C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.FF._ReInit(
);this.Db._ReInit();this.Do._ReInit();this.EN._ReInit();this.As5._ReInit();this.
Jk(A.aaR(A.acf.UnlinkTransponder));this.FF.T(A.aaR(A.acf.Aqz));this.Db.T(A.aaR(A.
acf.AqW));this.Db.I1(A.aaR(A.acf.OT));this.Db.Jl(A.aaR(A.acf.EB));this.Do.T(A.aaR(
A.acf.ZA));this.Do.I1(A.aaR(A.acf.OT));this.Do.Jl(A.aaR(A.acf.EB));this.EN.Ash(A.
aaR(A.acf.AqB));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.FF).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Db)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Do)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EN)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.As5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderUnlinkSettingsScreen"
};C.AWf={TransponderLinkageIdChangeMethodToString:null,Init:function(aArg){var B;
A.zX([this,this.BhP],[B=A._GetAutoObject(A.Device.Device),B.ATz,B.A1m],0);A.pe([
this,this.BhP],this);},Dx:function(){return 2;},Ge:function(aIndex){if((aIndex<0
)||(aIndex>=4))return A.jV;return this.TransponderLinkageIdChangeMethodToString.
BT(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).Axx(E);},BhP:function(G){this.Q=A._GetAutoObject(A.Device.Device).Aoh;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.TransponderLinkageIdChangeMethodToString._Init.call(this.TransponderLinkageIdChangeMethodToString={
I:this},0);this.__proto__=C.AWf;this.BK.Set(0,0);this.BK.Set(1,3);this.Init(aArg
);},_Done:function(){this.__proto__=C.Cp;this.TransponderLinkageIdChangeMethodToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
TransponderLinkageIdChangeMethodToString._ReInit();},_Mark:function(D){var B;C.Cp.
_Mark.call(this,D);if((B=this.TransponderLinkageIdChangeMethodToString)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::TransponderUnlinkIdChangeMode"};
C.AOa={Ge:function(aIndex){if((aIndex<0)||(aIndex>=40))return A.jV;return this.CountryToString.
BT(aIndex);},_Init:function(aArg){C.BU._Init.call(this,aArg);this.__proto__=C.AOa;
},_className:"Application::CountryLongName"};C.AUS={MG:null,Y0:null,Wl:null,Init:
function(aArg){this.Bb(this.Wl);},Vz:function(G){var F;var Aa=(C.Cn.isPrototypeOf(
G)?G:null);var A5d=!!this.MG&&!(F=this.MG,F[1].call(F[0]));var AKo=0;if(!Aa)return;
if(Aa===this.Y0)AKo=4;else if(Aa===this.Wl)AKo=3;else throw new Error(Atn);if(!!
AKo)A._GetAutoObject(A.Device.Device).AqQ(A._GetAutoObject(A.Device.Device).BU,AKo
,A5d);A._GetAutoObject(A.Device.Device).Dq(0);},_Init:function(aArg){C.OverlayMenu.
_Init.call(this,aArg);C.Ll._Init.call(this.Y0={I:this},0);C.Ll._Init.call(this.Wl={
I:this},0);this.__proto__=C.AUS;var B;this.H(KL);this.Y0.H(BC);this.Y0.Aq(true);
this.Y0.T(A.aaR(A.acf.A6y));this.Y0.Bi(true);this.Wl.H(IA);this.Wl.Aq(true);this.
Wl.T(A.aaR(A.acf.A6x));this.Wl.Bi(true);this.J(this.Y0,0);this.J(this.Wl,0);this.
Y0.AQ=[this,this.Vz];this.Wl.AQ=[this,this.Vz];this.MG=[B=A._GetAutoObject(A.Device.
Device),B.ATp,B.A1e];this.Init(aArg);},_Done:function(){this.__proto__=C.OverlayMenu;
this.Y0._Done();this.Wl._Done();C.OverlayMenu._Done.call(this);},_ReInit:function(
){C.OverlayMenu._ReInit.call(this);this.Y0._ReInit();this.Wl._ReInit();this.Y0.T(
A.aaR(A.acf.A6y));this.Wl.T(A.aaR(A.acf.A6x));},_Mark:function(D){var B;C.OverlayMenu.
_Mark.call(this,D);if((B=this.MG)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Y0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Wl)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::PurchasedAnimalsListOverlayMenu"};
C._Init=function(){C.ANh.__proto__=A.Core.Root;C.AB.__proto__=C.AbC;C.W6.__proto__=
A.Core.P;C.OP.__proto__=A.Core.P;C.ZQ.__proto__=A.acl.Gp;C.Eo.__proto__=A.Core.P;
C.Yf.__proto__=C.AB;C.AVI.__proto__=C.AB;C.AvS.__proto__=C.AB;C.Rp.__proto__=C.AB;
C.Fs.__proto__=C.Hk;C.Ay.__proto__=A.Core.P;C.Ch.__proto__=C.AB;C.Arh.__proto__=
C.BS;C.BS.__proto__=A.Core.P;C.N.__proto__=A.Core.P;C.ADN.__proto__=C.Anc;C.AHl.
__proto__=C.DS;C.Cn.__proto__=C.Pa;C.Dv.__proto__=C.Ej;C.Ix.__proto__=C.Dv;C.BW.
__proto__=C.Dv;C.S9.__proto__=C.Dv;C.O0.__proto__=C.Cp;C.Ru.__proto__=C.AC;C.AVX.
__proto__=C.Ba;C.Gj.__proto__=A.Core.P;C.Ba.__proto__=C.Cn;C.GM.__proto__=C.AB;C.
ACA.__proto__=C.Ba;C.Aeo.__proto__=C.AB;C.MC.__proto__=C.OP;C.AVS.__proto__=C.AB;
C.Arg.__proto__=C.ADN;C.Gender.__proto__=C.AC;C.BirthType.__proto__=C.AC;C.AnimalType.
__proto__=C.AC;C.AVx.__proto__=C.AcI;C.EE.__proto__=A.Core.P;C.Rating.__proto__=
A.Core.P;C.AsL.__proto__=A.Core.P;C.AG9.__proto__=C.Dv;C.CG.__proto__=A.Core.P;C.
Aj2.__proto__=C.YI;C.AmI.__proto__=C.Rt;C.AhN.__proto__=A.Core.P;C.En.__proto__=
C.AB;C.AUI.__proto__=C.AB;C.Ll.__proto__=C.Cn;C.Anv.__proto__=C.Cn;C.OverlayMenu.
__proto__=C.AbC;C.AQk.__proto__=C.OverlayMenu;C.GN.__proto__=A.Core.P;C.AbC.__proto__=
A.Core.P;C.AVC.__proto__=A.acl.AeC;C.Anc.__proto__=C.BS;C.ADO.__proto__=C.Anc;C.
Kt.__proto__=C.AC;C.AVz.__proto__=C.Dv;C.AGL.__proto__=C.AB;C.H3.__proto__=C.AB;
C.WO.__proto__=C.ArO;C.IU.__proto__=C.ADO;C.Jc.__proto__=C.AB;C.AMR.__proto__=C.
AGL;C.AMN.__proto__=C.GM;C.AN7.__proto__=C.GM;C.AeG.__proto__=C.Cn;C.PE.__proto__=
C.AeG;C.AP9.__proto__=C.BS;C.Aj3.__proto__=C.BS;C.DH.__proto__=C.EB;C.AX.__proto__=
A.Core.P;C.D5.__proto__=C.AC;C.Z1.__proto__=C.BW;C.AU0.__proto__=C.AB;C.Aca.__proto__=
C.Cn;C.Ur.__proto__=C.Cn;C.AOj.__proto__=C.Ch;C.AVZ.__proto__=C.Ch;C.AOw.__proto__=
C.Ch;C.AVa.__proto__=C.Ch;C.Xj.__proto__=A.Core.P;C.Ra.__proto__=C.Fs;C.D4.__proto__=
A.Core.P;C.Um.__proto__=C.AB;C.AWy.__proto__=C.GM;C.AMS.__proto__=C.Ayn;C.AWi.__proto__=
C.Ch;C.Ae6.__proto__=C.AC;C.Ayn.__proto__=C.AB;C.AWH.__proto__=C.Ch;C.AVy.__proto__=
C.AcI;C.AB6.__proto__=A.Graphics.HB;C.Aqv.__proto__=C.AB;C.ASn.__proto__=A.Core.
P;C.Fv.__proto__=C.OverlayMenu;C.Aba.__proto__=C.BW;C.Ajv.__proto__=C.Cn;C.AMz.__proto__=
C.Fv;C.Cp.__proto__=C.AC;C.AutoAction.__proto__=C.AC;C.AMF.__proto__=C.VO;C.AMG.
__proto__=C.Fv;C.Sw.__proto__=C.Ur;C.ANm.__proto__=C.VO;C.WE.__proto__=C.Fs;C.VL.
__proto__=A.Core.P;C.KH.__proto__=A.Core.P;C.ASL.__proto__=C.H3;C.AU3.__proto__=
C.OverlayMenu;C.RatingMode.__proto__=C.Cp;C.AN8.__proto__=C.AmI;C.Hk.__proto__=A.
Core.P;C.AWA.__proto__=C.OverlayMenu;C.WeightRecordingMode.__proto__=C.Cp;C.Abk.
__proto__=C.D5;C.Ayf.__proto__=C.AB6;C.AUD.__proto__=C.OverlayMenu;C.APb.__proto__=
A.Core.P;C.Og.__proto__=A.Core.P;C.AUE.__proto__=A.Core.P;C.AVB.__proto__=A.acl.
AeC;C.Ak7.__proto__=C.Ix;C.AmK.__proto__=C.OverlayMenu;C.ACD.__proto__=C.Ba;C.YJ.
__proto__=C.Aj3;C.Aq0.__proto__=C.H3;C.AcH.__proto__=C.Dv;C.WeightRecordingScope.
__proto__=C.AC;C.Au5.__proto__=C.AB;C.AVA.__proto__=C.Ix;C.AMP.__proto__=C.AB;C.
ArO.__proto__=C.H3;C.AHH.__proto__=A.Core.P;C.AWD.__proto__=A.Core.P;C.Ej.__proto__=
C.Cn;C.Ae8.__proto__=C.Ej;C.ArL.__proto__=C.Ae8;C.SetTransponderScreen.__proto__=
C.Rp;C.ADW.__proto__=C.EE;C.AHL.__proto__=C.Ba;C.WeightListScreen.__proto__=C.AB;
C.Mx.__proto__=C.Rp;C.AMx.__proto__=C.Mx;C.ManualActionScanScreen.__proto__=C.Mx;
C.AMy.__proto__=A.Core.P;C.AQb.__proto__=C.Df;C.ADU.__proto__=C.Df;C.Ua.__proto__=
C.Df;C.AQd.__proto__=C.Df;C.ANM.__proto__=C.Ba;C.Ni.__proto__=C.Ba;C.ANK.__proto__=
C.Ba;C.JA.__proto__=A.Core.P;C.ANJ.__proto__=C.Ba;C.Anb.__proto__=C.TX;C.AGA.__proto__=
C.AxI;C.AkS.__proto__=C.AxI;C.ZP.__proto__=C.AkS;C.AOf.__proto__=C.Pa;C.Pa.__proto__=
C.Hk;C.AQg.__proto__=C.EE;C.DT.__proto__=A.Core.P;C.ANG.__proto__=C.AjN;C.ADQ.__proto__=
C.Ub;C.Ks.__proto__=A.Core.P;C.AmV.__proto__=C.Ll;C.APy.__proto__=C.Ky;C.AutoRegistrationMode.
__proto__=C.AC;C.AQh.__proto__=C.EE;C.TQ.__proto__=C.AB;C.Ea.__proto__=A.Core.P;
C.AM3.__proto__=C.Sd;C.ANf.__proto__=C.Abh;C.ANa.__proto__=C.Abh;C.AU2.__proto__=
C.Ba;C.AQf.__proto__=C.EE;C.AM6.__proto__=C.Abh;C.IP.__proto__=C.Jb;C.R9.__proto__=
C.FC;C.Sb.__proto__=C.FC;C.TP.__proto__=C.JV;C.QT.__proto__=C.FC;C.TO.__proto__=
C.JV;C.AMO.__proto__=C.Aqv;C.ARK.__proto__=C.Ch;C.Abh.__proto__=C.Ea;C.Kr.__proto__=
C.Cp;C.ASj.__proto__=C.Ch;C.AM1.__proto__=C.Li;C.AM2.__proto__=C.Ea;C.AMZ.__proto__=
C.Li;C.AM0.__proto__=C.Li;C.W8.__proto__=C.Ej;C.AVv.__proto__=C.W8;C.Sc.__proto__=
C.FC;C.AP8.__proto__=C.IU;C.AN9.__proto__=C.AB;C.ANQ.__proto__=C.Aeo;C.AMM.__proto__=
C.Jc;C.AWx.__proto__=C.Jc;C.APA.__proto__=C.Ky;C.AP_.__proto__=C.Ky;C.AQc.__proto__=
C.Ub;C.ANL.__proto__=C.AjN;C.Ub.__proto__=C.Df;C.AqL.__proto__=A.acv.ACN;C.AjN.__proto__=
C.Ba;C.DS.__proto__=A.Core.P;C.ANx.__proto__=C.DS;C.Pi.__proto__=C.DS;C.Are.__proto__=
A.Core.P;C.AM8.__proto__=C.Gj;C.AU6.__proto__=A.Core.P;C.Li.__proto__=C.Ea;C.AOg.
__proto__=C.Ch;C.Avq.__proto__=C.Cn;C.ADK.__proto__=C.BS;C.ADL.__proto__=C.BS;C.
FC.__proto__=C.JV;C.APe.__proto__=C.GM;C.APd.__proto__=C.Jc;C.APO.__proto__=C.Ky;
C.ADS.__proto__=C.Df;C.ACz.__proto__=C.Ba;C.AU1.__proto__=C.AhN;C.FactoryResetScope.
__proto__=C.Cp;C.SetSaveTransponderScreen.__proto__=C.SetTransponderScreen;C.ASX.
__proto__=C.Mw;C.ASW.__proto__=C.Jc;C.ADM.__proto__=C.Ky;C.ACh.__proto__=C.D5;C.
AMC.__proto__=C.Fv;C.AMQ.__proto__=C.Au5;C.NewAnimalSetTransponderScreen.__proto__=
C.AsQ;C.BU.__proto__=C.AC;C.Pe.__proto__=A.Core.P;C.R_.__proto__=C.FC;C.R$.__proto__=
C.FC;C.EaseOfDelivery.__proto__=C.AC;C.Breed.__proto__=C.AC;C.ASu.__proto__=C.OverlayMenu;
C.V9.__proto__=C.Ur;C.Awg.__proto__=C.Cn;C.AnimalSingleInfoScreen.__proto__=C.TQ;
C.AnimalMultiInfoScreen.__proto__=C.TQ;C.AM5.__proto__=C.OverlayMenu;C.Jg.__proto__=
A.Core.P;C.AMB.__proto__=C.GM;C.AMA.__proto__=C.Jc;C.AP7.__proto__=C.IU;C.As0.__proto__=
C.Pe;C.Arv.__proto__=C.Pe;C.Avm.__proto__=C.AC;C.AMX.__proto__=C.AC;C.AG8.__proto__=
C.Ej;C.G7.__proto__=A.Core.P;C.ARN.__proto__=C.HO;C.AWn.__proto__=C.Yf;C.ASH.__proto__=
C.WO;C.AEj.__proto__=C.Lp;C.HO.__proto__=C.G7;C.Lp.__proto__=C.G7;C.EartagNrAssignmentMode.
__proto__=C.AC;C.Av8.__proto__=C.HO;C.AVt.__proto__=C.BW;C.NewAnimalsSetTransponderScreen.
__proto__=C.AsQ;C.ReasonOfLeaving.__proto__=C.AC;C.O9.__proto__=C.BW;C.Ae$.__proto__=
C.Ep;C.ASA.__proto__=C.Ep;C.ASz.__proto__=C.Ep;C.Ep.__proto__=A.Core.P;C.Rq.__proto__=
C.Ej;C.ARO.__proto__=C.Lp;C.Av7.__proto__=A.Core.P;C.EB.__proto__=A.Core.P;C.FE.
__proto__=C.AB;C.AOP.__proto__=C.AB;C.AOS.__proto__=C.FE;C.AOT.__proto__=C.FE;C.
Aq3.__proto__=C.FE;C.AbO.__proto__=C.Aj2;C.Ky.__proto__=C.Aj2;C.AvQ.__proto__=C.
AbO;C.APM.__proto__=C.AbO;C.APL.__proto__=C.AbO;C.APK.__proto__=C.BS;C.AeO.__proto__=
C.EE;C.Am3.__proto__=C.Ba;C.AjD.__proto__=C.IP;C.ADb.__proto__=A.Core.P;C.Ak4.__proto__=
A.Core.P;C.Rt.__proto__=C.AB;C.AVY.__proto__=C.Rt;C.APN.__proto__=C.BS;C.Df.__proto__=
C.EE;C.Kx.__proto__=C.BS;C.APG.__proto__=C.Kx;C.API.__proto__=C.Kx;C.YE.__proto__=
C.Am3;C.AgO.__proto__=C.Hk;C.AOC.__proto__=C.GM;C.AOB.__proto__=C.Jc;C.APJ.__proto__=
C.Ky;C.AbJ.__proto__=C.AcH;C.AjU.__proto__=C.PE;C.ACt.__proto__=C.PE;C.AQa.__proto__=
C.Df;C.ANI.__proto__=C.Ba;C.Sa.__proto__=C.FC;C.AMY.__proto__=C.FC;C.AOu.__proto__=
C.En;C.AOv.__proto__=C.En;C.APH.__proto__=C.Kx;C.Nw.__proto__=C.Aca;C.AOq.__proto__=
C.En;C.APC.__proto__=C.Kx;C.P7.__proto__=C.Cn;C.Sx.__proto__=C.AB;C.AOQ.__proto__=
C.Sx;C.AOR.__proto__=C.Sx;C.AOU.__proto__=C.Aq3;C.AON.__proto__=C.FE;C.Abg.__proto__=
C.IP;C.PD.__proto__=C.IP;C.AM_.__proto__=C.AmK;C.ASh.__proto__=C.Um;C.ASg.__proto__=
C.Um;C.ASS.__proto__=C.Mw;C.ASR.__proto__=C.Jc;C.AP1.__proto__=C.Ky;C.Ak0.__proto__=
C.GM;C.AVb.__proto__=C.Jc;C.AeL.__proto__=C.YI;C.ACy.__proto__=C.Ba;C.ADR.__proto__=
C.Df;C.AP3.__proto__=C.BS;C.Abj.__proto__=C.NY;C.X9.__proto__=C.NY;C.Sd.__proto__=
C.Ea;C.X_.__proto__=C.Sd;C.X7.__proto__=C.IO;C.Abe.__proto__=C.IO;C.X6.__proto__=
C.IO;C.Abd.__proto__=C.IO;C.AM7.__proto__=C.AB;C.IO.__proto__=C.Jb;C.Jb.__proto__=
C.Hk;C.NY.__proto__=C.FC;C.AxH.__proto__=C.ZP;C.AOe.__proto__=C.AmV;C.AxJ.__proto__=
C.ZP;C.AUQ.__proto__=C.Ch;C.AUO.__proto__=C.Ep;C.ARL.__proto__=C.Lp;C.AUP.__proto__=
C.Ep;C.NewMenu.__proto__=C.AB;C.ASI.__proto__=C.H3;C.AM9.__proto__=C.AmK;C.ANn.__proto__=
C.VO;C.JV.__proto__=C.Jb;C.AP5.__proto__=C.YJ;C.AbI.__proto__=C.Cp;C.AQe.__proto__=
C.EE;C.MotherScanScreen.__proto__=C.Mx;C.AP4.__proto__=C.Arg;C.Jq.__proto__=A.Core.
P;C.AP0.__proto__=C.BS;C.SetSaveNaisIdScreen.__proto__=C.Rp;C.AOD.__proto__=C.Aq0;
C.U4.__proto__=C.Cp;C.U5.__proto__=C.U4;C.Ac3.__proto__=C.U4;C.Ad$.__proto__=C.AC;
C.AG7.__proto__=C.Ej;C.AOt.__proto__=C.En;C.APF.__proto__=C.Kx;C.AOr.__proto__=C.
En;C.APD.__proto__=C.Kx;C.Ari.__proto__=C.Ua;C.AP$.__proto__=C.Ua;C.AqM.__proto__=
C.Ni;C.ANH.__proto__=C.Ni;C.ASB.__proto__=C.Ae$;C.YI.__proto__=C.BS;C.AcI.__proto__=
C.BW;C.FP.__proto__=C.AC;C.ANb.__proto__=C.FP;C.ANc.__proto__=C.FP;C.AMU.__proto__=
C.Jc;C.TX.__proto__=C.BW;C.ASK.__proto__=C.AB;C.AsQ.__proto__=C.SetTransponderScreen;
C.AEk.__proto__=C.HO;C.AsR.__proto__=C.O9;C.AxV.__proto__=C.O9;C.AcK.__proto__=C.
Cp;C.AWN.__proto__=C.Mw;C.AWM.__proto__=C.Jc;C.ARP.__proto__=A.Core.P;C.ARM.__proto__=
C.HO;C.ADg.__proto__=C.AbJ;C.Mb.__proto__=A.Core.P;C.AU$.__proto__=C.Ch;C.AU_.__proto__=
C.Ch;C.AWd.__proto__=C.Ch;C.AfJ.__proto__=C.Cp;C.Jn.__proto__=A.acn.Jn;C.AV3.__proto__=
C.AB;C.AUT.__proto__=C.Ak0;C.ADT.__proto__=C.Df;C.ANv.__proto__=C.Ak0;C.APz.__proto__=
C.AeL;C.AP2.__proto__=C.AeL;C.ACC.__proto__=C.Ba;C.AVs.__proto__=C.S9;C.AVw.__proto__=
C.Rq;C.APZ.__proto__=C.BS;C.ASs.__proto__=C.Fv;C.ASr.__proto__=C.Fv;C.ASq.__proto__=
C.Fv;C.AMH.__proto__=C.AmJ;C.ASw.__proto__=C.Ur;C.ANt.__proto__=C.OverlayMenu;C.
AEE.__proto__=C.AC;C.AHp.__proto__=C.Pa;C.AHM.__proto__=C.Cp;C.AVu.__proto__=C.BW;
C.WC.__proto__=C.Cp;C.AOp.__proto__=C.En;C.APB.__proto__=C.Kx;C.AOs.__proto__=C.
En;C.APE.__proto__=C.Kx;C.Mw.__proto__=C.GM;C.Awc.__proto__=C.VO;C.ADV.__proto__=
C.Df;C.ACB.__proto__=C.Ba;C.AP6.__proto__=C.Aj3;C.AWg.__proto__=C.Ch;C.AWf.__proto__=
C.Cp;C.AOa.__proto__=C.BU;C.AUS.__proto__=C.OverlayMenu;};C._ReInit=function(){var
B;if((B=C.AxZ._this))B._ReInit(),C.AxZ._ReInit.call(B);if((B=C.Ax0._this))B._ReInit(
),C.Ax0._ReInit.call(B);if((B=C.A7._this))B._ReInit(),C.A7._ReInit.call(B);if((B=
C.PC._this))B._ReInit(),C.PC._ReInit.call(B);if((B=C.AutoActions._this))B._ReInit(
),C.AutoActions._ReInit.call(B);if((B=C.Afz._this))B._ReInit(),C.Afz._ReInit.call(
B);if((B=C.B4._this))B._ReInit(),C.B4._ReInit.call(B);if((B=C.W0._this))B._ReInit(
),C.W0._ReInit.call(B);if((B=C.AsS._this))B._ReInit(),C.AsS._ReInit.call(B);if((
B=C.An9._this))B._ReInit(),C.An9._ReInit.call(B);if((B=C.DR._this))B._ReInit(),C.
DR._ReInit.call(B);if((B=C.Avb._this))B._ReInit(),C.Avb._ReInit.call(B);if((B=C.
AmF._this))B._ReInit(),C.AmF._ReInit.call(B);if((B=C.Awl._this))B._ReInit(),C.Awl.
_ReInit.call(B);if((B=C.Awm._this))B._ReInit(),C.Awm._ReInit.call(B);if((B=C.Ayp.
_this))B._ReInit(),C.Ayp._ReInit.call(B);};C.DJ=function(D){var B;if((B=C.AxZ._this
)&&(B._cycle!=D))B._Done(C.AxZ._this=null);if((B=C.Ax0._this)&&(B._cycle!=D))B._Done(
C.Ax0._this=null);if((B=C.A7._this)&&(B._cycle!=D))B._Done(C.A7._this=null);if((
B=C.PC._this)&&(B._cycle!=D))B._Done(C.PC._this=null);if((B=C.AutoActions._this)&&(
B._cycle!=D))B._Done(C.AutoActions._this=null);if((B=C.Afz._this)&&(B._cycle!=D)
)B._Done(C.Afz._this=null);if((B=C.B4._this)&&(B._cycle!=D))B._Done(C.B4._this=null
);if((B=C.W0._this)&&(B._cycle!=D))B._Done(C.W0._this=null);if((B=C.AsS._this)&&(
B._cycle!=D))B._Done(C.AsS._this=null);if((B=C.An9._this)&&(B._cycle!=D))B._Done(
C.An9._this=null);if((B=C.DR._this)&&(B._cycle!=D))B._Done(C.DR._this=null);if((
B=C.Avb._this)&&(B._cycle!=D))B._Done(C.Avb._this=null);if((B=C.AmF._this)&&(B._cycle
!=D))B._Done(C.AmF._this=null);if((B=C.Awl._this)&&(B._cycle!=D))B._Done(C.Awl._this=
null);if((B=C.Awm._this)&&(B._cycle!=D))B._Done(C.Awm._this=null);if((B=C.Ayp._this
)&&(B._cycle!=D))B._Done(C.Ayp._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */