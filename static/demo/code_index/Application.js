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
I6=[6,15,14,19];var IB=[6,9,14,13];var Po=[209,7,229,37];var Qr=[0,40,240,320];var
Qs=[0,228,240,298];var CK=" ";var Fi=[0,40,240,280];var LL=[0,40,232,280];var Qt=[
0,40,116,160];var Kc=[114,40,230,160];var Ot=[0,160,116,280];var Qu=[116,160,232
,280];var M1=[0,280,116,400];var RE=[116,280,232,400];var Vc=[0,400,116,520];var
Aan=[116,400,232,520];var Xq=[-1,520,115,640];var IC=[232,40,240,280];var Vd=[5,
40,235,120];var Aao=[120,140,210,230];var Ve=[20,140,110,230];var Aap=[0,0,116,120
];var Xr=[0,0,120,120];var Aaq=[0,0,116,45];var Aar=[0,0,8,200];var Vf=[0,0,8,20
];var Xs=[30,0,210,40];var Pp=[0,0,40,40];var Aas=[7,8,200,40];var Ou=[0,0,200,40
];var RF=[6,1];var Xt="ERROR: Invalid value for ItemHighlighting";var Xu=[10,10,
40,30];var Vg=[0,0,120,40];var Xv=[60,0,180,40];var Aat=[120,0,240,40];var Xw=[0
,0,100,40];var Xx=[83,0,157,40];var Ts=[140,0,240,40];var RG=[0,0,20,40];var Tt=[
220,0,240,40];var Aau=[0,0,300,30];var Tu=[0,30,300,60];var Aav=[0,60,300,90];var
AfW=[0,90,300,120];var Aaw=[0,100,300,110];var Xy=[0,50,300,60];var Aax=[0,30,300
,40];var Qv="*";var Aif=[40,40];var KN=[0,0,240,80];var Ac_=[0,0,240,50];var LM=
"Cap";var Aig=[0,40,40,80];var AoH=[200,40,240,80];var NH=[30,40,210,80];var Xz=
"--";var AoI="%d";var Aay="%m";var AfX="%Y";var Ac$=" (";var Tv=[0,0,232,80];var
AoJ="Date";var AoK=[48,40,88,78];var AoL=[39,40,79,80];var AoM=[80,44,87,77];var
AfY=".";var Aly=[88,44,120,77];var AoN=[120,44,127,77];var Aih=[127,44,191,77];var
NI=[0,0,80,40];var Pq="Text";var AoO=[430,102,430,102];var RH=[0,0,240,240];var Alz=[
232,0,240,240];var AoP=[0,10,240,240];var AoQ="UpdateData is called for the base class ListItemBase. Please make "+
"sure this method is implemented by a derived class.";var AfZ=[0,80,240,280];var
AoR="Unhandled option";var Aaz="Unhandled animal list action";var Af0="Animal list content not handled.";
var HC=[0,40,240,80];var Af1="Set Selected";var AlA=" %%";var RI=[0,180,240,220];
var Aii=[82,127,167,150];var Aij="Group";var AlB=[77,91,167,124];var Aik=[0,0,90
,33];var AlC=[4,4,18,29];var Af2=[20,4,34,29];var AoS=[36,4,50,29];var AoT=[52,4
,66,29];var AoU=[68,4,82,29];var AlD="ERROR: Unhandled Device::SyncState";var AoV=
":\n";var NJ="{1}";var AoW="{2}";var AyF=[0,49,240,109];var AWT=[0,170,240,243];
var AWU=[0,110,240,170];var AWV=[20,243,220,268];var AHX=[30,8];var AHY="\u2265 ";
var Af3=[0,0,240,160];var AoX=[0,0,0,0];var AWW=[0,0,240,66];var AHZ=[10,0,76,66
];var AlE=[33,33];var AH0=[87,0,153,66];var AH1=[164,0,230,66];var AWX="No statistics available";
var AH2="in this environment.";var AWY=" fps";var AWZ="CPU: - %%";var AaA=[0,0,240
,120];var AW0=[130,0,237,20];var AW1=[20,0,120,20];var AH3=[0,20,240,40];var AtA=[
40,20,100,40];var AH4=[100,20,240,40];var AH5=[0,40,240,60];var AyG=[40,40,100,60
];var AH6=[100,40,240,60];var AyH=[0,60,50,80];var AW2=[100,60,240,80];var AW3=[
0,80,50,100];var AW4=[100,80,240,100];var AW5=[0,100,50,120];var AH7=[100,100,240
,120];var AW6=[5,5,15,15];var M2="%H";var AyI="%M";var AW7="Time";var AW8=[79,40
,119,78];var AW9=[125,40,164,80];var AW_=[86,40,126,80];var AW$=":";var AXa=[75,
40,115,80];var AH8=[0,0,240,150];var AH9=[60,0,155,40];var AH_=[30,0,65,40];var AtB=[
60,0,100,40];var AyJ=[88,0,128,40];var AXb=[60,0,71,40];var AXc=[60,0,74,40];var
AH$=[90,0,123,40];var AXd=[120,0,161,40];var AIa=[120,0,165,40];var AIb=[60,0,88
,40];var AIc=[60,0,95,40];var AXe="Did not expect iterator bigger than number of records";
var AId=[20,0,240,20];var AXf=[0,38,240,40];var AXg=[0,0,8,4];var Qw=[0,0,240,280
];var Vh=[0,280,240,320];var AXh="ERROR: Parameter list has reached its size limit! Ignoring parameters:[";
var AXi="]";var AXj="ERROR: Cannot find closing bracket \'}\' in text [";var AXk=
"] opened at index ";var AXl="#";var AXm="ERROR: Invalid parameter: {";var AXn="}";
var Ail=[20,20];var AIe=[0,12];var AXo="ERROR: Not expected Application::FooterFocus, ";
var AXp="%M:%S";var AIf=[30,150,207,170];var AIg=[20,70,217,194];var AtC="Unhandled item.";
var Pr=[0,80,240,120];var AXq="Unhandled Overlay Menu ";var AXr="Invalid bootloader message: ";
var AXs="Unknown USBState: ";var AtD="Invalid fader";var AXt=[2,4,32,40];var AXu=[
29,4,80,40];var AXv=[120,4,200,40];var AXw=[80,0,114,40];var AXx="-1";var AXy="< ";
var AtE=[0,0,232,40];var AXz=[22,40,180,80];var AXA=[2,40,22,80];var AXB=[23,40,
163,80];var AXC=[210,40,230,80];var AXD=[164,40,210,80];var AXE=[169,43,205,77];
var AXF="ERROR: No outlet assigned";var AXG="Unhandled screen";var AXH="ERROR: Cannot cache null screen.";
var AXI="ERROR: Cannot go back, ScreenStack is empty. Falling back to home "+"screen.";
var AIh="Untreated Rating Method type!";var AlF="Unhandled animal type";var AXJ=[
5,60,235,140];var AXK=[0,130,240,196];var AXL=[49,240,229,280];var AyK="Implement in derived classes!";
var AlG="Implement in derived class";var AlH=[0,40,230,120];var AyL=[0,120,230,200
];var AoY=[0,200,230,280];var Aim=[0,280,230,360];var AXM=[0,360,230,440];var AIi=[
0,440,230,520];var AyM=[230,40,238,280];var AIj="WARNING: Unhandled filter field: ";
var Af4="Should not happen.";var AIk="Invalid Boolean item";var AaB=[0,120,240,160
];var AlI=[0,160,240,200];var AoZ=[0,200,240,240];var AXN=[1152,11,1392,51];var AXO=[
1152,51,1392,91];var AXP=[1152,91,1392,131];var AXQ=[1152,131,1392,171];var AXR=[
1152,171,1392,211];var Ao0=[0,240,240,280];var AIl=[10,0,240,40];var AIm=[190,0,
230,40];var AXS=[60,3,95,39];var AXT=[95,4,200,40];var AXU=[3,3];var AXV=[6,6];var
AXW=[59,5,197,35];var AXX=[59,2,200,38];var AXY=[3,2,43,42];var AXZ=[0,17,43,40];
var AX0=[50,40];var AX1=[50,0];var AX2="Illegal shifting direction";var AyN=[0,0
,160,30];var AIn=[0,0,25,30];var AIo=[27,0,52,30];var AIp=[54,0,79,30];var AIq=[
81,0,106,30];var AIr=[108,0,133,30];var AIs=[135,0,160,30];var AX3="Internal queue error";
var AX4="ERROR: No corresponding Id ";var AX5=" found.";var AX6="ERROR: Error in range test";
var AX7=[120,67,210,157];var AX8=[0,40,240,70];var AX9=[20,67,110,157];var AyO=[
0,160,240,280];var AIt=[20,77,90,147];var AX_=[0,0,210,40];var AIu=[195,0,235,40
];var Ain=[0,40,232,120];var Vi=[0,120,232,200];var AX$=[0,40,232,200];var AaC=[
0,200,232,280];var AYa=[0,320,240,400];var AYb=[0,120,53,200];var AlJ=[0,280,232
,360];var Af5="%%";var Ada=[0,360,232,440];var Ao1=[0,440,232,520];var AYc=[0,80
,207,120];var Ps=")";var AIv="/";var AIw=[5,0,88,30];var AYd=[88,0,240,30];var AIx=
"276000312345678";var AIy=[5,30,100,60];var AIz=[100,30,240,60];var AYe="Manufacturer";
var AYf="Country";var AYg=[5,60,240,90];var AYh="Niedersachsen";var AYi=[5,90,145
,120];var AYj=[140,90,240,120];var AYk="Protocol";var AYl=[0,0,120,100];var AIA=[
0,40,116,120];var AYm=[40,80,92,107];var AIB=[0,0,50,23];var AIC="ERROR: Unhandled Device::MeasureState";
var AyP=[0,120,240,280];var AYn=[178,159,248,203];var AYo=[10,145,170,225];var AYp=[
0,61,240,101];var AYq=[0,0,40,23];var AYr=[101,113,141,136];var AYs=[101,235,141
,258];var AYt=[69,288,101,313];var AYu=[0,40,240,200];var Ao2=[0,200,240,280];var
AtF=[0,280,240,360];var AID="\u2264 ";var AYv=[0,80,94,160];var AYw=[94,80,184,160
];var AYx=[184,80,240,160];var AYy=[197,105,231,139];var AYz=[105,101,173,127];var
AIE=[7,101,75,127];var AYA=[94,125,184,151];var AYB=[2,125,92,151];var AYC=[0,70
,240,101];var AYD=[0,106,240,280];var AYE=[30,40,240,70];var AYF=[0,40,30,70];var
AYG="\u278B";var AYH=[0,0,240,175];var AIF=[0,0,232,175];var AYI=[232,0,240,175];
var AYJ="Text Here !";var AYK=[200,0,240,40];var AIG="1";var AIH="2";var AII="3";
var AIJ="4";var AyQ=[0,360,232,400];var AyR="ERROR: invalid item class.";var AyS=[
10,220,250,260];var AYL=[185,0,225,40];var AtG="ERROR: Exceeded limit of maximum actions; No more actions will be "+
"added!";var AIK="ERROR: Received more actions than expected!";var AIL=", ";var AYM=
"ERROR: Cannot set action at position=";var AYN=". Current elements:";var AYO=", max elements:";
var AYP="17";var AYQ=[0,0,58,58];var AYR=[0,0,60,60];var AYS=[30,0,58,20];var AYT=[
7,6,25,24];var AYU=[30,60,130,160];var AYV=[0,0,28,20];var AYW=[4,3,40,24];var AYX=[
0,0,42,27];var AyT=[0,0,17,17];var AYY="Unknown direction of counting enum value: ";
var AYZ="Unknown id generation method enum value: ";var AyU="Invalid animal id generation method: ";
var AtH="Unhandled popup id";var Vj="0";var AtI=";";var AY0=[0,400,230,480];var AY1=[
5,120,235,200];var AY2=[0,640,230,760];var AIM=[0,0,300,200];var AY3=[20,40,220,
80];var AIN=[20,80,220,280];var AY4=[140,0,188,40];var AY5="ERROR: Row containing birth weight could not be loaded";
var AtJ="ID";var AY6=[40,40,198,70];var AY7="Extra info: ";var AIO=" -";var AY8=[
0,0,230,120];var AY9=[0,0,230,40];var AY_=[0,80,230,120];var AY$="\xB0Brix";var Adb=[
0,320,230,400];var AZa=[0,410,230,490];var AZb="ERROR: aNumberOfDays can not be < 0 ";
var AZc="{WEIGHTGAIN} ";var AZd="\xB1";var AIP="+";var AZe="{WEIGHTGAIN}";var AZf=
"{DAYS}";var AZg="ERROR: aString can not be null";var AZh=[166,70,240,114];var AZi=[
0,60,160,120];var AZj=[30,0,240,60];var AIQ=[1,6,29,54];var AZk=[30,60,240,120];
var AZl="Con";var AZm=[70,50,170,70];var AIR="Unhandled Device::NaisIdValidationResult: ";
var AIS="Unhandled PopupId";var AZn=[110,123,230,248];var AZo=[5,0,250,40];var AZp=[
102,0,186,40];var AZq=[153,0,240,40];var RJ="-";var AtK=[170,0,240,40];var AIT=[
220,0,320,30];var AIU=[200,20,300,50];var Ao3=[180,0,180,40];var Ao4=[170,0,170,
40];var AyV="Untreated state";var AZr="ERROR: Animal id scanned in an unexpected state : ";
var AIV="ERROR: Null animal id scanned.";var AZs=[40,40,235,100];var AZt=[120,100
,210,190];var AZu=[20,100,110,190];var AZv=[0,40,40,100];var AZw="\u278A";var AZx=
"Action untreated";var AZy="ERROR: No corresponding ";var AZz=" action found!";var
AZA="Unhandled action: ";var AZB=[0,186,240,216];var AZC=[0,220,232,280];var AZD=[
5,190,235,270];var AZE=[232,60];var AZF=[0,2];var AZG=[58,58];var AZH="A";var AZI=[
56,0,156,40];var Ao5=[156,0,240,40];var AIW=" 7 ";var AZJ=[40,0,156,40];var AIX=
"/-1/-2";var AIY=[72,0,144,40];var Adc="\n";var AIZ="(";var AZK=[72,0,156,40];var
AI0="%y/%m";var AZL=[70,0,240,40];var AyW=[70,0,120,40];var AZM=[160,0,245,40];var
AZN="- ";var AyX=" - ";var AZO="{parc}{clr3}";var AZP="{clr0}/^{clr2}";var AZQ="{clr0}/^{clr1}";
var AI1=[0,0,85,40];var Ao6="?";var AI2=[0,0,120,140];var AZR=[0,0,116,40];var AI3=[
15,0,100,40];var AI4=[110,0,200,40];var AlK=[0,0,34,34];var AZS=[129,0,157,40];var
Ao7=[0,0,25,25];var AZT="\u2611";var AI5="\u2610";var AI6=[5,0,72,40];var AZU=[150
,0,240,40];var AZV=[72,0,139,40];var AI7="Unvalid content class: ";var AZW=[0,320
,240,360];var AZX=[0,360,240,400];var AZY=[144,0,170,40];var AZZ=[187,0,213,40];
var AZ0=[207,10,233,50];var AZ1=[247,20,273,60];var AZ2=[140,0,150,100];var AZ3=[
165,0,175,100];var AZ4=[185,0,195,100];var AZ5=[205,0,215,100];var AZ6=[211,0,233
,40];var AZ7=[189,0,211,40];var AZ8=[167,0,189,40];var AZ9=[145,0,167,40];var AI8=[
5,0,240,40];var AaD=[10,0,10,40];var AZ_="= \u2211 ";var AyY=[125,0,240,40];var AZ$=[
130,0,170,40];var A0a="\xD8 ";var A0b=[100,10,116,36];var AI9=[117,10,133,36];var
A0c=[135,10,151,36];var AI_="Implement in derieved class";var AtL=[0,80,240,240];
var AtM=[0,120,232,160];var AtN=[0,160,232,200];var AtO=[0,200,232,240];var AyZ=[
0,240,232,280];var Ao8=[0,320,232,360];var A0d=[-61,360,232,400];var A0e=[0,400,
32,440];var A0f=[0,100];var A0g=[0,40,240,240];var A0h=[0,50000];var A0i=[0,500];
var A0j=[0,0,240,105];var A0k=[0,105,240,210];var A0l=[0,40,240,81];var A0m=[0,81
,240,122];var A0n=[0,122,240,163];var A0o=[0,163,240,205];var A0p=[0,205,240,240
];var A0q=[0,200];var AI$=[0,40,240,73];var Ay0=[0,0,30,40];var A0r=[0,40,30,80];
var Ay1=[60,40];var Ay2=[60,0];var A0s=[10,0,40,40];var A0t=[0,190,240,260];var A0u=[
0,130,240,190];var AJa=[40,40,200,130];var AJb=[90,230,170,253];var AtP=[80,190,
170,223];var A0v=[0,130,240,180];var A0w=[0,250,240,280];var A0x=[129,0,156,40];
var A0y=[72,0,100,40];var A0z=[100,0,129,40];var A0A=[78,8,103,33];var AJc=[0,0,
300,120];var A0B=[1,-1];var A0C=[20,40,240,120];var A0D=[20,0,240,40];var A0E=[0
,118,240,120];var A0F=[0,20,130,40];var A0G=[130,20,240,40];var A0H=[0,0,10,20];
var AJd="\u2191";var A0I=[230,0,240,20];var Ao9=[0,40,232,80];var A0J=[0,80,232,
160];var AJe=[0,160,230,240];var AtQ=" p. p.";var Ay3="Unknown animal type";var AtR=[
80,0,140,40];var A0K=[50,0,172,40];var A0L=[172,0,240,40];var A0M=[0,90,240,92];
var AJf="Unhandled menu item";var AJg=[0,0,50,30];var AlL=[0,0,30,30];var A0N="No AnimalActionTemperatureScreen found!";
var A0O="840003123456789";var A0P=[40,0,230,40];var A0Q=[50,10,230,30];var Ay4="No AnimalMultiInfoScreen found!";
var AtS=[0,0,25,40];var AJh="/^";var AJi="?/?";var A0R=[100,4,180,40];var A0S=[65
,0,99,40];var A0T=[165,0,200,40];var AJj=[0,0,60,40];var AJk="9999/^9999";var A0U=
"Invalid index: ";var Bsd="Unknown AnimalIdGenerationMethod: ";var Bse="Invalid gender: ";
var AtT="Invalid input state: ";var Bsf="Unhandled AnimalIdGenerationMethod";var
Bsg=[42,35,67,75];var Bsh=[5,35,39,75];var Bsi=[70,40,228,70];var Bsj="Invalid direction for setting focus";
var Aio="Invalid index";var Bsk="Unvalid direction";var Bsl=[0,0,42,30];var Bbm=[
22,0,42,30];var Bsm=[20,0,40,30];var Bsn=[0,0,158,30];var Bbn=[32,0,62,30];var Bbo=[
64,0,94,30];var Bbp=[96,0,126,30];var Bso=[128,0,158,30];var Bsp=" %% ";var Bsq=[
0,70,240,220];var Bsr=[0,237,240,307];var Bbq="\n44 %% done";var Bss=[0,0,166,30
];var AJl=[0,0,12,30];var Ay5=[14,0,26,30];var A0V=[28,0,40,30];var A0W=[42,0,54
,30];var A0X=[56,0,68,30];var A0Y=[70,0,82,30];var A0Z=[84,0,96,30];var A00=[98,
0,110,30];var Bbr=[112,0,124,30];var A01=[126,0,138,30];var Bst=[140,0,152,30];var
Bsu=[154,0,166,30];var Bbs=[20,0,46,30];var Bsv="\u2642";var Bsw="{fnt3}\u2642{fnt1}";
var Bsx="\u2640";var Bsy="{fnt3}\u2640{fnt1}";var Bsz="{parc}";var BsA=[30,30,210
,80];var BsB="Implement in derieved class!";var BsC=[60,4,226,34];var Bbt=[30,4,
58,34];var Bbu=[4,0,27,40];var BsD=[116,4,228,34];var BsE=[60,4,86,34];var BsF=[
88,4,114,34];var Ao_="Implement in derived class!";var Bbv="Implement in derived class.";
var BsG="Invalid nais id view: ";var BsH=[0,35,240,75];var BsI=[0,0,110,30];var BsJ=[
0,0,26,30];var BsK="100";var A02="\n\n";var BsL=[240,240];var BsM=[0,240];var BsN=
"Unknown rated attribute: ";var BsO=[120,80,240,280];var BsP=[0,80,120,280];var AJm=
" %% (";var Ay6=" \xB1 ";var Ay7=" (n = ";var A03=[0,80,232,120];var BsQ=[0,242,
232,282];var A04=[0,280,232,320];var BsR=[35,0,200,40];var BsS=[1,0,31,40];var BsT=[
32,40];var BsU=[32,0];var BsV=[3,0,83,40];var Bbw=[180,0,240,40];var BsW=[120,0,
180,40];var BsX=[65,0,125,40];var BsY=[0,0,120,200];var BsZ=[0,40,120,150];var Bbx=[
15,160,60,190];var Bby=[60,160,105,190];var Bs0=[0,65,240,135];var Bs1=[10,112,170
,192];var Bs2=[178,129,248,173];var Bs3=[0,40,240,110];var Bs4=[10,98,170,178];var
Bs5=[178,112,248,156];var Bs6=[85,190,160,265];var Bs7=[89,194,155,260];var Bs8=[
26,190,111,250];var Bs9=[125,181,225,211];var Bs_=[100,220,183,250];var Bs$="38.7";
var Bta=[180,220,225,250];var Btb="\xB0C";var Btc=[0,99,240,178];var Btd=[100,280
,140,320];var Bte=[0,26,240,105];var Bbz=[30,40];var BbA=[30,0];var Btf=[149,0,200
,40];var Btg=[145,40];var Bth=[145,0];var Bti=[38,0,88,40];var A05=[0,0,35,40];var
Btj=[0,0,50,40];var Btk=[40,0,200,40];var Btl=[95,0,145,40];var Btm=[65,5,223,35
];var A06=[0,0,15,40];var Btn=[72,0,140,40];var BbB="\n(";var Bto="%y/%m/%d";var
Btp="%y ";var Btq=" %m ";var Btr=" %d ";var Bts="20";var Btt=[225,0,240,40];var Btu=[
0,400,232,440];var Btv=[0,440,232,480];var Btw=[0,480,232,520];var Btx=[0,520,232
,560];var Bty=[0,560,232,600];var Btz=[0,598,232,638];var BtA=[5,0,215,40];var BtB=[
215,8,240,33];var BtC="Implement in dervied class.";var BtD="ERROR: Unhandled temperature unit: ";
var AJn="ERROR: Unhandled mass unit: ";var BtE=[-1,160,115,280];var BtF=[114,160
,230,280];var A07=[116,40,232,160];var Ay8="Unknown weight class index: ";var BtG=
"< 35";var BtH="35 - 40";var BtI="40 - 45";var BtJ="45 - 50";var BtK="\u2265 50";
var BtL="< 80";var BtM="80 - 90";var BtN="90 - 100";var BtO="100 - 110";var BtP=
"\u2265 110";var BbC="Unknown mass unit";var BtQ=[143,0,193,40];var BbD=[192,0,240
,40];var BtR=[44,28,44,28];var BtS="0 %%";var BtT=[-1,40,115,160];var BtU=[117,40
,233,160];var BtV=[1,160,117,280];var BtW=[114,158,230,278];var BtX=[1,280,117,400
];var BtY=[30,0,155,40];var BbE="\u2620";var A08=[380,150,380,190];var BbF=[105,
0,155,50];var A09=[190,1,240,41];var BtZ=[72,0,108,40];var Bt0=[108,0,180,40];var
Bt1=[60,0,94,40];var Bt2=[94,0,200,40];var Bt3="Scroll direction not supported.";
var Bt4=[44,0,207,40];var Bt5=[207,0,240,40];var Bt6="99";var Bt7="Unknown birth type";
var Bt8=[44,0,189,40];var Bt9=[5,0,44,40];var Bt_=[44,0,240,40];var Bt$=[240,0,240
,40];var Bua="\u25C9";var BbG="\u25CB";var Ay9=[0,40,240,120];var A0_=[0,120,240
,200];var Bub=[75,4,215,34];var Buc=[47,4,73,34];var BbH=[17,4,45,34];var Bud=[0
,0,138,30];var Bue=[47,4,215,34];var A0$="Unhandled MotherSelectionFilterMode: ";
var Buf="Read only!";var Bug="actions array too small to hold all actions";var Buh=[
120,40];var Bui=[120,0];var Buj=[5,0,115,40];var Buk=[0,0,205,40];var Bul=[59,4,
170,34];var Bum=[59,1,173,37];var Bun=[175,1,205,37];var Buo=[0,0,37,40];var Bup=[
115,98,205,188];var Buq=[0,40,235,100];var Bur=[2,200,240,280];var Bus=" 01234";
var But=[0,0];var Buu=[33,63];var Buv=[25,56];var Buw="Unknown transponder image type: ";
var AJo=[0,0,82,82];var Bux=[0,0,81,26];var Buy=[105,120,195,210];var Buz=[10,140
,100,230];var BbI="Unhandled EartagNrAssignmentMode: ";var BuA="Unhandled Gender";
var BuB=[10,35,35,75];var BuC=[44,40,202,70];var BuD=[204,35,232,75];var BuE="Unvalid FatoryResetScope";
var BuF=[144,0,192,40];var BuG=[144,0,240,40];var BuH=[195,0,245,50];var BuI=[120
,0,120,40];var BuJ=[140,0,240,30];var BuK=[30,0,232,40];var BuL=[60,0,160,40];var
BuM=[160,0,200,40];var BuN=[150,17,200,40];var BuO=[155,40];var BuP=[155,0];var BuQ=[
146,80,240,160];var BuR=[56,80,146,160];var BuS=[0,80,56,160];var BuT=[13,107,47
,141];var BuU=[74,109,104,139];var BuV=[50,100,130,150];var BuW=[55,112,145,140];
var BuX=[146,112,236,140];var BuY=[150,86,223,110];var BuZ="Menu item for animal table field not found";
var BbJ=[0,360,240,440];var Bu0=[0,440,240,520];var Bu1=[0,520,230,600];var Bu2=[
5,40,235,104];var Bu3=[120,108,226,218];var Bu4=[20,120,110,210];var Bu5=[5,223,
235,280];var Bu6=[0,0,64,30];var Bu7=[44,0,64,30];var Bu8=[185,5,225,35];var Bu9=[
170,5,234,35];var BbK=[0,80,240,200];var Bu_="Error!";var Bu$="Unhandled number of digits";
var Bva=[0,0,126,30];var Bvb=[22,5,149,35];var Bvc=[149,0,232,40];var BbL=[5,20];
var Bvd=[5,0];var Bve=[2,440,230,520];var Bvf="Unhandled AnimalIdAutoGenerationMethod: ";
var Bvg=[4,440,236,520];var Bvh="Unhandled TransponderAssignmentIdChangeMethod: ";
var Bvi="\n";var Bvj="%";var Bvk=[0,0,160,120];var Bvl=[2,2,157,117];var Bvm=[50
,70];var Bvn=[50,50];var Bvo="Unhandled Device::DataExportType: ";var Bvp=[0,0,168
,40];var Bvq=[168,0,240,40];var Bvr=[0,47,232,77];var Bvs=[65,0,101,40];var Bvt=[
135,0,175,40];var Bvu=[85,17,135,40];var Bvv=[125,17,175,40];var Bvw=[40,0];var BbM=[
0,40,230,280];var Bvx="ERROR: Exceeded limit of maximum animal table fields; No more animal "+
"table fields will be added!";var Bvy="ERROR: Received more animal table fields than expected!";
var Bvz=[0,80,240,130];var BvA="Unhandled Device::MassDeregistrationCriterion: ";
var BbN="Unhandled BackupError: ";var BvB="Unhandled PopupId: ";var BvC=[203,0,240
,40];var BvD=[168,0,203,40];var BvE=[35,0,152,40];var BvF=[0,0,84,40];var BvG=[84
,0,167,40];var BvH="Unhandled TransponderLinkageIdChangeMethod: ";
C.ANn={Device:null,A6$:null,GN:null,Init:function(aArg){},DriveCursorHitting:function(
Tx,BJ,Fl){if(this.K&&this.K.DriveCursorHitting)return this.K.DriveCursorHitting.
apply(this,arguments);else return A.Core.Root.DriveCursorHitting.apply(this,arguments
);},_Init:function(aArg){A.Core.Root._Init.call(this,aArg);C.GN._Init.call(this.
GN={I:this},0);this.__proto__=C.ANn;this.H(Cg);this.J(this.GN,0);this.Device=A._GetAutoObject(
A.Device.Device);this.A6$=A._GetAutoObject(A.Device.Helper);this.Init(aArg);var Kd=
this._variants();if(Kd){this.K={};Kd._Init.call(this,aArg);}},_Done:function(){if(
this.K)this.K._Done.call(this);this.__proto__=A.Core.Root;this.GN._Done();A.Core.
Root._Done.call(this);},_ReInit:function(){A.Core.Root._ReInit.call(this);this.GN.
_ReInit();if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;A.Core.Root.
_Mark.call(this,D);if((B=this.Device)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
A6$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.GN)._cycle!=D)B._Mark(B._cycle=
D);if(this.K)this.K._Mark(D);},_variants:function(){return A.aco.A6f._variants();
},K:null,_className:"Application::Application"};C.Ata=[240,320];C.AB={Background:
null,Eo:null,ADM:null,Aoy:0,Init:function(aArg){A.pe([this,this.A1J],this);A.pe([
this,this.Bf7],this);},L4:function(G){},A1J:function(s){this.L4(s);},CD:function(
G){},AJq:function(s){this.CD(s);},E7:function(G){},Ay_:function(s){this.E7(s);},
Du:function(E){if(this.ADM===E)return;this.ADM=E;A.pe([this,this.Bf7],this);},Bf7:
function(G){var B;if(!!this.ADM)this.Eo.Acp((C.BT.isPrototypeOf(B=A._NewObject(this.
ADM,0))?B:null));else this.Eo.Acp(null);},_Init:function(aArg){C.AbH._Init.call(
this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.Eo._Init.call(this.
Eo={I:this},0);this.__proto__=C.AB;this.Background.A1(0x3F);this.Background.H(Cg
);this.Background.L(A.jb.CW);this.Eo.H(BC);this.Eo.Aq(false);this.J(this.Background
,-1);this.J(this.Eo,0);this.Init(aArg);},_Done:function(){this.__proto__=C.AbH;this.
Background._Done();this.Eo._Done();C.AbH._Done.call(this);},_ReInit:function(){C.
AbH._ReInit.call(this);this.Background._ReInit();this.Eo._ReInit();},_Mark:function(
D){var B;C.AbH._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Screen"
};C.W9={Iq:null,ZG:function(E){var B;if(this.Iq===E)return;if(!!this.Iq)this.Arj(
this.Iq,null,null,null,[B=this.Iq,B.Ay_],null,false);this.Iq=E;if(!!this.Iq)this.
Ak9(this.Iq,null,null,null,null,null,null,[B=this.Iq,B.AJq],null,false);},AE8:function(
){return this.Iq;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=
C.W9;this.H([0,0,C.Ata[0],C.Ata[1]]);},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.Iq)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::ScreenContainer"
};C.OS={Vr:null,Q:null,Aob:null,ZT:null,N_:null,OQ:null,T2:null,T3:null,AGO:255,
Hh:function(G){var F;if(!!this.Q){this.A3f();var Adv=(F=this.Q,F[1].call(F[0]));
if(Adv>20)this.OQ.L(A.jb.E5);else this.OQ.L(A.jb.Gn);this.OQ.L((this.OQ.AR&0x00FFFFFF
)|(this.Amb(Adv,0,30)<<24));this.T2.L((this.T2.AR&0x00FFFFFF)|(this.Amb(Adv,31,60
)<<24));this.T3.L((this.T3.AR&0x00FFFFFF)|(this.Amb(Adv,61,100)<<24));}},A1H:function(
s){this.Hh(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,
this.A1H],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.A1H],E,0);if(!!E)A.pe([this,
this.A1H],this);},A4t:function(G){var F;if(!!this.Aob)this.ZT.Aq((F=this.Aob,F[1
].call(F[0])));else this.ZT.Aq(false);this.A$x(255);},A$q:function(E){if(A.aaZ(this.
Aob,E))return;if(!!this.Aob)A.z$([this,this.A4t],this.Aob,0);this.Aob=E;if(!!E)A.
zX([this,this.A4t],E,0);if(!!E)A.pe([this,this.A4t],this);},A$x:function(E){if(this.
AGO===E)return;this.AGO=E;if(!!this.Vr)this.Vr.L((this.Vr.AR&0x00FFFFFF)|((E&0xFF
)<<24));},Amb:function(A1N,Bdc,ByT){if(A1N<Bdc)return 0;else if((A1N>=Bdc)&&(A1N<
ByT))return this.AGO&0xFF;else return 255;},A3f:function(){var F;if(!!this.Q){if((
F=this.Q,F[1].call(F[0]))>60)this.Vr=this.T3;else if((F=this.Q,F[1].call(F[0]))>
30)this.Vr=this.T2;else this.Vr=this.OQ;}else this.Vr=null;},Bmy:function(){return this.
AGO;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);C.ZT._Init.call(this.ZT={
I:this},0);A.acg.Ap._Init.call(this.N_={I:this},0);A.acg.AL._Init.call(this.OQ={
I:this},0);A.acg.AL._Init.call(this.T2={I:this},0);A.acg.AL._Init.call(this.T3={
I:this},0);this.__proto__=C.OS;this.H(E_);this.ZT.Fu(2000);this.N_.H(E_);this.N_.
L(A.jb.Text);this.OQ.H(Ht);this.OQ.L(A.jb.E5);this.T2.H(I6);this.T2.L(A.jb.E5);this.
T3.H(IB);this.T3.L(A.jb.E5);this.J(this.N_,0);this.J(this.OQ,0);this.J(this.T2,0
);this.J(this.T3,0);this.ZT.Q=[this,this.Bmy,this.A$x];this.N_.Ax(A.aaL(A.ach.ANx
));},_Done:function(){this.__proto__=A.Core.P;this.ZT._Done();this.N_._Done();this.
OQ._Done();this.T2._Done();this.T3._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.ZT._ReInit();this.N_._ReInit();this.OQ._ReInit(
);this.T2._ReInit();this.T3._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.Vr)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aob)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ZT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N_)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.OQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T2
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T3)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::BatteryIndicator"};C.ZT={_Init:function(aArg){A.acl.Gp._Init.call(
this,aArg);this.__proto__=C.ZT;this.Alk=true;this.B5=0;this.Cy=255;},_className:
"Application::PulseAnimation"};C.Eo={GN:null,AQ:null,Background:null,OS:null,Bo:
null,Dp:null,Lh:0,AvV:0,AvW:0,ApD:0,LX:false,KU:false,QO:false,Aj:function(Ae){var
B;A.Core.P.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);
var GH=this.Bo.Bw;if(!Hg){this.ApD=A.jb.CW;this.Lh=A.jb.Text;}else if(GH){this.ApD=
this.AvV;this.Lh=this.AvW;}else if(Fz){this.ApD=this.AvV;this.Lh=this.AvW;}else{
this.ApD=A.jb.CW;this.Lh=A.jb.Text;}this.Background.L(this.ApD);if(!!this.GN){this.
GN.WZ(this.ApD);this.GN.Dh(this.Lh);}this.LX=Hg;this.KU=Fz;this.QO=GH;},QN:function(
G){this.An();A.pe(this.AQ,this);},Ajc:function(G){if(this.Dp.AcH)return;this.An(
);if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);},Acp:function(
E){if(this.GN===E)return;if(!!this.GN)this.HT(this.GN);this.GN=E;if(!!this.GN)this.
J(this.GN,0);this.Bb(E);this.An();},A__:function(E){if(this.AvV===E)return;this.
AvV=E;this.An();},A_$:function(E){if(this.AvW===E)return;this.AvW=E;this.An();},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={
I:this},0);C.OS._Init.call(this.OS={I:this},0);A.Core.Timer._Init.call(this.Bo={
I:this},0);A.Core.BH._Init.call(this.Dp={I:this},0);this.__proto__=C.Eo;var B;this.
H(BC);this.Background.A1(0x3F);this.Background.H(BC);this.Background.L(A.jb.CW);
this.OS.H(Po);this.Lh=A.jb.Text;this.Bo.Qe(0);this.Bo.W0(50);this.Dp.Filter=1;this.
AvV=A.jb.AW;this.AvW=A.jb.Bm;this.ApD=A.jb.Text;this.J(this.Background,0);this.J(
this.OS,0);this.OS.Au([B=A._GetAutoObject(A.Device.Device),B.AwF,B.Ay$]);this.OS.
A$q([B=A._GetAutoObject(A.Device.Device),B.AwI,B.Aza]);this.Bo.MT=[this,this.QN];
this.Dp.BI=[this,this.Ajc];},_Done:function(){this.__proto__=A.Core.P;this.Background.
_Done();this.OS._Done();this.Bo._Done();this.Dp._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.
OS._ReInit();this.Bo._ReInit();this.Dp._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.GN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.OS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bo)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::Header"};C.Yh={Ae8:null,UY:null,CD:function(G){if(this.K&&this.K.CD
)return this.K.CD.apply(this,arguments);else return C.AB.CD.apply(this,arguments
);},E7:function(G){if(this.K&&this.K.E7)return this.K.E7.apply(this,arguments);else
return C.AB.E7.apply(this,arguments);},_Init:function(aArg){C.AB._Init.call(this
,aArg);A.acg.Ap._Init.call(this.Ae8={I:this},0);A.acg.Text._Init.call(this.UY={I:
this},0);this.__proto__=C.Yh;this.Ae8.H(Qr);this.UY.H(Qs);this.UY.R(A.jV);this.UY.
L(A.jb.Text);this.UY.Y(false);this.J(this.Ae8,0);this.J(this.UY,0);this.Ae8.Ax(null
);this.UY.S(A.aaL(A.fl.EN));var Kd=this._variants();if(Kd){this.K={};Kd._Init.call(
this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=
C.AB;this.Ae8._Done();this.UY._Done();C.AB._Done.call(this);},_ReInit:function(){
C.AB._ReInit.call(this);this.Ae8._ReInit();this.UY._ReInit();this.UY.S(A.aaL(A.fl.
EN));if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.Ae8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UY)._cycle!=D)B.
_Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:function(){return A.acq.
Yh._variants();},K:null,_className:"Application::BootScreen"};C.AVO={AA$:function(
G){A._GetAutoObject(C.A7).Acw(2);},_Init:function(aArg){C.AB._Init.call(this,aArg
);this.__proto__=C.AVO;this.Background.L(0xFF000000);this.Eo.Y(false);},_className:
"Application::SleepScreen"};C.Av8={DZ:null,Z:null,Yt:null,Yu:null,V4:null,Yk:null
,V5:null,Yi:null,Yn:null,T8:null,Ym:null,Yv:null,Ay:null,CS:function(){this.DL(this
);},Init:function(aArg){var B;A.zX([this,this.DL],[B=A._GetAutoObject(A.Device.Device
),B.Asd,B.AtU],0);A._GetAutoObject(A.Device.Helper).Alb();this.Bb(this.V4);this.
N.Cu(A.aaL(A.ach.AEg));A.pe([this,this.DL],this);},Bb:function(E){var B;var A36=
this.AW;C.AB.Bb.call(this,E);if((this.AW!==A36)&&(!!this.AW&&((this.AW.U&0x400)===
0x400))){var AKG=A._NewObject(A.acl.AGL,0);AKG.Fu(250);AKG.HS(1);AKG.W2(6);this.
Z.HM(this.AW,true,AKG,null);}},CD:function(G){this.A5A(this);A._GetAutoObject(A.
Device.Device).Am.Bk(null);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(
A.Device.Helper).Alb();A._GetAutoObject(A.Device.Helper).As5();},Fo:function(G){
var B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.
Ay.MR(-this.Z.Bs[1]);},Io:function(G){var CA=(C.Fs.isPrototypeOf(G)?G:null);if(!
CA)return;if(CA===this.V4)A._GetAutoObject(C.A7).Cc(35);else if(CA===this.Yk)A._GetAutoObject(
C.A7).Cc(34);else if(CA===this.Yn)A._GetAutoObject(C.A7).Cc(69);else if(CA===this.
V5)A._GetAutoObject(C.A7).Cc(8);else if(CA===this.Yi)A._GetAutoObject(C.A7).Cc(50
);else if(CA===this.T8)A._GetAutoObject(C.A7).Cc(25);else if(CA===this.Yt)A._GetAutoObject(
C.A7).Cc(77);else if(CA===this.Yu)A._GetAutoObject(C.A7).Cc(70);else if(CA===this.
Yv)A._GetAutoObject(C.A7).Cc(6);else if(CA===this.Ym)A._GetAutoObject(C.A7).Cc(63
);},BCa:function(G){A._GetAutoObject(A.Device.Device).Afk(!A._GetAutoObject(A.Device.
Device).Ani);},DL:function(G){if(A._GetAutoObject(A.Device.Device).Ani)this.N.HA((
A.aaR(A.acf.A8B)+CK)+A.aaR(A.acf.Off).toLowerCase());else this.N.HA((A.aaR(A.acf.
A8B)+CK)+A.aaR(A.acf.A9g).toLowerCase());},AdP:function(G){A._GetAutoObject(A.Device.
Device).Dr(1);},A5A:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).MK());this.V5.ZP(A._GetAutoObject(A.Device.Device).Am.B8().toFixed(
));},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={
I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.Fs._Init.call(this.Yt={I:this
},0);C.Fs._Init.call(this.Yu={I:this},0);C.Fs._Init.call(this.V4={I:this},0);C.Fs.
_Init.call(this.Yk={I:this},0);C.Rd._Init.call(this.V5={I:this},0);C.Fs._Init.call(
this.Yi={I:this},0);C.Fs._Init.call(this.Yn={I:this},0);C.Fs._Init.call(this.T8={
I:this},0);C.Fs._Init.call(this.Ym={I:this},0);C.Fs._Init.call(this.Yv={I:this},
0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.Av8;this.Background.L(A.
jb.CW);this.N.Aq(false);this.N.Y(true);this.Du(C.ArE);this.DZ.A1(0x3F);this.DZ.H(
Fi);this.DZ.L(A.jb.CM);this.Z.H(LL);this.Z.J6(9);this.Yt.H(Qt);this.Yt.Af(true);
this.Yt.T(A.aaR(A.acf.Gu));this.Yu.H(Kc);this.Yu.Af(true);this.Yu.T(A.aaR(A.acf.
A8Z));this.V4.H(Ot);this.V4.Af(true);this.V4.T(A.aaR(A.acf.VQ));this.Yk.H(Qu);this.
Yk.Af(true);this.Yk.T(A.aaR(A.acf.TT));this.V5.H(M1);this.V5.Af(true);this.V5.T(
A.aaR(A.acf.AQo));this.Yi.H(RE);this.Yi.Af(true);this.Yi.T(A.aaR(A.acf.Animal));
this.Yn.H(Kc);this.Yn.Af(true);this.Yn.T(A.aaR(A.acf.A8E));this.T8.H(Vc);this.T8.
Aq(true);this.T8.Af(true);this.T8.Y(true);this.T8.T(A.aaR(A.acf.A7o));this.Ym.H(
Aan);this.Ym.Af(true);this.Ym.T(A.aaR(A.acf.Device));this.Yv.H(Xq);this.Yv.Af(true
);this.Yv.T(A.aaR(A.acf.Settings));this.Ay.H(IC);this.J(this.DZ,0);this.J(this.Z
,0);this.J(this.Yt,0);this.J(this.Yu,0);this.J(this.V4,0);this.J(this.Yk,0);this.
J(this.V5,0);this.J(this.Yi,0);this.J(this.Yn,0);this.J(this.T8,0);this.J(this.Ym
,0);this.J(this.Yv,0);this.J(this.Ay,0);this.N.CF=[this,this.BCa];this.N.Cf=[this
,this.AdP];this.Z.Eq=[this,this.Fo];this.Yt.AQ=[this,this.Io];this.Yt.DD(A.aaL(A.
ach.AEj));this.Yu.AQ=[this,this.Io];this.Yu.DD(A.aaL(A.ach.AEm));this.V4.AQ=[this
,this.Io];this.V4.DD(A.aaL(A.ach.AQt));this.Yk.AQ=[this,this.Io];this.Yk.DD(A.aaL(
A.ach.AQG));this.V5.AQ=[this,this.Io];this.V5.DD(A.aaL(A.ach.AQ5));this.Yi.AQ=[this
,this.Io];this.Yi.DD(A.aaL(A.ach.AQx));this.Yn.AQ=[this,this.Io];this.Yn.DD(A.aaL(
A.ach.ARd));this.T8.AQ=[this,this.Io];this.T8.DD(A.aaL(A.ach.AQU));this.Ym.AQ=[this
,this.Io];this.Ym.DD(A.aaL(A.ach.AQR));this.Yv.AQ=[this,this.Io];this.Yv.DD(A.aaL(
A.ach.ARx));this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done(
);this.Z._Done();this.Yt._Done();this.Yu._Done();this.V4._Done();this.Yk._Done();
this.V5._Done();this.Yi._Done();this.Yn._Done();this.T8._Done();this.Ym._Done();
this.Yv._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.DZ._ReInit();this.Z._ReInit();this.Yt._ReInit();this.Yu.
_ReInit();this.V4._ReInit();this.Yk._ReInit();this.V5._ReInit();this.Yi._ReInit(
);this.Yn._ReInit();this.T8._ReInit();this.Ym._ReInit();this.Yv._ReInit();this.Ay.
_ReInit();this.Yt.T(A.aaR(A.acf.Gu));this.Yu.T(A.aaR(A.acf.A8Z));this.V4.T(A.aaR(
A.acf.VQ));this.Yk.T(A.aaR(A.acf.TT));this.V5.T(A.aaR(A.acf.AQo));this.Yi.T(A.aaR(
A.acf.Animal));this.Yn.T(A.aaR(A.acf.A8E));this.T8.T(A.aaR(A.acf.A7o));this.Ym.T(
A.aaR(A.acf.Device));this.Yv.T(A.aaR(A.acf.Settings));this.CS();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yt)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Yu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V4)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V5)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Yi)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yn
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T8)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ym)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yv)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HomeScreen"
};C.Rs={Number:null,Jr:null,I5:null,T0:null,Atq:0,Init:function(aArg){var B;A.zX([
this,this.BcQ],[B=A._GetAutoObject(A.Device.Device),B.ATy,B.A1n],0);A.pe([this,this.
BcQ],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.Aoz();},CD:function(G){A.
_GetAutoObject(A.Device.Device).Ah6();},E7:function(G){A._GetAutoObject(A.Device.
Device).Aop();},Amw:function(G){var F;this.An();this.T0.Aq(A._GetAutoObject(A.Device.
Device).ScanState===1);if(A._GetAutoObject(A.Device.Device).ScanState===2)A._GetAutoObject(
A.Device.Helper).AeH.Aq(true);if(!this.T0.Bw)(F=this.T0.Q,F[2].call(F[0],this.T0.
B5));},BcQ:function(s){this.Amw(s);},Aoz:function(){switch(A._GetAutoObject(A.Device.
Device).ScanState){case 4:this.Background.L(A.jb.Gn);break;case 3:this.Background.
L(A.jb.Ie);break;default:this.Background.L(A.jb.CM);}},Ak2:function(E){if(this.Atq===
E)return;this.Atq=E;this.Jr.Ak2(E);},_Init:function(aArg){C.AB._Init.call(this,aArg
);A.acg.Text._Init.call(this.Number={I:this},0);C.Jr._Init.call(this.Jr={I:this}
,0);A.acg.Ap._Init.call(this.I5={I:this},0);A.acl.Gp._Init.call(this.T0={I:this}
,0);this.__proto__=C.Rs;var B;this.Background.L(A.jb.CM);this.N.Y(false);this.Number.
H(Vd);this.Number.LC(true);this.Number.L(A.jb.Text);this.Jr.H(Aao);this.Jr.Ak2(0
);this.I5.H(Ve);this.I5.L(A.jb.AW);this.I5.ZI(true);this.T0.Fu(1750);this.T0.UM(
750);this.T0.AkY(0);this.T0.Aq(true);this.T0.B5=3;this.J(this.Number,0);this.J(this.
Jr,0);this.J(this.I5,0);this.Number.S(A.aaL(A.fl.Ag));this.I5.Ax(A.aaL(A.ach.AEl
));this.T0.Q=[B=this.I5,B.ATk,B.Cx];this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Number._Done();this.Jr._Done();this.I5._Done();this.T0._Done();C.AB._Done.
call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Number._ReInit();this.
Jr._ReInit();this.I5._ReInit();this.T0._ReInit();this.Number.S(A.aaL(A.fl.Ag));}
,_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Number)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Jr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I5)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.T0)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::ScanScreen"};C.Fs={C$:null,AD9:null,AQ:null,Bo:null,Dp:null,Background:
null,MJ:null,OX:null,Rj:null,G$:null,A6H:true,LX:false,KU:false,QO:false,Init:function(
aArg){},Bl:function(aSize){var B;C.Hk.Bl.call(this,aSize);this.MJ.H([0,0,(B=this.
M)[2]-B[0],B[3]-B[1]]);this.Rj.H([0,0+20,(B=this.M)[2]-B[0],(B=this.M)[3]-B[1]]);
this.OX.H(this.Rj.M);this.G$.H([].concat(0,this.G$.M.slice(1,4)));this.G$.H(A.abN(
this.G$.M,aSize[0]));this.G$.H(A.abP(this.G$.M,0));this.G$.H([].concat(this.G$.M.
slice(0,3),47));},Aj:function(Ae){var B;C.Hk.Aj.call(this,Ae);var Hg=((Ae&0x10)===
0x10);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;if(!Hg){this.Rj.L(A.jb.Anu);this.
G$.L(A.jb.CM);this.OX.Y(true);this.OX.L(A.jb.ARP);this.MJ.Y(false);}else if(GH){
this.Rj.L(A.jb.Bm);this.G$.L(A.jb.Bm);this.OX.Y(false);this.MJ.Y(true);}else if(
Fz){this.Rj.L(A.jb.Bm);this.G$.L(A.jb.Bm);this.OX.Y(false);this.MJ.Y(true);}else{
this.Rj.L(A.jb.Text);this.G$.L(A.jb.Text);this.OX.Y(true);this.OX.L(A.jb.CW);this.
MJ.Y(false);}this.LX=Hg;this.KU=Fz;this.QO=GH;},QN:function(G){this.An();A.pe(this.
AQ,this);},Ajc:function(G){if(this.Dp.AcH)return;this.An();if(this.Bo.Bw){A.pe(this.
AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);},T:function(E){if(this.DM===E)return;
this.DM=E;this.G$.R(E);},DD:function(E){if(this.C$===E)return;this.C$=E;this.Rj.
Ax(E);this.OX.Ax(E);},Aco:function(E){if(this.A6H===E)return;this.A6H=E;this.G$.
Y(E);},Acr:function(E){if(this.AD9===E)return;this.AD9=E;this.MJ.Ax(E);this.MJ.H(
A.abK(this.MJ.M,E.FrameSize));},_Init:function(aArg){C.Hk._Init.call(this,aArg);
A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.BH._Init.call(this.Dp={I:this
},0);A.acg.AL._Init.call(this.Background={I:this},0);A.acg.Ap._Init.call(this.MJ={
I:this},0);A.acg.Ap._Init.call(this.OX={I:this},0);A.acg.Ap._Init.call(this.Rj={
I:this},0);C.CG._Init.call(this.G$={I:this},0);this.__proto__=C.Fs;this.H(Aap);this.
Bo.Qe(0);this.Bo.W0(50);this.Dp.Filter=1;this.Background.H(Xr);this.Background.Y(
false);this.MJ.A1(0x14);this.MJ.L(A.jb.AW);this.MJ.Cx(0);this.OX.L(A.jb.CW);this.
OX.Cx(1);this.G$.H(Aaq);this.J(this.Background,0);this.J(this.MJ,0);this.J(this.
OX,0);this.J(this.Rj,0);this.J(this.G$,0);this.Bo.MT=[this,this.QN];this.Dp.BI=[
this,this.Ajc];this.MJ.Ax(A.aaL(A.ach.Ob));this.OX.Ax(A.aaL(A.ach.Awh));this.Rj.
Ax(A.aaL(A.ach.Awh));this.G$.S(A.aaL(A.fl.Ag));this.G$.AZ(A.aaL(A.fl.Ak));this.G$.
Co(A.aaL(A.fl.Bi));this.AD9=A.aaL(A.ach.Ob);this.Init(aArg);},_Done:function(){this.
__proto__=C.Hk;this.Bo._Done();this.Dp._Done();this.Background._Done();this.MJ._Done(
);this.OX._Done();this.Rj._Done();this.G$._Done();C.Hk._Done.call(this);},_ReInit:
function(){C.Hk._ReInit.call(this);this.Bo._ReInit();this.Dp._ReInit();this.Background.
_ReInit();this.MJ._ReInit();this.OX._ReInit();this.Rj._ReInit();this.G$._ReInit(
);this.G$.S(A.aaL(A.fl.Ag));this.G$.AZ(A.aaL(A.fl.Ak));this.G$.Co(A.aaL(A.fl.Bi)
);},_Mark:function(D){var B;C.Hk._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.AD9)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.MJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
OX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Rj)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.G$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemTopLevel"
};C.Ay={AxU:null,Background:null,Ph:null,AsX:0,Alt:10,Aj1:100,AR:0,Apv:true,Bl:function(
aSize){A.Core.P.Bl.call(this,aSize);this.Background.H([0,0,aSize[0],aSize[1]]);this.
Ph.H([].concat(2,this.Ph.M.slice(1,4)));this.Ph.H(A.abN(this.Ph.M,aSize[0]));},Aj:
function(Ae){var B;A.Core.P.Aj.call(this,Ae);var XT=this.Alt<this.Aj1;var AKd=(B=
this.M)[3]-B[1];var A3S=10;var Au2=AKd;var A5w=0;if(10>AKd)A3S=AKd;if(this.Alt<this.
Aj1)Au2=((Au2*this.Alt)/this.Aj1)|0;if(Au2<A3S)Au2=A3S;if(this.Alt<this.Aj1)A5w=((
this.Bmw()*(AKd-Au2))/(this.Aj1-this.Alt))|0;this.Ph.H(A.abP(this.Ph.M,A5w));this.
Ph.H([].concat(this.Ph.M.slice(0,3),A5w+Au2));this.Ph.Y(XT);this.Background.Y(XT
);if(!!this.AxU&&(this.Apv!==XT))A.pe(this.AxU,this);this.Apv=XT;},Bmw:function(
){var E=this.AsX;var HH=this.Aj1-this.Alt;if((HH>0)&&(E>HH))E=HH;if(HH<=0)E=0;return E;
},MR:function(E){if(E<0)E=0;if(this.AsX===E)return;this.AsX=E;this.An();},MS:function(
E){if(E<0)E=0;if(this.Alt===E)return;this.Alt=E;this.An();},MP:function(E){if(E<
0)E=0;if(this.Aj1===E)return;this.Aj1=E;this.An();},L:function(E){if(this.AR===E
)return;this.AR=E;this.Ph.L(E);},BoD:function(E){if(A.aa0(this.AxU,E))return;this.
AxU=E;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(
this.Background={I:this},0);A.acg.AL._Init.call(this.Ph={I:this},0);this.__proto__=
C.Ay;this.H(Aar);this.Aq(false);this.AR=A.jb.AW;this.Background.A1(0x0);this.Background.
H(Vf);this.Background.L(A.jb.CW);this.Ph.A1(0x0);this.Ph.H(Vf);this.Ph.L(A.jb.AW
);this.J(this.Background,0);this.J(this.Ph,0);},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Ph._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.Ph._ReInit(
);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AxU)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ph)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::VertScrollbar"
};C.Ch={Hl:null,Z:null,Ay:null,Ap:null,A76:A.jV,Init:function(aArg){A.pe([this,this.
ABI],this);},DG:function(G){var B;C.AB.DG.call(this,G);this.An();if(!!this.AW&&((
this.AW.U&0x400)===0x400))this.Z.HM(this.AW,true,null,null);this.ABI(this);},Amt:
function(G){if(!!this.N.CF)A.pe(this.N.CF,this);},Aqn:function(G){if(!!this.N.Ce
)A.pe(this.N.Ce,this);},AA$:function(G){if(!!this.N.Cf)A.pe(this.N.Cf,this);},Fo:
function(G){var B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[
3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);A.pe([this,this.BCy],this);},ABI:function(G){
var B;var G2=(C.Cn.isPrototypeOf(B=this.AW)?B:null);this.N.HA(A.jV);this.N.C5(A.
aaL(A.ach.YQ));this.N.CF=[this,this.Ey];if(!!G2&&!!G2.AmS){this.N.E8(A.jV);this.
N.JJ.C1(255);this.N.Ass(G2.Aru);this.N.Cu(G2.Awe);this.N.Cf=G2.AmS;}else{this.N.
E8(A.jV);this.N.Cu(null);this.N.Cf=null;}if(!!G2&&!!G2.AgT){this.N.CT(G2.Ayn);this.
N.GZ.C1(G2.AxV);this.N.An1(G2.Ank);this.N.C6(G2.ArM);this.N.Ce=G2.AgT;}else{this.
N.CT(A.jV);this.N.C6(null);this.N.Ce=null;}},Jl:function(E){if(this.A76===E)return;
this.A76=E;this.Hl.R(E);},Ey:function(G){A._GetAutoObject(C.A7).FD();},BCy:function(
G){var B;var BBt=this.Ay.Background.Ft();var Be9=(BBt?this.M[2]-((B=this.Ay.M)[2
]-B[0]):this.M[2]);var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var AjC=X;
X=X.Ai;if(((AjC.U&0x400)===0x400)){if(!!(A.Core.AkD.isPrototypeOf(AjC)?AjC:null)
){var Bfd=(A.Core.AkD.isPrototypeOf(AjC)?AjC:null);Bfd.DE([Be9,Bfd.EG[1]]);}else
if(!!(A.Core.Ew.isPrototypeOf(AjC)?AjC:null)){var Bg9=(A.Core.Ew.isPrototypeOf(AjC
)?AjC:null);Bg9.H(A.abN(Bg9.M,Be9));}}}},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.CG._Init.call(this.Hl={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0
);C.Ay._Init.call(this.Ay={I:this},0);A.acg.Ap._Init.call(this.Ap={I:this},0);this.
__proto__=C.Ch;this.N.Y(true);this.Hl.H(Xs);this.Hl.Aq(false);this.Hl.R(A.aaR(A.
acf.Settings));this.Hl.L(A.jb.Text);this.Z.H(Fi);this.Z.J6(1);this.Ay.H(IC);this.
Ap.H(Pp);this.Ap.L(A.jb.Text);this.J(this.Hl,0);this.J(this.Z,0);this.J(this.Ay,
0);this.J(this.Ap,0);this.Hl.S(A.aaL(A.fl.Ky));this.Hl.AZ(A.aaL(A.fl.HN));this.Z.
Eq=[this,this.Fo];this.Ap.Ax(A.aaL(A.ach.ADQ));this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Hl._Done();this.Z._Done();this.Ay._Done();this.Ap._Done(
);C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Hl._ReInit(
);this.Z._ReInit();this.Ay._ReInit();this.Ap._ReInit();this.Hl.R(A.aaR(A.acf.Settings
));this.Hl.S(A.aaL(A.fl.Ky));this.Hl.AZ(A.aaL(A.fl.HN));},_Mark:function(D){var B;
C.AB._Mark.call(this,D);if((B=this.Hl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsScreen"
};C.ArE={Timer:null,Text:null,Init:function(aArg){var B;A.zX([this,this.Bh5],[B=
A._GetAutoObject(A.Device.Helper),B.Vk,B.Vn],0);},Dh:function(E){C.BT.Dh.call(this
,E);this.Text.L(E);},Bh5:function(G){this.Text.R(A._GetAutoObject(A.acj.K0).Bj8(
A._GetAutoObject(A.Device.Helper).Dq()));},_Init:function(aArg){C.BT._Init.call(
this,aArg);A.Core.Timer._Init.call(this.Timer={I:this},0);A.acg.Text._Init.call(
this.Text={I:this},0);this.__proto__=C.ArE;this.Timer.W0(1);this.Timer.Aq(true);
this.Text.H(Aas);this.Text.R(A.jV);this.J(this.Text,0);this.Timer.MT=[this,this.
Bh5];this.Text.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.BT;this.Timer._Done();this.Text._Done();C.BT._Done.call(this);},_ReInit:function(
){C.BT._ReInit.call(this);this.Timer._ReInit();this.Text._ReInit();this.Text.S(A.
aaL(A.fl.Ag));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.Timer
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderTime"};C.BT={K6:0xFFFFFFFF,L7:0,Dh:function(E){if(
this.K6===E)return;this.K6=E;},WZ:function(E){if(this.L7===E)return;this.L7=E;},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=C.BT;this.H(Ou
);},_className:"Application::HeaderContent"};C.N={We:null,Wf:null,Wg:null,Aho:null
,Ahp:null,Ahq:null,CF:null,Cf:null,Ce:null,Background:null,N3:null,Jp:null,JJ:null
,GZ:null,PY:null,IY:null,Lo:null,Uk:null,Ul:null,Aor:A.jV,Aos:A.jV,Aot:A.jV,ArN:
0,ArO:0,ArP:0,AhI:0,ZV:false,W6:false,As3:false,Atg:false,Atf:false,Init:function(
aArg){},Aj:function(Ae){if(!!this.We)this.Jp.S(this.We);if(!!this.Wf)this.JJ.S(this.
Wf);if(!!this.Wg)this.GZ.S(this.Wg);switch(this.AhI){case 0:{this.N3.Y(false);this.
Jp.L(A.jb.Bm);this.JJ.L(A.jb.Bm);this.GZ.L(A.jb.Bm);this.PY.L(A.jb.Bm);this.IY.L(
A.jb.Bm);this.Lo.L(A.jb.Bm);}break;case 1:{if(!this.Aho)this.N3.H(A.aaT(this.Jp.
ATc(),RF));else this.N3.H(this.PY.De());this.N3.Y(true);this.Jp.L(A.jb.Text);this.
JJ.L(A.jb.Bm);this.GZ.L(A.jb.Bm);this.PY.L(A.jb.Text);this.IY.L(A.jb.Bm);this.Lo.
L(A.jb.Bm);}break;case 3:{if(!this.Ahq)this.N3.H(A.aaT(this.GZ.ATc(),RF));else this.
N3.H(this.Lo.De());this.N3.Y(true);this.Jp.L(A.jb.Bm);this.JJ.L(A.jb.Bm);this.GZ.
L(A.jb.Text);this.PY.L(A.jb.Bm);this.IY.L(A.jb.Bm);this.Lo.L(A.jb.Text);}break;case
2:{if(!this.Ahp)this.N3.H(A.aaT(this.JJ.ATc(),RF));else this.N3.H(this.IY.De());
this.N3.Y(true);this.Jp.L(A.jb.Bm);this.JJ.L(A.jb.Text);this.GZ.L(A.jb.Bm);this.
PY.L(A.jb.Bm);this.IY.L(A.jb.Text);this.Lo.L(A.jb.Bm);}break;default:{this.N3.Y(
false);A.ab5("%s",Xt);}}if(!!this.PY.Al){this.PY.Y(true);this.Jp.Y(false);}else{
this.PY.Y(false);this.Jp.Y(true);}if(this.Aos.length<=0){this.IY.Y(true);this.JJ.
Y(false);}else{this.IY.Y(false);this.JJ.Y(true);}if(!!this.Lo.Al){this.Lo.Y(true
);this.GZ.Y(false);}else{this.Lo.Y(false);this.GZ.Y(true);}},HA:function(E){if(this.
Aor===E)return;this.Aor=E;this.Jp.R(E);this.An();},E8:function(E){if(this.Aos===
E)return;this.Aos=E;this.JJ.R(E);this.An();},CT:function(E){if(this.Aot===E)return;
this.Aot=E;this.GZ.R(E);this.An();},AFU:function(E){if(this.AhI===E)return;this.
AhI=E;this.An();},AFL:function(E){if(this.We===E)return;this.We=E;this.Jp.S(E);this.
An();},Ass:function(E){if(this.Wf===E)return;this.Wf=E;this.JJ.S(E);this.An();},
An1:function(E){if(this.Wg===E)return;this.Wg=E;this.GZ.S(E);this.An();},A4I:function(
G){this.An();},C5:function(E){if(this.Aho===E)return;this.Aho=E;this.PY.Ax(E);this.
An();},Cu:function(E){if(this.Ahp===E)return;this.Ahp=E;this.IY.Ax(E);this.An();
},C6:function(E){if(this.Ahq===E)return;this.Ahq=E;this.Lo.Ax(E);this.An();},O8:
function(E){if(this.Atf===E)return;this.Atf=E;this.Uk.Y(E);if(E)this.Jp.H([].concat(
this.Uk.M[2],this.Jp.M.slice(1,4)));else this.Jp.H([].concat(0,this.Jp.M.slice(1
,4)));this.An();},O9:function(E){if(this.Atg===E)return;this.Atg=E;this.Ul.Y(E);
if(E)this.GZ.H(A.abN(this.GZ.M,this.Ul.M[0]));else this.GZ.H(A.abN(this.GZ.M,this.
M[2]));this.An();},Bn2:function(E){if(this.ArN===E)return;this.ArN=E;this.PY.Cx(
E);this.An();},AT2:function(E){if(this.ArO===E)return;this.ArO=E;this.IY.Cx(E);this.
An();},A$d:function(E){if(this.ArP===E)return;this.ArP=E;this.Lo.Cx(E);this.An();
},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={
I:this},0);A.acg.AL._Init.call(this.N3={I:this},0);C.CG._Init.call(this.Jp={I:this
},0);C.CG._Init.call(this.JJ={I:this},0);C.CG._Init.call(this.GZ={I:this},0);A.acg.
Ap._Init.call(this.PY={I:this},0);A.acg.Ap._Init.call(this.IY={I:this},0);A.acg.
Ap._Init.call(this.Lo={I:this},0);A.acg.Ap._Init.call(this.Uk={I:this},0);A.acg.
Ap._Init.call(this.Ul={I:this},0);this.__proto__=C.N;this.H(BC);this.Background.
A1(0x3F);this.Background.H(BC);this.Background.L(A.jb.Aeu);this.N3.H(Xu);this.N3.
L(A.jb.CW);this.N3.Y(false);this.Jp.A1(0x14);this.Jp.H(Vg);this.Jp.A6(0x12);this.
JJ.A1(0x14);this.JJ.H(Xv);this.JJ.A6(0x12);this.GZ.H(Aat);this.PY.H(Xw);this.IY.
H(Xx);this.Lo.H(Ts);this.Lo.Y(false);this.Uk.H(RG);this.Uk.Y(false);this.Ul.H(Tt
);this.Ul.Y(false);this.J(this.Background,0);this.J(this.N3,0);this.J(this.Jp,0);
this.J(this.JJ,0);this.J(this.GZ,0);this.J(this.PY,0);this.J(this.IY,0);this.J(this.
Lo,0);this.J(this.Uk,0);this.J(this.Ul,0);this.Jp.S(A.aaL(A.fl.Ak));this.Jp.AZ(A.
aaL(A.fl.Bi));this.Jp.Rn([this,this.A4I]);this.JJ.S(A.aaL(A.fl.Ak));this.JJ.AZ(A.
aaL(A.fl.Bi));this.JJ.Rn([this,this.A4I]);this.GZ.S(A.aaL(A.fl.Ak));this.GZ.AZ(A.
aaL(A.fl.Bi));this.GZ.Rn([this,this.A4I]);this.We=A.aaL(A.fl.Ak);this.Wf=A.aaL(A.
fl.Ak);this.Wg=A.aaL(A.fl.Ak);this.PY.Ax(null);this.IY.Ax(null);this.Lo.Ax(null);
this.Uk.Ax(A.aaL(A.ach.ANq));this.Ul.Ax(A.aaL(A.ach.AjQ));this.Init(aArg);},_Done:
function(){this.__proto__=A.Core.P;this.Background._Done();this.N3._Done();this.
Jp._Done();this.JJ._Done();this.GZ._Done();this.PY._Done();this.IY._Done();this.
Lo._Done();this.Uk._Done();this.Ul._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Background._ReInit();this.N3._ReInit();this.Jp.
_ReInit();this.JJ._ReInit();this.GZ._ReInit();this.PY._ReInit();this.IY._ReInit(
);this.Lo._ReInit();this.Uk._ReInit();this.Ul._ReInit();this.Jp.S(A.aaL(A.fl.Ak)
);this.Jp.AZ(A.aaL(A.fl.Bi));this.JJ.S(A.aaL(A.fl.Ak));this.JJ.AZ(A.aaL(A.fl.Bi)
);this.GZ.S(A.aaL(A.fl.Ak));this.GZ.AZ(A.aaL(A.fl.Bi));this.AFL(A.aaL(A.fl.Ak));
this.Ass(A.aaL(A.fl.Ak));this.An1(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.We)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Wf)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wg)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Aho)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahp)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ahq)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.CF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cf)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ce)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N3)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Jp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JJ).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.GZ)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.PY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IY)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Lo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Uk)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ul)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Footer"
};C.ADU={Init:function(aArg){var B;A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.
Helper),B.Asf,B.Ak1],0);A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.Helper)
,B.A_a,B.AGg],0);A.pe([this,this.NK],this);},DY:function(G){if(!!A._GetAutoObject(
A.Device.Helper).Ah2)this.Acq(A._GetAutoObject(A.Device.Helper).Ah2.APy());else this.
Acq(-1);if(!!A._GetAutoObject(A.Device.Helper).W8)this.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).Aox(A._GetAutoObject(A.Device.Helper).W8.Id));else this.OnSetAnimalId(-
1);},_Init:function(aArg){C.Anq._Init.call(this,aArg);this.__proto__=C.ADU;this.
Init(aArg);},_className:"Application::HeaderScannedIds"};C.AHs={EA:null,Em:null,
Ga:null,Yf:null,T1:null,IR:null,IS:null,Init:function(aArg){},W5:function(G){var
B;C.DS.W5.call(this,G);var ALt=this.AzS(A._GetAutoObject(A.Device.Helper).U1.Get(
A._GetAutoObject(A.Device.Helper).W.AnimalType));var AMh=this.AzS(A._GetAutoObject(
A.Device.Helper).U2.Get(A._GetAutoObject(A.Device.Helper).W.AnimalType));var BBi=
this.AzS(A._GetAutoObject(A.Device.Device).Ac4);this.EA.H(A.abP(this.EA.M,0));this.
EA.H([].concat(this.EA.M.slice(0,3),((B=this.M)[3]-B[1])-ALt));this.IS.H(A.abO(this.
IS.M,this.EA.M[3]-((((B=this.IS.M)[3]-B[1])/2)|0)));this.Em.H(A.abP(this.Em.M,this.
EA.M[3]));this.Em.H([].concat(this.Em.M.slice(0,3),((B=this.M)[3]-B[1])-AMh));this.
IR.H(A.abO(this.IR.M,(this.Em.M[3]-((((B=this.IR.M)[3]-B[1])/2)|0))+2));this.Ga.
H(A.abP(this.Ga.M,this.Em.M[3]));this.Ga.H([].concat(this.Ga.M.slice(0,3),((B=this.
M)[3]-B[1])-BBi));this.T1.H(A.abO(this.T1.M,this.Ga.M[3]-((((B=this.T1.M)[3]-B[1
])/2)|0)));this.Yf.H(A.abP(this.Yf.M,this.Ga.M[3]));this.Yf.H([].concat(this.Yf.
M.slice(0,3),(B=this.M)[3]-B[1]));},AKq:function(Apr){return A._GetAutoObject(A.
Device.Converter).Alo(Apr);},AKZ:function(){return A._GetAutoObject(A.acj.Temperature
).Amc();},_Init:function(aArg){C.DS._Init.call(this,aArg);A.acg.AL._Init.call(this.
EA={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.acg.AL._Init.call(this.
Ga={I:this},0);A.acg.AL._Init.call(this.Yf={I:this},0);A.acg.AL._Init.call(this.
T1={I:this},0);A.acg.AL._Init.call(this.IR={I:this},0);A.acg.AL._Init.call(this.
IS={I:this},0);this.__proto__=C.AHs;this.EA.A1(0xD);this.EA.H(Aau);this.EA.L(A.jb.
Gn);this.Em.A1(0xD);this.Em.H(Tu);this.Em.L(A.jb.Ie);this.Ga.A1(0xD);this.Ga.H(Aav
);this.Ga.L(A.jb.E5);this.Yf.A1(0xD);this.Yf.H(AfW);this.Yf.L(A.jb.AfP);this.T1.
A1(0xD);this.T1.H(Aaw);this.T1.Aw5(A.jb.AfP);this.T1.Aw6(A.jb.AfP);this.T1.Aw8(A.
jb.E5);this.T1.Aw7(A.jb.E5);this.IR.A1(0xD);this.IR.H(Xy);this.IR.Aw5(A.jb.E5);this.
IR.Aw6(A.jb.E5);this.IR.Aw8(A.jb.Ie);this.IR.Aw7(A.jb.Ie);this.IS.A1(0xD);this.IS.
H(Aax);this.IS.Aw5(A.jb.Ie);this.IS.Aw6(A.jb.Ie);this.IS.Aw8(A.jb.Gn);this.IS.Aw7(
A.jb.Gn);this.J(this.EA,-1);this.J(this.Em,-1);this.J(this.Ga,-1);this.J(this.Yf
,-1);this.J(this.T1,-1);this.J(this.IR,-1);this.J(this.IS,-1);this.Init(aArg);},
_Done:function(){this.__proto__=C.DS;this.EA._Done();this.Em._Done();this.Ga._Done(
);this.Yf._Done();this.T1._Done();this.IR._Done();this.IS._Done();C.DS._Done.call(
this);},_ReInit:function(){C.DS._ReInit.call(this);this.EA._ReInit();this.Em._ReInit(
);this.Ga._ReInit();this.Yf._ReInit();this.T1._ReInit();this.IR._ReInit();this.IS.
_ReInit();},_Mark:function(D){var B;C.DS._Mark.call(this,D);if((B=this.EA)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ga)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yf)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.T1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IR)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.IS)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureGraph"
};C.Cn={AvX:null,Ank:null,AQ1:null,ArM:null,Aru:null,Awe:null,AQ:null,AgT:null,AmS:
null,N:null,Bo:null,Q$:null,Ayn:A.jV,AVJ:false,AHg:false,ApU:false,AxV:255,LX:false
,KU:false,QO:false,Aj:function(Ae){var B;C.Pe.Aj.call(this,Ae);var Hg=((Ae&0x10)===
0x10);var Fz=((Ae&0x20)===0x20);var IM=((Ae&0x40)===0x40);var GH=this.Bo.Bw;var FX=
A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hg){this.Background.
L(A.jb.CW);this.V.L(A.jb.CM);}else if(GH){this.Background.L(A.jb.AW);this.V.L(A.
jb.Bm);}else if(IM){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(Fz){this.
Background.L(A.jb.Anu);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1
);}this.LX=Hg;this.KU=Fz;this.QO=GH;this.ApU=IM;},QN:function(G){this.An();A.pe(
this.AQ,this);},Bx7:function(s){this.QN(s);},H3:function(G){if(this.Q$.AcH)return;
this.An();if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);
},AlM:function(s){this.H3(s);},Acn:function(E){if(A.aa0(this.AgT,E))return;this.
AgT=E;},A$I:function(E){if(this.Ayn===E)return;this.Ayn=E;},ZL:function(E){if(this.
AvX===E)return;this.AvX=E;},ZM:function(E){if(this.Ank===E)return;this.Ank=E;},A$o:
function(E){if(this.AxV===E)return;this.AxV=E;},FU:function(E){if(A.aaZ(this.N,E
))return;this.N=E;},T:function(E){if(this.DM===E)return;this.DM=E;this.AL1();},A4f:
function(G){},BH6:function(s){this.A4f(s);},AkX:function(E){if(this.ArM===E)return;
this.ArM=E;},Lz:function(E){if(A.aa0(this.AmS,E))return;this.AmS=E;},BnV:function(
E){if(this.Aru===E)return;this.Aru=E;},KF:function(E){if(this.Awe===E)return;this.
Awe=E;},ZQ:function(E){if(this.AHg===E)return;this.AHg=E;this.AL1();},AL1:function(
){var B;var Ne=this.DM;if(this.AHg)Ne=Ne+A.aaR(A.acf.Colon);if(this.AVJ)Ne=Ne+Qv;
this.V.R(Ne);},AUo:function(E){if(this.AVJ===E)return;this.AVJ=E;this.AL1();},_Init:
function(aArg){C.Pe._Init.call(this,aArg);A.Core.Timer._Init.call(this.Bo={I:this
},0);A.Core.BH._Init.call(this.Q$={I:this},0);this.__proto__=C.Cn;this.Bo.Qe(0);
this.Bo.W0(50);this.Bo.Aq(false);this.Q$.Filter=1;this.Bo.MT=[this,this.Bx7];this.
Q$.BI=[this,this.AlM];this.AvX=A.aaL(A.fl.Ak);this.Ank=A.aaL(A.fl.Ak);this.AQ1=A.
aaL(A.ach.E6);this.Aru=A.aaL(A.fl.Ak);},_Done:function(){this.__proto__=C.Pe;this.
Bo._Done();this.Q$._Done();C.Pe._Done.call(this);},_ReInit:function(){C.Pe._ReInit.
call(this);this.Bo._ReInit();this.Q$._ReInit();this.ZL(A.aaL(A.fl.Ak));this.ZM(A.
aaL(A.fl.Ak));this.BnV(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Pe._Mark.call(
this,D);if((B=this.AvX)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ank)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AQ1)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.ArM)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aru)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.Awe)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AgT)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.AmS)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.N)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Q$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItem"
};C.Dv={Q:null,AnE:null,AnG:null,Hz:null,H$:null,AM:0,Gt:0,Gg:100,FM:0,Init:function(
aArg){},H3:function(G){this.FM=1;C.Ej.H3.call(this,G);},Bl:function(aSize){C.Ej.
Bl.call(this,aSize);this.Hz.H([0,aSize[1]-40,40,aSize[1]]);this.H$.H([].concat(A.
abe(aSize,Aif),aSize));},Aj:function(Ae){var B;C.Ej.Aj.call(this,Ae);var Fz=((Ae&
0x20)===0x20);var GH=this.Bo.Bw;this.Hz.L(this.V.AR);this.H$.L(this.V.AR);this.Hz.
Y((Fz||GH)&&(this.AM>this.Gt));this.H$.Y((Fz||GH)&&(this.AM<this.Gg));if(this.FM===
6)this.Hz.L(A.jb.E5);if(this.FM===7)this.H$.L(A.jb.E5);},Bgg:function(G){this.FM=
6;this.An();if(this.Bo.Bw){A.pe([this,this.Azi],this);this.Bo.Aq(false);}this.Bo.
Aq(true);},QN:function(G){if(this.FM===6)A.pe([this,this.Azi],this);if(this.FM===
7)A.pe([this,this.Azj],this);if(this.FM===1)A.pe(this.AQ,this);this.FM=0;this.An(
);},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},Adf:function(
s){this.C7(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,
this.Adf],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Adf],E,0);if(!!E)A.pe([this,
this.Adf],this);},Bgh:function(G){this.FM=7;this.An();if(this.Bo.Bw){A.pe([this,
this.Azj],this);this.Bo.Aq(false);}this.Bo.Aq(true);},Km:function(G){this.FM=0;}
,Azj:function(s){this.Km(s);},Kh:function(G){this.FM=0;},Azi:function(s){this.Kh(
s);},By:function(E){if(E<this.Gt)E=this.Gt;if(E>this.Gg)E=this.Gg;if(this.AM===E
)return;this.AM=E;this.An();},Bcf:function(Ar){this.By(Ar);},Gh:function(E){if(this.
Gt===E)return;this.Gt=E;this.An();},EZ:function(E){if(this.Gg===E)return;this.Gg=
E;this.An();},UF:function(){return this.AM;},_Init:function(aArg){C.Ej._Init.call(
this,aArg);A.Core.BH._Init.call(this.AnE={I:this},0);A.Core.BH._Init.call(this.AnG={
I:this},0);A.acg.Ap._Init.call(this.Hz={I:this},0);A.acg.Ap._Init.call(this.H$={
I:this},0);this.__proto__=C.Dv;this.H(KN);this.AnE.Filter=6;this.AnG.Filter=7;this.
Background.H(KN);this.V.H(Ac_);this.V.R(LM);this.Hz.H(Aig);this.H$.H(AoH);this.H$.
Cx(1);this.J(this.Hz,0);this.J(this.H$,0);this.AnE.BI=[this,this.Bgg];this.AnE.D3=[
this,this.Bgg];this.AnG.BI=[this,this.Bgh];this.AnG.D3=[this,this.Bgh];this.V.S(
A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(null);this.Hz.Ax(A.aaL(A.ach.
AjR));this.H$.Ax(A.aaL(A.ach.AjR));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ej;this.AnE._Done();this.AnG._Done();this.Hz._Done();this.H$._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.AnE._ReInit();this.
AnG._ReInit();this.Hz._ReInit();this.H$._ReInit();this.V.S(A.aaL(A.fl.Ag));this.
V.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AnE)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.AnG)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hz)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.H$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemBase"
};C.AC={Q:0,Dx:function(){return-1;},C9:function(aIndex){return-1;},Ge:function(
aIndex){return A.jV;},D0:function(A8){return-1;},H_:function(){return-1;},Au:function(
E){this.Q=E;},Cd:function(Ar){this.Au(Ar);},ADx:function(aIndex){return null;},ADz:
function(aIndex){return 0;},Cb:function(){return this.Q;},_Init:function(aArg){this.
__proto__=C.AC;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Application::Selection"};C.IA={Aye:null
,BX:null,AHG:A.jV,AWn:A.jV,Akp:1,Init:function(aArg){},Aj:function(Ae){var B;var
F;C.Dv.Aj.call(this,Ae);if(!this.Aye){this.BX.L(this.V.AR);if(!!this.Q){if((F=this.
Q,F[1].call(F[0]))===1)this.BX.R(((F=this.Q,F[1].call(F[0])).toFixed()+CK)+this.
AWn);else this.BX.R(((F=this.Q,F[1].call(F[0])).toFixed()+CK)+this.AHG);}}else(B=
this.Aye)?B[1].call(B[0],this):null;},Km:function(G){var F;var BR=this.AM;C.Dv.Km.
call(this,G);this.By(this.AM+this.Akp);if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[
2].call(F[0],this.AM));A.abo(this.Q,0);}},Kh:function(G){var F;var BR=this.AM;C.
Dv.Kh.call(this,G);this.By(this.AM-this.Akp);if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},I2:function(E){if(this.AHG===E)return;
this.AHG=E;this.An();},Jm:function(E){if(this.AWn===E)return;this.AWn=E;this.An(
);},AT3:function(E){if(this.Akp===E)return;this.Akp=E;},A$F:function(E){if(A.aa0(
this.Aye,E))return;this.Aye=E;},_Init:function(aArg){C.Dv._Init.call(this,aArg);
C.CG._Init.call(this.BX={I:this},0);this.__proto__=C.IA;this.H(KN);this.BX.H(NH);
this.J(this.BX,-1);this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));this.Init(
aArg);},_Done:function(){this.__proto__=C.Dv;this.BX._Done();C.Dv._Done.call(this
);},_ReInit:function(){C.Dv._ReInit.call(this);this.BX._ReInit();this.BX.S(A.aaL(
A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Dv._Mark.call(this
,D);if((B=this.Aye)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemValue"};C.BW={AC:
null,DC:null,HR:null,CS:function(){this.Aj(this.U);},Init:function(aArg){},Bl:function(
aSize){var B;C.Dv.Bl.call(this,aSize);this.DC.H([this.Hz.M[2]-10,this.Hz.M[1],this.
H$.M[0]+10,this.Hz.M[3]]);this.DC.AFV((B=this.DC.M)[2]-B[0]);this.DC.HM(this.DC.
Gw,true,null,null);},Aj:function(Ae){var B;C.Dv.Aj.call(this,Ae);var Fz=((Ae&0x20
)===0x20);var GH=this.Bo.Bw;this.DC.Ab3(0,this.DC.A0-1);this.Hz.Y(Fz||GH);this.H$.
Y(Fz||GH);},C7:function(G){var F;if(!!this.Q&&!!this.AC)this.By(this.AC.D0((F=this.
Q,F[1].call(F[0]))));},Km:function(G){var F;var BR=this.AM;C.Dv.Km.call(this,G);
this.By(this.AM+1);if(this.AM!==BR){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[
0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},Kh:function(G){var F;var BR=this.AM;
C.Dv.Kh.call(this,G);this.By(this.AM-1);if(this.AM!==BR){if(!!this.Q&&!!this.AC)(
F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(E){
var QT=0;if(E<this.Gt){E=this.Gg;QT=-this.DC.Ww*this.DC.A0;}if(E>this.Gg){E=this.
Gt;QT=this.DC.Ww;}C.Dv.By.call(this,E);if(!!QT)this.DC.Gi(QT);this.DC.GX(this.AM
);if(this.DC.Bk3())this.DC.Bqx(false,false);this.DC.HM(this.DC.Gw,true,this.HR,null
);},Ho:function(G){var B;var Gk=this.DC.G8;var CB=(C.CG.isPrototypeOf(B=this.DC.
Ck)?B:null);if(!CB)return;CB.S(this.V.B_);CB.AxE(19);CB.AZ(this.V.Anj);CB.BoN(19
);CB.Co(this.V.Art);CB.BoO(19);CB.L(this.V.AR);if(!!this.AC)CB.R(this.AC.Ge(Gk));
else CB.R(Xz);CB.H(A.abK(CB.M,[this.DC.Ww,(B=this.DC.M)[3]-B[1]]));},BxI:function(
s){this.Ho(s);},CI:function(E){if(this.AC===E)return;this.AC=E;if(!!this.AC){this.
Gh(0);this.EZ(this.AC.Dx()-1);this.DC.JH(this.AC.Dx());this.DC.Ab3(0,this.DC.A0-
1);}},_Init:function(aArg){C.Dv._Init.call(this,aArg);A.Core.DC._Init.call(this.
DC={I:this},0);A.acl.Gp._Init.call(this.HR={I:this},0);this.__proto__=C.BW;this.
H(KN);this.DC.Oh(C.CG);this.HR.W2(23);this.HR.HS(1);this.HR.Fu(200);this.J(this.
DC,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.DC.Ho=[this,this.BxI
];this.Init(aArg);},_Done:function(){this.__proto__=C.Dv;this.DC._Done();this.HR.
_Done();C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.
DC._ReInit();this.HR._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak)
);this.CS();},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.AC)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.DC)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HR)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroup"
};C.Tc={FQ:null,O0:null,Dn:null,Av:null,JF:null,HQ:null,PR:null,Wc:null,Ri:null,
YD:null,Qq:null,GB:null,GA:null,Gb:0,A_:0,As1:false,BkZ:false,Init:function(aArg
){},Aj:function(Ae){C.Dv.Aj.call(this,Ae);this.Hz.Y(false);this.H$.Y(false);var Auv=
A.jV;if(!!this.Dn){this.PR.R(this.Av.Format(AoI));this.Ri.R(this.Av.Format(Aay));
this.Qq.R(this.Av.Format(AfX));}if(this.A_===1){this.HQ.Y(true);this.HQ.H(this.PR.
M);this.HQ.L(this.V.AR);this.PR.L(this.Background.AR);this.Ri.L(this.V.AR);this.
Qq.L(this.V.AR);Auv=A.aaR(A.acf.A61);}else if(this.A_===2){this.HQ.Y(true);this.
HQ.H(this.Ri.M);this.HQ.L(this.V.AR);this.PR.L(this.V.AR);this.Ri.L(this.Background.
AR);this.Qq.L(this.V.AR);Auv=A.aaR(A.acf.Hm);}else if(this.A_===3){this.HQ.Y(true
);this.HQ.H(this.Qq.M);this.HQ.L(this.V.AR);this.PR.L(this.V.AR);this.Ri.L(this.
V.AR);this.Qq.L(this.Background.AR);Auv=A.aaR(A.acf.Year);}else{this.HQ.Y(false);
this.PR.L(this.V.AR);this.YD.L(this.V.AR);this.Ri.L(this.V.AR);this.Wc.L(this.V.
AR);this.Qq.L(this.V.AR);}if(Auv.length>0){if(this.AHg)this.V.R((((this.DM+Ac$)+
Auv)+String.fromCharCode(0x29))+A.aaR(A.acf.Colon));else this.V.R(((this.DM+Ac$)+
Auv)+String.fromCharCode(0x29));}else this.AL1();},QN:function(G){if(this.FM===1
)A.pe([this,this.Vw],this);else if(this.FM===4)A.pe([this,this.Ai3],this);else if(
this.FM===5)A.pe([this,this.AiP],this);C.Dv.QN.call(this,G);},Km:function(G){switch(
this.A_){case 0:C.Dv.Km.call(this,G);break;case 3:break;default:this.AdR(this);}
},Kh:function(G){switch(this.A_){case 0:C.Dv.Kh.call(this,G);break;default:this.
AiO(this);}},AdT:function(G){var F;if(!!this.Dn)this.UK((F=this.Dn,F[1].call(F[0
])));},Act:function(E){if(A.aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdT
],this.Dn,0);this.Dn=E;if(!!E)A.zX([this,this.AdT],E,0);if(!!E)A.pe([this,this.AdT
],this);},UK:function(E){if(this.Gb===E)return;this.Gb=E;this.Av.Initialize(this.
Gb);this.An();},AdR:function(G){this.FM=1;this.An();if(this.Bo.Bw){A.pe([this,this.
Vw],this);this.Bo.Aq(false);}this.Bo.Aq(true);},BcO:function(s){this.AdR(s);},Vw:
function(G){this.Ez(this.A_+1);},Amv:function(G){this.FM=4;this.An();if(this.Bo.
Bw){A.pe([this,this.Ai3],this);this.Bo.Aq(false);}this.Bo.Aq(true);},Amu:function(
G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.AiP],this);this.Bo.Aq(false
);}this.Bo.Aq(true);},Ai3:function(G){var B;var F;var BR=this.Gb;switch(this.A_){
case 1:{if(this.As1){var ABR=A._NewObject(A.Core.Aou,0);ABR.Kv=1;if(this.Av.J(ABR
).J5()>A._GetAutoObject(A.Device.Helper).Dq())return;}if(this.Av.GO<this.Av.ZF()
)this.Av.LB(this.Av.GO+1);}break;case 2:{if(this.As1){var ABR=A._NewObject(A.Core.
Aou,0);ABR.Kv=this.Av.ZF();if(this.Av.J(ABR).J5()>A._GetAutoObject(A.Device.Helper
).Dq())return;}this.Av.UO(this.Av.Hm+1);if(this.Av.ZF()<this.Av.GO)this.Av.LB(this.
Av.ZF());}break;case 3:{if(this.As1){var A2C=A._NewObject(A.Core.Bp,0);A2C.Initialize(
this.Av.J5());A2C.Year+=1;if(A2C.J5()>A._GetAutoObject(A.Device.Helper).Dq())return;
}if(this.Av.Year>=2100)return;this.Av.Year=this.Av.Year+1;}break;default:;}this.
UK(((B=(this.Av.J5()|0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.
Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},AiP:function(G){var B;var F;var BR=
this.Gb;if(this.A_===1)this.Av.LB(this.Av.GO-1);if(this.A_===2){this.Av.UO(this.
Av.Hm-1);if(this.Av.ZF()<this.Av.GO)this.Av.LB(this.Av.ZF());}if(this.A_===3){if(
this.Av.Year<=2000)return;this.Av.Year=this.Av.Year-1;}this.UK(((B=(this.Av.J5()|
0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],
this.Gb));A.abo(this.Dn,0);}},DL:function(G){var F;if(!this.N)return;switch(this.
A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[
0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[
0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=
null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeV));(F=this.N,F[1].call(F[0])).
CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vw];}break;case 2:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N
,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Ans
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiO];(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeV));(F=this.N,F[1].call(F[0])).
CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vw];}break;case 3:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N
,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Ans
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiO];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Alc((F=this.N,F[1].call(F[
0])));}},AGe:function(E){if(this.As1===E)return;this.As1=E;},F0:function(G){this.
Ez(1);},Hf:function(G){this.Ez(0);},Ez:function(ES){var F;var AAY=this.A_;if(!this.
A_){this.FQ.AjY((F=this.N,F[1].call(F[0])));if((ES===1)&&!this.Gb){var BR=this.Gb;
this.UK(A._GetAutoObject(A.Device.Helper).Dq());if(this.Gb!==BR){if(!!this.Dn)(F=
this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}}}this.A_=ES;this.BkZ=true;if((
this.A_<0)||(this.A_>3))this.A_=0;this.DL(this);this.GB.Bw=!!this.A_;this.GA.Bw=
!!this.A_;if((!!AAY&&!this.A_)&&!!this.O0)A.pe(this.O0,this);this.An();},AiO:function(
G){if(this.A_>1)this.Ez(this.A_-1);},_Init:function(aArg){C.Dv._Init.call(this,aArg
);A.Core.Bp._Init.call(this.Av={I:this},0);A.Core.BH._Init.call(this.JF={I:this}
,0);A.acg.AL._Init.call(this.HQ={I:this},0);A.acg.Text._Init.call(this.PR={I:this
},0);A.acg.Text._Init.call(this.Wc={I:this},0);A.acg.Text._Init.call(this.Ri={I:
this},0);A.acg.Text._Init.call(this.YD={I:this},0);A.acg.Text._Init.call(this.Qq={
I:this},0);A.Core.BH._Init.call(this.GB={I:this},0);A.Core.BH._Init.call(this.GA={
I:this},0);this.__proto__=C.Tc;this.H(Tv);this.V.R(AoJ);this.Hz.Y(false);this.H$.
Y(false);this.JF.Filter=1;this.HQ.H(AoK);this.HQ.L(0x55FFFFFF);this.PR.H(AoL);this.
PR.Jk(true);this.PR.A6(0x14);this.Wc.H(AoM);this.Wc.Jk(true);this.Wc.A6(0x14);this.
Wc.R(AfY);this.Ri.H(Aly);this.Ri.Jk(true);this.YD.H(AoN);this.YD.Jk(true);this.YD.
R(AfY);this.Qq.H(Aih);this.Qq.Jk(true);this.Qq.A6(0x11);this.GB.Filter=4;this.GB.
Bw=false;this.GA.Filter=5;this.GA.Bw=false;this.J(this.HQ,0);this.J(this.PR,0);this.
J(this.Wc,0);this.J(this.Ri,0);this.J(this.YD,0);this.J(this.Qq,0);this.JF.BI=[this
,this.BcO];this.PR.S(A.aaL(A.fl.EN));this.Wc.S(A.aaL(A.fl.EN));this.Ri.S(A.aaL(A.
fl.EN));this.YD.S(A.aaL(A.fl.EN));this.Qq.S(A.aaL(A.fl.EN));this.GB.BI=[this,this.
Amv];this.GB.D3=[this,this.Ai3];this.GA.BI=[this,this.Amu];this.GA.D3=[this,this.
AiP];this.FQ=A._NewObject(C.AeO,0);this.Init(aArg);},_Done:function(){this.__proto__=
C.Dv;this.Av._Done();this.JF._Done();this.HQ._Done();this.PR._Done();this.Wc._Done(
);this.Ri._Done();this.YD._Done();this.Qq._Done();this.GB._Done();this.GA._Done(
);C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.Av._ReInit(
);this.JF._ReInit();this.HQ._ReInit();this.PR._ReInit();this.Wc._ReInit();this.Ri.
_ReInit();this.YD._ReInit();this.Qq._ReInit();this.GB._ReInit();this.GA._ReInit(
);this.PR.S(A.aaL(A.fl.EN));this.Wc.S(A.aaL(A.fl.EN));this.Ri.S(A.aaL(A.fl.EN));
this.YD.S(A.aaL(A.fl.EN));this.Qq.S(A.aaL(A.fl.EN));},_Mark:function(D){var B;C.
Dv._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
O0)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Dn)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Av)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JF
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HQ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.PR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Wc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ri)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YD)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Qq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GB)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemDate"};C.O3={LanguageToString:null,Init:function(aArg){
var B;A.zX([this,this.Bfa],[B=A._GetAutoObject(A.Device.Device),B.A9V,B.Bcn],0);
A.pe([this,this.Bfa],this);},Dx:function(){return 27;},Ge:function(aIndex){return this.
LanguageToString.BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(
A.Device.Device).An4(E);},Bfa:function(G){this.Q=A._GetAutoObject(A.Device.Device
).Language;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(
this,aArg);A.Device.LanguageToString._Init.call(this.LanguageToString={I:this},0
);this.__proto__=C.O3;this.BL.Set(0,0);this.BL.Set(1,1);this.BL.Set(2,5);this.BL.
Set(3,3);this.BL.Set(4,8);this.BL.Set(5,9);this.BL.Set(6,7);this.BL.Set(7,6);this.
BL.Set(8,10);this.BL.Set(9,2);this.BL.Set(10,11);this.BL.Set(11,12);this.BL.Set(
12,13);this.BL.Set(13,14);this.BL.Set(14,15);this.BL.Set(15,16);this.BL.Set(16,18
);this.BL.Set(17,17);this.BL.Set(18,4);this.BL.Set(19,20);this.BL.Set(20,21);this.
BL.Set(21,23);this.BL.Set(22,24);this.BL.Set(23,22);this.BL.Set(24,25);this.BL.Set(
25,26);this.BL.Set(26,27);this.Init(aArg);},_Done:function(){this.__proto__=C.Cp;
this.LanguageToString._Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.
call(this);this.LanguageToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.
call(this,D);if((B=this.LanguageToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::Languages"};C.Rx={TemperatureUnitToString:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.TemperatureUnitToString.
BU(aIndex);},D0:function(A8){return A8;},H_:function(){return 1;},Au:function(E){
C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).AxI(E);},Init:function(aArg
){var B;A.zX([this,this.BhI],[B=A._GetAutoObject(A.Device.Device),B.Asg,B.AtV],0
);A.pe([this,this.BhI],this);},BhI:function(G){this.Q=A._GetAutoObject(A.Device.
Device).TemperatureUnit;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.
AC._Init.call(this,aArg);A.Device.TemperatureUnitToString._Init.call(this.TemperatureUnitToString={
I:this},0);this.__proto__=C.Rx;this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.TemperatureUnitToString._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.TemperatureUnitToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.TemperatureUnitToString)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::TemperatureUnits"};C.AV3={AjW:null,
AcZ:null,KL:null,AP:null,A$:null,Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.
Background.H(A.abN(this.Background.M,((aSize[0]*60)/100)|0));this.V.H(A.abN(this.
V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);
this.KL.H([this.V.M[2],0,this.Background.M[2],aSize[1]]);this.A$.H([this.Background.
M[2]-1,0,this.Background.M[2]+1,aSize[1]]);this.AjW.H([this.Background.M[2],0,aSize[
0],aSize[1]]);this.AcZ.H(this.AjW.M);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.
KL.L(this.V.AR);},Init:function(aArg){},Ci:function(Ad){if(!this.AY)return;this.
Hu=Ad;if(!!this.AY){var Al5=this.AY.Hx(Ad,6);var Aqx=this.AY.CH(Ad,7);var AuL=this.
AY.Jf(Ad,9);this.T(A._GetAutoObject(A.acj.K0).ADt(Al5));this.KL.R(A._GetAutoObject(
A.acj.K0).A7F(Al5));this.AcZ.R(A._GetAutoObject(A.Device.Converter).Alo(Aqx));this.
AcZ.L(A._GetAutoObject(A.acj.Assessment).XQ(AuL));this.AjW.L(A._GetAutoObject(A.
acj.Assessment).QK(AuL));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,
aArg);A.acg.AL._Init.call(this.AjW={I:this},0);A.acg.Text._Init.call(this.AcZ={I:
this},0);A.acg.Text._Init.call(this.KL={I:this},0);A.acg.AL._Init.call(this.AP={
I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=C.AV3;this.V.H(
NI);this.AcZ.L(A.jb.Text);this.KL.R(Pq);this.KL.L(A.jb.Text);this.AP.L(A.jb.Bc);
this.A$.H(AoO);this.A$.L(A.jb.Bc);this.J(this.AjW,0);this.J(this.AcZ,0);this.J(this.
KL,0);this.J(this.AP,0);this.J(this.A$,0);this.AcZ.S(A.aaL(A.fl.Ag));this.KL.S(A.
aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AjW._Done(
);this.AcZ._Done();this.KL._Done();this.AP._Done();this.A$._Done();C.Ba._Done.call(
this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AjW._ReInit();this.AcZ._ReInit(
);this.KL._ReInit();this.AP._ReInit();this.A$._ReInit();this.AcZ.S(A.aaL(A.fl.Ag
));this.KL.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((
B=this.AjW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcZ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.KL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureListItem"
};C.Gj={AY:null,AQ:null,Cs:null,AD:null,AfH:null,N6:null,K1:A.jV,Lt:null,AWp:true
,Ho:function(G){var B;var Gk=this.AD.G8;var Aa=(C.Ba.isPrototypeOf(B=this.AD.Ck)?
B:null);if(!Aa)return;Aa.ZJ(this.AY);Aa.Ci(Gk);Aa.AQ=this.AQ;Aa.H(A.abK(Aa.M,[(B=
this.AD.M)[2]-B[0],this.AD.GT]));},Oh:function(E){if(E===this.Lt)return;this.Lt=
E;this.AD.Oh(E);},ZJ:function(E){if(this.AY===E)return;if(!!this.AY)A.z9([this,this.
Ci],this.AY,0);this.AY=E;if(!!E)A.zV([this,this.Ci],E,0);A.pe([this,this.Ci],this
);},Ci:function(G){if(this.AWp===false)return;if(!!this.AY){this.AD.JH(this.AY.B8(
));this.AD.Ab3(0,this.AD.A0-1);}else this.AD.JH(0);if((this.AD.A0>0)&&(this.FS()<
0))this.GX(0);if(this.FS()>=this.AD.A0){this.GX(0);this.AD.Gi(0);}if(this.AD.A0<=
0){this.N6.Y(true);this.GX(-1);}else{this.N6.Y(false);this.ACf(null,null);}},Fo:
function(G){var B;this.AfH.MP(this.AD.GT*this.AD.A0);this.AfH.MS((B=this.AD.M)[3
]-B[1]);this.AfH.MR(-this.AD.Bs);},DG:function(G){if(this.AD.A0>0){switch(this.Cs.
CR){case 4:if(this.FS()>0)this.GX(this.FS()-1);break;case 5:if(this.FS()<(this.AD.
A0-1))this.GX(this.FS()+1);break;default:this.Cs.MG=true;}this.AD.HM(this.FS(),true
,null,null);}else if((this.Cs.CR!==4)&&(this.Cs.CR!==5))this.Cs.MG=true;},ZN:function(
E){if(A.aa0(this.AQ,E))return;this.AQ=E;this.AD.Ab3(0,this.AD.A0);},GX:function(
E){this.AD.GX(E);this.AD.HM(E,true,null,null);},FS:function(){return this.AD.Gw;
},Dm:function(E){if(this.K1===E)return;this.K1=E;this.N6.R(E);},ACf:function(Adi
,E$){this.AD.ACf(Adi,E$);},AUE:function(E){if(this.AWp===E)return;this.AWp=E;if(
E)A.pe([this,this.Ci],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.Core.BH._Init.call(this.Cs={I:this},0);A.Core.CO._Init.call(this.AD={I:this}
,0);C.Ay._Init.call(this.AfH={I:this},0);A.acg.Text._Init.call(this.N6={I:this},
0);this.__proto__=C.Gj;this.H(RH);this.Lt=C.Ba;this.Cs.Filter=147;this.AD.A1(0x3F
);this.AD.H(RH);this.AD.Afp(40);this.AfH.A1(0x3A);this.AfH.H(Alz);this.N6.A1(0x3F
);this.N6.H(AoP);this.N6.Hp(10);this.N6.LC(true);this.N6.A6(0xA);this.N6.L(A.jb.
Text);this.J(this.AD,0);this.J(this.AfH,0);this.J(this.N6,0);this.Cs.BI=[this,this.
DG];this.Cs.D3=[this,this.DG];this.AD.Eq=[this,this.Fo];this.AD.Ho=[this,this.Ho
];this.N6.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=A.Core.P;this.Cs._Done(
);this.AD._Done();this.AfH._Done();this.N6._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Cs._ReInit();this.AD._ReInit();this.
AfH._ReInit();this.N6._ReInit();this.N6.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.AY)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cs)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfH
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N6)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::VertScrollList"};C.Ba={AY:null,Hu:-1,CS:function(){this.Ci(this.Hu
);},Aj:function(Ae){var B;C.Cn.Aj.call(this,Ae);if(!((Ae&0x20)===0x20)){if((this.
Hu%2)===1)this.Background.L(A.jb.CM);else this.Background.L(A.jb.CW);}},ZJ:function(
E){if(this.AY===E)return;this.AY=E;},Ci:function(Ad){A.ab5("%s",AoQ);},_Init:function(
aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.Ba;},_ReInit:function(){C.Cn._ReInit.
call(this);this.CS();},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.
AY)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::ListItem"};C.GM={
Bg:null,FG:null,DR:null,Fr:null,Wj:null,Kt:null,K1:A.jV,AU3:0,AU4:0,ASl:AfZ,AfI:
false,CS:function(){if(A._GetAutoObject(A.Device.Device).OverlayMenu===6){A._GetAutoObject(
A.Device.Device).Dr(0);A.pe([this,this.Bb1],this);}},Init:function(aArg){var B;A.
zX([this,this.BfR],[B=A._GetAutoObject(A.Device.Device),B.AE_,B.AJs],0);A.zV([this
,this.Bx5],A._GetAutoObject(A.Device.Device).Am,0);A.zV([this,this.Aaj],A._GetAutoObject(
A.Device.Device).Am,0);A.zX([this,this.BCD],[B=A._GetAutoObject(A.Device.Helper)
,B.Vk,B.Vn],0);A.pe([this,this.Aaj],this);A.pe([this,this.A1w],this);A.pe([this,
this.Ax$],this);},WX:function(G){this.AgU();var O;for(O=this.Kt.Dx()-1;O>=0;O=O-
1)switch(this.Kt.C9(O)){case 0:this.Ad$(A.aaR(A.acf.A5_),[this,this.Bpb],0);break;
case 14:this.Ad$(A.aaR(A.acf.Bin),[this,this.Bpc],14);break;case 1:this.Ad$(A.aaR(
A.acf.Temperature),[this,this.AUH],1);break;case 2:this.Ad$(A.aaR(A.acf.Rating),[
this,this.AUG],2);break;case 3:this.Ad$(A.aaR(A.acf.AfQ),[this,this.AUI],3);break;
default:A.ab5("%s",AoR);}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NZ(A.
aaR(A.acf.Bjl));A._GetAutoObject(A.Device.Device).Dr(6);},Bb1:function(s){this.WX(
s);},DG:function(G){var D8=(A.Core.BH.isPrototypeOf(G)?G:null);var Agm=this.Kt.D0(
A._GetAutoObject(A.Device.Device).Kt);if(this.AfI)return;switch(D8.CR){case 6:{Agm=
Agm-1;if(Agm<0)Agm=this.Kt.Dx()-1;A._GetAutoObject(A.Device.Device).ZH(this.Kt.C9(
Agm));}break;case 7:{Agm=Agm+1;if(Agm>=this.Kt.Dx())Agm=0;A._GetAutoObject(A.Device.
Device).ZH(this.Kt.C9(Agm));}break;default:D8.MG=true;}},CD:function(G){if(this.
DR.AAw()){this.DR.Ads();if(this.DR.AAw()===false)this.Bg.AUE(true);return;}else if(
this.AfI)this.ABz(this);if(!!this.Bg)this.Bg.AUE(true);},E7:function(G){if(!!this.
Bg)this.Bg.AUE(false);},Ax$:function(G){var B;if(!!this.Bg)this.HT(this.Bg);this.
Bg=A._NewObject(C.ANc,0);this.Bg.H(this.ASl);this.Bg.ZJ(A._GetAutoObject(A.Device.
Device).Am);this.Bg.ZN([this,this.AaE]);if(!!this.FG)this.Bg.A_H([B=this.FG,B.A_c
,B.A$B]);this.A5h(this);this.J(this.Bg,0);if(this.AfI===false)this.Bb(this.Bg);this.
BfR(this);this.Baw(this);},A_E:function(G){A._GetAutoObject(A.Device.Device).Dr(
0);this.Du(this.A7S());this.Eo.AQ=[this,this.AaE];this.AL6(this);this.Eo.Aq(true
);this.Bb(this.Eo);this.AfI=true;},BlV:function(G){var B;A._GetAutoObject(A.Device.
Device).Dr(0);if(!this.Bg)return;var Aa=(C.ACG.isPrototypeOf(B=this.Bg.AD.BkC(this.
Bg.AD.Gw))?B:null);if(!!Aa)A._GetAutoObject(A.Device.Helper).GW(Aa.Hu);else A._GetAutoObject(
A.Device.Helper).W.E9();this.AgG();},AgD:function(G){var F;if(!this.Fr)this.A7d(
this);else switch((F=this.Fr,F[1].call(F[0]))){case 19:break;case 0:this.A7d(this
);break;case 1:this.Bjm(this);break;case 9:this.A7e(this);break;case 4:this.Bjo(
this);break;case 6:this.Bjp(this);break;case 8:this.Bjr(this);break;case 2:this.
Bjs(this);break;case 3:this.Bjt(this);break;case 7:this.Bjv(this);break;case 5:this.
Bjw(this);break;case 10:this.Bjy(this);break;case 11:this.Bjn(this);break;case 12:
this.Bjq(this);break;case 13:this.A7j(this);break;case 14:this.A7f(this);break;case
18:this.A7g(this);break;case 15:this.A7h(this);break;case 16:this.Bju(this);break;
case 17:this.A7i(this);break;default:A.ab5("%s%e",Aaz,(F=this.Fr,F[1].call(F[0])
));}},AaE:function(s){this.AgD(s);},Bm7:function(G){this.Du(C.KA);this.Eo.AQ=null;
this.AfI=false;this.Aaj(this);this.Bha();this.N.Uk.C1(255);this.N.Ul.C1(255);this.
Bb(this.Bg);this.Eo.Aq(false);},AnP:function(G){A._GetAutoObject(C.A7).FD();},Dm:
function(E){if(this.K1===E)return;this.K1=E;this.A5h(this);},AbR:function(){switch(
A._GetAutoObject(A.Device.Device).Kt){case 14:return C.ANN;case 2:return C.ANP;case
1:return C.ANQ;case 3:return C.ANS;case 0:case 8:case 9:case 10:case 4:case 5:case
6:return C.Aq_;case 7:return C.ACF;case 12:return C.ACI;case 11:return C.ACE;case
13:return C.ACH;default:throw new Error(Af0);}},AbS:function(){switch(A._GetAutoObject(
A.Device.Device).Kt){case 14:return C.AQf;case 2:return C.AD1;case 1:return C.AQh;
case 3:return C.AQj;case 4:return C.ADX;case 0:case 8:case 9:case 10:case 5:case
6:return C.ArF;case 7:return C.ADZ;case 12:return C.AD0;case 11:return C.ADY;case
13:return C.AD2;default:throw new Error(Af0);}},BfR:function(G){this.AUh(A._GetAutoObject(
A.Device.Device).Kt);if(!!this.Bg){this.Bg.Oh(this.AbR());this.Bqn(this);}},Bqn:
function(G){var B;if(!!this.FG)this.HT(this.FG);this.FG=(C.Df.isPrototypeOf(B=A.
_NewObject(this.AbS(),0))?B:null);this.FG.H(HC);if(!!this.Bg)this.Bg.A_H([B=this.
FG,B.A_c,B.A$B]);this.J(this.FG,0);},BlT:function(G){this.Rq(this);A._GetAutoObject(
A.Device.Device).Dr(0);},AUH:function(G){A._GetAutoObject(A.Device.Device).ZH(1);
},AUG:function(G){A._GetAutoObject(A.Device.Device).ZH(2);},AUI:function(G){A._GetAutoObject(
A.Device.Device).ZH(3);},Rq:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(
A._GetAutoObject(A.Device.Helper).MK());},A1w:function(s){this.Rq(s);},HU:function(
G){if(this.AfI){this.AL6(this);return;}this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(
A.ach.AEh));this.N.C6(A.aaL(A.ach.Options));this.N.CF=[this,this.AnP];this.N.Cf=[
this,this.A_E];this.N.Ce=[this,this.Bb1];this.N.HA(A.jV);this.N.E8(A.jV);this.N.
CT(A.jV);if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.N.IY.C1(100);this.N.
Cf=null;}else this.N.IY.C1(255);},Apb:function(s){this.HU(s);},Ad$:function(AiC,
AiD,AJ4){A._GetAutoObject(C.B4).ACe(AiC,AiD,[this,this.A98,this.AUh],AJ4);},Aa2:
function(G){this.A5h(this);if(this.AfI)A.pe([this,this.AL6],this);},Bx5:function(
s){this.Aa2(s);},AgG:function(){A._GetAutoObject(C.A7).Cc(9);},A5h:function(G){if(
!this.Bg)return;if(!A._GetAutoObject(A.Device.Device).Am.Q2()||!A._GetAutoObject(
A.Device.Device).Am.Filter)this.Bg.Dm(A.aaR(A.acf.AEZ));else if(A._GetAutoObject(
A.Device.Helper).ArV(A._GetAutoObject(A.Device.Device).Am.Filter))this.Bg.Dm(this.
K1);else if(!A._GetAutoObject(A.Device.Device).Am.Filter.DN(1,4)){if(A._GetAutoObject(
A.Device.Helper).ADC(A._GetAutoObject(A.Device.Device).Am.Filter)===1)this.Bg.Dm(
A.aaR(A.acf.AOO));else this.Bg.Dm(A.aaR(A.acf.AON));}else this.Bg.Dm(A.aaR(A.acf.
ASZ));},AFo:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],0));},Axp:function(
E){if(A.aaZ(this.Fr,E))return;if(!!this.Fr)A.z$([this,this.A1F],this.Fr,0);this.
Fr=E;if(!!E)A.zX([this,this.A1F],this.Fr,0);if(!!E)A.pe([this,this.A1F],this);},
AFu:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],1));},Axu:function(
G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],2));},AUl:function(G){var F;if(!
!this.Fr)(F=this.Fr,F[2].call(F[0],3));},AUz:function(G){var F;if(!!this.Fr)(F=this.
Fr,F[2].call(F[0],7));},AUA:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(
F[0],5));},Bjs:function(G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.
Helper).GW(this.Bg.FS());this.DR.QI(1);}},Jb:function(AiC,AiD,Apy){A._GetAutoObject(
C.B4).ACe(AiC,AiD,[this,this.A99,this.AUi],Apy);},Bng:function(G){var F;if(!!this.
Fr)(F=this.Fr,F[2].call(F[0],4));},Bjo:function(G){if(!this.Bg)return;if(this.Nt(
)){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.BC5();}},Bnh:function(
G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],6));},Bjp:function(G){if(!this.Bg
)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.
BC6();}},Bjr:function(G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.
Helper).GW(this.Bg.FS());this.DR.QI(1024);}},Boq:function(G){var F;if(!!this.Fr)(
F=this.Fr,F[2].call(F[0],8));},AkQ:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2
].call(F[0],9));},Bjt:function(G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QI(2);}},A7d:function(G){if(!this.Bg)return;
if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());if(A._GetAutoObject(
A.Device.Helper).Akr(A._GetAutoObject(A.Device.Helper).W.WhereAbouts))A._GetAutoObject(
A.Device.Device).AV(66,true,A.jV,0,null);else this.BCR();}},Bjm:function(G){if(!
this.Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());
this.DR.QI(16);}},BCR:function(){A._GetAutoObject(C.A7).Cc(94);},Bjv:function(G){
if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS(
));this.DR.QI(4);}},Bjw:function(G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QI(8);}},A7e:function(G){var B;if(!this.
Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());if(this.
AfI){A.zX([this,this.AA0],[B=this.DR,B.S1,B.EQ],0);this.ABz(this);}this.DR.Ads();
}},Ave:function(AiC,AiD,BzH){A._GetAutoObject(C.B4).Bij(AiC,AiD,BzH);},AL6:function(
G){this.N.HA(A.jV);this.N.CT(A.jV);this.N.C5(A.aaL(A.ach.AeU));this.N.CF=[this,this.
Bm7];this.N.Uk.C1(100);this.N.Ul.C1(100);var Gl=A._GetAutoObject(A.Device.Device
).Am.B8();if(Gl<=0){this.N.Cu(null);this.N.C6(null);this.N.Cf=null;this.N.Ce=null;
this.N.W6=false;this.N.ZV=false;}else if(Gl===1){this.N.Cu(null);this.N.C6(A.aaL(
A.ach.AeV));this.N.Cf=null;this.N.Ce=[this,this.AaE];this.N.W6=false;this.N.ZV=false;
}else{this.N.Cu(A.aaL(A.ach.ArL));this.N.C6(A.aaL(A.ach.ArT));this.N.Cf=[this,this.
A4B];this.N.Ce=[this,this.A4C];this.N.W6=true;this.N.ZV=true;}},A4B:function(G){
if(!this.Bg)return;if(this.Bg.FS()<(A._GetAutoObject(A.Device.Device).Am.B8()-1)
)this.Bg.GX(this.Bg.FS()+1);},A4C:function(G){if(!this.Bg)return;if(this.Bg.FS()>
0)this.Bg.GX(this.Bg.FS()-1);},Baw:function(G){if(A._GetAutoObject(A.Device.Helper
).W.Id>0){var Bd=A._GetAutoObject(A.Device.Device).Am.L9(0,A._GetAutoObject(A.Device.
Helper).W.Id);if(Bd>=0){this.Bg.GX(Bd);A.ab5("%s",Af1);}}},Nt:function(){return this.
Bg.FS()>=0;},AkE:function(){return A._GetAutoObject(A.Device.Device).Am.B8()>5;}
,AgU:function(){this.A5Y();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.AVr),[this,this.
A_E]);A._GetAutoObject(C.B4).F$();},Aaj:function(G){if(this.AfI)this.AL6(this);else
this.HU(this);},ABz:function(G){var aFilter=A._GetAutoObject(A.Device.Device).Am.
Filter.Fc();var Azv=aFilter.DN(1,4);if(!!Azv){aFilter.NE(Azv);A._GetAutoObject(A.
Device.Device).Am.Bk(aFilter);if(!!this.Bg)this.Bg.GX(0);}},BH_:function(s){this.
ABz(s);},AA0:function(G){var B;if(!this.DR.EH&&this.AfI){A.z$([this,this.AA0],[B=
this.DR,B.S1,B.EQ],0);this.ABz(this);}},Bo4:function(G){var F;if(!!this.Fr)(F=this.
Fr,F[2].call(F[0],10));},Bjy:function(G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QI(256);}},A4q:function(G){var F;this.
AUi((F=this.Fr,F[1].call(F[0])));A.pe([this,this.Apb],this);},A1F:function(s){this.
A4q(s);},Bnd:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],11));},Bjn:
function(G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(
this.Bg.FS());this.DR.QI(4096);}},Bjq:function(G){if(!this.Bg)return;if(this.Nt(
)){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.QI(16384);}},A7j:function(
G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.BCS();}},BCS:function(){A._GetAutoObject(C.A7).Acw(75);},A7f:function(
G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.DR.QI(32768);}},A7h:function(G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QI(65536);}},Bju:function(G){if(!this.
Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.
DR.QI(131072);}},A5Y:function(){if(!A._GetAutoObject(A.Device.Device).Am.Filter||
A._GetAutoObject(A.Device.Helper).ArV(A._GetAutoObject(A.Device.Device).Am.Filter
))A._GetAutoObject(C.B4).Abg(A.aaR(A.acf.ACL));else A._GetAutoObject(C.B4).TU(A.
aaR(A.acf.ACL),[this,this.BlT]);A._GetAutoObject(C.B4).TU(A.aaR(A.acf.Alg),[this
,this.BlV]);A._GetAutoObject(C.B4).F$();},A7i:function(G){if(!this.Bg)return;if(
this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.QI(128);}}
,BCD:function(G){var B;if(!this.Bg)return;A.pe([B=this.Bg,B.Ci],this);},A7g:function(
G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.DR.QI(524288);}},Bjx:function(G){if(!this.Bg)return;if(this.Nt()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QI(262144);}},AUh:function(E){if(this.
AU3===E)return;this.AU3=E;A.abo([this,this.A98,this.AUh],0);},AUi:function(E){if(
this.AU4===E)return;this.AU4=E;A.abo([this,this.A99,this.AUi],0);},A7S:function(
){return C.YL;},Bha:function(){var B;var Filter;var FilterCriterion;if(!!A._GetAutoObject(
A.Device.Device).Am.Filter){Filter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc(
);FilterCriterion=(A.Device.Int32FilterCriterion.isPrototypeOf(B=Filter.DN(1,4))?
B:null);if(!!FilterCriterion)Filter.NE(FilterCriterion);A._GetAutoObject(A.Device.
Device).Am.Bk(Filter);}},Bpb:function(G){A._GetAutoObject(A.Device.Device).ZH(0);
},Bpc:function(G){A._GetAutoObject(A.Device.Device).ZH(14);},A$j:function(E){if(
A.aaY(this.ASl,E))return;this.ASl=E;if(!!this.Bg)this.Bg.H(E);},A98:function(){return this.
AU3;},A99:function(){return this.AU4;},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.AD1._Init.call(this.Wj={I:this},0);C.Kt._Init.call(this.Kt={I:this},0);
this.__proto__=C.GM;this.Background.H(Cg);this.N.Y(true);this.N.O8(true);this.N.
O9(true);this.Eo.A__(A.jb.CW);this.Eo.A_$(A.jb.Text);this.Du(C.KA);this.Wj.H(HC);
this.K1=A.aaR(A.acf.AEZ);this.J(this.Wj,0);this.DR=A._GetAutoObject(C.DR);this.Init(
aArg);},_Done:function(){this.__proto__=C.AB;this.Wj._Done();this.Kt._Done();C.AB.
_Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Wj._ReInit();
this.Kt._ReInit();this.Dm(A.aaR(A.acf.AEZ));this.CS();},_Mark:function(D){var B;
C.AB._Mark.call(this,D);if((B=this.Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.FG)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DR)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Fr)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Wj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Kt)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::AnimalListScreen"};C.ACG={AP:null,A$:null,U4:null,AcX:
null,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(
A.abN(this.V.M,((aSize[0]*40)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,
aSize[1]]);this.U4.H([this.V.M[2],0,((aSize[0]*80)/100)|0,aSize[1]]);this.A$.H([
this.U4.M[2]-1,0,this.U4.M[2]+1,aSize[1]]);this.AcX.H([this.U4.M[2],0,aSize[0],aSize[
1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.U4.L(this.V.AR);this.AcX.L(this.
V.AR);},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){this.T(this.
AY.CH(Ad,1).toFixed());this.U4.R(this.AY.CH(Ad,2).toFixed());this.AcX.R(this.AY.
CH(Ad,3).toFixed());this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);
A.acg.Text._Init.call(this.U4={I:this},0);A.acg.Text._Init.call(this.AcX={I:this
},0);this.__proto__=C.ACG;this.AP.L(A.jb.Bc);this.A$.L(A.jb.Bc);this.U4.L(A.jb.Text
);this.AcX.L(A.jb.Text);this.J(this.AP,0);this.J(this.A$,0);this.J(this.U4,0);this.
J(this.AcX,0);this.U4.S(A.aaL(A.fl.Ag));this.AcX.S(A.aaL(A.fl.Ag));this.Init(aArg
);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.A$._Done();this.U4.
_Done();this.AcX._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.
call(this);this.AP._ReInit();this.A$._ReInit();this.U4._ReInit();this.AcX._ReInit(
);this.U4.S(A.aaL(A.fl.Ag));this.AcX.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.Ba._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AcX)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListItem"
};C.Aes={OU:null,Td:null,MD:null,Init:function(aArg){var B;A.zX([this,this.A3_],[
B=A._GetAutoObject(A.Device.Device),B.AwI,B.Aza],0);A.zX([this,this.AdS],[B=A._GetAutoObject(
A.Device.Device),B.AwF,B.Ay$],0);A.pe([this,this.AdS],this);},Aj:function(Ae){C.
AB.Aj.call(this,Ae);this.Td.R(A._GetAutoObject(A.Device.Device).Abr.toFixed()+AlA
);this.OU.Y(A._GetAutoObject(A.Device.Device).Am5);},AdS:function(G){this.An();}
,Nc:function(G){A._GetAutoObject(C.A7).FD();},A3_:function(G){if(A._GetAutoObject(
A.Device.Device).Am5===false){this.OU.Y(false);A._GetAutoObject(C.A7).FD();}else
this.OU.Y(true);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.Text._Init.
call(this.OU={I:this},0);A.acg.Text._Init.call(this.Td={I:this},0);C.MD._Init.call(
this.MD={I:this},0);this.__proto__=C.Aes;var B;this.Background.L(A.jb.CW);this.N.
Y(true);this.N.CT(A.aaR(A.acf.Ok));this.OU.H(RI);this.OU.R(A.aaR(A.acf.OU));this.
OU.L(A.jb.Text);this.OU.Y(false);this.Td.H(Aii);this.Td.R(Aij);this.Td.L(A.jb.Text
);this.MD.H(AlB);this.J(this.OU,0);this.J(this.Td,0);this.J(this.MD,0);this.N.Ce=[
this,this.Nc];this.OU.S(A.aaL(A.fl.Ag));this.Td.S(A.aaL(A.fl.Ag));this.MD.Au([B=
A._GetAutoObject(A.Device.Device),B.AwF,B.Ay$]);this.MD.A$q([B=A._GetAutoObject(
A.Device.Device),B.AwI,B.Aza]);this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.OU._Done();this.Td._Done();this.MD._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.OU._ReInit();this.Td._ReInit();this.MD._ReInit(
);this.N.CT(A.aaR(A.acf.Ok));this.OU.R(A.aaR(A.acf.OU));this.OU.S(A.aaL(A.fl.Ag)
);this.Td.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((
B=this.OU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Td)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.MD)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ChargeScreen"
};C.MD={Aen:null,Aeo:null,Hh:function(G){var F;if(!!this.Q){this.A3f();var Adv=(
F=this.Q,F[1].call(F[0]));if(Adv>20)this.OQ.L(A.jb.E5);else this.OQ.L(A.jb.Gn);this.
OQ.L((this.OQ.AR&0x00FFFFFF)|(this.Amb(Adv,0,20)<<24));this.T2.L((this.T2.AR&0x00FFFFFF
)|(this.Amb(Adv,21,40)<<24));this.T3.L((this.T3.AR&0x00FFFFFF)|(this.Amb(Adv,41,
60)<<24));this.Aen.L((this.Aen.AR&0x00FFFFFF)|(this.Amb(Adv,61,80)<<24));this.Aeo.
L((this.Aeo.AR&0x00FFFFFF)|(this.Amb(Adv,81,100)<<24));}},A3f:function(){var F;if(
!!this.Q){if((F=this.Q,F[1].call(F[0]))>80)this.Vr=this.Aeo;else if((F=this.Q,F[
1].call(F[0]))>60)this.Vr=this.Aen;else if((F=this.Q,F[1].call(F[0]))>40)this.Vr=
this.T3;else if((F=this.Q,F[1].call(F[0]))>20)this.Vr=this.T2;else this.Vr=this.
OQ;}else this.Vr=null;},_Init:function(aArg){C.OS._Init.call(this,aArg);A.acg.AL.
_Init.call(this.Aen={I:this},0);A.acg.AL._Init.call(this.Aeo={I:this},0);this.__proto__=
C.MD;this.H(Aik);this.N_.H(Aik);this.OQ.H(AlC);this.T2.H(Af2);this.T3.H(AoS);this.
Aen.H(AoT);this.Aen.L(A.jb.E5);this.Aeo.H(AoU);this.Aeo.L(A.jb.E5);this.J(this.Aen
,0);this.J(this.Aeo,0);this.N_.Ax(A.aaL(A.ach.ANw));},_Done:function(){this.__proto__=
C.OS;this.Aen._Done();this.Aeo._Done();C.OS._Done.call(this);},_ReInit:function(
){C.OS._ReInit.call(this);this.Aen._ReInit();this.Aeo._ReInit();},_Mark:function(
D){var B;C.OS._Mark.call(this,D);if((B=this.Aen)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aeo)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::BatteryIndicatorBig"
};C.AVY={Oq:null,LE:null,Als:null,Aag:null,Aaf:null,CS:function(){this.An();},Init:
function(aArg){var B;A.zX([this,this.Aqo],[B=A._GetAutoObject(A.Device.Device),B.
ATA,B.A1p],0);A.zX([this,this.Aqo],[B=A._GetAutoObject(A.Device.Device),B.ATD,B.
A1r],0);A.zX([this,this.Aqo],[B=A._GetAutoObject(A.Device.Device),B.A_m,B.Bcx],0
);A.pe([this,this.Aqo],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.GK(this
);this.AB3(this);this.BDY(this);this.DL(this);},BCf:function(G){A._GetAutoObject(
A.Device.Device).Atj();},Aqo:function(G){this.An();},GK:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:case 1:case 2:case 3:case 5:case 6:case 7:this.
Aag.Y(false);break;case 4:{var A4V;if(!A._GetAutoObject(A.Device.Device).AfM)A4V=
0;else A4V=((A._GetAutoObject(A.Device.Device).Ayq*100)/A._GetAutoObject(A.Device.
Device).AfM)|0;this.Aag.By(A4V);this.Aag.Y(true);}break;default:A.ab5("%s%e",AlD
,A._GetAutoObject(A.Device.Device).SyncState);}},BDY:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:case 1:case 2:case 3:case 4:case 5:case 6:{this.
Background.L(A.jb.CM);this.LE.L(A.jb.Text);this.Oq.L(A.jb.Text);}break;case 7:{this.
Background.L(A.jb.Gn);this.LE.L(A.jb.Bm);this.Oq.L(A.jb.Bm);}break;default:A.ab5(
"%s%e",AlD,A._GetAutoObject(A.Device.Device).SyncState);}},DL:function(G){switch(
A._GetAutoObject(A.Device.Device).SyncState){case 1:case 2:case 3:case 4:case 5:
case 0:case 6:{this.N.C5(null);this.N.CF=null;this.N.CT(A.jV);this.N.Ce=null;}break;
case 7:{this.N.C5(null);this.N.CF=null;this.N.CT(A.aaR(A.acf.Ok));this.N.Ce=[this
,this.BCf];}break;default:A.ab5("%s%e",AlD,A._GetAutoObject(A.Device.Device).SyncState
);}},AB3:function(G){switch(A._GetAutoObject(A.Device.Device).SyncState){case 0:
case 6:this.LE.R(A.aaR(A.acf.Brb));break;case 1:this.LE.R(A.aaR(A.acf.Bq_));break;
case 2:this.LE.R(A.aaR(A.acf.Bq7));break;case 3:this.LE.R(A.aaR(A.acf.Bq$));break;
case 4:this.LE.R((A.aaR(A.acf.Bq9)+AoV)+A._GetAutoObject(A.Device.Helper).MY(A._GetAutoObject(
A.Device.Helper).MY(A.aaR(A.acf.BpI),NJ,A._GetAutoObject(A.Device.Device).Ayq.toFixed(
)),AoW,A._GetAutoObject(A.Device.Device).AfM.toFixed()));break;case 5:this.LE.R(
A.aaR(A.acf.Bra));break;case 7:this.LE.R(A.aaR(A.acf.Bq8));break;default:A.ab5("%s%e"
,AlD,A._GetAutoObject(A.Device.Device).SyncState);}},_Init:function(aArg){C.AB._Init.
call(this,aArg);C.CG._Init.call(this.Oq={I:this},0);C.CG._Init.call(this.LE={I:this
},0);A.acg.Ap._Init.call(this.Als={I:this},0);A.acs.AD4._Init.call(this.Aag={I:this
},0);A.acs.AD5._Init.call(this.Aaf={I:this},0);this.__proto__=C.AVY;this.N.Y(true
);this.Oq.H(AyF);this.Oq.R(A.aaR(A.acf.Oq));this.LE.A1(0x3F);this.LE.H(AWT);this.
LE.A6(0x12);this.Als.H(AWU);this.Als.L(A.jb.AW);this.Aag.H(AWV);this.Aag.Aq(false
);this.Aag.By(0);this.Aaf.BoY(0);this.Aaf.A$O(0);this.Aaf.A$M(A.jb.AW);this.Aaf.
A$L(0);this.Aaf.AGC(AHX);this.J(this.Oq,0);this.J(this.LE,0);this.J(this.Als,0);
this.J(this.Aag,0);this.Oq.S(A.aaL(A.fl.EN));this.Oq.AZ(A.aaL(A.fl.Ag));this.Oq.
Co(A.aaL(A.fl.Ak));this.LE.S(A.aaL(A.fl.Ag));this.LE.AZ(A.aaL(A.fl.Ak));this.LE.
Co(A.aaL(A.fl.Bi));this.Als.Ax(A.aaL(A.ach.ARD));this.Aag.OnSetAppearance(this.Aaf
);this.Aaf.A$N(A.aaL(A.ach.Ob));this.Aaf.A$K(A.aaL(A.ach.Ob));this.Init(aArg);},
_Done:function(){this.__proto__=C.AB;this.Oq._Done();this.LE._Done();this.Als._Done(
);this.Aag._Done();this.Aaf._Done();C.AB._Done.call(this);},_ReInit:function(){C.
AB._ReInit.call(this);this.Oq._ReInit();this.LE._ReInit();this.Als._ReInit();this.
Aag._ReInit();this.Aaf._ReInit();this.Oq.R(A.aaR(A.acf.Oq));this.Oq.S(A.aaL(A.fl.
EN));this.Oq.AZ(A.aaL(A.fl.Ag));this.Oq.Co(A.aaL(A.fl.Ak));this.LE.S(A.aaL(A.fl.
Ag));this.LE.AZ(A.aaL(A.fl.Ak));this.LE.Co(A.aaL(A.fl.Bi));this.CS();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Oq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.LE)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Als)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aag)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aaf)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SyncScreen"};C.ArD={_Init:function(aArg){
C.ADU._Init.call(this,aArg);this.__proto__=C.ArD;this.A$b(false);},_className:"Application::HeaderScannedAnimalId"
};C.Gender={Animal:null,GenderToString:null,BL:A.abi(3,0,{0:2,2:1}),Dx:function(
){return 3;},C9:function(aIndex){if(aIndex>=3)return-1;return this.BL.Get(aIndex
);},Ge:function(aIndex){return this.GenderToString.BU(this.C9(aIndex));},D0:function(
A8){var O=0;while(O<3){if(this.BL.Get(O)===A8)return O;O=O+1;}return-1;},H_:function(
){var O=0;var max=-1;while(O<3){if(this.BL.Get(O)>max)max=this.BL.Get(O);O=O+1;}
return max;},Au:function(E){C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.J7(
E);},Md:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.z$([this,
this.Agq],[B=this.Animal,B.WW,B.J7],0);this.Animal=E;if(!!this.Animal)A.zX([this
,this.Agq],[B=this.Animal,B.WW,B.J7],0);A.pe([this,this.Agq],this);},Agq:function(
G){if(!!this.Animal)this.Q=this.Animal.Gender;else this.Q=2;A.abo([this,this.Cb,
this.Cd],0);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.GenderToString.
_Init.call(this.GenderToString={I:this},0);(this.BL=[]).__proto__=C.Gender.BL;this.
__proto__=C.Gender;},_Done:function(){this.__proto__=C.AC;this.GenderToString._Done(
);C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.GenderToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.GenderToString)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::Gender"};C.BirthType={Animal:null,BirthTypeToString:
null,BL:A.abi(4,0,{1:1,2:2,3:3}),Dx:function(){return 4;},C9:function(aIndex){if(
aIndex>=4)return-1;return this.BL.Get(aIndex);},Ge:function(aIndex){return this.
BirthTypeToString.BU(this.C9(aIndex));},D0:function(A8){var O=0;while(O<4){if(this.
BL.Get(O)===A8)return O;O=O+1;}return-1;},H_:function(){var O=0;var max=-1;while(
O<4){if(this.BL.Get(O)>max)max=this.BL.Get(O);O=O+1;}return max;},Au:function(E){
C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.AkR(E);},A2u:function(G){if(!!
this.Animal)this.Q=this.Animal.BirthType;else this.Q=0;A.abo([this,this.Cb,this.
Cd],0);},Md:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.z$([this
,this.A2u],[B=this.Animal,B.ATe,B.AkR],0);this.Animal=E;if(!!this.Animal)A.zX([this
,this.A2u],[B=this.Animal,B.ATe,B.AkR],0);A.pe([this,this.A2u],this);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.BirthTypeToString._Init.call(this.BirthTypeToString={
I:this},0);(this.BL=[]).__proto__=C.BirthType.BL;this.__proto__=C.BirthType;},_Done:
function(){this.__proto__=C.AC;this.BirthTypeToString._Done();C.AC._Done.call(this
);},_ReInit:function(){C.AC._ReInit.call(this);this.BirthTypeToString._ReInit();
},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.BirthTypeToString)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::BirthType"};C.AnimalType={Animal:null,AcO:null,Dx:
function(){return A._GetAutoObject(A.Device.Helper).Aei.MX;},C9:function(aIndex){
if(aIndex>=A._GetAutoObject(A.Device.Helper).Aei.MX)return-1;return A._GetAutoObject(
A.Device.Helper).Aei.Get(aIndex);},Ge:function(aIndex){return this.AcO.BU(this.C9(
aIndex));},D0:function(A8){var O=0;while(O<A._GetAutoObject(A.Device.Helper).Aei.
MX){if(A._GetAutoObject(A.Device.Helper).Aei.Get(O)===A8)return O;O=O+1;}return-
1;},H_:function(){var O=0;var max=-1;while(O<A._GetAutoObject(A.Device.Helper).U1.
MX){if(A._GetAutoObject(A.Device.Helper).U1.Get(O)>max)max=A._GetAutoObject(A.Device.
Helper).U1.Get(O);O=O+1;}return max;},Au:function(E){C.AC.Au.call(this,E);if(!!this.
Animal)this.Animal.EF(E);},A2n:function(G){if(!!this.Animal)this.Q=this.Animal.AnimalType;
else this.Q=0;A.abo([this,this.Cb,this.Cd],0);},Md:function(E){var B;if(this.Animal===
E)return;if(!!this.Animal)A.z$([this,this.A2n],[B=this.Animal,B.Qc,B.EF],0);this.
Animal=E;if(!!this.Animal)A.zX([this,this.A2n],[B=this.Animal,B.Qc,B.EF],0);A.pe([
this,this.A2n],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
AnimalTypeToString._Init.call(this.AcO={I:this},0);this.__proto__=C.AnimalType;}
,_Done:function(){this.__proto__=C.AC;this.AcO._Done();C.AC._Done.call(this);},_ReInit:
function(){C.AC._ReInit.call(this);this.AcO._ReInit();},_Mark:function(D){var B;
C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.AcO)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalType"
};C.AVD={Init:function(aArg){var B;A.pe([this,this.Af6],this);A.zX([this,this.Af6
],[B=A._GetAutoObject(A.Device.Device),B.Asg,B.AtV],0);},A40:function(G){A._GetAutoObject(
A.Device.Device).AV(38,true,A.jV,0,[this,this.BcP]);},A4z:function(G){var B;var At=(
A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))A._GetAutoObject(
A.Device.Device).As6(this);},A2N:function(G){var F;if(this.A_===1){var BR=this.D_;
this.D_=this.D_-10;if(this.D_<this.Amj)this.D_=this.Amj;if(this.D_<A._GetAutoObject(
A.Device.Device).Ac4)this.D_=A._GetAutoObject(A.Device.Device).Ac4;if(this.DX!==
BR){if(!!this.J_)(F=this.J_,F[2].call(F[0],this.D_));A.abo(this.J_,0);}}if(this.
A_===2){var BR=this.DX;this.DX=this.DX-10;if(this.DX<this.D_)this.DX=this.D_;if(
this.DX!==BR){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.DX));A.abo(this.J9,0);
}}this.DL(this);this.An();},A3o:function(G){var F;if(this.A_===1){var BR=this.D_;
this.D_=this.D_+10;if(this.D_>this.DX)this.D_=this.DX;if(this.D_!==BR){if(!!this.
J_)(F=this.J_,F[2].call(F[0],this.D_));A.abo(this.J_,0);}}if(this.A_===2){var BR=
this.DX;this.DX=this.DX+10;if(this.DX>this.Ame)this.DX=this.Ame;if(this.DX!==BR){
if(!!this.J9)(F=this.J9,F[2].call(F[0],this.DX));A.abo(this.J9,0);}}this.DL(this
);this.An();},GK:function(G){this.P8.R(AHY+A._GetAutoObject(A.Device.Converter).
Alo(this.D_));this.P9.R(AHY+A._GetAutoObject(A.Device.Converter).Alo(this.DX));this.
SV.R(A._GetAutoObject(A.acj.Temperature).Amc());},A3h:function(At1){if(At1===1)return this.
P8;else if(At1===2)return this.P9;else return null;},_Init:function(aArg){C.AcN.
_Init.call(this,aArg);this.__proto__=C.AVD;this.Ame=5000;this.Amj=3000;this.T(A.
aaR(A.acf.Ar7));this.Background.H(Af3);this.V.H(BC);this.V.R(A.aaR(A.acf.AHx));this.
V.A6(0x12);this.Init(aArg);},_ReInit:function(){C.AcN._ReInit.call(this);this.T(
A.aaR(A.acf.Ar7));this.V.R(A.aaR(A.acf.AHx));},_className:"Application::SettingsItemThresholdsTemp"
};C.EE={Background:null,_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.
AL._Init.call(this.Background={I:this},0);this.__proto__=C.EE;this.H(BC);this.Background.
H(BC);this.Background.L(A.jb.CM);this.J(this.Background,0);},_Done:function(){this.
__proto__=A.Core.P;this.Background._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Background._ReInit();},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::ListHeadline"};C.Rating={AQ:null,Abu:null,Aby:null,Abw:
null,Background:null,Abt:null,Abx:null,Abv:null,Aj2:null,Asb:null,V9:null,A4:0,BBX:
function(G){if(this.Aj2.CR===6){if(this.A4===1)this.An_(2);else if(this.A4===2)this.
An_(3);else this.An_(1);}else if(this.Aj2.CR===7){if(this.A4===3)this.An_(2);else
if(this.A4===2)this.An_(1);else this.An_(3);}},An_:function(E){if(this.A4===E)return;
this.A4=E;switch(this.A4){case 3:this.Background.H(this.Abt.M);break;case 2:this.
Background.H(this.Abx.M);break;case 1:this.Background.H(this.Abv.M);break;default:
this.Background.H(AoX);}},H3:function(G){var B;if(!!this.AQ)(B=this.AQ)?B[1].call(
B[0],this):null;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Hr._Init.
call(this.Abu={I:this},0);A.acg.Hr._Init.call(this.Aby={I:this},0);A.acg.Hr._Init.
call(this.Abw={I:this},0);A.acg.Ap._Init.call(this.Background={I:this},0);A.acg.
AeJ._Init.call(this.Abt={I:this},0);A.acg.AeJ._Init.call(this.Abx={I:this},0);A.
acg.AeJ._Init.call(this.Abv={I:this},0);A.Core.BH._Init.call(this.Aj2={I:this},0
);A.Core.BH._Init.call(this.Asb={I:this},0);A.Graphics.ANo._Init.call(this.V9={I:
this},0);this.__proto__=C.Rating;this.H(AWW);this.Abu.H(AHZ);this.Abu.L(A.jb.Text
);this.Abu.An8(AlE);this.Abu.NC(3);this.Abu.Y(true);this.Aby.H(AH0);this.Aby.L(A.
jb.Text);this.Aby.An8(AlE);this.Aby.NC(3);this.Aby.Y(true);this.Abw.H(AH1);this.
Abw.L(A.jb.Text);this.Abw.An8(AlE);this.Abw.NC(3);this.Abw.Y(true);this.Background.
H(AoX);this.Background.L(A.jb.AW);this.Abt.H(AHZ);this.Abt.L(A.jb.E5);this.Abt.An8(
AlE);this.Abt.Y(true);this.Abx.H(AH0);this.Abx.L(A.jb.Ie);this.Abx.An8(AlE);this.
Abx.Y(true);this.Abv.H(AH1);this.Abv.L(A.jb.Gn);this.Abv.An8(AlE);this.Abv.Y(true
);this.Aj2.Filter=147;this.Asb.Filter=1;this.V9.Bnw(360);this.V9.BoL(22);this.V9.
BoW(2);this.J(this.Abu,0);this.J(this.Aby,0);this.J(this.Abw,0);this.J(this.Background
,0);this.J(this.Abt,0);this.J(this.Abx,0);this.J(this.Abv,0);this.Abu.ZO(this.V9
);this.Aby.ZO(this.V9);this.Abw.ZO(this.V9);this.Background.Ax(A.aaL(A.ach.Oa));
this.Abt.ZO(this.V9);this.Abx.ZO(this.V9);this.Abv.ZO(this.V9);this.Aj2.BI=[this
,this.BBX];this.Asb.BI=[this,this.H3];},_Done:function(){this.__proto__=A.Core.P;
this.Abu._Done();this.Aby._Done();this.Abw._Done();this.Background._Done();this.
Abt._Done();this.Abx._Done();this.Abv._Done();this.Aj2._Done();this.Asb._Done();
this.V9._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Abu._ReInit();this.Aby._ReInit();this.Abw._ReInit();this.Background.
_ReInit();this.Abt._ReInit();this.Abx._ReInit();this.Abv._ReInit();this.Aj2._ReInit(
);this.Asb._ReInit();this.V9._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Abu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aby)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Abw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Abt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abx).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Abv)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aj2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Asb)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.V9)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Rating"
};C.As8={AkG:null,AsT:null,Background:null,Uc:null,T_:null,Ack:null,Acj:null,Aci:
null,AcS:null,AcR:null,AcQ:null,AcJ:null,AcI:null,Acc:null,Acb:null,Acy:null,Acx:
null,Are:null,Init:function(aArg){},Blv:function(G){this.Ack.R(AWX);this.Acj.R(A.
jV);this.Aci.R(A.jV);this.AcS.R(AH2);this.AcR.R(A.jV);this.AcQ.R(A.jV);this.AcJ.
R(A.jV);this.AcI.R(A.jV);this.Acc.R(A.jV);this.Acb.R(A.jV);this.Acy.R(A.jV);this.
Acx.R(A.jV);},Bpp:function(G){this.T_.Y(true);this.Uc.Y(true);var IO=this.Iu();if(
!IO)return;this.Uc.R(IO.GetFPS().toFixed()+AWY);this.T_.R(AWZ);this.T_.L(0xFFFFFFFF
);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Core.Timer._Init.call(
this.AkG={I:this},0);A.Core.Timer._Init.call(this.AsT={I:this},0);A.acg.AL._Init.
call(this.Background={I:this},0);A.acg.Text._Init.call(this.Uc={I:this},0);A.acg.
Text._Init.call(this.T_={I:this},0);A.acg.Text._Init.call(this.Ack={I:this},0);A.
acg.Text._Init.call(this.Acj={I:this},0);A.acg.Text._Init.call(this.Aci={I:this}
,0);A.acg.Text._Init.call(this.AcS={I:this},0);A.acg.Text._Init.call(this.AcR={I:
this},0);A.acg.Text._Init.call(this.AcQ={I:this},0);A.acg.Text._Init.call(this.AcJ={
I:this},0);A.acg.Text._Init.call(this.AcI={I:this},0);A.acg.Text._Init.call(this.
Acc={I:this},0);A.acg.Text._Init.call(this.Acb={I:this},0);A.acg.Text._Init.call(
this.Acy={I:this},0);A.acg.Text._Init.call(this.Acx={I:this},0);A.acg.AL._Init.call(
this.Are={I:this},0);this.__proto__=C.As8;this.H(AaA);this.Aq(false);this.AkG.Qe(
2000);this.AkG.W0(1);this.AkG.Aq(true);this.AsT.Aq(true);this.Background.A1(0x3F
);this.Background.H(AaA);this.Background.L(0x78000000);this.Uc.H(AW0);this.Uc.A6(
0x14);this.Uc.R(A.jV);this.Uc.L(0xFFFFFC00);this.Uc.Y(false);this.T_.H(AW1);this.
T_.A6(0x11);this.T_.R(A.jV);this.T_.Y(false);this.Ack.H(AH3);this.Ack.A6(0x11);this.
Ack.R(A.jV);this.Acj.H(AtA);this.Acj.A6(0x11);this.Acj.R(A.jV);this.Aci.H(AH4);this.
Aci.A6(0x14);this.Aci.R(A.jV);this.AcS.H(AH5);this.AcS.A6(0x11);this.AcS.R(A.jV);
this.AcR.H(AyG);this.AcR.A6(0x11);this.AcR.R(A.jV);this.AcQ.H(AH6);this.AcQ.A6(0x14
);this.AcQ.R(A.jV);this.AcJ.H(AyH);this.AcJ.A6(0x11);this.AcJ.R(A.jV);this.AcI.H(
AW2);this.AcI.A6(0x14);this.AcI.R(A.jV);this.Acc.H(AW3);this.Acc.A6(0x11);this.Acc.
R(A.jV);this.Acb.H(AW4);this.Acb.A6(0x14);this.Acb.R(A.jV);this.Acy.H(AW5);this.
Acy.A6(0x11);this.Acy.R(A.jV);this.Acx.H(AH7);this.Acx.A6(0x14);this.Acx.R(A.jV);
this.Are.H(AW6);this.J(this.Background,0);this.J(this.Uc,0);this.J(this.T_,0);this.
J(this.Ack,0);this.J(this.Acj,0);this.J(this.Aci,0);this.J(this.AcS,0);this.J(this.
AcR,0);this.J(this.AcQ,0);this.J(this.AcJ,0);this.J(this.AcI,0);this.J(this.Acc,
0);this.J(this.Acb,0);this.J(this.Acy,0);this.J(this.Acx,0);this.J(this.Are,0);this.
AkG.MT=[this,this.Blv];this.AsT.MT=[this,this.Bpp];this.Uc.S(A.aaL(A.fl.Ak));this.
T_.S(A.aaL(A.fl.Ak));this.Ack.S(A.aaL(A.fl.Ak));this.Acj.S(A.aaL(A.fl.Ak));this.
Aci.S(A.aaL(A.fl.Ak));this.AcS.S(A.aaL(A.fl.Ak));this.AcR.S(A.aaL(A.fl.Ak));this.
AcQ.S(A.aaL(A.fl.Ak));this.AcJ.S(A.aaL(A.fl.Ak));this.AcI.S(A.aaL(A.fl.Ak));this.
Acc.S(A.aaL(A.fl.Ak));this.Acb.S(A.aaL(A.fl.Ak));this.Acy.S(A.aaL(A.fl.Ak));this.
Acx.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;
this.AkG._Done();this.AsT._Done();this.Background._Done();this.Uc._Done();this.T_.
_Done();this.Ack._Done();this.Acj._Done();this.Aci._Done();this.AcS._Done();this.
AcR._Done();this.AcQ._Done();this.AcJ._Done();this.AcI._Done();this.Acc._Done();
this.Acb._Done();this.Acy._Done();this.Acx._Done();this.Are._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.AkG._ReInit();this.
AsT._ReInit();this.Background._ReInit();this.Uc._ReInit();this.T_._ReInit();this.
Ack._ReInit();this.Acj._ReInit();this.Aci._ReInit();this.AcS._ReInit();this.AcR.
_ReInit();this.AcQ._ReInit();this.AcJ._ReInit();this.AcI._ReInit();this.Acc._ReInit(
);this.Acb._ReInit();this.Acy._ReInit();this.Acx._ReInit();this.Are._ReInit();this.
Uc.S(A.aaL(A.fl.Ak));this.T_.S(A.aaL(A.fl.Ak));this.Ack.S(A.aaL(A.fl.Ak));this.Acj.
S(A.aaL(A.fl.Ak));this.Aci.S(A.aaL(A.fl.Ak));this.AcS.S(A.aaL(A.fl.Ak));this.AcR.
S(A.aaL(A.fl.Ak));this.AcQ.S(A.aaL(A.fl.Ak));this.AcJ.S(A.aaL(A.fl.Ak));this.AcI.
S(A.aaL(A.fl.Ak));this.Acc.S(A.aaL(A.fl.Ak));this.Acb.S(A.aaL(A.fl.Ak));this.Acy.
S(A.aaL(A.fl.Ak));this.Acx.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P.
_Mark.call(this,D);if((B=this.AkG)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AsT).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Uc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T_)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ack)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Acj)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Aci)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AcS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcR)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AcQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcJ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AcI)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Acc)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Acb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Acy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Acx)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Are)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ResourceMonitor"
};C.AHe={FQ:null,Dn:null,Av:null,JF:null,HQ:null,UD:null,Bc:null,SK:null,GB:null
,GA:null,Gb:0,A_:0,Bk4:false,Init:function(aArg){},Aj:function(Ae){C.Dv.Aj.call(
this,Ae);this.Hz.Y(false);this.H$.Y(false);if(!!this.Dn){this.SK.R(this.Av.Format(
M2));this.UD.R(this.Av.Format(AyI));}if(this.A_===1){this.HQ.Y(true);this.HQ.H(this.
SK.M);this.HQ.L(A.jb.Bm);this.SK.L(this.Background.AR);this.UD.L(A.jb.Bm);}else if(
this.A_===2){this.HQ.Y(true);this.HQ.H(this.UD.M);this.HQ.L(A.jb.Bm);this.SK.L(A.
jb.Bm);this.UD.L(this.Background.AR);}else{this.HQ.Y(false);this.SK.L(this.V.AR);
this.Bc.L(this.V.AR);this.UD.L(this.V.AR);}},QN:function(G){if(this.FM===1)A.pe([
this,this.Vw],this);else if(this.FM===4)A.pe([this,this.Ai3],this);else if(this.
FM===5)A.pe([this,this.AiP],this);C.Dv.QN.call(this,G);},Km:function(G){switch(this.
A_){case 0:C.Dv.Km.call(this,G);break;case 2:break;default:this.AdR(this);}},Kh:
function(G){switch(this.A_){case 0:C.Dv.Kh.call(this,G);break;default:this.AiO(this
);}},AdT:function(G){var F;if(!!this.Dn)this.UK((F=this.Dn,F[1].call(F[0])));},Act:
function(E){if(A.aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdT],this.Dn
,0);this.Dn=E;if(!!E)A.zX([this,this.AdT],E,0);if(!!E)A.pe([this,this.AdT],this);
},UK:function(E){if(this.Gb===E)return;this.Gb=E;this.Av.Initialize(this.Gb);this.
An();},AdR:function(G){this.FM=1;this.An();if(this.Bo.Bw){A.pe([this,this.Vw],this
);this.Bo.Aq(false);}this.Bo.Aq(true);},Vw:function(G){this.Ez(this.A_+1);},Amv:
function(G){this.FM=4;this.An();if(this.Bo.Bw){A.pe([this,this.Ai3],this);this.Bo.
Aq(false);}this.Bo.Aq(true);},Amu:function(G){this.FM=5;this.An();if(this.Bo.Bw){
A.pe([this,this.AiP],this);this.Bo.Aq(false);}this.Bo.Aq(true);},Ai3:function(G){
var B;var F;var BR=this.Gb;if(this.A_===1)this.Av.An3(this.Av.Ake+1);if(this.A_===
2)this.Av.An6(this.Av.Awx+1);this.Av.An9(0);this.UK(((B=(this.Av.J5()|0))<0)?B+0x100000000:
B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.
Dn,0);}},AiP:function(G){var B;var F;var BR=this.Gb;if(this.A_===1)this.Av.An3(this.
Av.Ake-1);if(this.A_===2)this.Av.An6(this.Av.Awx-1);this.Av.An9(0);this.UK(((B=(
this.Av.J5()|0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn,F[
2].call(F[0],this.Gb));A.abo(this.Dn,0);}},DL:function(G){var F;if(!this.N)return;
switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N
,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeV));(F=this.N,F[1].call(
F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vw];}break;case 2:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.
N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Ans
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiO];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Alc((F=this.N,F[1].call(F[
0])));}},F0:function(G){this.Ez(1);},Hf:function(G){this.Ez(0);},Ez:function(ES){
var F;if(!this.A_)this.FQ.AjY((F=this.N,F[1].call(F[0])));this.A_=ES;this.Bk4=true;
if((this.A_<0)||(this.A_>2))this.A_=0;this.DL(this);this.GB.Bw=!!this.A_;this.GA.
Bw=!!this.A_;this.An();},AiO:function(G){if(this.A_>1)this.Ez(this.A_-1);},_Init:
function(aArg){C.Dv._Init.call(this,aArg);A.Core.Bp._Init.call(this.Av={I:this},
0);A.Core.BH._Init.call(this.JF={I:this},0);A.acg.AL._Init.call(this.HQ={I:this}
,0);A.acg.Text._Init.call(this.UD={I:this},0);A.acg.Text._Init.call(this.Bc={I:this
},0);A.acg.Text._Init.call(this.SK={I:this},0);A.Core.BH._Init.call(this.GB={I:this
},0);A.Core.BH._Init.call(this.GA={I:this},0);this.__proto__=C.AHe;this.H(Tv);this.
V.R(AW7);this.V.L(A.jb.Bm);this.Hz.Y(false);this.H$.Y(false);this.JF.Filter=1;this.
HQ.H(AW8);this.HQ.L(0x55FFFFFF);this.UD.H(AW9);this.UD.Jk(true);this.Bc.H(AW_);this.
Bc.A6(0x14);this.Bc.R(AW$);this.SK.H(AXa);this.SK.Jk(true);this.SK.A6(0x14);this.
GB.Filter=4;this.GB.Bw=false;this.GA.Filter=5;this.GA.Bw=false;this.J(this.HQ,0);
this.J(this.UD,0);this.J(this.Bc,0);this.J(this.SK,0);this.JF.BI=[this,this.AdR];
this.UD.S(A.aaL(A.fl.EN));this.Bc.S(A.aaL(A.fl.EN));this.SK.S(A.aaL(A.fl.EN));this.
GB.BI=[this,this.Amv];this.GB.D3=[this,this.Ai3];this.GA.BI=[this,this.Amu];this.
GA.D3=[this,this.AiP];this.FQ=A._NewObject(C.AeO,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.Dv;this.Av._Done();this.JF._Done();this.HQ._Done();this.UD._Done(
);this.Bc._Done();this.SK._Done();this.GB._Done();this.GA._Done();C.Dv._Done.call(
this);},_ReInit:function(){C.Dv._ReInit.call(this);this.Av._ReInit();this.JF._ReInit(
);this.HQ._ReInit();this.UD._ReInit();this.Bc._ReInit();this.SK._ReInit();this.GB.
_ReInit();this.GA._ReInit();this.UD.S(A.aaL(A.fl.EN));this.Bc.S(A.aaL(A.fl.EN));
this.SK.S(A.aaL(A.fl.EN));},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((
B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Dn)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Av)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JF
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HQ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.UD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.SK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GB)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemTime"
};C.CG={B_:null,Anj:null,Art:null,Eq:null,Text:null,String:A.jV,BeU:A.jV,Ks:0x12
,ALP:0,AR:0xFFFFFFFF,On:0,AVk:0,Baj:0,BeV:true,G6:function(CP){var LY=(A.Core.ASf.
isPrototypeOf(CP)?CP:null);if(!!LY)this.BD9(this);return A.Core.P.G6.call(this,CP
);},Bl:function(aSize){A.Core.P.Bl.call(this,aSize);A.pe([this,this.AjI],this);}
,De:function(aFilter){return A.abh(this.Text.De(),this.M.slice(0,2));},R:function(
E){if(this.String===E)return;this.String=E;if(this.BeV){this.BeU=E;this.BeV=false;
}this.ALP=E.length;A.pe([this,this.AjI],this);},S:function(E){if(this.B_===E)return;
this.B_=E;A.pe([this,this.AjI],this);},AZ:function(E){if(this.Anj===E)return;this.
Anj=E;A.pe([this,this.AjI],this);},Co:function(E){if(this.Art===E)return;this.Art=
E;A.pe([this,this.AjI],this);},A6:function(E){if(E===this.Ks)return;this.Ks=E;this.
Text.A6(E);},AjI:function(G){var B;var ALV=0;if(!this.ALP){this.Text.Y(false);return;
}this.Text.Y(true);this.Text.R(this.String);this.Text.LC(false);if(!!this.B_){ALV=
this.B_.YJ(this.String,0,this.ALP);if(ALV<(((B=this.M)[2]-B[0])-(2*this.Text.Jn)
)){this.Text.S(this.B_);this.Text.AxE(this.On);return;}}this.Text.LC(true);if(!!
this.Anj){ALV=this.Anj.YJ(this.String,0,this.ALP);this.Text.S(this.Anj);this.Text.
AxE(this.AVk);if((ALV<(((B=this.M)[2]-B[0])-(2*this.Text.Jn)))&&(((B=this.Text.De(
))[3]-B[1])<=((B=this.M)[3]-B[1])))return;}if(!!this.Art){this.Text.S(this.Art);
if(((B=this.Text.De())[3]-B[1])>((B=this.M)[3]-B[1]))this.Text.AxE((((this.Text.
B_.Ascent+this.Text.B_.Descent)*75)/100)|0);}},L:function(E){if(E===this.AR)return;
this.AR=E;this.Text.L(E);},BD9:function(G){this.R(this.BeU);},Rn:function(E){if(
A.aa0(this.Eq,E))return;this.Eq=E;this.Text.Rn(E);},ATc:function(){return A.abh(
this.Text.De(),this.M.slice(0,2));},AfB:function(Apm){return A.abf(this.M.slice(
0,2),this.Text.AfB(Apm));},AxE:function(E){if(this.On===E)return;this.On=E;A.pe([
this,this.AjI],this);},BoN:function(E){if(this.AVk===E)return;this.AVk=E;A.pe([this
,this.AjI],this);},BoO:function(E){if(this.Baj===E)return;this.Baj=E;A.pe([this,
this.AjI],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text.
_Init.call(this.Text={I:this},0);this.__proto__=C.CG;this.H(AH8);this.Aq(false);
this.Text.A1(0x3F);this.Text.H(AH8);this.Text.R(Pq);this.J(this.Text,0);},_Done:
function(){this.__proto__=A.Core.P;this.Text._Done();A.Core.P._Done.call(this);}
,_ReInit:function(){A.Core.P._ReInit.call(this);this.Text._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Anj)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Art)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AutoSizeText"
};C.Akc={Z:null,IX:null,Ae6:null,Jg:null,Nq:null,Ae0:null,Ae5:null,Ae4:null,Ae1:
null,Ae3:null,Ae2:null,Ns:null,Oc:null,ML:null,Dh:function(E){C.YK.Dh.call(this,
E);this.IX.L(E);this.Ae6.L(E);this.Jg.L(E);this.Nq.L(E);this.ML.L(E);this.Ae0.L(
E);this.Ns.L(E);this.Oc.L(E);this.Ae5.L(E);this.Ae4.L(E);this.Ae1.L(E);this.Ae3.
L(E);this.Ae2.L(E);},DY:function(G){C.YK.DY.call(this,G);this.X4(8,1,this.Nq);this.
X4(12,1,this.ML);this.X4(11,1,this.Ae0);this.X4(7,1,this.Ns);this.X4(14,1,this.Oc
);this.X4(1,4,this.IX);this.X4(1,1,this.Ae6);this.X4(4,1,this.Jg);this.X4(22,1,this.
Ae5);this.X4(26,1,this.Ae4);this.X4(30,1,this.Ae1);this.X4(19,1,this.Ae3);this.X4(
31,1,this.Ae2);this.Text.Y(!this.Z.Ua(null,0x1));},X4:function(AJ5,Ed,Agh){var ABK=
false;if(!!A._GetAutoObject(A.Device.Device).Am.Filter){var AdE=A._GetAutoObject(
A.Device.Device).Am.Filter.DN(AJ5,Ed);if(!!AdE){ABK=true;switch(AJ5){case 14:{var
AzV=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(AdE)?AdE:null);if(!!AzV)Agh.
Ax(A._GetAutoObject(A.Device.Converter).A6c(AzV.A4));}break;case 7:{var AzV=(A.Device.
GenderFilterCriterion.isPrototypeOf(AdE)?AdE:null);if(!!AzV)Agh.Ax(A._GetAutoObject(
A.Device.Converter).Anl(AzV.A4));}break;case 1:if(Ed===4)Agh.Ax(A.aaL(A.ach.AEh)
);else if(AdE.Operator===4)ABK=false;break;case 22:switch(AdE.Operator){case 0:case
3:Agh.Ax(A.aaL(A.ach.ARl));break;default:Agh.Ax(A.aaL(A.ach.Aki));}break;case 26:
switch(AdE.Operator){case 0:case 3:Agh.Ax(A.aaL(A.ach.ARj));break;default:Agh.Ax(
A.aaL(A.ach.Av9));}break;default:;}}else if((AJ5===1)&&(Ed===4)){ABK=true;Agh.Ax(
A.aaL(A.ach.AeW));}}else if((AJ5===1)&&(Ed===4)){ABK=true;Agh.Ax(A.aaL(A.ach.AeW
));}Agh.Y(ABK);},_Init:function(aArg){C.YK._Init.call(this,aArg);A.Core.Z._Init.
call(this.Z={I:this},0);A.acg.Ap._Init.call(this.IX={I:this},0);A.acg.Ap._Init.call(
this.Ae6={I:this},0);A.acg.Ap._Init.call(this.Jg={I:this},0);A.acg.Ap._Init.call(
this.Nq={I:this},0);A.acg.Ap._Init.call(this.Ae0={I:this},0);A.acg.Ap._Init.call(
this.Ae5={I:this},0);A.acg.Ap._Init.call(this.Ae4={I:this},0);A.acg.Ap._Init.call(
this.Ae1={I:this},0);A.acg.Ap._Init.call(this.Ae3={I:this},0);A.acg.Ap._Init.call(
this.Ae2={I:this},0);A.acg.Ap._Init.call(this.Ns={I:this},0);A.acg.Ap._Init.call(
this.Oc={I:this},0);A.acg.Ap._Init.call(this.ML={I:this},0);this.__proto__=C.Akc;
this.Z.A1(0x3F);this.Z.H(AH9);this.Z.J6(3);this.IX.H(AH_);this.Ae6.H(AtB);this.Ae6.
Af(true);this.Jg.H(AyJ);this.Jg.Af(true);this.Nq.H(AXb);this.Nq.Af(true);this.Ae0.
H(AXc);this.Ae0.Af(true);this.Ae5.H(AH$);this.Ae5.Af(true);this.Ae4.H(AH$);this.
Ae4.Af(true);this.Ae1.H(AXd);this.Ae1.Af(true);this.Ae3.H(AIa);this.Ae3.Af(true);
this.Ae2.H(AIa);this.Ae2.Af(true);this.Ns.H(AIb);this.Ns.Af(true);this.Oc.H(AIc);
this.Oc.Af(true);this.Text.R(A.aaR(A.acf.None));this.ML.H(AIb);this.ML.Af(true);
this.Iz(this.Gy,-3);this.Iz(this.D4,-3);this.Iz(this.A$,-3);this.Iz(this.AP,-2);
this.J(this.Z,-2);this.J(this.IX,-2);this.J(this.Ae6,-2);this.J(this.Jg,-2);this.
J(this.Nq,-2);this.J(this.Ae0,-2);this.J(this.Ae5,-2);this.J(this.Ae4,-2);this.J(
this.Ae1,-2);this.J(this.Ae3,-2);this.J(this.Ae2,-2);this.J(this.Ns,-2);this.J(this.
Oc,-2);this.J(this.ML,0);this.IX.Ax(A.aaL(A.ach.AeW));this.Ae6.Ax(A.aaL(A.ach.AQ_
));this.Jg.Ax(A.aaL(A.ach.AQw));this.Nq.Ax(A.aaL(A.ach.AEc));this.Ae0.Ax(A.aaL(A.
ach.Ahr));this.Ae5.Ax(A.aaL(A.ach.Aki));this.Ae4.Ax(A.aaL(A.ach.Av9));this.Ae1.Ax(
A.aaL(A.ach.AQ7));this.Ae3.Ax(A.aaL(A.ach.AQ8));this.Ae2.Ax(A.aaL(A.ach.AQ6));this.
Ns.Ax(A.aaL(A.ach.AEe));this.Oc.Ax(A.aaL(A.ach.Awb));this.ML.Ax(A.aaL(A.ach.AEk)
);},_Done:function(){this.__proto__=C.YK;this.Z._Done();this.IX._Done();this.Ae6.
_Done();this.Jg._Done();this.Nq._Done();this.Ae0._Done();this.Ae5._Done();this.Ae4.
_Done();this.Ae1._Done();this.Ae3._Done();this.Ae2._Done();this.Ns._Done();this.
Oc._Done();this.ML._Done();C.YK._Done.call(this);},_ReInit:function(){C.YK._ReInit.
call(this);this.Z._ReInit();this.IX._ReInit();this.Ae6._ReInit();this.Jg._ReInit(
);this.Nq._ReInit();this.Ae0._ReInit();this.Ae5._ReInit();this.Ae4._ReInit();this.
Ae1._ReInit();this.Ae3._ReInit();this.Ae2._ReInit();this.Ns._ReInit();this.Oc._ReInit(
);this.ML._ReInit();this.Text.R(A.aaR(A.acf.None));},_Mark:function(D){var B;C.YK.
_Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IX)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ae6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ae0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae5)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ae4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ae3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae2)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ns)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Oc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ML)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderFilter"};C.AmW={Ic:null,CD:function(G){if(A._GetAutoObject(
A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HO().toFixed(),0,null);this.Ic.Gu();this.Ic.OnSetAnimalId(A.
_GetAutoObject(A.Device.Helper).W.Id);C.Rw.CD.call(this,G);},Aoz:function(){C.Rw.
Aoz.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case 3:{this.
Background.L(A._GetAutoObject(A.acj.Temperature).BA6(A._GetAutoObject(A.Device.Helper
).W.AnimalType,A._GetAutoObject(A.Device.Device).LI));this.C$.L(A._GetAutoObject(
A.acj.Temperature).BA9(A._GetAutoObject(A.Device.Helper).W.AnimalType,A._GetAutoObject(
A.Device.Device).LI));this.J0.L(A._GetAutoObject(A.acj.Temperature).BA7(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LI));this.HJ.L(A.
_GetAutoObject(A.acj.Temperature).BA8(A._GetAutoObject(A.Device.Helper).W.AnimalType
,A._GetAutoObject(A.Device.Device).LI));this.MZ.L(this.J0.AR);this.TemperatureUnit.
L(this.J0.AR);}break;default:;}},Aaj:function(){C.Rw.Aaj.call(this);switch(A._GetAutoObject(
A.Device.Device).MeasureState){case 3:{this.N.Cu(A.aaL(A.ach.ARw));this.N.C6(A.aaL(
A.ach.Ant));}break;case 4:{this.N.Cu(null);this.N.C6(A.aaL(A.ach.Awj));}break;default:;
}},Xc:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
case 1:if((A._GetAutoObject(A.Device.Device).LI>3240)&&(A._GetAutoObject(A.Device.
Device).LI<5460)){A._GetAutoObject(A.Device.Device).Ah9();A._GetAutoObject(A.Device.
Device).UpdateMeasureState(3);}break;case 3:{this.Ic.OnSetTemperature(A._GetAutoObject(
A.Device.Device).LI);var B3=A._GetAutoObject(A.Device.Converter).Atl(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LI);this.Ic.OnSetRatingTemperature(
B3);this.Ic.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();
}break;case 4:this.ALj(this);break;default:;}},Alj:function(G){C.Rw.Alj.call(this
,G);switch(A._GetAutoObject(A.Device.Device).MeasureState){case 3:A._GetAutoObject(
A.Device.Device).Dr(9);break;case 4:this.ALj(this);break;default:;}},Ayw:function(
){C.Rw.Ayw.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
3:this.J0.R(A._GetAutoObject(A.acj.Temperature).BBe(A._GetAutoObject(A.Device.Helper
).W.AnimalType,A._GetAutoObject(A.Device.Device).LI));break;default:;}},Ayx:function(
){C.Rw.Ayx.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
3:{A._GetAutoObject(A.Device.Device).W1(A._GetAutoObject(A.acj.Temperature).BA_(
A._GetAutoObject(A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).
LI));this.Jq.Aq(true);}break;case 4:{A._GetAutoObject(A.Device.Device).W1(16711680
);this.Jq.Aq(true);}break;default:this.Jq.Aq(false);}},AVx:function(){this.C$.Ax(
A.aaL(A.ach.Awi));this.C$.Cx(A._GetAutoObject(A.acj.Temperature).BBf(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LI));this.Oa.Cx(
0);},_Init:function(aArg){C.Rw._Init.call(this,aArg);this.__proto__=C.AmW;this.Du(
C.IV);this.Ic=A._NewObject(A.Device.Rating,0);},_Mark:function(D){var B;C.Rw._Mark.
call(this,D);if((B=this.Ic)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::AnimalActionTemperatureScreen"
};C.AhW={Om:null,DM:null,It:null,Bc:null,Au9:null,String:A.jV,Ayk:A.jV,MO:7,Akx:
2,K6:0,AVK:false,Init:function(aArg){},Bl:function(aSize){A.Core.P.Bl.call(this,
aSize);this.DM.H([0,0,aSize[0]-this.Akx,(aSize[1]/2)|0]);if(aSize[1]<=40)this.DM.
S(A.aaL(A.fl.Bi));else this.DM.S(A.aaL(A.fl.Ak));this.It.S(this.DM.B_);this.It.H(
this.DM.M);this.Bc.H([].concat([0,aSize[1]-2],aSize));A.pe([this,this.W5],this);
},R:function(E){if(this.String===E)return;this.String=E;this.DM.R(E);},AhS:function(
E){if(this.Ayk===E)return;this.Ayk=E;this.It.R(E);},Acs:function(E){this.MO=E;if(
E<10)this.AT4(2);else if(E<40)this.AT4(1);else this.AT4(0);A.pe([this,this.W5],this
);},W5:function(G){var B;while(!!this.Bc.Ai)this.HT(this.Bc.Ai);if(this.MO>1){var
Adz=this.APt();var A2$=this.APr();var Ap4=(((B=this.M)[3]-B[1])/2)|0;var x1;var x2;
var AAB;var ALJ;var AuI;var AmC=null;if(!!this.Om&&(this.Om.A0>0))AmC=this.Om.La;
while((Adz>=A2$)&&(Adz>0)){var Auh=A._NewObject(C.AjS,0);x1=Math.round(((((B=this.
M)[2]-B[0])-this.Akx)*(((Adz-A2$)/86400)|0))/this.MO)|0;x2=Math.round(((((B=this.
M)[2]-B[0])-this.Akx)*((((Adz-A2$)/86400)|0)+1))/this.MO)|0;while(!!AmC&&(AmC.Timestamp>=
Adz)){if(AmC.Timestamp<(Adz+86400))Auh.OM(AmC.A4,AmC.Timestamp);AmC=AmC.Ai;}var AuU=
0;if(Auh.A0>0)AuU=((((((B=this.M)[3]-B[1])/2)|0)-((B=this.Bc.M)[3]-B[1]))/Auh.A0
)|0;else if(this.MO<10){AuU=((((B=this.M)[3]-B[1])/2)|0)-((B=this.Bc.M)[3]-B[1]);
AuI=A._NewObject(A.acg.Text,0);AuI.H([x1,Ap4,x2,Ap4+AuU]);AuI.S(A.aaL(A.fl.Bi));
AuI.L(A.jb.Text);AuI.R(A.aaR(A.acf.Afy));this.J(AuI,0);}var AKx=Auh.La;var O=0;while(
!!AKx){if(O>=Auh.A0)throw new Error(AXe);AAB=A._NewObject(A.acg.AL,0);AAB.L(A._GetAutoObject(
A.acj.Assessment).QK(AKx.A4));if(O===(Auh.A0-1))AAB.H([x1,Ap4+(O*AuU),x2,this.Bc.
M[1]]);else AAB.H([x1,Ap4+(O*AuU),x2,Ap4+((O+1)*AuU)]);this.J(AAB,0);AKx=AKx.Ai;
O=O+1;}if(this.AVK){var BzO=A._GetAutoObject(A.Device.Helper).Aq5(A._GetAutoObject(
A.Device.Helper).Dq());var BzN=A._GetAutoObject(A.Device.Helper).Aq5(Adz);if(BzO===
BzN){var AMa=A._NewObject(A.acg.AeJ,0);AMa.L(A.jb.Text);var Bfh=(x1+this.Akx)+(((
x2-x1)/2)|0);AMa.H([Bfh-4,this.Bc.M[1]-4,Bfh+4,this.Bc.M[1]]);AMa.ZO(this.Au9);this.
J(AMa,0);}}Adz=Adz-86400;if(this.Akx>0){ALJ=A._NewObject(A.acg.AL,0);ALJ.H([x1,Ap4
,x1+this.Akx,Ap4+((((B=this.M)[3]-B[1])/2)|0)]);ALJ.L(A.jb.Bc);this.J(ALJ,0);}}}
},Acu:function(E){this.Om=E;A.pe([this,this.W5],this);},AT4:function(E){if(this.
Akx===E)return;this.Akx=E;A.pe([this,this.W5],this);},Dh:function(E){if(this.K6===
E)return;this.K6=E;this.DM.L(E);this.It.L(E);},APr:function(){var B;return this.
APt()-(((((B=this.MO)<0)?B+0x100000000:B)-1)*86400);},APt:function(){return A._GetAutoObject(
A.Device.Converter).Aib();},BoS:function(E){if(this.AVK===E)return;this.AVK=E;A.
pe([this,this.W5],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.
acg.Text._Init.call(this.DM={I:this},0);A.acg.Text._Init.call(this.It={I:this},0
);A.acg.AL._Init.call(this.Bc={I:this},0);C.Ayu._Init.call(this.Au9={I:this},0);
this.__proto__=C.AhW;this.H(BC);this.Aq(false);this.DM.H(AId);this.DM.Hp(5);this.
DM.A6(0x11);this.DM.L(A.jb.Text);this.It.H(AId);this.It.Hp(5);this.It.A6(0x14);this.
It.L(A.jb.Text);this.Bc.H(AXf);this.Bc.L(A.jb.Bc);this.K6=A.jb.Text;this.Au9.H(AXg
);this.J(this.DM,0);this.J(this.It,0);this.J(this.Bc,0);this.DM.S(A.aaL(A.fl.Ak)
);this.It.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=A.
Core.P;this.DM._Done();this.It._Done();this.Bc._Done();this.Au9._Done();A.Core.P.
_Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.DM._ReInit(
);this.It._ReInit();this.Bc._ReInit();this.Au9._ReInit();this.DM.S(A.aaL(A.fl.Ak
));this.It.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P._Mark.call(this,
D);if((B=this.Om)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DM)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.It)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Au9)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RatingHistoryItem"};C.A6i={Ai:null,Timestamp:0,A4:0,_Init:function(
aArg){this.__proto__=C.A6i;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::AssessmentRecord"};C.AjS={La:null,Na:null,A0:0,OM:
function(A8,QB){var Hj;Hj=A._NewObject(C.A6i,0);Hj.A4=A8;Hj.Timestamp=QB;if(!this.
La){this.La=Hj;this.Na=Hj;this.A0=1;}else{this.Na.Ai=Hj;this.Na=Hj;this.A0=this.
A0+1;}},_Init:function(aArg){this.__proto__=C.AjS;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
La)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Na)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::AssessmentRecordList"};C.En={Z:null,Ay:null,Init:function(
aArg){A.pe([this,this.M3],this);},DG:function(G){var B;var Fm=0;var X=this.AW;switch(
this.Cs.CR){case 6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;
default:;}X=this.Q1(X,Fm,0x414);if(!!X)this.Bb(X);if(!!X&&((X.U&0x400)===0x400))
this.Z.HM(X,true,null,null);this.DL(this);},Amt:function(G){A._GetAutoObject(C.A7
).FD();},Aqn:function(G){var B;if(!!(C.Cn.isPrototypeOf(B=this.AW)?B:null).AgT)A.
pe((C.Cn.isPrototypeOf(B=this.AW)?B:null).AgT,this);},Fo:function(G){var B;this.
Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.
Z.Bs[1]);},DL:function(G){var B;var G2=(C.Cn.isPrototypeOf(B=this.AW)?B:null);if(
!!G2){this.N.HA(A.jV);this.N.CT(G2.Ayn);this.N.Jp.C1(255);this.N.GZ.C1(G2.AxV);this.
N.AFL(G2.AvX);this.N.An1(G2.Ank);this.N.C5(G2.AQ1);this.N.C6(G2.ArM);G2.A4f(this
);}},M3:function(s){this.DL(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);
A.Core.Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.
__proto__=C.En;this.Background.H(Qw);this.Background.L(A.jb.CW);this.N.H(Vh);this.
N.Aq(false);this.N.Y(true);this.Z.H(Fi);this.Z.J6(1);this.Ay.H(IC);this.J(this.Z
,0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Z._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.Z._ReInit();this.Ay._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DeviceScreen"
};C.AUO={NW:null,ATJ:null,Aem:null,V3:null,GY:null,PopupTimeout:null,Acz:null,Ag4:
null,PopupIdToString:null,Auc:null,Text:A.jV,Ak5:A.jV,AKQ:A.jV,Alq:0,ALX:-1,AzT:-
1,ALq:0,AUQ:0,A3k:false,CS:function(){this.A$H(this.PopupIdToString.BU(this.AUQ)
);},Init:function(aArg){this.Bql(this);},Bh6:function(G){var B;if(this.Alq>0){this.
A$V((this.Alq/1000)|0);this.PopupTimeout.W0(0);this.PopupTimeout.Qe(1000);this.PopupTimeout.
StartTimer(this);}else this.PopupTimeout.Ayj(this);},Bh2:function(G){var Ne=this.
Text;var Agk=this.Ak5;var ALo=A.abi(16,A.jV,null);var index=0;var AzO=0;while(Agk
!==A.jV){AzO=Agk.indexOf(A.Device.PopupParamSeparator,0);if(AzO!==-1){ALo.Set(index
,A.ab1(Agk,AzO,(Agk.length-AzO)+1));Agk=A.ab1(Agk,0,AzO+1);index=index+1;if(index>=
16){A.ab5("%s",(AXh+Agk)+AXi);Agk=A.jV;}}else{ALo.Set(index,Agk);Agk=A.jV;}}index=
0;while(index<Ne.length){if((Ne.charCodeAt(index)||0)===0x7B){var BeT=Ne.indexOf(
String.fromCharCode(0x7D),index);if(BeT===-1){A.ab5("%s",(((AXj+Ne)+AXk)+index.toFixed(
))+AfY);index=Ne.length;}else{var BgL=(BeT-index)-1;var A4R=A.abW(Ne,index+1,BgL
);var ALn=A.wz(A4R,-1,10);Ne=A.ab1(Ne,index,BgL+2);if(A4R===AXl)this.Bo_(index);
else if(((ALn>0)&&(ALn<=16))&&(this.Ak5!==A.jV)){Ne=A.abU(Ne,ALo.Get(ALn-1),index
);if(this.A3k===true)this.Bo9(A.wz(ALo.Get(ALn-1),0,10));}else A.ab5("%s",(AXm+A4R
)+AXn);}}index=index+1;}this.Bo8(Ne);},CD:function(G){A.pe([this,this.Bh6],this);
},Aj:function(Ae){var B;this.Aem.H(A.aaT(this.GY.De(),Ail));this.V3.H(A.aaT(this.
GY.De(),Ail));if(!!this.NW){this.NW.H(A.abM(this.NW.M,this.GY.M[0]));this.NW.H(A.
abO(this.NW.M,this.GY.M[3]+10));this.NW.H(A.abL(this.NW.M,(B=this.GY.M)[2]-B[0])
);this.NW.H(A.abI(this.NW.M,8));this.Aem.H(A.abh(A.aaT(this.GY.De(),Ail),AIe));this.
V3.H(A.abh(A.aaT(this.GY.De(),Ail),AIe));}else{this.Aem.H(A.aaT(this.GY.De(),Ail
));this.V3.H(A.aaT(this.GY.De(),Ail));}},DG:function(G){var JN=(A.Core.BH.isPrototypeOf(
G)?G:null);if((JN.CR===4)&&((this.V3.M[1]+this.M[1])<this.M[1])){this.GY.H(A.abO(
this.GY.M,this.GY.M[1]+28));this.An();}else if((JN.CR===5)&&((this.V3.M[3]+this.
M[1])>this.N.M[1])){this.GY.H(A.abO(this.GY.M,this.GY.M[1]-28));this.An();}if((JN.
CR===6)&&!!this.D2().CF)this.D2().AFU(1);else if((JN.CR===7)&&!!this.D2().Ce)this.
D2().AFU(3);},H3:function(G){switch(this.D2().AhI){case 1:this.Amt(this);break;case
3:this.Aqn(this);break;case 2:this.AA$(this);break;case 0:break;default:A.ab5("%s%e"
,AXo,this.D2().AhI);}},Amt:function(G){var B;(B=this.D2().CF)?B[1].call(B[0],this
):null;},Aqn:function(G){var B;(B=this.D2().Ce)?B[1].call(B[0],this):null;},AA$:
function(G){var B;(B=this.D2().Cf)?B[1].call(B[0],this):null;},L4:function(G){this.
N.IY.L((this.N.IY.AR&0x00FFFFFF)|(100<<24));},E7:function(G){var B;this.PopupTimeout.
Ayj(this);},A$H:function(E){if(this.Text===E)return;this.Text=E;A.pe([this,this.
Bh2],this);},BCk:function(G){var B;this.A$V(this.AzT-1);if(this.AzT<=0){this.PopupTimeout.
Ayj(this);(B=this.ATJ)?B[1].call(B[0],this):null;}},A$J:function(E){if(this.Alq===
E)return;this.Alq=E;A.pe([this,this.Bh6],this);},A$u:function(E){if(this.Ak5===E
)return;this.Ak5=E;A.pe([this,this.Bh2],this);},Bo8:function(E){if(this.AKQ===E)
return;this.AKQ=E;this.AB3(this);this.BzV(this);},AB3:function(G){if((this.AzT!==-
1)&&(this.ALX!==-1)){var BAN=this.Auc.Format(AXp);this.GY.R(A.abU(this.AKQ,BAN,this.
ALX));}else this.GY.R(this.AKQ);this.GY.H(AIf);},Bo_:function(E){if(this.ALX===E
)return;this.ALX=E;this.AB3(this);},A$V:function(E){if(this.AzT===E)return;this.
AzT=E;this.Auc.AGn(E);A.pe([this,this.AB3],this);},BzV:function(G){this.GY.De();
if(this.GY.M[1]<=this.M[1])this.GY.H(A.abO(this.GY.M,28));this.An();},A$X:function(
E){if(this.A3k===E)return;this.A3k=E;if(E===true)A.pe([this,this.BCW],this);},BCW:
function(G){if(!this.NW){this.NW=A._NewObject(A.acs.AD4,0);this.NW.Gh(0);this.NW.
EZ(100);this.NW.OnSetAppearance(this.Acz);this.J(this.NW,0);this.AhZ(this.NW,this.
GY);}this.NW.By(this.ALq);},Bo9:function(E){if(this.ALq===E)return;this.ALq=E;if(
!!this.NW)this.NW.By(this.ALq);},Bql:function(G){var B;this.N.C1(0);this.Ag4.Aom(
this);},BoH:function(E){if(this.AUQ===E)return;this.AUQ=E;},_Init:function(aArg){
C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.Aem={I:this},0);A.acg.BY._Init.
call(this.V3={I:this},0);A.acg.Text._Init.call(this.GY={I:this},0);A.Core.Timer.
_Init.call(this.PopupTimeout={I:this},0);A.acs.AD5._Init.call(this.Acz={I:this},
0);A.acl.Gp._Init.call(this.Ag4={I:this},0);A.Device.PopupIdToString._Init.call(
this.PopupIdToString={I:this},0);A.Core.Bp._Init.call(this.Auc={I:this},0);this.
__proto__=C.AUO;var B;this.H(Cg);this.Background.H(Fi);this.Background.L(0x88FFFFFF
);this.Background.Y(false);this.Eo.Aq(false);this.Eo.Y(false);this.Aem.H(AIg);this.
Aem.L(A.jb.CM);this.V3.H(AIg);this.V3.NC(2);this.V3.L(A.jb.Text);this.GY.H(AIf);
this.GY.Hp(10);this.GY.Jk(true);this.GY.Bo6(0);this.GY.LC(true);this.GY.L(A.jb.Text
);this.PopupTimeout.Qe(0);this.Acz.A$O(0);this.Acz.A$M(A.jb.AW);this.Acz.A$L(0);
this.Acz.AGC(AHX);this.Ag4.HS(1);this.Ag4.B5=255;this.Ag4.Cy=0;this.Iz(this.Eo,-
1);this.J(this.Aem,0);this.J(this.V3,0);this.J(this.GY,0);this.GY.S(A.aaL(A.fl.Ag
));this.PopupTimeout.MT=[this,this.BCk];this.Acz.A$N(A.aaL(A.ach.Ob));this.Acz.A$K(
A.aaL(A.ach.Ob));this.Ag4.Q=[B=this.N,B.AwU,B.A1i];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Aem._Done();this.V3._Done();this.GY._Done();this.PopupTimeout.
_Done();this.Acz._Done();this.Ag4._Done();this.PopupIdToString._Done();this.Auc.
_Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.
Aem._ReInit();this.V3._ReInit();this.GY._ReInit();this.PopupTimeout._ReInit();this.
Acz._ReInit();this.Ag4._ReInit();this.PopupIdToString._ReInit();this.Auc._ReInit(
);this.GY.S(A.aaL(A.fl.Ag));this.CS();},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.NW)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ATJ)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aem)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.V3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GY)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.PopupTimeout)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Acz).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Ag4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.PopupIdToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Auc)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::PopUpWindow"};C.KZ={Aj:function(Ae
){C.Cn.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=A.jb.Text;
G1=A.jb.Bm;}if(!this.LX){this.Background.L(FX);this.V.L(A.jb.Anu);}else if(this.
QO){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(this.KU){this.Background.
L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}},_Init:function(
aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.KZ;},_className:"Application::DarkThemeMenuItem"
};C.AnJ={AdX:0,_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.
AnJ;},_className:"Application::MenuItemPopUp"};C.OverlayMenu={Aa4:function(G){A.
_GetAutoObject(A.Device.Device).Dr(0);},Lx:function(){if(!this.BS){this.BS=A._NewObject(
C.N,0);this.BS.Ce=[this,this.A4g];this.BS.Cf=null;this.BS.CF=[this,this.Aa4];this.
BS.CT(A.aaR(A.acf.Ok));this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.AeU));}return this.
BS;},A4g:function(G){var B;if(!!(C.Cn.isPrototypeOf(B=this.AW)?B:null))(C.Cn.isPrototypeOf(
B=this.AW)?B:null).H3(this);},CD:function(G){},AJq:function(s){this.CD(s);},E7:function(
G){},Ay_:function(s){this.E7(s);},_Init:function(aArg){C.AbH._Init.call(this,aArg
);this.__proto__=C.OverlayMenu;},_className:"Application::OverlayMenu"};C.AQq={Wt:
null,Y9:null,Y0:null,Init:function(aArg){this.Bb(this.Wt);},TJ:function(G){var Aa=(
C.Cn.isPrototypeOf(G)?G:null);if(!Aa)return;if(Aa===this.Y9)A._GetAutoObject(A.Device.
Device).AV(6,true,A.jV,0,[this,this.BC_]);else if(Aa===this.Wt)A._GetAutoObject(
A.Device.Device).AV(9,true,A.jV,0,[this,this.BDt]);else if(Aa===this.Y0)A._GetAutoObject(
C.A7).Cc(4);else throw new Error(AtC);A._GetAutoObject(A.Device.Device).Dr(0);},
BC_:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(
At.PopupState===7))A._GetAutoObject(A.Device.Device).AG0();},BDt:function(G){var
At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))
A._GetAutoObject(A.Device.Device).Aya();},_Init:function(aArg){C.OverlayMenu._Init.
call(this,aArg);C.KZ._Init.call(this.Wt={I:this},0);C.KZ._Init.call(this.Y9={I:this
},0);C.KZ._Init.call(this.Y0={I:this},0);this.__proto__=C.AQq;this.H(AaA);this.Wt.
H(BC);this.Wt.Aq(true);this.Wt.T(A.aaR(A.acf.BaB));this.Wt.Bh(true);this.Y9.H(HC
);this.Y9.Aq(true);this.Y9.T(A.aaR(A.acf.Bai));this.Y9.Bh(true);this.Y0.H(Pr);this.
Y0.Aq(true);this.Y0.T(A.aaR(A.acf.Td));this.Y0.Bh(true);this.J(this.Wt,0);this.J(
this.Y9,0);this.J(this.Y0,0);this.Wt.AQ=[this,this.TJ];this.Y9.AQ=[this,this.TJ];
this.Y0.AQ=[this,this.TJ];this.Init(aArg);},_Done:function(){this.__proto__=C.OverlayMenu;
this.Wt._Done();this.Y9._Done();this.Y0._Done();C.OverlayMenu._Done.call(this);}
,_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Wt._ReInit();this.Y9._ReInit(
);this.Y0._ReInit();this.Wt.T(A.aaR(A.acf.BaB));this.Y9.T(A.aaR(A.acf.Bai));this.
Y0.T(A.aaR(A.acf.Td));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);
if((B=this.Wt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y9)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Y0)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HomeOverlayMenu"
};C.GN={Aa0:null,OverlayMenu:null,W9:null,A5a:null,Lm:null,A4Q:null,Ak7:null,Oj:
null,AAH:100,BdM:false,Init:function(aArg){var B;A.zX([this,this.Bgd],[B=A._GetAutoObject(
A.Device.Device),B.AwV,B.Azh],0);A.zX([this,this.Bf_],[B=A._GetAutoObject(A.Device.
Device),B.ATo,B.A1g],0);A.zX([this,this.A3_],[B=A._GetAutoObject(A.Device.Device
),B.AwI,B.Aza],0);A.zX([this,this.BBS],[B=A._GetAutoObject(A.Device.Device),B.AwF
,B.Ay$],0);A.zX([this,this.BBT],[B=A._GetAutoObject(A.Device.Device),B.A9D,B.Bcc
],0);A.zX([this,this.Aqo],[B=A._GetAutoObject(A.Device.Device),B.ATA,B.A1p],0);A.
zX([this,this.Bgt],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vo],0);A.pe([this
,this.Bgd],this);A.pe([this,this.Bf_],this);A.pe([this,this.Aqo],this);A.pe([this
,this.Bgt],this);this.A5a.Au([B=this.W9,B.AE8,B.ZG]);this.J(this.W9,0);this.Bb(this.
W9);this.Bzy(this);},Aj:function(Ae){},Bf_:function(G){var B;if(A._GetAutoObject(
A.Device.Device).AEU){if(!this.Aa0){this.Aa0=A._NewObject(C.As8,0);this.Aa0.H(A.
abJ(this.Aa0.M,this.W9.M.slice(0,2)));this.Aa0.H(A.abO(this.Aa0.M,this.W9.M[3]-((
B=this.Aa0.M)[3]-B[1])));this.J(this.Aa0,1);}}else{if(!!this.Aa0)this.HT(this.Aa0
);this.Aa0=null;}},Bgd:function(G){switch(A._GetAutoObject(A.Device.Device).OverlayMenu
){case 0:this.Dr(null);break;case 1:this.Dr(A._NewObject(C.AQq,0));break;case 8:
this.Dr(A._NewObject(C.AMI,0));break;case 2:this.Dr(A._NewObject(C.AMF,0));break;
case 3:this.Dr(A._NewObject(C.AMM,0));break;case 4:this.Dr(A._NewObject(C.AU9,0)
);break;case 5:this.Dr(A._NewObject(C.AWF,0));break;case 6:this.Dr(A._NewObject(
C.AUJ,0));break;case 7:this.Dr(A._NewObject(C.AmY,0));break;case 11:this.Dr(A._NewObject(
C.ANe,0));break;case 12:this.Dr(A._NewObject(C.ANd,0));break;case 9:this.Dr(A._NewObject(
C.ASA,0));break;case 10:this.Dr(A._NewObject(C.AM$,0));break;case 14:this.Dr(A._NewObject(
C.ASw,0));break;case 15:this.Dr(A._NewObject(C.ASx,0));break;case 13:this.Dr(A._NewObject(
C.ASy,0));break;case 16:this.Dr(A._NewObject(C.ANz,0));break;case 17:this.Dr(A._NewObject(
C.AUY,0));break;default:throw new Error(AXq+A._GetAutoObject(A.Device.Device).OverlayMenu.
toFixed());}},Dr:function(E){var B;if(this.OverlayMenu===E)return;if(!!this.OverlayMenu
){A._GetAutoObject(C.W3).Asl(null);this.Oj.Arj(this.OverlayMenu,A._GetAutoObject(
C.Ayd),null,null,[B=this.OverlayMenu,B.Ay_],null,true);this.Bb(this.W9);}this.OverlayMenu=
E;if(!!this.OverlayMenu){this.Oj.Ak9(this.OverlayMenu,A._GetAutoObject(C.Ayc),null
,null,null,null,null,[B=this.OverlayMenu,B.AJq],null,false);this.Bb(this.Oj);A._GetAutoObject(
C.W3).Asl(this.OverlayMenu.Lx());}else if(!!this.Lm){this.Bb(this.Oj);A._GetAutoObject(
C.W3).Asl(this.Lm.AkM().Lx());}},AhN:function(E){var B;if(this.Lm===E)return;if(
!!this.Lm){A._GetAutoObject(C.W3).Asl(null);this.Oj.Arj(this.Lm.AkM(),A._GetAutoObject(
C.AfD),null,null,[B=this.Lm.AkM(),B.Ay_],null,false);this.Bb(this.W9);}this.Lm=E;
if(!!this.Lm){this.Oj.Ak9(this.Lm.AkM(),A._GetAutoObject(C.AfD),null,null,null,null
,null,[this,this.Bm5],null,false);this.Bb(this.Oj);A._GetAutoObject(C.W3).Asl(this.
Lm.AkM().Lx());}else if(!!this.OverlayMenu){this.Bb(this.Oj);A._GetAutoObject(C.
W3).Asl(this.OverlayMenu.Lx());}},Bzy:function(G){var B;var F;this.J(this.A4Q,0);(
F=A._GetAutoObject(C.W3),F.H(A.abO(F.M,((B=this.M)[3]-B[1])-((B=A._GetAutoObject(
C.W3).M)[3]-B[1]))));this.ZW(this.Oj);},A3_:function(G){if(A._GetAutoObject(A.Device.
Device).Am5)switch(A._GetAutoObject(A.Device.Device).Iq){case 4:case 38:case 5:break;
case 39:A._GetAutoObject(C.A7).Acw(4);break;default:if(A._GetAutoObject(A.Device.
Device).Abr<98)A._GetAutoObject(C.A7).Cc(4);}else{this.AAH=100;this.BdW();}},BBS:
function(G){this.BdW();},BdW:function(){if(!A._GetAutoObject(A.Device.Device).Am5
){if(A._GetAutoObject(A.Device.Device).Abr<=2){if(this.AAH>2)switch(A._GetAutoObject(
A.Device.Device).Iq){case 38:break;case 4:case 39:A._GetAutoObject(C.A7).Acw(38);
break;default:A._GetAutoObject(C.A7).Cc(38);}}else if(A._GetAutoObject(A.Device.
Device).Abr<=10){if(this.AAH>10)switch(A._GetAutoObject(A.Device.Device).Iq){case
39:break;case 4:case 38:A._GetAutoObject(C.A7).Acw(39);break;default:A._GetAutoObject(
C.A7).Cc(39);}}else if(A._GetAutoObject(A.Device.Device).Abr<=20){if(this.AAH>20
)switch(A._GetAutoObject(A.Device.Device).Iq){case 39:break;case 4:case 38:A._GetAutoObject(
C.A7).Acw(39);break;default:A._GetAutoObject(C.A7).Cc(39);}}else switch(A._GetAutoObject(
A.Device.Device).Iq){case 38:case 4:case 39:A._GetAutoObject(C.A7).FD();break;default:;
}this.AAH=A._GetAutoObject(A.Device.Device).Abr;}},BBT:function(G){switch(A._GetAutoObject(
A.Device.Device).Aq8){case 0:break;case 1:{A._GetAutoObject(A.Device.Device).AV(
40,true,A.jV,0,null);A._GetAutoObject(A.Device.Device).AnY(0);}break;case 2:{A._GetAutoObject(
A.Device.Device).AV(75,true,A.jV,0,null);A._GetAutoObject(A.Device.Device).AnY(0
);}break;default:A.ab5("%s",AXr+A._GetAutoObject(A.Device.Device).Aq8.toFixed());
}},Aqo:function(G){switch(A._GetAutoObject(A.Device.Device).SyncState){case 1:{A.
_GetAutoObject(A.Device.Device).Dr(0);A._GetAutoObject(C.A7).Cc(5);}break;case 0:
if(A._GetAutoObject(A.Device.Device).Iq===5)A._GetAutoObject(C.A7).Acw(3);break;
default:;}},Bgt:function(G){switch(A._GetAutoObject(A.Device.Device).Qm.Aai){case
0:case 1:case 2:A._GetAutoObject(A.Device.Device).UP(false);break;case 5:{A._GetAutoObject(
A.Device.Device).W1(65535);A._GetAutoObject(A.Device.Device).UP(true);}break;case
3:{A._GetAutoObject(A.Device.Device).W1(255);A._GetAutoObject(A.Device.Device).UP(
true);}break;case 4:{A._GetAutoObject(A.Device.Device).W1(16776960);A._GetAutoObject(
A.Device.Device).UP(true);}break;case 6:{A._GetAutoObject(A.Device.Device).W1(16711935
);A._GetAutoObject(A.Device.Device).UP(true);}break;default:A.ab5("%s",AXs+A._GetAutoObject(
A.Device.Device).Qm.Aai.toFixed());}this.Bo7(A._GetAutoObject(A.Device.Helper).AR3(
));},Bm5:function(G){var B;this.Lm.AkM().CD(this);this.Lm.BCi(this);},Bo7:function(
E){if(this.BdM===E)return;this.BdM=E;if(E){if(A._GetAutoObject(A.Device.Device).
Iq===3)A._GetAutoObject(C.A7).Cc(27);else if(A._GetAutoObject(A.Device.Device).Iq
!==27)A._GetAutoObject(A.Device.Device).AV(111,true,A.jV,0,null);}else if(A._GetAutoObject(
A.Device.Device).Iq===27)A._GetAutoObject(A.Device.Device).AV(112,true,A.jV,0,[this
,this.A17]);},A17:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null
);if((!!At&&(At.Id===112))&&(At.PopupState===7))A._GetAutoObject(C.A7).Acw(85);}
,Bl8:function(){return this.Lm;},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);C.Ak7._Init.call(this.Ak7={I:this},0);C.Oj._Init.call(this.Oj={I:this},0);this.
__proto__=C.GN;this.H(Cg);this.Oj.H(Qw);this.J(this.Oj,0);this.W9=A._NewObject(C.
W9,0);this.A5a=A._GetAutoObject(C.A7);this.Ak7.AOg=[this,this.Bl8,this.AhN];this.
A4Q=A._GetAutoObject(C.W3);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.
P;this.Ak7._Done();this.Oj._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Ak7._ReInit();this.Oj._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Aa0)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.OverlayMenu)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.W9)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.A5a)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Lm)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.A4Q)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Ak7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Oj)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Content"};C.AbH={A$8:
null,BS:null,N:null,Cs:null,AnB:null,AnD:null,Q$:null,AnC:null,Anz:null,AnF:null
,AnA:null,DG:function(G){var Fm=0;var X=this.AW;switch(this.Cs.CR){case 6:Fm=2;break;
case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.Q1(X,Fm,0x14
);if(!!X)this.Bb(X);},BcN:function(s){this.DG(s);},Amt:function(G){var D8=(A.Core.
BH.isPrototypeOf(G)?G:null);if(D8.AcH&&(this.D2().As3===false))return;A.pe(this.
D2().CF,this);},AJD:function(s){this.Amt(s);},Aqn:function(G){var D8=(A.Core.BH.
isPrototypeOf(G)?G:null);if(D8.AcH&&(this.D2().ZV===false))return;A.pe(this.D2().
Ce,this);},AJF:function(s){this.Aqn(s);},H3:function(G){if(this.Q$.AcH)return;},
AlM:function(s){this.H3(s);},AA$:function(G){var D8=(A.Core.BH.isPrototypeOf(G)?
G:null);if(D8.AcH&&(this.D2().W6===false))return;A.pe(this.D2().Cf,this);},AJE:function(
s){this.AA$(s);},D2:function(){if(!!this.Lx())return this.BS;else return this.N;
},Lx:function(){return this.BS;},Gv:function(E){this.A$8=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);C.N._Init.call(this.N={I:this},0);A.Core.BH._Init.
call(this.Cs={I:this},0);A.Core.BH._Init.call(this.AnB={I:this},0);A.Core.BH._Init.
call(this.AnD={I:this},0);A.Core.BH._Init.call(this.Q$={I:this},0);A.Core.BH._Init.
call(this.AnC={I:this},0);A.Core.BH._Init.call(this.Anz={I:this},0);A.Core.BH._Init.
call(this.AnF={I:this},0);A.Core.BH._Init.call(this.AnA={I:this},0);this.__proto__=
C.AbH;this.H([0,0,C.Ata[0],C.Ata[1]]);this.N.H(Vh);this.N.Aq(false);this.N.Y(false
);this.Cs.Filter=147;this.AnB.Filter=26;this.AnD.Filter=28;this.Q$.Filter=1;this.
AnC.Filter=27;this.Anz.Filter=44;this.AnF.Filter=9;this.AnA.Filter=42;this.J(this.
N,0);this.Cs.BI=[this,this.BcN];this.Cs.D3=[this,this.BcN];this.AnB.BI=[this,this.
AJD];this.AnB.D3=[this,this.AJD];this.AnD.BI=[this,this.AJF];this.AnD.D3=[this,this.
AJF];this.Q$.BI=[this,this.AlM];this.Q$.D3=[this,this.AlM];this.AnC.BI=[this,this.
AJE];this.AnC.D3=[this,this.AJE];this.Anz.BI=[this,this.AJD];this.Anz.D3=[this,this.
AJD];this.AnF.BI=[this,this.AJF];this.AnF.D3=[this,this.AJF];this.AnA.BI=[this,this.
AJE];this.AnA.D3=[this,this.AJE];},_Done:function(){this.__proto__=A.Core.P;this.
N._Done();this.Cs._Done();this.AnB._Done();this.AnD._Done();this.Q$._Done();this.
AnC._Done();this.Anz._Done();this.AnF._Done();this.AnA._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.N._ReInit();this.Cs.
_ReInit();this.AnB._ReInit();this.AnD._ReInit();this.Q$._ReInit();this.AnC._ReInit(
);this.Anz._ReInit();this.AnF._ReInit();this.AnA._ReInit();},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.A$8)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.BS)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.N)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnB)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AnD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q$
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnC)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Anz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnF)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AnA)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Dialog"
};C.Ayc={_Init:function(){A.acl.AHk._Init.call(this,0);this.Ks=0x22;this.Aeq=true;
this.AvB=4;},_ReInit:function(){},_variants:function(){return this;},_this:null};
C.Ayd={_Init:function(){A.acl.AHk._Init.call(this,0);this.Ks=0x22;this.Aeq=true;
this.AvB=5;},_ReInit:function(){},_variants:function(){return this;},_this:null};
C.AVI={Sw:function(){var B;var Ao=(A.acl.Afw.isPrototypeOf(B=A.acl.AeG.Sw.call(this
))?B:null);if(!Ao)throw new Error(AtD);Ao.Cr.Cy=100;return Ao;},Sv:function(){var
B;var Ao=(A.acl.AxW.isPrototypeOf(B=A.acl.AeG.Sv.call(this))?B:null);if(!Ao)throw new
Error(AtD);Ao.E4.B5=100;return Ao;},_Init:function(aArg){A.acl.AeG._Init.call(this
,aArg);this.__proto__=C.AVI;},_className:"Application::ShadeTransition"};C.Anq={
Ahu:null,Ti:null,HV:null,DT:null,AnimalId:-1,GroupId:-1,ADL:true,Dh:function(E){
C.BT.Dh.call(this,E);this.Ti.L(E);this.HV.L(E);this.Ahu.L(E);},OnSetAnimalId:function(
E){if(this.AnimalId===E)return;this.AnimalId=E;if(E<0)this.HV.R(A.aaR(A.acf.Afy)
);else this.HV.R(E.toFixed());},Acq:function(E){if(this.GroupId===E)return;this.
GroupId=E;if(E<0)this.Ti.R(A.aaR(A.acf.Afy));else this.Ti.R(E.toFixed());},DY:function(
G){},NK:function(s){this.DY(s);},A$b:function(E){if(this.ADL===E)return;this.ADL=
E;this.Ti.Y(this.ADL);this.Ahu.Y(this.ADL);},_Init:function(aArg){C.BT._Init.call(
this,aArg);A.acg.Ap._Init.call(this.Ahu={I:this},0);A.acg.Text._Init.call(this.Ti={
I:this},0);A.acg.Text._Init.call(this.HV={I:this},0);C.DT._Init.call(this.DT={I:
this},0);this.__proto__=C.Anq;this.Ahu.H(AXt);this.Ti.H(AXu);this.Ti.A6(0x11);this.
Ti.R(A.aaR(A.acf.Afy));this.HV.H(AXv);this.HV.A6(0x11);this.HV.R(A.aaR(A.acf.Afy
));this.DT.H(AXw);this.J(this.Ahu,0);this.J(this.Ti,0);this.J(this.HV,0);this.J(
this.DT,0);this.Ahu.Ax(A.aaL(A.ach.ARe));this.Ti.S(A.aaL(A.fl.Ag));this.HV.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.BT;this.Ahu._Done();this.Ti._Done(
);this.HV._Done();this.DT._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT.
_ReInit.call(this);this.Ahu._ReInit();this.Ti._ReInit();this.HV._ReInit();this.DT.
_ReInit();this.Ti.R(A.aaR(A.acf.Afy));this.HV.R(A.aaR(A.acf.Afy));this.Ti.S(A.aaL(
A.fl.Ag));this.HV.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BT._Mark.call(this
,D);if((B=this.Ahu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ti)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.HV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::HeaderIds"};C.ADV={Init:function(
aArg){var B;A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.Helper).W,B.Ash,B.S6
],0);A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.Helper).W,B.A9Y,B.An5],0);
A.zV([this,this.NK],A._GetAutoObject(A.Device.Helper).W,0);A.zX([this,this.NK],[
B=A._GetAutoObject(A.Device.Helper).W,B.Qc,B.EF],0);A.zX([this,this.NK],[B=A._GetAutoObject(
A.Device.Helper).W,B.A_z,B.AxS],0);A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.
Helper).W,B.A9P,B.Afl],0);A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.Helper
).W,B.A9Q,B.UN],0);A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.Helper).W,B.
A9T,B.Afo],0);A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.Helper).W,B.A9X,B.
Afq],0);A.pe([this,this.NK],this);},Dh:function(E){C.Anq.Dh.call(this,E);this.DT.
Dh(E);},DY:function(G){if(A._GetAutoObject(A.Device.Helper).W.ArC()){this.Acq(A.
_GetAutoObject(A.Device.Helper).W.LocationId);this.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.VisualId);}else{this.Acq(-1);this.OnSetAnimalId(-1);}this.DT.
EF(A._GetAutoObject(A.Device.Helper).W.AnimalType);this.DT.AFF(A._GetAutoObject(
A.Device.Helper).W.WorstAssessment);this.DT.Afl(A._GetAutoObject(A.Device.Helper
).W.IsAlarm);this.DT.UN(A._GetAutoObject(A.Device.Helper).W.IsFever);this.DT.Afo(
A._GetAutoObject(A.Device.Helper).W.IsWatch);this.DT.Afq(A._GetAutoObject(A.Device.
Helper).W.LastTemperature);},_Init:function(aArg){C.Anq._Init.call(this,aArg);this.
__proto__=C.ADV;this.Init(aArg);},_className:"Application::HeaderSelectedAnimalIds"
};C.Kv={Ah_:A.abi(3,A.jV,null),BL:A.abi(3,0,{0:7,1:30,2:90}),AnN:3,Dx:function(){
if(this.AnN<3)return this.AnN;else return 3;},C9:function(aIndex){if((aIndex>=3)||(
aIndex>=this.AnN))return-1;return this.BL.Get(aIndex);},Ge:function(aIndex){if((
aIndex>=3)||(aIndex>=this.AnN))return AXx;return this.Ah_.Get(aIndex);},D0:function(
A8){var O=0;while((O<3)&&(O<=this.AnN)){if(this.BL.Get(O)===A8)return O;O=O+1;}return-
1;},H_:function(){var O=0;var max=-1;while((O<3)&&(O<=this.AnN)){if(this.BL.Get(
O)>max)max=this.BL.Get(O);O=O+1;}return max;},_Init:function(aArg){C.AC._Init.call(
this,aArg);(this.Ah_=[]).__proto__=C.Kv.Ah_;(this.BL=[]).__proto__=C.Kv.BL;this.
__proto__=C.Kv;this.Ah_.Set(0,A.aaR(A.acf.A8z));this.Ah_.Set(1,A.aaR(A.acf.A8x));
this.Ah_.Set(2,A.aaR(A.acf.A8y));},_ReInit:function(){C.AC._ReInit.call(this);this.
Ah_.Set(0,A.aaR(A.acf.A8z));this.Ah_.Set(1,A.aaR(A.acf.A8x));this.Ah_.Set(2,A.aaR(
A.acf.A8y));},_className:"Application::Days"};C.AVF={Am0:null,BX:null,Ro:null,QY:
null,Ba1:A.jV,Init:function(aArg){var B;this.V.R(A.aaR(A.acf.Undertemperature));
A.zX([this,this.BCE],[B=A._GetAutoObject(A.Device.Device),B.Asg,B.AtV],0);},Bl:function(
aSize){},Aj:function(Ae){var B;var F;C.Dv.Aj.call(this,Ae);var Fz=((Ae&0x20)===0x20
);var GH=this.Bo.Bw;this.BX.L(A.jb.Bm);if(!!this.Q)this.BX.R(((AXy+A._GetAutoObject(
A.Device.Converter).Alo((F=this.Q,F[1].call(F[0]))))+CK)+A._GetAutoObject(A.acj.
Temperature).Amc());this.H$.Y((this.AM<A._GetAutoObject(A.Device.Helper).A7V())&&(
Fz||GH));},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));
},Km:function(G){var F;var BR=this.AM;C.Dv.Km.call(this,G);if(this.AM<A._GetAutoObject(
A.Device.Helper).A7V()){this.By(this.AM+10);if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}},Kh:function(G){var F;var BR=this.
AM;C.Dv.Kh.call(this,G);this.By(this.AM-10);if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},A$Q:function(E){if(this.Ba1===E)return;
this.Ba1=E;this.An();},BCE:function(G){this.An();},_Init:function(aArg){C.Dv._Init.
call(this,aArg);A.acg.AL._Init.call(this.Am0={I:this},0);C.CG._Init.call(this.BX={
I:this},0);A.acg.AL._Init.call(this.Ro={I:this},0);A.acg.Ap._Init.call(this.QY={
I:this},0);this.__proto__=C.AVF;this.H(Tv);this.Background.H(Tv);this.V.H(AtE);this.
V.L(A.jb.Bm);this.Am0.H(AXz);this.Am0.L(A.jb.AfP);this.Hz.H(AXA);this.BX.H(AXB);
this.BX.A6(0x12);this.BX.L(A.jb.Text);this.H$.H(AXC);this.Ro.H(AXD);this.Ro.L(A.
jb.E5);this.QY.H(AXE);this.J(this.Am0,-2);this.J(this.BX,-1);this.J(this.Ro,0);this.
J(this.QY,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.BX.S(A.aaL(
A.fl.EN));this.BX.AZ(A.aaL(A.fl.Ag));this.QY.Ax(A.aaL(A.ach.AD$));this.Init(aArg
);},_Done:function(){this.__proto__=C.Dv;this.Am0._Done();this.BX._Done();this.Ro.
_Done();this.QY._Done();C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.
call(this);this.Am0._ReInit();this.BX._ReInit();this.Ro._ReInit();this.QY._ReInit(
);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.BX.S(A.aaL(A.fl.EN));this.
BX.AZ(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.
Am0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BX)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ro)._cycle!=D)B._Mark(B._cycle=D);if((B=this.QY)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::SettingsItemUndertemperature"};C.Aoi={Q:null
,Ajp:null,Init:function(aArg){var B;A.zX([this,this.BcK],[B=A._GetAutoObject(A.Device.
Device),B.AE8,B.Bb7],0);A.pe([this,this.BcK],this);},Au:function(E){if(A.aaZ(this.
Q,E))return;this.Q=E;},Acw:function(AlR){A._GetAutoObject(A.Device.Device).ZG(AlR
);},ALd:function(G){if(this.K&&this.K.ALd)return this.K.ALd.apply(this,arguments
);else return C.Aoi.BcR.apply(this,arguments);},BcR:function(G){var F;if(!this.Q
){A.ab5("%s",AXF);return;}var Bz=null;if(this.Ajp.Contains(A._GetAutoObject(A.Device.
Device).Iq)){Bz=this.Ajp.A$6();while(!!Bz&&(Bz.Aoy!==A._GetAutoObject(A.Device.Device
).Iq))Bz=this.Ajp.A$6();}if(!Bz)Bz=this.BBc(A._GetAutoObject(A.Device.Device).Iq
);(F=this.Q,F[2].call(F[0],Bz));},BcK:function(s){this.ALd(s);},BBc:function(AlR
){var Bz=null;switch(AlR){case 0:case 1:Bz=A._NewObject(C.AVO,0);break;case 2:Bz=
A._NewObject(C.Yh,0);break;case 3:Bz=A._NewObject(C.Av8,0);break;case 53:Bz=A._NewObject(
C.AWt,0);break;case 77:Bz=A._NewObject(C.NewMenu,0);break;case 27:Bz=A._NewObject(
C.ASQ,0);break;case 6:Bz=A._NewObject(C.ASp,0);break;case 16:Bz=A._NewObject(C.AOo
,0);break;case 22:Bz=A._NewObject(C.AWo,0);break;case 17:Bz=A._NewObject(C.AV5,0
);break;case 42:Bz=A._NewObject(C.AOl,0);break;case 87:Bz=A._NewObject(C.AVf,0);
break;case 88:Bz=A._NewObject(C.AVe,0);break;case 89:Bz=A._NewObject(C.AWj,0);break;
case 95:Bz=A._NewObject(C.AWm,0);break;case 23:Bz=A._NewObject(C.AWM,0);break;case
18:Bz=A._NewObject(C.AOC,0);break;case 19:Bz=A._NewObject(C.AVg,0);break;case 37:
Bz=A._NewObject(C.ARQ,0);break;case 76:Bz=A._NewObject(C.AUW,0);break;case 63:Bz=
A._NewObject(C.AOA,0);break;case 64:Bz=A._NewObject(C.AOB,0);break;case 82:Bz=A.
_NewObject(C.AOz,0);break;case 83:Bz=A._NewObject(C.AOx,0);break;case 92:Bz=A._NewObject(
C.AOv,0);break;case 93:Bz=A._NewObject(C.AOy,0);break;case 65:Bz=A._NewObject(C.
AOw,0);break;case 5:Bz=A._NewObject(C.AVY,0);break;case 4:Bz=A._NewObject(C.Aes,
0);break;case 39:Bz=A._NewObject(C.ANW,0);break;case 38:Bz=A._NewObject(C.AOd,0);
break;case 28:Bz=A._NewObject(C.WS,0);break;case 7:Bz=A._NewObject(C.Arm,0);break;
case 81:Bz=A._NewObject(C.AOJ,0);break;case 31:Bz=A._NewObject(C.Ar$,0);break;case
78:Bz=A._NewObject(C.ASO,0);break;case 34:Bz=A._NewObject(C.AMD,0);break;case 35:
Bz=A._NewObject(C.ManualActionScanScreen,0);break;case 32:Bz=A._NewObject(C.SetTransponderScreen
,0);break;case 45:Bz=A._NewObject(C.SetSaveTransponderScreen,0);break;case 49:Bz=
A._NewObject(C.NewAnimalSetTransponderScreen,0);break;case 55:Bz=A._NewObject(C.
NewAnimalsSetTransponderScreen,0);break;case 79:Bz=A._NewObject(C.MotherScanScreen
,0);break;case 80:Bz=A._NewObject(C.SetSaveNaisIdScreen,0);break;case 8:Bz=A._NewObject(
C.GM,0);break;case 9:Bz=A._NewObject(C.Jd,0);break;case 24:Bz=A._NewObject(C.AMU
,0);break;case 10:Bz=A._NewObject(C.AmW,0);break;case 21:Bz=A._NewObject(C.AMY,0
);break;case 11:Bz=A._NewObject(C.AMX,0);break;case 29:Bz=A._NewObject(C.Avj,0);
break;case 48:Bz=A._NewObject(C.AMW,0);break;case 30:Bz=A._NewObject(C.AMV,0);break;
case 12:Bz=A._NewObject(C.AMT,0);break;case 40:Bz=A._NewObject(C.AMS,0);break;case
14:Bz=A._NewObject(C.AOb,0);break;case 13:Bz=A._NewObject(C.AOc,0);break;case 20:
Bz=A._NewObject(C.AWD,0);break;case 41:Bz=A._NewObject(C.AWC,0);break;case 43:Bz=
A._NewObject(C.APk,0);break;case 44:Bz=A._NewObject(C.APj,0);break;case 61:Bz=A.
_NewObject(C.AOI,0);break;case 62:Bz=A._NewObject(C.AOH,0);break;case 46:Bz=A._NewObject(
C.AS3,0);break;case 47:Bz=A._NewObject(C.AS2,0);break;case 85:Bz=A._NewObject(C.
AWS,0);break;case 86:Bz=A._NewObject(C.AWR,0);break;case 71:Bz=A._NewObject(C.ASY
,0);break;case 72:Bz=A._NewObject(C.ASX,0);break;case 74:Bz=A._NewObject(C.ANB,0
);break;case 90:Bz=A._NewObject(C.AUZ,0);break;case 73:Bz=A._NewObject(C.AVh,0);
break;case 51:Bz=A._NewObject(C.AMH,0);break;case 52:Bz=A._NewObject(C.AMG,0);break;
case 15:Bz=A._NewObject(C.AU6,0);break;case 60:Bz=A._NewObject(C.AV4,0);break;case
69:Bz=A._NewObject(C.ASn,0);break;case 70:Bz=A._NewObject(C.ASm,0);break;case 26:
Bz=A._NewObject(C.ASR,0);break;case 54:Bz=A._NewObject(C.ASN,0);break;case 25:Bz=
A._NewObject(C.AOW,0);break;case 66:Bz=A._NewObject(C.AOX,0);break;case 59:Bz=A.
_NewObject(C.AOV,0);break;case 58:Bz=A._NewObject(C.AOY,0);break;case 56:Bz=A._NewObject(
C.AOZ,0);break;case 57:Bz=A._NewObject(C.Arp,0);break;case 68:Bz=A._NewObject(C.
AO0,0);break;case 67:Bz=A._NewObject(C.AOT,0);break;case 84:Bz=A._NewObject(C.AM0
,0);break;case 33:Bz=A._NewObject(C.WeightListScreen,0);break;case 36:Bz=A._NewObject(
C.AnimalSingleInfoScreen,0);break;case 50:Bz=A._NewObject(C.AnimalMultiInfoScreen
,0);break;case 75:Bz=A._NewObject(C.ANb,0);break;case 91:Bz=A._NewObject(C.AV9,0
);break;case 94:Bz=A._NewObject(C.AqT,0);break;default:throw new Error(AXG);}if(
!!Bz)Bz.Aoy=AlR;return Bz;},Cc:function(AlR){var F;if(!(F=this.Q,F[1].call(F[0])
))A.ab5("%s",AXH);else this.Ajp.Bpz((F=this.Q,F[1].call(F[0])));A._GetAutoObject(
A.Device.Device).ZG(AlR);},FD:function(){var Bg2=3;var Bg1=this.Ajp.Bpo();if(!!Bg1
)Bg2=Bg1.Aoy;else A.ab5("%s",AXI);A._GetAutoObject(A.Device.Device).ZG(Bg2);},_Init:
function(aArg){C.Baq._Init.call(this.Ajp={I:this},0);this.__proto__=C.Aoi;this.Init(
aArg);var Kd=this._variants();if(Kd){this.K={};Kd._Init.call(this,aArg);}A.h7++;
},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=null;this.Ajp.
_Done();A.h7--;},_ReInit:function(){this.Ajp._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ajp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:function(){return A.
aco.Aoi._variants();},K:null,I:null,_cycle:0,_observers:null,_className:"Application::ScreenLoaderClass"
};C.A7={_Init:function(){C.Aoi._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AGS={Ic:null,YM:null,Afz:null,Aa7:null,MU:
null,Az0:1,RatingMode:0,RatedAttribute:0,CS:function(){this.YM.R(this.Beu(this.RatedAttribute
));this.ALi(this);},Aj:function(Ae){this.MU.R(A._GetAutoObject(A.Device.Helper).
MY(A.aaR(A.acf.ASE),NJ,this.Az0.toFixed()));if(this.RatingMode===1)this.MU.Y(true
);else this.MU.Y(false);},CD:function(G){var B;C.AB.CD.call(this,G);if(A._GetAutoObject(
A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HO().toFixed(),0,null);this.Ic.Gu();this.Ic.OnSetAnimalId(A.
_GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.Helper).Ax7(this.
Ic,5);A.zX([this,this.ALi],[B=A._GetAutoObject(A.Device.Device),B.ATx,B.A1m],0);
A.zX([this,this.ALi],[B=A._GetAutoObject(A.Device.Helper).W,B.Qc,B.EF],0);A.pe([
this,this.ALi],this);},Ati:function(G){var a=this.AKY(this.RatedAttribute);this.
Bhg();this.Az0=this.Az0-1;this.An();if(!a)this.ASL();else this.S5(a);},Xc:function(
G){var a=this.BeC(this.RatedAttribute);this.Bhg();this.Az0=this.Az0+1;this.An();
if(!a)this.A8X();else this.S5(a);},AKY:function(NM){if(!this.RatingMode)return 0;
else if(this.RatingMode===1)switch(NM){case 1:return 2;case 4:return 1;case 3:return 4;
default:return 0;}else throw new Error(AIh);},BeC:function(NM){if(!this.RatingMode
)return 0;else if(this.RatingMode===1)switch(NM){case 2:return 1;case 1:return 4;
case 4:return 3;default:return 0;}else throw new Error(AIh);},S5:function(E){if(
this.RatedAttribute===E)return;this.RatedAttribute=E;this.YM.R(this.Beu(E));this.
DL(E);this.Afz.An_(this.Ic.Bkg(E));if(!this.AKY(E)){if(this.ARZ())this.N.Cu(A.aaL(
A.ach.AeX));else this.N.Cu(null);}else this.N.Cu(A.aaL(A.ach.AeU));},Beu:function(
NM){return this.Aa7.BU(NM);},BBb:function(NM){if(!!NM){var a=this.AKY(NM);if(!a)
return A.jV;else return this.Bev(a);}else return A.jV;},BA$:function(NM){if(!!NM
){var a=this.BeC(NM);if(!a)return A.jV;else return this.Bev(a);}else return A.jV;
},ASL:function(){},A8X:function(){},A7W:function(){return null;},Bev:function(NM
){return this.Aa7.LJ(NM);},Bhg:function(){if(!!this.RatedAttribute)this.Ic.Bp$(this.
RatedAttribute,this.Afz.A4);},ALi:function(G){if(this.ARZ())this.RatingMode=A._GetAutoObject(
A.Device.Device).RatingMode;else this.RatingMode=0;this.S5(2);this.DL(this.RatedAttribute
);this.An();},AdP:function(G){A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(
4);},Alj:function(G){var a=this.AKY(this.RatedAttribute);if(!a){if(this.ARZ())this.
AdP(this);}else this.ASL();},DL:function(NM){this.N.HA(this.BBb(NM));if(!!this.N.
Aor){this.N.C5(null);this.N.O8(true);}else{this.N.C5(A.aaL(A.ach.AeU));this.N.O8(
false);}this.N.CT(this.BA$(NM));if(!!this.N.Aot){this.N.C6(null);this.N.O9(true);
}else{this.N.C6(this.A7W());this.N.O9(false);}},ARZ:function(){switch(A._GetAutoObject(
A.Device.Helper).W.AnimalType){case 0:case 2:return true;case 1:return false;default:
A.ab5("%s%e",AlF,A._GetAutoObject(A.Device.Helper).W.AnimalType);}return false;}
,_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.Text._Init.call(this.YM={
I:this},0);C.Rating._Init.call(this.Afz={I:this},0);A.Device.RatedAttributeToString.
_Init.call(this.Aa7={I:this},0);A.acg.Text._Init.call(this.MU={I:this},0);this.__proto__=
C.AGS;this.Background.L(A.jb.CM);this.N.Y(true);this.Du(C.IV);this.YM.H(AXJ);this.
YM.LC(true);this.YM.L(A.jb.Text);this.Afz.H(AXK);this.MU.H(AXL);this.MU.A6(0x14);
this.MU.R(A.aaR(A.acf.ASE));this.MU.L(A.jb.Text);this.J(this.YM,0);this.J(this.Afz
,0);this.J(this.MU,0);this.Bb(this.Afz);this.N.CF=[this,this.Ati];this.N.Cf=[this
,this.Alj];this.N.Ce=[this,this.Xc];this.YM.S(A.aaL(A.fl.Ag));this.Afz.AQ=[this,
this.Xc];this.MU.S(A.aaL(A.fl.Ag));this.Ic=A._NewObject(A.Device.Rating,0);},_Done:
function(){this.__proto__=C.AB;this.YM._Done();this.Afz._Done();this.Aa7._Done();
this.MU._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.YM._ReInit();this.Afz._ReInit();this.Aa7._ReInit();this.MU._ReInit();this.
MU.R(A.aaR(A.acf.ASE));this.YM.S(A.aaL(A.fl.Ag));this.MU.S(A.aaL(A.fl.Ag));this.
CS();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Ic)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.YM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Afz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aa7)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.MU)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RateScreen"
};C.H5={Z:null,Gender:null,AnimalType:null,Breed:null,Js:null,PL:null,Aty:null,B1:
null,Dc:null,Da:null,CJ:null,Gq:null,Ji:null,Ay:null,D5:null,KX:0,Init:function(
aArg){A.zX([this,this.BcL],this.B1.Q,0);A.pe([this,this.BcL],this);A.pe([this,this.
ABI],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);A._GetAutoObject(A.Device.Helper
).AN_(this.Z);},DG:function(G){var B;var Fm=0;var X=this.AW;switch(this.Cs.CR){case
6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.
Q1(X,Fm,0x415);if(!!X)this.Bb(X);if(!!X&&((X.U&0x400)===0x400))this.Z.HM(X,true,
null,null);this.ABI(this);},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1))[3
]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},Afg:function(
E){if(this.KX===E)return;this.KX=E;A.abo([this,this.AwG,this.Afg],0);},ABI:function(
G){var B;var G2=(C.Cn.isPrototypeOf(B=this.AW)?B:null);this.N.HA(A.jV);this.N.C5(
A.aaL(A.ach.E6));this.N.CF=[this,this.AJC];if(!!G2&&!!G2.AmS){this.N.E8(A.jV);this.
N.JJ.C1(255);this.N.Ass(G2.Aru);this.N.Cu(G2.Awe);this.N.Cf=G2.AmS;}else{this.N.
E8(A.jV);this.N.Cu(null);this.N.Cf=null;}if(!!G2&&!!G2.AgT){this.N.CT(G2.Ayn);this.
N.GZ.C1(G2.AxV);this.N.An1(G2.Ank);this.N.C6(G2.ArM);this.N.Ce=G2.AgT;}else this.
AuW();},AgE:function(G){A.ab5("%s",AyK);},Azk:function(s){this.AgE(s);},Ey:function(
G){A.ab5("%s",AyK);},AJC:function(s){this.Ey(s);},AuW:function(){A.ab5("%s",AlG);
},Amr:function(G){A.ab5("%s",AyK);},Add:function(s){this.Amr(s);},JT:function(Ah
){this.Bb(Ah);this.Z.HM(Ah,true,null,null);this.Z.VU(null,null);},Aqj:function(G
){var F;this.Da.AhR(A._GetAutoObject(A.Device.Helper).AbP((F=this.B1.Q,F[1].call(
F[0]))));},BcL:function(s){this.Aqj(s);},AwG:function(){return this.KX;},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Gender.
_Init.call(this.Gender={I:this},0);C.AnimalType._Init.call(this.AnimalType={I:this
},0);C.Breed._Init.call(this.Breed={I:this},0);C.Va._Init.call(this.Js={I:this},
0);A.Device.Ni._Init.call(this.PL={I:this},0);A.Device.K_._Init.call(this.Aty={I:
this},0);C.BW._Init.call(this.B1={I:this},0);C.BW._Init.call(this.Dc={I:this},0);
C.Alh._Init.call(this.Da={I:this},0);C.Ax_._Init.call(this.CJ={I:this},0);C.Atd.
_Init.call(this.Gq={I:this},0);C.Z4._Init.call(this.Ji={I:this},0);C.Ay._Init.call(
this.Ay={I:this},0);C.D5._Init.call(this.D5={I:this},0);this.__proto__=C.H5;var B;
this.N.Y(true);this.Du(C.IV);this.Z.H(Fi);this.Z.J6(1);this.KX=A._GetAutoObject(
A.Device.Helper).AbP(this.AnimalType.Q);this.B1.H(AlH);this.B1.Af(true);this.B1.
T(A.aaR(A.acf.AfO));this.Dc.H(AyL);this.Dc.Af(true);this.Dc.T(A.aaR(A.acf.AfJ));
this.Da.H(AoY);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KX));this.Da.Gh(1000);this.
Da.EZ(99000);this.Da.AhR(A._GetAutoObject(A.Device.Helper).AbP(this.AnimalType.Q
));this.CJ.H(Aim);this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.Gq.H(AXM);
this.Gq.Af(true);this.Gq.T(A.aaR(A.acf.Js));this.Ji.H(AIi);this.Ji.Af(true);this.
Ji.T(A.aaR(A.acf.AGP));this.Ay.H(AyM);this.J(this.Z,0);this.J(this.B1,0);this.J(
this.Dc,0);this.J(this.Da,0);this.J(this.CJ,0);this.J(this.Gq,0);this.J(this.Ji,
0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.Gender.Md(A._GetAutoObject(A.
Device.Helper).W);this.AnimalType.Md(A._GetAutoObject(A.Device.Helper).W);this.Breed.
Md(A._GetAutoObject(A.Device.Helper).W);this.Js.Md(A._GetAutoObject(A.Device.Helper
).W);this.B1.Au([B=this.AnimalType,B.Cb,B.Cd]);this.B1.CI(this.AnimalType);this.
Dc.Au([B=this.Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.Da.Au([this,this.AwG
,this.Afg]);this.CJ.FU([this,this.D2,this.Gv]);this.CJ.Lz([B=this.CJ,B.F0]);this.
CJ.KF(A.aaL(A.ach.Edit));this.CJ.Au([B=this.Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed
);this.CJ.An0(this.PL);this.Gq.FU([this,this.D2,this.Gv]);this.Gq.Lz([B=this.Gq,
B.F0]);this.Gq.KF(A.aaL(A.ach.Edit));this.Gq.Au([B=this.Js,B.Cb,B.Cd]);this.Gq.CI(
this.Js);this.Gq.An0(this.Aty);this.Ji.FU([this,this.D2,this.Gv]);this.Ji.KF(A.aaL(
A.ach.Edit));this.Ji.CI(this.D5);this.Ji.Afs([B=A._GetAutoObject(A.Device.Helper
).W,B.AwQ,B.O7]);this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.Z._Done(
);this.Gender._Done();this.AnimalType._Done();this.Breed._Done();this.Js._Done();
this.PL._Done();this.Aty._Done();this.B1._Done();this.Dc._Done();this.Da._Done();
this.CJ._Done();this.Gq._Done();this.Ji._Done();this.Ay._Done();this.D5._Done();
C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Z._ReInit(
);this.Gender._ReInit();this.AnimalType._ReInit();this.Breed._ReInit();this.Js._ReInit(
);this.PL._ReInit();this.Aty._ReInit();this.B1._ReInit();this.Dc._ReInit();this.
Da._ReInit();this.CJ._ReInit();this.Gq._ReInit();this.Ji._ReInit();this.Ay._ReInit(
);this.D5._ReInit();this.B1.T(A.aaR(A.acf.AfO));this.Dc.T(A.aaR(A.acf.AfJ));this.
Da.T(A.aaR(A.acf.KX));this.CJ.T(A.aaR(A.acf.Breed));this.Gq.T(A.aaR(A.acf.Js));this.
Ji.T(A.aaR(A.acf.AGP));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Js)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PL
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aty)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Da)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Gq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ji)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.D5
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalDataScreen"};C.
WS={Azz:false,L4:function(G){if(A._GetAutoObject(A.Device.Device).Am.Lr())A._GetAutoObject(
A.Device.Device).AV(41,true,A._GetAutoObject(A.Device.Device).Am.HO().toFixed(),
0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(A.Device.Helper
).AqW(A._GetAutoObject(A.Device.Helper).W);},AuW:function(){this.N.CT(A.jV);this.
N.C6(A.aaL(A.ach.AEd));this.N.Ce=[this,this.Azk];},CD:function(G){if(!this.Azz){
this.Azz=true;A.pe([this,this.Add],this);}else C.Ar$.CD.call(this,G);},Amr:function(
G){A._GetAutoObject(C.A7).Cc(49);},_Init:function(aArg){C.Ar$._Init.call(this,aArg
);this.__proto__=C.WS;this.Iz(this.Ay,-1);},_className:"Application::NewAnimalManualDataScreen"
};C.IV={_Init:function(aArg){C.ADV._Init.call(this,aArg);this.__proto__=C.IV;this.
A$b(false);},_className:"Application::HeaderSelectedAnimalId"};C.Jd={Filter:null
,Gender:null,AnimalType:null,Transponder:null,Ep:null,Z:null,NG:null,Pj:null,Mf:
null,Pk:null,LK:null,ON:null,R$:null,OO:null,Sa:null,N0:null,JZ:null,Is:null,JK:
null,KE:null,SF:null,Pl:null,OP:null,Qg:null,Ay:null,AyA:0,Ayz:0,Avh:0,Avg:0,Ar_:
0,Atp:0,AvT:0,AvU:0,AmV:false,AoE:false,Init:function(aArg){A.zX([this,this.AvZ]
,this.JZ.Q,0);A.zX([this,this.Avm],this.Is.Q,0);A.zX([this,this.Brn],this.JK.Q,0
);A.zX([this,this.BlB],this.KE.Q,0);A.zX([this,this.BrS],this.LK.Q,0);A.zX([this
,this.BrR],this.Mf.Q,0);A.zX([this,this.Bil],this.N0.Q,0);A.zX([this,this.Bik],this.
OO.Q,0);this.Bb(this.NG);},DG:function(G){var Fm=0;var X=this.AW;switch(this.Cs.
CR){case 6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;
}X=this.Q1(X,Fm,0x414);if(!!X)this.Bb(X);this.M9(this);},CD:function(G){if(!!A._GetAutoObject(
A.Device.Device).Am.Filter)this.Bk(A._GetAutoObject(A.Device.Device).Am.Filter.Fc(
));else this.Bk(A._NewObject(A.Device.Filter,0));},Ey:function(G){A._GetAutoObject(
C.A7).FD();},ALc:function(G){var El=(C.AeK.isPrototypeOf(G)?G:null);if(!El)return;
var Aw=this.Filter.DN(El.Eg,El.Operator);if(!!Aw){this.Filter.NE(Aw);A.abo([this
,this.Ff,this.Fj],0);}else{if(El.Eg===11){Aw=A._NewObject(A.Device.BoolFilterCriterion
,0);Aw.EC=El.Eg;Aw.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=true;}else if(El.Eg===12){Aw=A._NewObject(A.Device.BoolFilterCriterion
,0);Aw.EC=El.Eg;Aw.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=true;}else if(El.Eg===8){Aw=A._NewObject(A.Device.BoolFilterCriterion
,0);Aw.EC=El.Eg;Aw.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=true;}else if(El.Eg===37){Aw=A._NewObject(A.Device.BoolFilterCriterion
,0);Aw.EC=El.Eg;Aw.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=true;}else A.ab5("%s",AIj+El.Eg.toFixed());if(!!Aw){this.Filter.
CY(Aw);A.abo([this,this.Ff,this.Fj],0);}}},BBQ:function(G){A._GetAutoObject(A.Device.
Device).Am.Bk(this.Filter);A._GetAutoObject(C.A7).FD();},AA1:function(G){var El=(
C.Anp.isPrototypeOf(G)?G:null);if(!El)return;var Aw=this.Filter.DN(El.Eg,El.Operator
);if(!!Aw){this.Filter.NE(Aw);A.abo([this,this.Ff,this.Fj],0);}else{if(El.Eg===7
){Aw=A._NewObject(A.Device.GenderFilterCriterion,0);Aw.EC=El.Eg;Aw.Operator=El.Operator;
}else if(El.Eg===14){Aw=A._NewObject(A.Device.AnimalTypeFilterCriterion,0);Aw.EC=
El.Eg;Aw.Operator=El.Operator;}else if((El.Eg===22)||(El.Eg===26)){var A14=A._NewObject(
A.Device.UInt64FilterCriterion,0);A14.EC=El.Eg;A14.Operator=0;Aw=A14;}else A.ab5(
"%s",AIj+El.Eg.toFixed());if(!!Aw){this.Filter.CY(Aw);A.abo([this,this.Ff,this.Fj
],0);}}},A_8:function(E){if(this.AvT===E)return;this.AvT=E;A.abo([this,this.Bmf,
this.A_8],0);},A_9:function(E){if(this.AvU===E)return;this.AvU=E;A.abo([this,this.
Bmg,this.A_9],0);},AvZ:function(G){var F;this.A_9((F=this.JZ.Q,F[1].call(F[0])));
var Aw=this.Filter.DN(7,0);if(!!Aw){var AAi=(A.Device.GenderFilterCriterion.isPrototypeOf(
Aw)?Aw:null);if(!!AAi)AAi.A4=this.AvU;else A.ab5("%s",Af4);}},Avm:function(G){var
F;this.A_8((F=this.Is.Q,F[1].call(F[0])));var Aw=this.Filter.DN(14,0);if(!!Aw){var
Vq=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!Vq)Vq.A4=
this.AvT;else A.ab5("%s",Af4);}},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1
))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},A$P:function(
E){if(this.Atp===E)return;this.Atp=E;A.abo([this,this.BmS,this.A$P],0);},Brn:function(
G){var F;this.A$P((F=this.JK.Q,F[1].call(F[0])));var Aw=this.Filter.DN(22,1);if(
!!Aw){var Ajz=(A.Device.UInt64FilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!Ajz
)switch(this.Atp){case 1:Ajz.Operator=5;break;case 0:Ajz.Operator=0;break;default:
A.ab5("%s%e",AIk,this.Atp);}else A.ab5("%s",Af4);}},A$k:function(E){if(this.Ar_===
E)return;this.Ar_=E;A.abo([this,this.Bmu,this.A$k],0);},BlB:function(G){var F;this.
A$k((F=this.KE.Q,F[1].call(F[0])));var Aw=this.Filter.DN(26,1);if(!!Aw){var AuA=(
A.Device.UInt64FilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!AuA)switch(this.Ar_
){case 1:AuA.Operator=5;break;case 0:AuA.Operator=0;break;default:A.ab5("%s%e",AIk
,this.Ar_);}else A.ab5("%s",Af4);}},Bk:function(E){var B;if(this.Filter===E)return;
this.Filter=E;if(!this.Filter)return;this.NG.Bk([this,this.Ff,this.Fj]);this.Pj.
Bk([this,this.Ff,this.Fj]);this.Mf.Bk([this,this.Ff,this.Fj]);this.Pk.Bk([this,this.
Ff,this.Fj]);this.LK.Bk([this,this.Ff,this.Fj]);this.ON.Bk([this,this.Ff,this.Fj
]);this.R$.Bk([this,this.Ff,this.Fj]);this.OO.Bk([this,this.Ff,this.Fj]);this.Sa.
Bk([this,this.Ff,this.Fj]);this.N0.Bk([this,this.Ff,this.Fj]);this.JZ.Bk([this,this.
Ff,this.Fj]);this.Is.Bk([this,this.Ff,this.Fj]);this.JK.Bk([this,this.Ff,this.Fj
]);this.KE.Bk([this,this.Ff,this.Fj]);this.SF.Bk([this,this.Ff,this.Fj]);this.Pl.
Bk([this,this.Ff,this.Fj]);this.OP.Bk([this,this.Ff,this.Fj]);this.Qg.Bk([this,this.
Ff,this.Fj]);this.AsN(false);A.pe([this,this.A5G],this);var Bff=(A.Device.Int32FilterCriterion.
isPrototypeOf(B=this.Filter.DN(1,2))?B:null);if(!!Bff){this.AsN(true);this.AGy(Bff.
A4);}var BeI=(A.Device.Int32FilterCriterion.isPrototypeOf(B=this.Filter.DN(1,3))?
B:null);if(!!BeI){this.AsN(true);this.AGz(BeI.A4);}this.Aso(false);A.pe([this,this.
A5z],this);var Bfe=(A.Device.UInt32FilterCriterion.isPrototypeOf(B=this.Filter.DN(
4,3))?B:null);if(!!Bfe){this.Aso(true);this.AFp(A._GetAutoObject(A.Device.Helper
).Mo(Bfe.A4,A._GetAutoObject(A.Device.Helper).Dq()));}var BeH=(A.Device.UInt32FilterCriterion.
isPrototypeOf(B=this.Filter.DN(4,2))?B:null);if(!!BeH){this.Aso(true);this.AFr(A.
_GetAutoObject(A.Device.Helper).Mo(BeH.A4,A._GetAutoObject(A.Device.Helper).Dq()
)+1);}var AAi=(A.Device.GenderFilterCriterion.isPrototypeOf(B=this.Filter.DN(7,0
))?B:null);if(!!AAi)this.JZ.By(this.Gender.D0(AAi.A4));var Vq=(A.Device.AnimalTypeFilterCriterion.
isPrototypeOf(B=this.Filter.DN(14,0))?B:null);if(!!Vq)this.Is.By(this.AnimalType.
D0(Vq.A4));var Ajz=this.Filter.DN(22,1);if(!!Ajz){if(!Ajz.Operator)this.JK.By(0);
else this.JK.By(1);}var AuA=this.Filter.DN(26,1);if(!!AuA){if(!AuA.Operator)this.
KE.By(0);else this.KE.By(1);}},Fj:function(Ar){this.Bk(Ar);},AGz:function(E){if(
this.AyA===E)return;this.AyA=E;A.abo([this,this.A_r,this.AGz],0);},AGy:function(
E){if(this.Ayz===E)return;this.Ayz=E;A.abo([this,this.A_q,this.AGy],0);},BrS:function(
G){var F;this.AGz((F=this.LK.Q,F[1].call(F[0])));var Aw=this.Filter.DN(1,3);if(!
!Aw){var AB6=(A.Device.Int32FilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!AB6)
AB6.A4=this.AyA;else A.ab5("%s",Af4);}},BrR:function(G){var F;this.AGy((F=this.Mf.
Q,F[1].call(F[0])));var Aw=this.Filter.DN(1,2);if(!!Aw){var AB6=(A.Device.Int32FilterCriterion.
isPrototypeOf(Aw)?Aw:null);if(!!AB6)AB6.A4=this.Ayz;else A.ab5("%s",Af4);}},BfL:
function(G){var El=(C.Aj6.isPrototypeOf(G)?G:null);if(!El)return;var Aw=this.Filter.
DN(El.Eg,El.Operator);if(!!Aw){this.Filter.NE(Aw);A.abo([this,this.Ff,this.Fj],0
);}else{if(El===this.Pj){Aw=A._NewObject(A.Device.Int32FilterCriterion,0);Aw.EC=
El.Eg;Aw.Operator=El.Operator;(A.Device.Int32FilterCriterion.isPrototypeOf(Aw)?Aw:
null).A4=this.Ayz;this.Bb(this.Mf);}else if(El===this.Pk){Aw=A._NewObject(A.Device.
Int32FilterCriterion,0);Aw.EC=El.Eg;Aw.Operator=El.Operator;(A.Device.Int32FilterCriterion.
isPrototypeOf(Aw)?Aw:null).A4=this.AyA;this.Bb(this.LK);}if(!!Aw){this.Filter.CY(
Aw);A.abo([this,this.Ff,this.Fj],0);}}A.pe([this,this.A5G],this);},A5G:function(
G){var A3O=!!this.Filter.DN(this.Mf.Eg,this.Mf.Operator);var A5H=!!this.Filter.DN(
this.LK.Eg,this.LK.Operator);A._GetAutoObject(A.Device.Helper).JI(this.Pj,this.AoE
);A._GetAutoObject(A.Device.Helper).JI(this.Pk,this.AoE);A._GetAutoObject(A.Device.
Helper).JI(this.Mf,A3O);A._GetAutoObject(A.Device.Helper).JI(this.LK,A5H);},M9:function(
G){var B;this.Z.VU(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HM(
this.AW,true,null,null);},BCL:function(G){A.pe([this,this.Fo],this);A.pe([this,this.
M9],this);},BBN:function(G){this.AsN(!this.AoE);if(this.AoE===false){var Aw=this.
Filter.DN(this.NG.Eg,this.NG.Operator);while(!!Aw){this.Filter.NE(Aw);Aw=this.Filter.
DN(this.NG.Eg,this.NG.Operator);}A.abo([this,this.Ff,this.Fj],0);}},AsN:function(
E){if(this.AoE===E)return;this.AoE=E;A.abo([this,this.A_p,this.AsN],0);A.pe([this
,this.A5G],this);},AFr:function(E){if(this.Avh===E)return;this.Avh=E;A.abo([this
,this.A9u,this.AFr],0);},AFp:function(E){if(this.Avg===E)return;this.Avg=E;A.abo([
this,this.A9s,this.AFp],0);},Bil:function(G){var F;this.AFr((F=this.N0.Q,F[1].call(
F[0])));var Aw=this.Filter.DN(4,2);if(!!Aw){var Agf=(A.Device.UInt32FilterCriterion.
isPrototypeOf(Aw)?Aw:null);if(!!Agf){var Aba=A._GetAutoObject(A.Device.Helper).Z_(
this.Avh-1);Agf.A4=Aba;}else A.ab5("%s",Af4);}},Bik:function(G){var F;this.AFp((
F=this.OO.Q,F[1].call(F[0])));var Aw=this.Filter.DN(4,3);if(!!Aw){var Agf=(A.Device.
UInt32FilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!Agf){var Aba=A._GetAutoObject(
A.Device.Helper).Z_(this.Avg);Agf.A4=Aba;}else A.ab5("%s",Af4);}},A5z:function(G
){var A3O=!!this.Filter.DN(this.OO.Eg,this.OO.Operator);var A5H=!!this.Filter.DN(
this.N0.Eg,this.N0.Operator);A._GetAutoObject(A.Device.Helper).JI(this.ON,true);
A._GetAutoObject(A.Device.Helper).JI(this.R$,this.AmV);A._GetAutoObject(A.Device.
Helper).JI(this.Sa,this.AmV);A._GetAutoObject(A.Device.Helper).JI(this.OO,A3O);A.
_GetAutoObject(A.Device.Helper).JI(this.N0,A5H);},Aso:function(E){if(this.AmV===
E)return;this.AmV=E;A.abo([this,this.A9r,this.Aso],0);A.pe([this,this.A5z],this);
},BfK:function(G){var El=(C.Aj6.isPrototypeOf(G)?G:null);if(!El)return;var Aw=this.
Filter.DN(El.Eg,El.Operator);if(!!Aw){this.Filter.NE(Aw);A.abo([this,this.Ff,this.
Fj],0);}else{if(El===this.R$){Aw=A._NewObject(A.Device.UInt32FilterCriterion,0);
Aw.EC=El.Eg;Aw.Operator=El.Operator;(A.Device.UInt32FilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=A._GetAutoObject(A.Device.Helper).Z_(this.Avg);this.Bb(this.OO);
}else if(El===this.Sa){Aw=A._NewObject(A.Device.UInt32FilterCriterion,0);Aw.EC=El.
Eg;Aw.Operator=El.Operator;(A.Device.UInt32FilterCriterion.isPrototypeOf(Aw)?Aw:
null).A4=A._GetAutoObject(A.Device.Helper).Z_(this.Avh-1);this.Bb(this.N0);}if(!
!Aw){this.Filter.CY(Aw);A.abo([this,this.Ff,this.Fj],0);}}A.pe([this,this.A5z],this
);},BBM:function(G){this.Aso(!this.AmV);if(this.AmV===false){var Aw=this.Filter.
DN(this.ON.Eg,this.ON.Operator);while(!!Aw){this.Filter.NE(Aw);Aw=this.Filter.DN(
this.ON.Eg,this.ON.Operator);}A.abo([this,this.Ff,this.Fj],0);}},Ff:function(){return this.
Filter;},Bmg:function(){return this.AvU;},Bmf:function(){return this.AvT;},BmS:function(
){return this.Atp;},Bmu:function(){return this.Ar_;},A_r:function(){return this.
AyA;},A_q:function(){return this.Ayz;},A_p:function(){return this.AoE;},A9u:function(
){return this.Avh;},A9s:function(){return this.Avg;},A9r:function(){return this.
AmV;},_Init:function(aArg){C.AB._Init.call(this,aArg);C.Gender._Init.call(this.Gender={
I:this},0);C.AnimalType._Init.call(this.AnimalType={I:this},0);C.ACn._Init.call(
this.Transponder={I:this},0);C.ACn._Init.call(this.Ep={I:this},0);A.Core.Z._Init.
call(this.Z={I:this},0);C.ACz._Init.call(this.NG={I:this},0);C.Aj6._Init.call(this.
Pj={I:this},0);C.AbO._Init.call(this.Mf={I:this},0);C.Aj6._Init.call(this.Pk={I:
this},0);C.AbO._Init.call(this.LK={I:this},0);C.ACz._Init.call(this.ON={I:this},
0);C.Aj6._Init.call(this.R$={I:this},0);C.ADn._Init.call(this.OO={I:this},0);C.Aj6.
_Init.call(this.Sa={I:this},0);C.ADn._Init.call(this.N0={I:this},0);C.Anp._Init.
call(this.JZ={I:this},0);C.Anp._Init.call(this.Is={I:this},0);C.Anp._Init.call(this.
JK={I:this},0);C.Anp._Init.call(this.KE={I:this},0);C.PK._Init.call(this.SF={I:this
},0);C.PK._Init.call(this.Pl={I:this},0);C.PK._Init.call(this.OP={I:this},0);C.PK.
_Init.call(this.Qg={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.Jd;var B;this.N.Y(true);this.N.CT(A.aaR(A.acf.A6g));this.Du(C.AQd);this.Gender.
Au(this.AvU);this.AnimalType.Au(this.AvT);this.Transponder.Au(this.Atp);this.Ep.
Au(this.Ar_);this.Z.H(Fi);this.Z.J6(1);this.NG.H(HC);this.NG.Af(true);this.NG.T(
A._GetAutoObject(A.Device.Helper).Ann(0,1));this.NG.MQ(1);this.Pj.H(Pr);this.Pj.
Af(true);this.Pj.T(A.aaR(A.acf.AEM));this.Pj.MQ(1);this.Pj.Oi(2);this.Mf.H(AaB);
this.Mf.MQ(1);this.Mf.Oi(2);this.Mf.AGr(A.aaR(A.acf.GS));this.Pk.H(AlI);this.Pk.
Af(true);this.Pk.T(A.aaR(A.acf.AHK));this.Pk.MQ(1);this.Pk.Oi(3);this.LK.H(AoZ);
this.LK.Af(true);this.LK.MQ(1);this.LK.Oi(3);this.LK.AGr(A.aaR(A.acf.GS));this.ON.
H(AXN);this.ON.Af(true);this.ON.T(A.aaR(A.acf.R_));this.ON.MQ(4);this.R$.H(AXO);
this.R$.Af(true);this.R$.T(A.aaR(A.acf.AEM));this.R$.MQ(4);this.R$.Oi(3);this.OO.
H(AXP);this.OO.MQ(4);this.OO.Oi(3);this.OO.A$p(2);this.Sa.H(AXQ);this.Sa.Af(true
);this.Sa.T(A.aaR(A.acf.AHK));this.Sa.MQ(4);this.Sa.Oi(2);this.N0.H(AXR);this.N0.
Af(true);this.N0.MQ(4);this.N0.Oi(2);this.N0.A$p(3);this.JZ.H(Ao0);this.JZ.Af(true
);this.JZ.MQ(7);this.JZ.Afu(0);this.JZ.Oi(0);this.Is.H(Vh);this.Is.Af(true);this.
Is.MQ(14);this.Is.Afu(0);this.Is.Oi(0);this.JK.H(Vh);this.JK.Af(true);this.JK.MQ(
22);this.JK.Afu(0);this.JK.Oi(1);this.KE.H(Vh);this.KE.Af(true);this.KE.MQ(26);this.
KE.Afu(0);this.KE.Oi(1);this.SF.H(Vh);this.SF.Af(true);this.SF.MQ(11);this.SF.Afu(
0);this.SF.Oi(0);this.Pl.H(Vh);this.Pl.Af(true);this.Pl.MQ(12);this.Pl.Afu(0);this.
Pl.Oi(0);this.OP.H(Vh);this.OP.Af(true);this.OP.MQ(8);this.OP.Afu(0);this.OP.Oi(
0);this.Qg.H(Vh);this.Qg.Aq(false);this.Qg.Af(false);this.Qg.Y(false);this.Qg.MQ(
37);this.Qg.Afu(0);this.Qg.Oi(0);this.Ay.H(IC);this.J(this.Z,0);this.J(this.NG,0
);this.J(this.Pj,0);this.J(this.Mf,0);this.J(this.Pk,0);this.J(this.LK,0);this.J(
this.ON,0);this.J(this.R$,0);this.J(this.OO,0);this.J(this.Sa,0);this.J(this.N0,
0);this.J(this.JZ,0);this.J(this.Is,0);this.J(this.JK,0);this.J(this.KE,0);this.
J(this.SF,0);this.J(this.Pl,0);this.J(this.OP,0);this.J(this.Qg,0);this.J(this.Ay
,0);this.N.CF=[this,this.Ey];this.N.Ce=[this,this.BBQ];this.N.C5(A.aaL(A.ach.E6)
);this.Z.Eq=[this,this.BCL];this.NG.AQ=[this,this.BBN];this.NG.Au([this,this.A_p
,this.AsN]);this.Pj.AQ=[this,this.BfL];this.Mf.FU([this,this.D2,this.Gv]);this.Mf.
Au([this,this.A_q,this.AGy]);this.Pk.AQ=[this,this.BfL];this.LK.FU([this,this.D2
,this.Gv]);this.LK.Au([this,this.A_r,this.AGz]);this.ON.AQ=[this,this.BBM];this.
ON.Au([this,this.A9r,this.Aso]);this.R$.AQ=[this,this.BfK];this.OO.FU([this,this.
D2,this.Gv]);this.OO.Au([this,this.A9s,this.AFp]);this.Sa.AQ=[this,this.BfK];this.
N0.FU([this,this.D2,this.Gv]);this.N0.Au([this,this.A9u,this.AFr]);this.JZ.AQ=[this
,this.AA1];this.JZ.Au([B=this.Gender,B.Cb,B.Cd]);this.JZ.CI(this.Gender);this.Is.
AQ=[this,this.AA1];this.Is.Au([B=this.AnimalType,B.Cb,B.Cd]);this.Is.CI(this.AnimalType
);this.JK.AQ=[this,this.AA1];this.JK.Au([B=this.Transponder,B.Cb,B.Cd]);this.JK.
CI(this.Transponder);this.KE.AQ=[this,this.AA1];this.KE.Au([B=this.Ep,B.Cb,B.Cd]
);this.KE.CI(this.Ep);this.SF.AQ=[this,this.ALc];this.Pl.AQ=[this,this.ALc];this.
OP.AQ=[this,this.ALc];this.Qg.AQ=[this,this.ALc];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Gender._Done();this.AnimalType._Done();this.Transponder.
_Done();this.Ep._Done();this.Z._Done();this.NG._Done();this.Pj._Done();this.Mf._Done(
);this.Pk._Done();this.LK._Done();this.ON._Done();this.R$._Done();this.OO._Done(
);this.Sa._Done();this.N0._Done();this.JZ._Done();this.Is._Done();this.JK._Done(
);this.KE._Done();this.SF._Done();this.Pl._Done();this.OP._Done();this.Qg._Done(
);this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.Gender._ReInit();this.AnimalType._ReInit();this.Transponder._ReInit();this.
Ep._ReInit();this.Z._ReInit();this.NG._ReInit();this.Pj._ReInit();this.Mf._ReInit(
);this.Pk._ReInit();this.LK._ReInit();this.ON._ReInit();this.R$._ReInit();this.OO.
_ReInit();this.Sa._ReInit();this.N0._ReInit();this.JZ._ReInit();this.Is._ReInit(
);this.JK._ReInit();this.KE._ReInit();this.SF._ReInit();this.Pl._ReInit();this.OP.
_ReInit();this.Qg._ReInit();this.Ay._ReInit();this.N.CT(A.aaR(A.acf.A6g));this.Pj.
T(A.aaR(A.acf.AEM));this.Mf.AGr(A.aaR(A.acf.GS));this.Pk.T(A.aaR(A.acf.AHK));this.
LK.AGr(A.aaR(A.acf.GS));this.ON.T(A.aaR(A.acf.R_));this.R$.T(A.aaR(A.acf.AEM));this.
Sa.T(A.aaR(A.acf.AHK));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Filter)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Gender)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Transponder
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ep)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.NG)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Pj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Mf)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Pk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LK)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.ON)._cycle!=D)B._Mark(B._cycle=D);if((B=this.R$
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.OO)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Sa)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N0)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.JZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Is)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.JK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KE)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.SF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pl
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.OP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Qg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalListFilterScreen"};C.Baq={Z$:null,Bpz:function(
By$){var EJ=A._NewObject(C.Bap,0);EJ.AB=By$;EJ.MN=this.Z$;this.Z$=EJ;},A$6:function(
){var VH=null;if(!!this.Z$){VH=this.Z$.AB;this.Z$=this.Z$.MN;}return VH;},Contains:
function(AlR){var EJ=this.Z$;while(!!EJ){if(EJ.AB.Aoy===AlR)return true;EJ=EJ.MN;
}return false;},Bpo:function(){if(!!this.Z$)return this.Z$.AB;else return null;}
,_Init:function(aArg){this.__proto__=C.Baq;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Z$)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Application::ScreenStack"};C.Bap={AB:null,
MN:null,_Init:function(aArg){this.__proto__=C.Bap;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
AB)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.MN)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::ScreenNode"};C.AMX={ASL:function(){A._GetAutoObject(
A.Device.Helper).Ax7(this.Ic,0);A._GetAutoObject(C.A7).FD();},A8X:function(){this.
Ic.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();},A7W:function(
){return A.aaL(A.ach.Ant);},_Init:function(aArg){C.AGS._Init.call(this,aArg);this.
__proto__=C.AMX;this.Du(C.IV);},_className:"Application::AnimalActionRateScreen"
};C.AMT={WX:function(G){this.AgU();this.Jb(A.aaR(A.acf.AWc),[this,this.AUA],5);this.
Jb(A.aaR(A.acf.A6K),[this,this.Bng],4);this.Jb(A.aaR(A.acf.AGR),[this,this.AUl],
3);this.Jb(A.aaR(A.acf.Aoq),[this,this.Axu],2);this.Jb(A.aaR(A.acf.Aec),[this,this.
AFu],1);this.Jb(A.aaR(A.acf.Avc),[this,this.AFo],0);A._GetAutoObject(C.B4).F$();
A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.Ar5)+A.aaR(A.acf.Colon));A._GetAutoObject(
A.Device.Device).Dr(6);},DG:function(G){},AbR:function(){return C.ANM;},AbS:function(
){return C.ADX;},Rq:function(G){var Be=A._GetAutoObject(A.Device.Helper).MK();var
Azx=A._NewObject(A.Device.BoolFilterCriterion,0);Azx.Initialize(8,0,true,true);Be.
CY(Azx);A._GetAutoObject(A.Device.Device).Am.Bk(Be);},HU:function(G){var F;C.GM.
HU.call(this,G);if(this.AkE()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjO((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.AaE];this.N.E8(A.jV);}this.
N.O8(false);this.N.O9(false);},AgG:function(){A._GetAutoObject(C.A7).Cc(40);},_Init:
function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AMT;var B;this.Du(C.APE
);this.Dm(A.aaR(A.acf.A83));this.Axp([B=A._GetAutoObject(A.Device.Device),B.A9v,
B.Bb9]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A83));}
,_className:"Application::AlarmListScreen"};C.AOb={DG:function(G){},AgD:function(
G){if(!!this.Bg)A.ab5("%i",this.Bg.AD.Gw);var Aa=(C.ACG.isPrototypeOf(G)?G:null);
if(!!Aa){A._GetAutoObject(A.Device.Helper).GW(Aa.Hu);A._GetAutoObject(C.A7).Cc(13
);}},Rq:function(G){var Be=A._GetAutoObject(A.Device.Helper).MK();var AzR=A._NewObject(
A.Device.BoolFilterCriterion,0);AzR.Initialize(9,0,true,true);Be.CY(AzR);A._GetAutoObject(
A.Device.Device).Am.Bk(Be);},HU:function(G){C.GM.HU.call(this,G);this.N.O8(false
);this.N.O9(false);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=
C.AOb;this.Du(C.APG);this.Dm(A.aaR(A.acf.A84));},_ReInit:function(){C.GM._ReInit.
call(this);this.Dm(A.aaR(A.acf.A84));},_className:"Application::ControlListScreen"
};C.AeK={Filter:null,Eg:0,Jn:10,TableId:0,Operator:1,CS:function(){var F;this.TO((
F=this.Filter,F[1].call(F[0])).DN(this.Eg,this.Operator));},Bl:function(aSize){C.
Cn.Bl.call(this,aSize);this.V.H(A.abK(this.V.M,[aSize[0]-(2*this.Jn),aSize[1]]));
},Bk:function(E){if(A.aaZ(this.Filter,E))return;if(!!this.Filter)A.z$([this,this.
Ms],this.Filter,0);this.Filter=E;if(!!E)A.zX([this,this.Ms],E,0);A.pe([this,this.
Ms],this);},Ms:function(G){var F;if(!!this.Filter&&!!(F=this.Filter,F[1].call(F[
0])))this.TO((F=this.Filter,F[1].call(F[0])).DN(this.Eg,this.Operator));else this.
TO(null);},Afu:function(E){if(this.TableId===E)return;this.TableId=E;A.pe([this,
this.Ms],this);},MQ:function(E){if(this.Eg===E)return;this.Eg=E;A.pe([this,this.
Ms],this);},TO:function(AI){if(!!AI)this.T(A._GetAutoObject(A.Device.Helper).A7P(
this.TableId,AI));else this.T(A._GetAutoObject(A.Device.Helper).Ann(this.TableId
,this.Eg));},Oi:function(E){if(this.Operator===E)return;this.Operator=E;A.pe([this
,this.Ms],this);},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=
C.AeK;this.V.H(AIl);this.V.A6(0x11);},_ReInit:function(){C.Cn._ReInit.call(this);
this.CS();},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.Filter)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::FilterItem"};C.
PK={Ib:null,Bl:function(aSize){var B;C.AeK.Bl.call(this,aSize);this.Ib.H([(aSize[
0]-((B=this.Ib.M)[2]-B[0]))-10,0,aSize[0]-10,aSize[1]]);this.V.H([this.Jn,0,this.
Ib.M[0]-this.Jn,aSize[1]]);},TO:function(AI){this.T(A._GetAutoObject(A.Device.Helper
).Ann(this.TableId,this.Eg));var Aw=(A.Device.BoolFilterCriterion.isPrototypeOf(
AI)?AI:null);if(!!Aw&&Aw.A4)this.Ib.Cx(1);else this.Ib.Cx(0);},_Init:function(aArg
){C.AeK._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ib={I:this},0);this.__proto__=
C.PK;this.Ib.H(AIm);this.Ib.Cx(0);this.J(this.Ib,0);this.Ib.Ax(A.aaL(A.ach.Ars));
},_Done:function(){this.__proto__=C.AeK;this.Ib._Done();C.AeK._Done.call(this);}
,_ReInit:function(){C.AeK._ReInit.call(this);this.Ib._ReInit();},_Mark:function(
D){var B;C.AeK._Mark.call(this,D);if((B=this.Ib)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::BoolFilterItem"};C.AQd={Ap:null,Text:null,Dh:function(
E){C.BT.Dh.call(this,E);this.Text.L(E);this.Ap.L(E);},_Init:function(aArg){C.BT.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={I:this},0);A.acg.Text._Init.call(
this.Text={I:this},0);this.__proto__=C.AQd;this.Ap.H(AXS);this.Text.H(AXT);this.
Text.A6(0x11);this.Text.R(A.aaR(A.acf.Filter));this.J(this.Ap,0);this.J(this.Text
,0);this.Ap.Ax(A.aaL(A.ach.AeW));this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=C.BT;this.Ap._Done();this.Text._Done();C.BT._Done.call(this);},_ReInit:
function(){C.BT._ReInit.call(this);this.Ap._ReInit();this.Text._ReInit();this.Text.
R(A.aaR(A.acf.Filter));this.Text.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BT.
_Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Text).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSetFilter"};C.Akd={
AX:null,Uq:null,Gy:null,D4:null,A$:null,Init:function(aArg){var B;A.zV([this,this.
DY],A._GetAutoObject(A.Device.Device).Am,0);A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);A.pe([this,this.DY],this);},Bl:function(aSize){
var B;C.BT.Bl.call(this,aSize);this.Uq.H(A.abJ(this.Uq.M,A.abe(this.AX.M.slice(0
,2),AXU)));this.Uq.H(A.abK(this.Uq.M,A.abf([(B=this.AX.M)[2]-B[0],B[3]-B[1]],AXV
)));},Aj:function(Ae){var B;C.BT.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40)&&(this.
AW===this.AX);if(IM)this.Uq.L(A.jb.AW);else this.Uq.L(A.jb.Anu);},Dh:function(E){
C.BT.Dh.call(this,E);this.Gy.L(E);this.D4.ZK(E);},WZ:function(E){C.BT.WZ.call(this
,E);this.D4.CX(E);},AkL:function(){return this.AX.AkL();},AwO:function(){return this.
AX.AwO();},DY:function(G){this.D4.T(A._GetAutoObject(A.Device.Device).Am.B8().toFixed(
));},_Init:function(aArg){C.BT._Init.call(this,aArg);C.AX._Init.call(this.AX={I:
this},0);A.acg.BY._Init.call(this.Uq={I:this},0);A.acg.Ap._Init.call(this.Gy={I:
this},0);C.D4._Init.call(this.D4={I:this},0);A.acg.C_._Init.call(this.A$={I:this
},0);this.__proto__=C.Akd;this.AX.H(AXW);this.Uq.H(AXX);this.Uq.NC(2);this.Gy.H(
AXY);this.Gy.L(A.jb.CW);this.D4.A1(0x14);this.D4.H(AXZ);this.D4.ZK(A.jb.Bm);this.
D4.CX(A.jb.RA);this.D4.Hp(2);this.A$.DE(AX0);this.A$.DO(AX1);this.A$.L(A.jb.Bc);
this.J(this.AX,0);this.J(this.Uq,0);this.J(this.Gy,0);this.J(this.D4,0);this.J(this.
A$,0);this.Bb(this.AX);this.Gy.Ax(A.aaL(A.ach.Gy));this.D4.S(A.aaL(A.fl.Bi));this.
Init(aArg);},_Done:function(){this.__proto__=C.BT;this.AX._Done();this.Uq._Done(
);this.Gy._Done();this.D4._Done();this.A$._Done();C.BT._Done.call(this);},_ReInit:
function(){C.BT._ReInit.call(this);this.AX._ReInit();this.Uq._ReInit();this.Gy._ReInit(
);this.D4._ReInit();this.A$._ReInit();this.D4.S(A.aaL(A.fl.Bi));},_Mark:function(
D){var B;C.BT._Mark.call(this,D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Uq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderSearch"};C.DH={Dl:null,Ix:null,Iw:null
,AgC:function(G){if(this.EB<0)this.Me(1);else if(this.EB===9)this.Me(0);else this.
Me(this.EB+1);A.pe(this.Dl,this);},Aj:function(Ae){var B;C.EB.Aj.call(this,Ae);var
Hg=((Ae&0x10)===0x10);var IM=((Ae&0x40)===0x40);if(IM){this.Background.L(A.jb.AW
);this.Text.L(A.jb.Bm);this.C1(256);}else if(Hg){this.Background.L(this.Nh);this.
Text.L(A.jb.Text);this.C1(256);}else{this.Background.L(this.Nh);this.Text.L(A.jb.
Text);this.C1(128);}},AgB:function(G){if(this.EB<=0)this.Me(9);else this.Me(this.
EB-1);A.pe(this.Dl,this);},_Init:function(aArg){C.EB._Init.call(this,aArg);A.Core.
BH._Init.call(this.Ix={I:this},0);A.Core.BH._Init.call(this.Iw={I:this},0);this.
__proto__=C.DH;this.Ix.Filter=4;this.Iw.Filter=5;this.Ix.BI=[this,this.AgC];this.
Ix.D3=[this,this.AgC];this.Iw.BI=[this,this.AgB];this.Iw.D3=[this,this.AgB];},_Done:
function(){this.__proto__=C.EB;this.Ix._Done();this.Iw._Done();C.EB._Done.call(this
);},_ReInit:function(){C.EB._ReInit.call(this);this.Ix._ReInit();this.Iw._ReInit(
);},_Mark:function(D){var B;C.EB._Mark.call(this,D);if((B=this.Dl)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ix)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Iw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputDigit"};C.AX={
Dl:null,Cw:null,CZ:null,DB:null,Et:null,Gc:null,EX:null,Fq:null,Fe:null,Nm:0,AR0:
false,Aq7:false,Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);if(((Ae&0x40)===
0x40)&&this.Aq7)this.EX.Afh(true);else this.EX.Afh(false);},Axl:function(E){var B;
if(E===this.AkL())return;var Agw=E;var DW=this.EX;while(!!DW){if(Agw>0){DW.Me(Agw
%10);Agw=(Agw/10)|0;}else DW.Me(-1);DW=(C.DH.isPrototypeOf(B=this.Q1(DW,2,0x11))?
B:null);}},AkL:function(){return A.wz(this.AwO(),-1,10);},OG:function(G){if(this.
Gc.EB>=0)this.Bhs(7);},Nc:function(G){if(((this.AkL()>0)||this.AR0)&&(this.Cw.EB<
0))this.Bhs(2);else if(this.AkL()<=0)this.Fe.MG=true;},AdO:function(G){A.pe(this.
Dl,this);},Bhs:function(GD){var B;var AMb=0;var DW=null;switch(GD){case 2:{DW=this.
Cw;AMb=7;}break;case 7:{DW=this.EX;AMb=2;}break;default:throw new Error(AX2);}while(
!!DW){var A30=(C.DH.isPrototypeOf(B=this.Q1(DW,AMb,0x11))?B:null);if(!!A30)DW.Me(
A30.EB);else if(AMb===7)DW.Me(0);else DW.Me(-1);DW=A30;}A.pe([this,this.AdO],this
);},Afh:function(E){if(this.Aq7===E)return;this.Aq7=E;this.An();},Boe:function(E
){if(this.AR0===E)return;this.AR0=E;},AT1:function(E){var B;if(E===this.AwO())return;
var Agw=E;var DW=this.EX;while(!!DW){if(Agw.length>0){DW.Me(A.wz(A.ab2(Agw,1),-1
,10));Agw=A.abV(Agw,Agw.length-1);}else DW.Me(-1);DW=(C.DH.isPrototypeOf(B=this.
Q1(DW,2,0x11))?B:null);}},AwO:function(){var B;var IK=A.jV;var O=0;var B9=this.Cw;
for(;O<6;O=O+1){if(!!B9&&(B9.EB>=0))IK=IK+B9.EB.toFixed();B9=(C.DH.isPrototypeOf(
B=this.Ua(B9,0x11))?B:null);}return IK;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);C.DH._Init.call(this.Cw={I:this},0);C.DH._Init.call(this.CZ={I:this},
0);C.DH._Init.call(this.DB={I:this},0);C.DH._Init.call(this.Et={I:this},0);C.DH.
_Init.call(this.Gc={I:this},0);C.DH._Init.call(this.EX={I:this},0);A.Core.BH._Init.
call(this.Fq={I:this},0);A.Core.BH._Init.call(this.Fe={I:this},0);this.__proto__=
C.AX;this.H(AyN);this.Cw.A1(0x3);this.Cw.H(AIn);this.CZ.A1(0x3);this.CZ.H(AIo);this.
DB.A1(0x3);this.DB.H(AIp);this.Et.A1(0x3);this.Et.H(AIq);this.Gc.A1(0x3);this.Gc.
H(AIr);this.EX.A1(0x3);this.EX.H(AIs);this.EX.Me(0);this.Fq.Filter=6;this.Fe.Filter=
7;this.Nm=A.jb.CM;this.J(this.Cw,0);this.J(this.CZ,0);this.J(this.DB,0);this.J(this.
Et,0);this.J(this.Gc,0);this.J(this.EX,0);this.Bb(this.EX);this.Cw.Dl=[this,this.
AdO];this.CZ.Dl=[this,this.AdO];this.DB.Dl=[this,this.AdO];this.Et.Dl=[this,this.
AdO];this.Gc.Dl=[this,this.AdO];this.EX.Dl=[this,this.AdO];this.Fq.BI=[this,this.
OG];this.Fe.BI=[this,this.Nc];},_Done:function(){this.__proto__=A.Core.P;this.Cw.
_Done();this.CZ._Done();this.DB._Done();this.Et._Done();this.Gc._Done();this.EX.
_Done();this.Fq._Done();this.Fe._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Cw._ReInit();this.CZ._ReInit();this.DB._ReInit(
);this.Et._ReInit();this.Gc._ReInit();this.EX._ReInit();this.Fq._ReInit();this.Fe.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Dl)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Et)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gc)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.EX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fq
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputID"};C.BiX="undefined";C.BEm={Undefined:0,BFr:1,BEE:2};C.Ak7={
TL:null,Ajh:null,Lm:null,AOg:null,AoB:null,push:function(M4){if(!this.TL){M4.AhU=
null;M4.MN=null;this.TL=M4;this.Ajh=this.TL;}else{M4.AhU=this.Ajh;M4.MN=null;this.
Ajh.MN=M4;this.Ajh=M4;}},BDj:function(M4){var QE=this.TL;while(!!QE){if(QE.JY.Id===
M4.Id)return QE;QE=QE.MN;}return QE;},BC4:function(M4){if(M4===this.TL)this.pop(
);else if(M4===this.Ajh){M4=M4.AhU;if(!!M4)M4.MN=null;this.Ajh=M4;}else{M4.AhU.MN=
M4.MN;M4.MN.AhU=M4.AhU;}},AhN:function(E){var F;if(this.Lm===E)return;this.Lm=E;
if(!!this.Lm)this.Lm.Ag9(2);(F=this.AOg,F[2].call(F[0],this.Lm));},VE:function(G
){var QE=(C.AUP.isPrototypeOf(G)?G:null);if(!!QE){if(!QE.JY.PopupState){if(!this.
Lm)this.AhN(this.top());}else if(QE.JY.PopupState===4){this.pop();this.AhN(this.
top());}else if(QE.JY.PopupState===5){this.pop();this.AhN(this.top());}else if(QE.
JY.PopupState===7){this.pop();this.AhN(this.top());}else if(QE.JY.PopupState===8
){this.pop();this.AhN(this.top());}else if(QE.JY.PopupState===6){if(QE===this.Lm
){this.pop();this.AhN(this.top());}else this.BC4(QE);}else if(QE.JY.PopupState===
3){this.pop();this.AhN(this.top());}}},pop:function(){var ALy=null;if(!!this.TL){
ALy=this.TL;if(this.TL===this.Ajh){this.TL=null;this.Ajh=null;}else{this.TL=this.
TL.MN;if(!this.TL)throw new Error(AX3);this.TL.AhU=null;}ALy.AhU=null;ALy.MN=null;
}return ALy;},top:function(){return this.TL;},BCM:function(G){var B;var AuB=(A.Device.
PopupContext.isPrototypeOf(B=this.AoB.JY)?B:null);if(!!AuB){var A5b=this.BDj(AuB
);if(!!A5b){A5b.A_X(AuB);if(!AuB.Show)A5b.Ag9(6);}else if(AuB.Show){var ALa=A._NewObject(
C.AUP,0);ALa.A_X(AuB);ALa.ATI=[this,this.VE];this.push(ALa);ALa.Ag9(0);}}},_Init:
function(aArg){A.Core.BaP._Init.call(this.AoB={I:this},0);this.__proto__=C.Ak7;this.
AoB.AS_=[this,this.BCM];this.AoB.Bnz(A._GetAutoObject(A.Device.Device).Aod);A.h7++;
},_Done:function(){this.__proto__=null;this.AoB._Done();A.h7--;},_ReInit:function(
){this.AoB._ReInit();},_Mark:function(D){var B;if((B=this.TL)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ajh)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Lm)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AOg)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AoB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::PopupQueue"
};C.AUP={RD:null,MN:null,AhU:null,JY:null,ATI:null,PopupIdToString:null,Agl:function(
Byh,ByQ,By_,By1,By3,By0,ByA){var VG=A._NewObject(C.AUO,0);VG.BoH(this.JY.Id);VG.
A$H(Byh);VG.ATJ=By0;VG.A$J(this.JY.Alq);VG.A$u(this.JY.Ak5);VG.BS=A._NewObject(C.
N,0);VG.Lx().Ce=By3;VG.Lx().Cf=null;VG.Lx().CF=By1;VG.Lx().CT(By_);VG.Lx().Cu(null
);VG.Lx().HA(ByQ);VG.Lx().AFU(ByA);return VG;},AkM:function(){if(!this.RD){var AgN=
this.PopupIdToString.BU(this.JY.Id);switch(this.JY.Id){case 91:case 92:this.RD=this.
Agl(AgN,A.jV,A.jV,null,null,[this,this.Agy],0);break;case 39:this.RD=this.Agl(AgN
,A.aaR(A.acf.Am3),A.aaR(A.acf.Ok),[this,this.A4a],[this,this.A4b],[this,this.Agy
],3);break;case 13:this.RD=this.Agl(AgN,A.aaR(A.acf.Am3),A.aaR(A.acf.BpL),[this,
this.A3$],[this,this.ALg],[this,this.Agy],3);break;case 25:this.RD=this.Agl(AgN,
A.aaR(A.acf.Am3),A.aaR(A.acf.Ok),[this,this.A3$],[this,this.ALg],[this,this.Agy]
,3);break;case 16:case 24:case 49:case 74:this.RD=this.Agl(AgN,A.aaR(A.acf.Am3),
A.jV,[this,this.A3$],null,[this,this.Agy],1);break;case 0:case 1:case 2:case 5:case
27:case 64:case 28:case 30:case 42:case 41:case 50:case 51:case 57:case 52:case 53:
case 56:case 45:case 77:case 78:case 79:case 3:case 10:case 8:case 116:case 34:case
82:case 83:case 80:case 81:case 76:case 40:case 75:case 11:case 12:case 36:case 117:
case 14:case 15:case 35:case 21:case 22:case 43:case 85:case 26:case 23:case 69:
case 17:case 19:case 54:case 18:case 20:case 55:case 62:case 96:case 60:case 98:
case 65:case 66:case 61:case 104:case 31:case 67:case 106:case 86:case 68:case 70:
case 71:case 113:case 100:case 114:case 97:case 121:case 120:case 124:case 123:case
88:case 89:case 84:case 93:case 94:case 87:case 109:case 102:case 101:case 103:this.
RD=this.Agl(AgN,A.jV,A.aaR(A.acf.Ok),null,[this,this.ALg],[this,this.Agy],3);break;
case 58:case 9:case 6:case 29:case 107:case 32:case 47:case 48:case 59:case 72:case
99:case 119:case 122:case 90:case 73:case 118:case 105:this.RD=this.Agl(AgN,A.aaR(
A.acf.No),A.aaR(A.acf.Yes),[this,this.A4a],[this,this.A4b],[this,this.Agy],3);break;
case 110:this.RD=this.Agl(AgN,A.jV,A.jV,null,null,[this,this.Agy],1);break;case 46:
case 111:this.RD=this.Agl(AgN,A.jV,A.aaR(A.acf.Ok),null,[this,this.ALg],[this,this.
Agy],1);break;case 4:case 7:case 33:case 115:case 44:case 37:case 38:case 63:case
95:case 108:case 112:this.RD=this.Agl(AgN,A.aaR(A.acf.No),A.aaR(A.acf.Yes),[this
,this.A4a],[this,this.A4b],[this,this.Agy],1);break;default:A.ab5("%s",(AX4+this.
JY.Id.toFixed())+AX5);}}switch(this.JY.Id){case 16:case 49:this.RD.A$X(true);break;
case 91:case 92:this.RD.A$X(false);break;default:;}return this.RD;},ALg:function(
G){this.Ag9(4);},A3$:function(G){this.Ag9(5);},A4b:function(G){this.Ag9(7);},A4a:
function(G){this.Ag9(8);},Agy:function(G){this.Ag9(3);},A_X:function(E){if(this.
JY===E)return;this.JY=E;if(!!this.RD){this.AkM().A$J(this.JY.Alq);this.AkM().A$u(
this.JY.Ak5);}},Ag9:function(By6){var B;this.JY.BoI(By6);(B=this.ATI)?B[1].call(
B[0],this):null;},BCi:function(G){this.Ag9(9);},_Init:function(aArg){A.Device.PopupIdToString.
_Init.call(this.PopupIdToString={I:this},0);this.__proto__=C.AUP;A.h7++;},_Done:
function(){this.__proto__=null;this.PopupIdToString._Done();A.h7--;},_ReInit:function(
){this.PopupIdToString._ReInit();},_Mark:function(D){var B;if((B=this.RD)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.MN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.AhU)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.JY)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ATI)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
PopupIdToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::PopupEntry"
};C.D5={BooleanToYesNo:null,Dx:function(){return 2;},C9:function(aIndex){if((aIndex<
0)||(aIndex>=2))return-1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=
2))return A.jV;return this.BooleanToYesNo.BU(aIndex);},D0:function(A8){return A8;
},H_:function(){return 1;},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
BooleanToYesNo._Init.call(this.BooleanToYesNo={I:this},0);this.__proto__=C.D5;},
_Done:function(){this.__proto__=C.AC;this.BooleanToYesNo._Done();C.AC._Done.call(
this);},_ReInit:function(){C.AC._ReInit.call(this);this.BooleanToYesNo._ReInit();
},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.BooleanToYesNo)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::YesNo"};C.Z4={UQ:null,Km:function(
G){var F;var BR=this.AM;this.By(this.AM+1);if(this.AM!==BR){if(!!this.UQ&&!!this.
AC)switch(this.AC.C9(this.AM)){case 0:(F=this.UQ,F[2].call(F[0],false));break;case
1:(F=this.UQ,F[2].call(F[0],true));break;default:;}A.abo(this.UQ,0);}},Kh:function(
G){var F;var BR=this.AM;this.By(this.AM-1);if(this.AM!==BR){if(!!this.UQ&&!!this.
AC)switch(this.AC.C9(this.AM)){case 0:(F=this.UQ,F[2].call(F[0],false));break;case
1:(F=this.UQ,F[2].call(F[0],true));break;default:;}A.abo(this.UQ,0);}},Afs:function(
E){if(A.aaZ(this.UQ,E))return;if(!!this.Q)A.z$([this,this.A4O],this.UQ,0);this.UQ=
E;if(!!E)A.zX([this,this.A4O],E,0);if(!!E)A.pe([this,this.A4O],this);},A4O:function(
G){var F;if(!!this.UQ){if((F=this.UQ,F[1].call(F[0])))this.By(1);else this.By(0);
}},_Init:function(aArg){C.BW._Init.call(this,aArg);this.__proto__=C.Z4;this.Iz(this.
V,-1);},_Mark:function(D){var B;C.BW._Mark.call(this,D);if((B=this.UQ)&&((B=B[0]
)._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::SettingsItemBoolValue"
};C.AU6={Jr:null,Pd:null,I5:null,Gp:null,AL:null,AbG:null,Ahd:null,T9:null,Su:null
,Ac1:null,Xm:null,Hl:null,AB5:true,Init:function(aArg){var B;A.zX([this,this.Amw
],[B=A._GetAutoObject(A.Device.Device),B.ATy,B.A1n],0);A.pe([this,this.Amw],this
);},Aj:function(Ae){var F;C.AB.Aj.call(this,Ae);if(this.AB5)this.N.C6(A.aaL(A.ach.
ARE));else this.N.C6(A.aaL(A.ach.ARF));if(A._GetAutoObject(A.Device.Device).ScanState===
4){this.Pd.L(A.jb.Bm);this.Su.Y(false);this.T9.Y(false);this.I5.Y(true);this.Gp.
Aq(false);(F=this.Gp.Q,F[2].call(F[0],this.Gp.B5));this.Background.L(A.jb.Gn);}else
if(this.AbG.Bw){this.Pd.L(A.jb.Text);this.Su.Y(true);this.T9.Y(true);this.I5.Y(false
);this.Gp.Aq(false);(F=this.Gp.Q,F[2].call(F[0],this.Gp.B5));this.Background.L(A.
jb.E5);}else{this.Pd.L(A.jb.Text);this.Su.Y(false);this.T9.Y(false);this.I5.Y(true
);this.Gp.Aq(true);this.Background.L(A.jb.CM);}if(this.Ahd.Bw)this.Xm.Y(true);else
this.Xm.Y(false);},CD:function(G){A._GetAutoObject(A.Device.Device).Ah6();},E7:function(
G){A._GetAutoObject(A.Device.Device).Aop();A._GetAutoObject(A.Device.Device).Afv(
false);A._GetAutoObject(A.Device.Device).UP(false);},Amw:function(G){var B;this.
An();switch(A._GetAutoObject(A.Device.Device).ScanState){case 2:A.pe([this,this.
BB0],this);break;case 3:{A.pe([this,this.Bgj],this);A.pe([B=this.AbG,B.Ayj],this
);A.pe(this.AbG.MT,this);}break;case 4:A.ab5("%s",AX6);break;default:;}},Ey:function(
G){A._GetAutoObject(C.A7).FD();},BCO:function(G){this.Bo$(!this.AB5);},Bo$:function(
E){if(this.AB5===E)return;this.AB5=E;if(!E)A._GetAutoObject(A.Device.Device).Afv(
false);this.An();},BB0:function(G){var B;this.Bgj(this);if(this.AB5)A._GetAutoObject(
A.Device.Device).Afv(true);A._GetAutoObject(A.Device.Device).W1(65280);A._GetAutoObject(
A.Device.Device).UP(true);A.pe([B=this.AbG,B.StartTimer],this);A.pe([B=this.Ahd,
B.StartTimer],this);this.An();},BB1:function(G){A._GetAutoObject(A.Device.Device
).Afv(false);A._GetAutoObject(A.Device.Device).UP(false);this.An();},BB3:function(
G){this.An();},Bgj:function(G){A._GetAutoObject(A.Device.Device).Ah6();},_Init:function(
aArg){C.AB._Init.call(this,aArg);C.Jr._Init.call(this.Jr={I:this},0);C.CG._Init.
call(this.Pd={I:this},0);A.acg.Ap._Init.call(this.I5={I:this},0);A.acl.Gp._Init.
call(this.Gp={I:this},0);A.acg.AL._Init.call(this.AL={I:this},0);A.Core.Timer._Init.
call(this.AbG={I:this},0);A.Core.Timer._Init.call(this.Ahd={I:this},0);A.acg.Ap.
_Init.call(this.T9={I:this},0);A.acg.Ap._Init.call(this.Su={I:this},0);A.acg.Text.
_Init.call(this.Ac1={I:this},0);C.Xm._Init.call(this.Xm={I:this},0);C.CG._Init.call(
this.Hl={I:this},0);this.__proto__=C.AU6;var B;this.Background.L(A.jb.CM);this.N.
Y(true);this.Jr.H(AX7);this.Jr.Ak2(0);this.Pd.H(AX8);this.Pd.R(A.aaR(A.acf.BaU));
this.Pd.L(A.jb.Text);this.I5.H(AX9);this.I5.L(A.jb.AW);this.I5.ZI(true);this.Gp.
Fu(1750);this.Gp.UM(750);this.Gp.AkY(0);this.Gp.Aq(true);this.Gp.B5=3;this.AL.H(
AyO);this.AbG.Qe(-1);this.AbG.W0(1000);this.Ahd.Qe(-1);this.Ahd.W0(5000);this.T9.
H(AIt);this.Su.H(AIt);this.Su.L(A.jb.E5);this.Ac1.H(AyO);this.Ac1.R(A.aaR(A.acf.
Bar));this.Ac1.L(A.jb.Text);this.Xm.H(AyO);this.Hl.H(AX_);this.Hl.Aq(false);this.
Hl.R(A.aaR(A.acf.RangeTest));this.Hl.L(A.jb.Text);this.J(this.Jr,0);this.J(this.
Pd,0);this.J(this.I5,0);this.J(this.AL,0);this.J(this.T9,0);this.J(this.Su,0);this.
J(this.Ac1,0);this.J(this.Xm,0);this.J(this.Hl,0);this.N.CF=[this,this.Ey];this.
N.Ce=[this,this.BCO];this.N.C5(A.aaL(A.ach.E6));this.Pd.S(A.aaL(A.fl.Ag));this.Pd.
AZ(A.aaL(A.fl.Ak));this.Pd.Co(A.aaL(A.fl.Bi));this.I5.Ax(A.aaL(A.ach.AEl));this.
Gp.Q=[B=this.I5,B.ATk,B.Cx];this.AbG.MT=[this,this.BB1];this.Ahd.MT=[this,this.BB3
];this.T9.Ax(A.aaL(A.ach.T9));this.Su.Ax(A.aaL(A.ach.Su));this.Ac1.S(A.aaL(A.fl.
Ag));this.Xm.Au([B=A._GetAutoObject(A.Device.Device),B.ATz,B.A1o]);this.Hl.S(A.aaL(
A.fl.Ky));this.Hl.AZ(A.aaL(A.fl.HN));this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Jr._Done();this.Pd._Done();this.I5._Done();this.Gp._Done();this.AL._Done(
);this.AbG._Done();this.Ahd._Done();this.T9._Done();this.Su._Done();this.Ac1._Done(
);this.Xm._Done();this.Hl._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.Jr._ReInit();this.Pd._ReInit();this.I5._ReInit();this.Gp.
_ReInit();this.AL._ReInit();this.AbG._ReInit();this.Ahd._ReInit();this.T9._ReInit(
);this.Su._ReInit();this.Ac1._ReInit();this.Xm._ReInit();this.Hl._ReInit();this.
Pd.R(A.aaR(A.acf.BaU));this.Ac1.R(A.aaR(A.acf.Bar));this.Hl.R(A.aaR(A.acf.RangeTest
));this.Pd.S(A.aaL(A.fl.Ag));this.Pd.AZ(A.aaL(A.fl.Ak));this.Pd.Co(A.aaL(A.fl.Bi
));this.Ac1.S(A.aaL(A.fl.Ag));this.Hl.S(A.aaL(A.fl.Ky));this.Hl.AZ(A.aaL(A.fl.HN
));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Jr)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Pd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I5)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Gp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbG)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ahd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T9)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Su)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac1)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Xm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hl).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RangeTestScreen"};C.Acf={
ScreenType:0,Nz:function(E){if(this.ScreenType===E)return;this.ScreenType=E;},ND:
function(G){A._GetAutoObject(C.A7).Cc(this.ScreenType);},_Init:function(aArg){C.
Cn._Init.call(this,aArg);this.__proto__=C.Acf;},_className:"Application::MenuItemScreen"
};C.Uy={Aer:null,ME:null,Am4:false,Init:function(aArg){},Aj:function(Ae){C.Cn.Aj.
call(this,Ae);if(this.Am4){this.ME.Cx(1);this.ME.L(A.jb.Ie);}else{this.ME.Cx(0);
if(this.KU)this.ME.L(A.jb.Bm);else if(this.Hn)this.ME.L(A.jb.Text);else this.ME.
L(A.jb.Bm);}},H3:function(G){var F,Cv;if(!!this.Aer){(Cv=this.Aer,Cv[2].call(Cv[
0],!(F=this.Aer,F[1].call(F[0]))));this.AFC((F=this.Aer,F[1].call(F[0])));A.pe([
this,this.DL],this);}},A4f:function(G){this.KU=true;this.DL(this);},AFC:function(
E){if(this.Am4===E)return;this.Am4=E;this.DL(this);this.An();},A4H:function(G){var
F;this.AFC((F=this.Aer,F[1].call(F[0])));},A1I:function(s){this.A4H(s);},DL:function(
G){var F;if(!this.N||!this.KU)return;if(this.Am4){(F=this.N,F[1].call(F[0])).CT(
A.aaR(A.acf.Off));(F=this.N,F[1].call(F[0])).GZ.S(A.aaL(A.fl.Ak));}else{(F=this.
N,F[1].call(F[0])).CT(A.aaR(A.acf.A9g));(F=this.N,F[1].call(F[0])).GZ.S(A.aaL(A.
fl.Ak));}(F=this.N,F[1].call(F[0])).An();},ATP:function(E){if(A.aaZ(this.Aer,E))
return;if(!!this.Aer)A.z$([this,this.A1I],this.Aer,0);this.Aer=E;if(!!E)A.zX([this
,this.A1I],E,0);if(!!E)A.pe([this,this.A1I],this);},_Init:function(aArg){C.Cn._Init.
call(this,aArg);A.acg.Ap._Init.call(this.ME={I:this},0);this.__proto__=C.Uy;this.
V.L(A.jb.Ie);this.ME.H(AIu);this.ME.Cx(0);this.J(this.ME,0);this.ME.Ax(A.aaL(A.ach.
Ars));this.Init(aArg);},_Done:function(){this.__proto__=C.Cn;this.ME._Done();C.Cn.
_Done.call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.ME._ReInit();
},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.Aer)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.ME)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MenuItemCheckBox"};C.AOo={Ia:null,IZ:null,_Init:function(aArg){C.Ch.
_Init.call(this,aArg);C.Tc._Init.call(this.Ia={I:this},0);C.AHe._Init.call(this.
IZ={I:this},0);this.__proto__=C.AOo;var B;this.Jl(A.aaR(A.acf.AC7));this.Ia.H(Ain
);this.Ia.Af(true);this.Ia.T(A.aaR(A.acf.Date));this.Ia.Bh(true);this.IZ.H(Vi);this.
IZ.Af(true);this.IZ.T(A.aaR(A.acf.Bp));this.J(this.Ia,-1);this.J(this.IZ,-1);this.
Ia.Acn([B=this.Ia,B.F0]);this.Ia.FU([this,this.D2,this.Gv]);this.Ia.AkX(A.aaL(A.
ach.Edit));this.Ia.Act([B=A._GetAutoObject(A.Device.Helper),B.Vk,B.Vn]);this.IZ.
Acn([B=this.IZ,B.F0]);this.IZ.FU([this,this.D2,this.Gv]);this.IZ.AkX(A.aaL(A.ach.
Edit));this.IZ.Act([B=A._GetAutoObject(A.Device.Helper),B.Vk,B.Vn]);},_Done:function(
){this.__proto__=C.Ch;this.Ia._Done();this.IZ._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.Ia._ReInit();this.IZ._ReInit();this.Jl(A.
aaR(A.acf.AC7));this.Ia.T(A.aaR(A.acf.Date));this.IZ.T(A.aaR(A.acf.Bp));},_Mark:
function(D){var B;C.Ch._Mark.call(this,D);if((B=this.Ia)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.IZ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DateTimeSettingsScreen"
};C.AV5={Rx:null,FP:null,B1:null,O2:null,Y4:null,Abp:null,_Init:function(aArg){C.
Ch._Init.call(this,aArg);C.Rx._Init.call(this.Rx={I:this},0);C.ANh._Init.call(this.
FP={I:this},0);C.AVD._Init.call(this.B1={I:this},0);C.AVF._Init.call(this.O2={I:
this},0);C.Z4._Init.call(this.Y4={I:this},0);C.Abp._Init.call(this.Abp={I:this},
0);this.__proto__=C.AV5;var B;this.Jl(A.aaR(A.acf.Temperature));this.FP.Au(A._GetAutoObject(
A.Device.Device).AnimalType);this.B1.H(AX$);this.B1.Af(true);this.B1.T(A.aaR(A.acf.
Ar7));this.B1.Bh(false);this.O2.H(AaC);this.O2.Af(true);this.O2.T(A.aaR(A.acf.Undertemperature
));this.O2.Bh(true);this.O2.By(3800);this.O2.Gh(3000);this.O2.EZ(5000);this.O2.A$Q(
A.aaR(A.acf.AHr));this.Y4.H(AYa);this.Y4.Af(true);this.Y4.Y(true);this.Y4.T(A.aaR(
A.acf.A6e));this.J(this.B1,0);this.J(this.O2,0);this.J(this.Y4,0);this.B1.Acn([B=
this.B1,B.F0]);this.B1.FU([this,this.D2,this.Gv]);this.B1.AkX(A.aaL(A.ach.Edit));
this.B1.Lz([B=this.B1,B.Azl]);this.B1.KF(A.aaL(A.ach.Aog));this.B1.Au([B=this.FP
,B.Cb,B.Cd]);this.B1.CI(this.FP);this.B1.A$s([B=this.FP,B.ATH,B.A1v]);this.B1.A$r([
B=this.FP,B.ATG,B.A1u]);this.O2.Lz([B=this.B1,B.Azl]);this.O2.KF(A.aaL(A.ach.Aog
));this.O2.Au([B=A._GetAutoObject(A.Device.Device),B.A_n,B.Bcy]);this.Y4.CI(this.
Abp);this.Y4.Afs([B=A._GetAutoObject(A.Device.Device),B.A9J,B.Bch]);},_Done:function(
){this.__proto__=C.Ch;this.Rx._Done();this.FP._Done();this.B1._Done();this.O2._Done(
);this.Y4._Done();this.Abp._Done();C.Ch._Done.call(this);},_ReInit:function(){C.
Ch._ReInit.call(this);this.Rx._ReInit();this.FP._ReInit();this.B1._ReInit();this.
O2._ReInit();this.Y4._ReInit();this.Abp._ReInit();this.Jl(A.aaR(A.acf.Temperature
));this.B1.T(A.aaR(A.acf.Ar7));this.O2.T(A.aaR(A.acf.Undertemperature));this.O2.
A$Q(A.aaR(A.acf.AHr));this.Y4.T(A.aaR(A.acf.A6e));},_Mark:function(D){var B;C.Ch.
_Mark.call(this,D);if((B=this.Rx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FP)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
O2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Abp)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureSettingsScreen"
};C.AOC={P6:null,P7:null,SR:null,Wm:null,ST:null,SS:null,D5:null,AcP:null,Init:function(
aArg){A.zX([this,this.Bqw],this.P7.Q,0);},Bqw:function(G){var F;A._GetAutoObject(
A.Device.Device).AxG((F=this.P7.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch.
_Init.call(this,aArg);C.IA._Init.call(this.P6={I:this},0);C.BW._Init.call(this.P7={
I:this},0);C.Z4._Init.call(this.SR={I:this},0);C.IA._Init.call(this.Wm={I:this},
0);C.Z4._Init.call(this.ST={I:this},0);C.Z4._Init.call(this.SS={I:this},0);C.D5.
_Init.call(this.D5={I:this},0);C.AcP._Init.call(this.AcP={I:this},0);this.__proto__=
C.AOC;var B;this.N.H(Vh);this.Jl(A.aaR(A.acf.Device));this.P6.H(Ain);this.P6.Af(
true);this.P6.T(A.aaR(A.acf.BaC));this.P6.Bh(false);this.P6.Gh(2);this.P6.EZ(60);
this.P6.I2(A.aaR(A.acf.AHH));this.P6.Jm(A.aaR(A.acf.AHH));this.P7.H(AYb);this.P7.
Af(true);this.P7.T(A.aaR(A.acf.BaJ));this.P7.Bh(true);this.P7.By(0);this.P7.Gh(-
1);this.P7.EZ(1);this.SR.H(AaC);this.SR.Af(true);this.SR.T(A.aaR(A.acf.HJ));this.
SR.Bh(false);this.SR.By(0);this.SR.Gh(-1);this.SR.EZ(1);this.Wm.H(AlJ);this.Wm.Af(
true);this.Wm.T(A.aaR(A.acf.A6C));this.Wm.Bh(true);this.Wm.I2(Af5);this.Wm.Jm(Af5
);this.ST.H(Ada);this.ST.Af(true);this.ST.T(A.aaR(A.acf.Atu));this.ST.Bh(false);
this.ST.By(1);this.ST.Gh(-1);this.ST.EZ(1);this.SS.H(Ao1);this.SS.Af(true);this.
SS.T(A.aaR(A.acf.As8));this.SS.Bh(true);this.SS.By(0);this.SS.Gh(-1);this.SS.EZ(
1);this.AcP.Au(A._GetAutoObject(A.Device.Device).Ayi);this.J(this.P6,0);this.J(this.
P7,0);this.J(this.SR,0);this.J(this.Wm,0);this.J(this.ST,0);this.J(this.SS,0);this.
P6.Au([B=A._GetAutoObject(A.Device.Device),B.A_f,B.Bcu]);this.P7.Au([B=this.AcP,
B.Cb,B.Cd]);this.P7.CI(this.AcP);this.SR.CI(this.D5);this.SR.Afs([B=A._GetAutoObject(
A.Device.Device),B.AFb,B.AJu]);this.Wm.Au([B=A._GetAutoObject(A.Device.Device),B.
A9E,B.Bcd]);this.ST.CI(this.D5);this.ST.Afs([B=A._GetAutoObject(A.Device.Device)
,B.A_o,B.Bcz]);this.SS.CI(this.D5);this.SS.Afs([B=A._GetAutoObject(A.Device.Device
),B.ATo,B.A1g]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.P6._Done(
);this.P7._Done();this.SR._Done();this.Wm._Done();this.ST._Done();this.SS._Done(
);this.D5._Done();this.AcP._Done();C.Ch._Done.call(this);},_ReInit:function(){C.
Ch._ReInit.call(this);this.P6._ReInit();this.P7._ReInit();this.SR._ReInit();this.
Wm._ReInit();this.ST._ReInit();this.SS._ReInit();this.D5._ReInit();this.AcP._ReInit(
);this.Jl(A.aaR(A.acf.Device));this.P6.T(A.aaR(A.acf.BaC));this.P6.I2(A.aaR(A.acf.
AHH));this.P6.Jm(A.aaR(A.acf.AHH));this.P7.T(A.aaR(A.acf.BaJ));this.SR.T(A.aaR(A.
acf.HJ));this.Wm.T(A.aaR(A.acf.A6C));this.ST.T(A.aaR(A.acf.Atu));this.SS.T(A.aaR(
A.acf.As8));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.P6)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.P7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
SR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Wm)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.ST)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SS)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcP)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::DeviceSettingsScreen"};C.AVg={Wq:null,Wp:
null,Q7:null,EartagNrAssignmentMode:null,Init:function(aArg){A.zX([this,this.BjJ
],this.Q7.Q,0);},BjJ:function(G){var F;A._GetAutoObject(A.Device.Device).AkS((F=
this.Q7.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch._Init.call(this,aArg);C.
Nx._Init.call(this.Wq={I:this},0);C.Nx._Init.call(this.Wp={I:this},0);C.AVz._Init.
call(this.Q7={I:this},0);C.EartagNrAssignmentMode._Init.call(this.EartagNrAssignmentMode={
I:this},0);this.__proto__=C.AVg;var B;this.Jl(A.aaR(A.acf.As2));this.Wq.H(HC);this.
Wq.Af(true);this.Wq.T(A.aaR(A.acf.Aj3));this.Wq.Bh(false);this.Wq.Nz(87);this.Wp.
H(AYc);this.Wp.Af(true);this.Wp.T(A.aaR(A.acf.Aq0));this.Wp.Bh(true);this.Wp.Nz(
88);this.Q7.H(Vi);this.Q7.Af(true);this.Q7.T(A.aaR(A.acf.A6j));this.Q7.Bh(false);
this.Q7.Gh(-1);this.Q7.EZ(1);this.EartagNrAssignmentMode.Au(A._GetAutoObject(A.Device.
Device).EartagNrAssignmentMode);this.J(this.Wq,0);this.J(this.Wp,0);this.J(this.
Q7,0);this.Wq.AQ=[B=this.Wq,B.ND];this.Wp.AQ=[B=this.Wp,B.ND];this.Q7.Au([B=this.
EartagNrAssignmentMode,B.Cb,B.Cd]);this.Q7.CI(this.EartagNrAssignmentMode);this.
Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.Wq._Done();this.Wp._Done(
);this.Q7._Done();this.EartagNrAssignmentMode._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.Wq._ReInit();this.Wp._ReInit();this.Q7._ReInit(
);this.EartagNrAssignmentMode._ReInit();this.Jl(A.aaR(A.acf.As2));this.Wq.T(A.aaR(
A.acf.Aj3));this.Wp.T(A.aaR(A.acf.Aq0));this.Q7.T(A.aaR(A.acf.A6j));},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.Wq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Wp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q7)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EartagNrAssignmentMode)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RegistrationSettingsScreen"};C.Xm={Q:null,TransponderProtocolToString:
null,Ap3:null,Background:null,Z:null,SL:null,GS:null,P$:null,O4:null,PP:null,BK:
null,EH:null,S9:null,Ol:null,CountryToString:null,Au:function(E){if(A.aaZ(this.Q
,E))return;if(!!this.Q)A.z$([this,this.Hh],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.Hh],E,0);if(!!E)A.pe([this,this.Hh],this);},Hh:function(G){var B;var F;if(!
!this.Q&&((F=this.Q,F[1].call(F[0])).Id>0)){this.GS.R((F=this.Q,F[1].call(F[0])).
Id.toFixed());var BG=(F=this.Q,F[1].call(F[0])).Bkk();if(BG<900){var II=A._GetAutoObject(
A.Device.Converter).AOe(BG);if(!!II)this.BK.R(((this.CountryToString.LJ(II)+Ac$)+
BG.toFixed())+Ps);else this.BK.R(BG.toFixed());if(II===10){var AKV=this.A7$((F=this.
Q,F[1].call(F[0])).Id);this.BK.R(this.BK.String+((((AIv+this.Ap3.Brj(AKV))+Ac$)+
A.abl(this.Ap3.Bri(AKV),2,10))+Ps));}this.BK.Y(true);this.PP.Y(true);this.O4.Y(false
);this.P$.Y(false);}else{this.O4.R(((A._GetAutoObject(A.Device.Converter).Bi0(BG
)+Ac$)+BG.toFixed())+Ps);this.O4.Y(true);this.P$.Y(true);this.BK.Y(false);this.PP.
Y(false);}if(BG===276){this.EH.R(this.Ap3.BU(this.A7$((F=this.Q,F[1].call(F[0])).
Id)));this.EH.Y(true);}else this.EH.Y(false);this.Ol.R(this.TransponderProtocolToString.
BU((F=this.Q,F[1].call(F[0])).TransponderProtocol));}else{this.GS.R(A.jV);this.O4.
R(A.jV);this.EH.R(A.jV);this.BK.R(A.jV);this.Ol.R(A.jV);}},A7$:function(IF){var QS=
0;var II=A._GetAutoObject(A.Device.Converter).Tn(IF);switch(II){case 10:{var Gm=
A._GetAutoObject(A.Device.Converter).AWk(IF);QS=A._GetAutoObject(A.Device.Converter
).ADv(Gm);}break;default:;}return QS;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Device.TransponderProtocolToString._Init.call(this.TransponderProtocolToString={
I:this},0);A.Device.GermanStateToString._Init.call(this.Ap3={I:this},0);A.acg.AL.
_Init.call(this.Background={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.
CG._Init.call(this.SL={I:this},0);C.CG._Init.call(this.GS={I:this},0);C.CG._Init.
call(this.P$={I:this},0);C.CG._Init.call(this.O4={I:this},0);C.CG._Init.call(this.
PP={I:this},0);C.CG._Init.call(this.BK={I:this},0);C.CG._Init.call(this.EH={I:this
},0);C.CG._Init.call(this.S9={I:this},0);C.CG._Init.call(this.Ol={I:this},0);A.Device.
CountryToString._Init.call(this.CountryToString={I:this},0);this.__proto__=C.Xm;
this.H(AaA);this.Background.A1(0x3F);this.Background.H(AaA);this.Background.L(A.
jb.CW);this.Z.A1(0x3F);this.Z.H(AaA);this.Z.J6(9);this.SL.H(AIw);this.SL.Af(true
);this.SL.R(A.aaR(A.acf.GS)+A.aaR(A.acf.Colon));this.SL.A6(0x11);this.SL.L(A.jb.
Text);this.GS.H(AYd);this.GS.Af(true);this.GS.R(AIx);this.GS.A6(0x14);this.GS.L(
A.jb.Text);this.P$.H(AIy);this.P$.Af(true);this.P$.R(A.aaR(A.acf.A$7)+A.aaR(A.acf.
Colon));this.P$.A6(0x11);this.P$.L(A.jb.Text);this.O4.H(AIz);this.O4.Af(true);this.
O4.R(AYe);this.O4.A6(0x14);this.O4.L(A.jb.Text);this.PP.H(AIy);this.PP.Af(true);
this.PP.R(A.aaR(A.acf.BK)+A.aaR(A.acf.Colon));this.PP.A6(0x11);this.PP.L(A.jb.Text
);this.BK.H(AIz);this.BK.Af(true);this.BK.R(AYf);this.BK.A6(0x14);this.BK.L(A.jb.
Text);this.EH.H(AYg);this.EH.Af(true);this.EH.R(AYh);this.EH.A6(0x14);this.EH.L(
A.jb.Text);this.S9.H(AYi);this.S9.Af(true);this.S9.R(A.aaR(A.acf.Ol)+A.aaR(A.acf.
Colon));this.S9.A6(0x11);this.S9.L(A.jb.Text);this.Ol.H(AYj);this.Ol.Af(true);this.
Ol.R(AYk);this.Ol.A6(0x14);this.Ol.L(A.jb.Text);this.J(this.Background,0);this.J(
this.Z,0);this.J(this.SL,0);this.J(this.GS,0);this.J(this.P$,0);this.J(this.O4,0
);this.J(this.PP,0);this.J(this.BK,0);this.J(this.EH,0);this.J(this.S9,0);this.J(
this.Ol,0);this.SL.S(A.aaL(A.fl.Ak));this.SL.AZ(A.aaL(A.fl.Bi));this.GS.S(A.aaL(
A.fl.Ak));this.GS.AZ(A.aaL(A.fl.Bi));this.P$.S(A.aaL(A.fl.Ak));this.P$.AZ(A.aaL(
A.fl.Bi));this.O4.S(A.aaL(A.fl.Ak));this.O4.AZ(A.aaL(A.fl.Bi));this.PP.S(A.aaL(A.
fl.Ak));this.PP.AZ(A.aaL(A.fl.Bi));this.BK.S(A.aaL(A.fl.Ak));this.BK.AZ(A.aaL(A.
fl.Bi));this.EH.S(A.aaL(A.fl.Ak));this.EH.AZ(A.aaL(A.fl.Bi));this.S9.S(A.aaL(A.fl.
Ak));this.S9.AZ(A.aaL(A.fl.Bi));this.Ol.S(A.aaL(A.fl.Ak));this.Ol.AZ(A.aaL(A.fl.
Bi));},_Done:function(){this.__proto__=A.Core.P;this.TransponderProtocolToString.
_Done();this.Ap3._Done();this.Background._Done();this.Z._Done();this.SL._Done();
this.GS._Done();this.P$._Done();this.O4._Done();this.PP._Done();this.BK._Done();
this.EH._Done();this.S9._Done();this.Ol._Done();this.CountryToString._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.TransponderProtocolToString.
_ReInit();this.Ap3._ReInit();this.Background._ReInit();this.Z._ReInit();this.SL.
_ReInit();this.GS._ReInit();this.P$._ReInit();this.O4._ReInit();this.PP._ReInit(
);this.BK._ReInit();this.EH._ReInit();this.S9._ReInit();this.Ol._ReInit();this.CountryToString.
_ReInit();this.SL.R(A.aaR(A.acf.GS)+A.aaR(A.acf.Colon));this.P$.R(A.aaR(A.acf.A$7
)+A.aaR(A.acf.Colon));this.PP.R(A.aaR(A.acf.BK)+A.aaR(A.acf.Colon));this.S9.R(A.
aaR(A.acf.Ol)+A.aaR(A.acf.Colon));this.SL.S(A.aaL(A.fl.Ak));this.SL.AZ(A.aaL(A.fl.
Bi));this.GS.S(A.aaL(A.fl.Ak));this.GS.AZ(A.aaL(A.fl.Bi));this.P$.S(A.aaL(A.fl.Ak
));this.P$.AZ(A.aaL(A.fl.Bi));this.O4.S(A.aaL(A.fl.Ak));this.O4.AZ(A.aaL(A.fl.Bi
));this.PP.S(A.aaL(A.fl.Ak));this.PP.AZ(A.aaL(A.fl.Bi));this.BK.S(A.aaL(A.fl.Ak)
);this.BK.AZ(A.aaL(A.fl.Bi));this.EH.S(A.aaL(A.fl.Ak));this.EH.AZ(A.aaL(A.fl.Bi)
);this.S9.S(A.aaL(A.fl.Ak));this.S9.AZ(A.aaL(A.fl.Bi));this.Ol.S(A.aaL(A.fl.Ak));
this.Ol.AZ(A.aaL(A.fl.Bi));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);
if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.TransponderProtocolToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap3)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.SL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GS)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.P$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.O4
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.BK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EH)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.S9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ol)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::TransponderInfo"};C.Rd={D4:null,Bak:A.jV,Aj:function(Ae){C.Fs.Aj.call(
this,Ae);if(this.MJ.Ft())this.D4.CX(A.jb.AW);else this.D4.CX(this.Background.AR);
this.D4.ZK(this.G$.AR);},ZP:function(E){if(this.Bak===E)return;this.Bak=E;this.D4.
Text.R(E);this.D4.Y(E!==A.jV);},_Init:function(aArg){C.Fs._Init.call(this,aArg);
C.D4._Init.call(this.D4={I:this},0);this.__proto__=C.Rd;this.Background.H(AYl);this.
MJ.H(Xr);this.OX.H(AIA);this.Rj.H(AIA);this.D4.H(AYm);this.D4.Y(false);this.J(this.
D4,0);this.G$.S(A.aaL(A.fl.Ag));this.G$.AZ(A.aaL(A.fl.Ak));this.G$.Co(A.aaL(A.fl.
Bi));},_Done:function(){this.__proto__=C.Fs;this.D4._Done();C.Fs._Done.call(this
);},_ReInit:function(){C.Fs._ReInit.call(this);this.D4._ReInit();this.G$.S(A.aaL(
A.fl.Ag));this.G$.AZ(A.aaL(A.fl.Ak));this.G$.Co(A.aaL(A.fl.Bi));},_Mark:function(
D){var B;C.Fs._Mark.call(this,D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::ListsMenuItem"};C.D4={B_:null,AeZ:null,Ap:null,Text:null
,DM:A.jV,Ang:0,Nh:0,Jn:0,A6G:0x14,Init:function(aArg){},T:function(E){if(this.DM===
E)return;this.DM=E;this.Text.R(E);},BD1:function(G){this.Ap.H(this.Text.M);this.
AeZ.H(this.Text.M);},ZK:function(E){if(this.Ang===E)return;this.Ang=E;this.AeZ.L(
E);this.Text.L(E);},CX:function(E){if(this.Nh===E)return;this.Nh=E;this.Ap.L(E);
},S:function(E){if(this.B_===E)return;this.B_=E;this.Text.S(E);},Hp:function(E){
if(this.Jn===E)return;this.Jn=E;this.Text.Hp(E);},Bne:function(E){if(this.A6G===
E)return;this.A6G=E;this.Text.A6(E);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.N_._Init.call(this.AeZ={I:this},0);A.acg.N_._Init.call(this.Ap={I:this
},0);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.D4;this.H(AIB);
this.AeZ.A1(0x8);this.AeZ.L(A.jb.Text);this.Ap.A1(0x8);this.Ap.L(A.jb.CW);this.Text.
A1(0xD);this.Text.H(AIB);this.Text.Hp(5);this.Text.Jk(true);this.Text.A6(0x14);this.
Text.L(A.jb.Text);this.J(this.AeZ,0);this.J(this.Ap,0);this.J(this.Text,0);this.
AeZ.Ax(A.aaL(A.ach.AQC));this.Ap.Ax(A.aaL(A.ach.AQB));this.Text.Rn([this,this.BD1
]);this.Text.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.AeZ._Done();this.Ap._Done();this.Text._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.AeZ._ReInit();this.Ap.
_ReInit();this.Text._ReInit();this.Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.AeZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RowsCountInfo"
};C.Uu={DZ:null,Z:null,Ay:null,DG:function(G){var B;C.AB.DG.call(this,G);if(!!this.
AW&&((this.AW.U&0x400)===0x400))this.Z.HM(this.AW,true,null,null);},CD:function(
G){C.AB.CD.call(this,G);this.AL2(this);A._GetAutoObject(A.Device.Device).Am.Bk(null
);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(A.Device.Helper
).Alb();A._GetAutoObject(A.Device.Helper).As5();},Io:function(G){},Ade:function(
s){this.Io(s);},A4w:function(G){A._GetAutoObject(C.A7).FD();},Fo:function(G){var
B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.
MR(-this.Z.Bs[1]);},AL2:function(G){},BIa:function(s){this.AL2(s);},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.
Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.Uu;this.Background.L(A.jb.CW);this.N.Y(true);this.N.CT(A.jV);this.Du(C.ArE);this.
DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(Fi);this.Z.J6(9);this.Ay.H(
IC);this.J(this.DZ,0);this.J(this.Z,0);this.J(this.Ay,0);this.N.CF=[this,this.A4w
];this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo];},_Done:function(){this.__proto__=
C.AB;this.DZ._Done();this.Z._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.DZ._ReInit();this.Z._ReInit();this.Ay._ReInit(
);},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::ListsScreen"};C.AWD={WX:function(
G){this.AgU();this.Jb(A.aaR(A.acf.AWa),[this,this.AUz],7);this.Jb(A.aaR(A.acf.BpQ
),[this,this.Bnh],6);this.Jb(A.aaR(A.acf.AGR),[this,this.AUl],3);this.Jb(A.aaR(A.
acf.Aoq),[this,this.Axu],2);this.Jb(A.aaR(A.acf.Aec),[this,this.AFu],1);this.Jb(
A.aaR(A.acf.Avc),[this,this.AFo],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NZ(A.aaR(A.acf.Ar5)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dr(6);},DG:function(G){},AbR:function(){return C.ANR;},AbS:function(){return C.AQi;
},Rq:function(G){var Be=A._GetAutoObject(A.Device.Helper).MK();var AB7=A._NewObject(
A.Device.BoolFilterCriterion,0);AB7.Initialize(12,0,true,true);Be.CY(AB7);A._GetAutoObject(
A.Device.Device).Am.Bk(Be);},HU:function(G){var F;C.GM.HU.call(this,G);if(this.AkE(
)===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjO((F=this.Fr,F[1].call(
F[0]))));this.N.Cf=[this,this.AaE];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false
);},AgG:function(){A._GetAutoObject(C.A7).Cc(41);},_Init:function(aArg){C.GM._Init.
call(this,aArg);this.__proto__=C.AWD;var B;this.Du(C.AQe);this.Dm(A.aaR(A.acf.A85
));this.Axp([B=A._GetAutoObject(A.Device.Device),B.A_s,B.BcA]);},_ReInit:function(
){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A85));},_className:"Application::WatchListScreen"
};C.AMY={DG:function(G){var B;var JN=(A.Core.BH.isPrototypeOf(G)?G:null);if(((JN.
CR===4)||(JN.CR===5))===false){C.AyC.DG.call(this,G);return;}if(A._GetAutoObject(
A.Device.Device).MeasureState!==1)return;var Bd4=A._GetAutoObject(A.Device.Device
).K9;var TD;if(JN.CR===5)TD=5;else TD=4;var ABL=A._GetAutoObject(A.acj.DV).BeF(Bd4
,TD);var FO=(((Bd4+((ABL/2)|0))/ABL)|0)*ABL;if(JN.CR===4)FO+=ABL;else if(JN.CR===
5)FO-=ABL;if(FO>999900)FO=999900;if(FO<100)FO=100;A._GetAutoObject(A.Device.Device
).UpdateWeightValue(FO);},Ati:function(G){var B;if(A._GetAutoObject(A.Device.Device
).MeasureState===3)A.pe([B=this.Pn,B.CF],this);else A._GetAutoObject(C.A7).FD();
},Xc:function(G){if(A._GetAutoObject(A.Device.Device).MeasureState===1){A._GetAutoObject(
A.Device.Device).Atk();A._GetAutoObject(A.Device.Device).UpdateMeasureState(3);if(
this.BaA()===false){this.Ic.OnSetBodyWeight(A._GetAutoObject(A.Device.Device).K9
);this.Ic.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();}
}else if(A._GetAutoObject(A.Device.Device).MeasureState===3){this.Ic.OnSetBodyWeight(
A._GetAutoObject(A.Device.Device).K9);this.Ic.Cj(A._GetAutoObject(A.Device.Device
).Bt);A._GetAutoObject(C.A7).FD();}},Alj:function(G){var B;if(A._GetAutoObject(A.
Device.Device).MeasureState===3)A.pe([B=this.Pn,B.Ce],this);},BeE:function(){var
AMe=A._GetAutoObject(A.Device.Helper).W.Aie(1);if(AMe>=100000)AMe=(Math.round(AMe
/1000)|0)*1000;return AMe;},_Init:function(aArg){C.AyC._Init.call(this,aArg);this.
__proto__=C.AMY;},_className:"Application::AnimalActionWeighingScreen"};C.AWo={Wu:
null,Y6:null,Rx:null,Ae_:null,_Init:function(aArg){C.Ch._Init.call(this,aArg);C.
BW._Init.call(this.Wu={I:this},0);C.BW._Init.call(this.Y6={I:this},0);C.Rx._Init.
call(this.Rx={I:this},0);C.Ae_._Init.call(this.Ae_={I:this},0);this.__proto__=C.
AWo;var B;this.Jl(A.aaR(A.acf.AHI));this.Wu.H(Ain);this.Wu.Af(true);this.Wu.T(A.
aaR(A.acf.Ba3));this.Wu.Bh(true);this.Wu.By(0);this.Y6.H(Vi);this.Y6.Af(true);this.
Y6.T(A.aaR(A.acf.Ba2));this.Y6.Bh(false);this.J(this.Wu,0);this.J(this.Y6,0);this.
Wu.Au([B=this.Rx,B.Cb,B.Cd]);this.Wu.CI(this.Rx);this.Y6.Au([B=this.Ae_,B.Cb,B.Cd
]);this.Y6.CI(this.Ae_);},_Done:function(){this.__proto__=C.Ch;this.Wu._Done();this.
Y6._Done();this.Rx._Done();this.Ae_._Done();C.Ch._Done.call(this);},_ReInit:function(
){C.Ch._ReInit.call(this);this.Wu._ReInit();this.Y6._ReInit();this.Rx._ReInit();
this.Ae_._ReInit();this.Jl(A.aaR(A.acf.AHI));this.Wu.T(A.aaR(A.acf.Ba3));this.Y6.
T(A.aaR(A.acf.Ba2));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.
Wu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y6)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Rx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae_)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::UnitsSettingsScreen"};C.Ae_={MassUnitToString:null
,Dx:function(){return 2;},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-
1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.
MassUnitToString.BU(aIndex);},D0:function(A8){return A8;},H_:function(){return 1;
},Au:function(E){C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axq(E);}
,Init:function(aArg){var B;A.zX([this,this.Bfj],[B=A._GetAutoObject(A.Device.Device
),B.ATn,B.A1f],0);A.pe([this,this.Bfj],this);},Bfj:function(G){this.Q=A._GetAutoObject(
A.Device.Device).MassUnit;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){
C.AC._Init.call(this,aArg);A.Device.MassUnitToString._Init.call(this.MassUnitToString={
I:this},0);this.__proto__=C.Ae_;this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.MassUnitToString._Done();C.AC._Done.call(this);},_ReInit:function(){C.
AC._ReInit.call(this);this.MassUnitToString._ReInit();},_Mark:function(D){var B;
C.AC._Mark.call(this,D);if((B=this.MassUnitToString)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::MassUnits"};C.AyC={Ic:null,AjU:null,MassUnit:null,
K9:null,VX:null,Aoc:null,Ac3:null,Aah:null,Pn:null,YU:null,Init:function(aArg){var
B;this.MassUnit.R(A._GetAutoObject(A.acj.DV).Agr());A.zX([this,this.ALh],[B=A._GetAutoObject(
A.Device.Device),B.AFe,B.AJx],0);A.zX([this,this.BCP],[B=A._GetAutoObject(A.Device.
Device),B.AFk,B.AJB],0);A.zX([this,this.BCQ],[B=this.Pn,B.Ase,B.JH],0);},Aj:function(
Ae){C.AB.Aj.call(this,Ae);this.Ayv();this.Aaj();},H3:function(G){this.Xc(this);}
,CD:function(G){C.AB.CD.call(this,G);if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode
)A._GetAutoObject(A.Device.Device).Atk();else A._GetAutoObject(A.Device.Device).
UpdateMeasureState(0);if(A._GetAutoObject(A.Device.Device).Bt.Lr())A._GetAutoObject(
A.Device.Device).AV(50,true,A._GetAutoObject(A.Device.Device).Bt.HO().toFixed(),
0,null);this.Ic.Gu();this.Ic.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id
);if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode)A._GetAutoObject(A.Device.
Device).AHn();else{var BEe=this.BeE();this.Aah.Y(true);this.Ac3.Y(true);A._GetAutoObject(
A.Device.Device).UpdateWeightValue(BEe);A._GetAutoObject(A.Device.Device).UpdateMeasureState(
1);}},E7:function(G){if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode)A.
_GetAutoObject(A.Device.Device).Atk();else A._GetAutoObject(A.Device.Device).Ah9(
);},Ayv:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
break;case 1:this.Bh7();break;case 3:{this.Bh7();this.Aah.Y(false);this.Ac3.Y(false
);if(this.BaA()){this.VX.Y(false);this.K9.H(A.abO(this.K9.M,42));this.MassUnit.H(
A.abO(this.MassUnit.M,55));this.Pn.Aq(true);this.Pn.Y(true);this.Bb(this.Pn);}}break;
case 4:this.K9.R(A.aaR(A.acu.AkH));break;default:A.ab5("%s%e",AIC,A._GetAutoObject(
A.Device.Device).MeasureState);}},Aaj:function(){switch(A._GetAutoObject(A.Device.
Device).MeasureState){case 0:case 1:{this.N.C5(A.aaL(A.ach.AeU));this.N.Cu(null);
this.YU.Y(false);this.N.C6(A.aaL(A.ach.Ant));this.N.CT(A.jV);}break;case 3:{if(this.
Pn.A0<=1){this.N.C5(null);this.N.Cu(null);this.YU.Y(false);this.N.C6(null);}else{
this.N.C5(A.aaL(A.ach.Ans));this.N.Cu(A.aaL(A.ach.AeV));this.YU.Y(true);this.N.C6(
null);}this.N.CT(A.aaR(A.acf.Ok));}break;case 4:{this.N.C6(A.aaL(A.ach.Awj));this.
N.Ce=[this,this.Bm6];this.N.Cu(null);this.YU.Y(false);this.N.CT(A.jV);}break;default:;
}},Ati:function(G){},BxY:function(s){this.Ati(s);},Xc:function(G){},A1y:function(
s){this.Xc(s);},Bm6:function(G){this.CD(this);},BCP:function(G){this.An();},ALh:
function(G){this.An();},BaA:function(){var Au5=A._GetAutoObject(A.Device.Helper).
W.TimestampFirstWeighing;return(Au5>0)&&!A._GetAutoObject(A.Device.Helper).Brg(Au5
,this.Ic.Timestamp);},Alj:function(G){},A1x:function(s){this.Alj(s);},BCQ:function(
G){this.An();},Bh7:function(){this.K9.R(A._GetAutoObject(A.Device.Converter).Alv(
A._GetAutoObject(A.Device.Device).K9));},BeE:function(){return A._GetAutoObject(
A.Device.Helper).W.Aie(1);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.
AL._Init.call(this.AjU={I:this},0);A.acg.Text._Init.call(this.MassUnit={I:this},
0);A.acg.Text._Init.call(this.K9={I:this},0);A.acg.Text._Init.call(this.VX={I:this
},0);C.Ayu._Init.call(this.Aoc={I:this},0);A.acg.AeJ._Init.call(this.Ac3={I:this
},0);A.acg.AeJ._Init.call(this.Aah={I:this},0);C.AWI._Init.call(this.Pn={I:this}
,0);A.acg.Ap._Init.call(this.YU={I:this},0);this.__proto__=C.AyC;this.Background.
L(A.jb.CM);this.N.Y(true);this.Du(C.IV);this.AjU.A1(0x3F);this.AjU.H(AyP);this.AjU.
L(A.jb.CM);this.MassUnit.H(AYn);this.MassUnit.A6(0x9);this.MassUnit.R(A.aaR(A.acf.
AAE));this.MassUnit.L(A.jb.Text);this.K9.H(AYo);this.K9.A6(0x14);this.K9.R(A.aaR(
A.acu.AkH));this.K9.L(A.jb.Text);this.VX.H(AYp);this.VX.R(A.aaR(A.acf.Bbc));this.
VX.L(A.jb.Text);this.VX.Y(true);this.Aoc.H(AYq);this.Ac3.H(AYr);this.Ac3.L(A.jb.
Aeu);this.Ac3.Y(false);this.Aah.H(AYs);this.Aah.L(A.jb.Aeu);this.Aah.BnT(true);this.
Aah.Y(false);this.Pn.A1(0x3F);this.Pn.H(AyP);this.Pn.Aq(false);this.Pn.Y(false);
this.YU.H(AYt);this.YU.L(A.jb.Bm);this.J(this.AjU,0);this.J(this.MassUnit,0);this.
J(this.K9,0);this.J(this.VX,0);this.J(this.Ac3,0);this.J(this.Aah,0);this.J(this.
Pn,0);this.J(this.YU,0);this.N.CF=[this,this.BxY];this.N.Cf=[this,this.A1x];this.
N.Ce=[this,this.A1y];this.MassUnit.S(A.aaL(A.fl.EN));this.K9.S(A.aaL(A.fl.AeN));
this.VX.S(A.aaL(A.fl.EN));this.Ac3.ZO(this.Aoc);this.Aah.ZO(this.Aoc);this.Ic=A.
_NewObject(A.Device.Rating,0);this.Pn.Md(A._GetAutoObject(A.Device.Helper).W);this.
Pn.Ak0(this.Ic);this.YU.Ax(A.aaL(A.ach.ARy));this.Init(aArg);},_Done:function(){
this.__proto__=C.AB;this.AjU._Done();this.MassUnit._Done();this.K9._Done();this.
VX._Done();this.Aoc._Done();this.Ac3._Done();this.Aah._Done();this.Pn._Done();this.
YU._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.
AjU._ReInit();this.MassUnit._ReInit();this.K9._ReInit();this.VX._ReInit();this.Aoc.
_ReInit();this.Ac3._ReInit();this.Aah._ReInit();this.Pn._ReInit();this.YU._ReInit(
);this.MassUnit.R(A.aaR(A.acf.AAE));this.K9.R(A.aaR(A.acu.AkH));this.VX.R(A.aaR(
A.acf.Bbc));this.MassUnit.S(A.aaL(A.fl.EN));this.K9.S(A.aaL(A.fl.AeN));this.VX.S(
A.aaL(A.fl.EN));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Ic)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AjU)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.MassUnit)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K9)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.VX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aoc)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ac3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aah
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pn)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.YU)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeighingScreen"
};C.AWM={FP:null,O5:null,Nu:null,Da:null,Ma:null,Ur:null,Init:function(aArg){var
B;A.zX([this,this.GK],[B=this.FP,B.Cb,B.Cd],0);A.pe([this,this.GK],this);},CD:function(
G){C.Ch.CD.call(this,G);A.pe([this,this.GK],this);},BlR:function(G){var F;this.Ma.
BX.L(this.Ma.V.AR);if(!!this.Ma.Q)this.Ma.BX.R((A._GetAutoObject(A.Device.Converter
).Tr((F=this.Ma.Q,F[1].call(F[0])),2,true)+CK)+A._GetAutoObject(A.acj.DV).AaS());
},GK:function(G){var AKc=true;if(this.FP.Q===1)AKc=false;this.Da.Af(AKc);this.Da.
Aq(AKc);this.Da.Y(AKc);A._GetAutoObject(A.Device.Helper).AN_(this.Z);},_Init:function(
aArg){C.Ch._Init.call(this,aArg);C.ANi._Init.call(this.FP={I:this},0);C.AHU._Init.
call(this.O5={I:this},0);C.AVE._Init.call(this.Nu={I:this},0);C.Alh._Init.call(this.
Da={I:this},0);C.IA._Init.call(this.Ma={I:this},0);C.BW._Init.call(this.Ur={I:this
},0);this.__proto__=C.AWM;var B;this.Jl(A.aaR(A.acf.Settings));this.Hl.R(A.aaR(A.
acf.Atx));this.FP.Au(A._GetAutoObject(A.Device.Device).AnimalType);this.O5.Au(A.
_GetAutoObject(A.Device.Device).O5);this.Nu.H(AYu);this.Nu.Af(true);this.Da.H(Ao2
);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KX));this.Da.Bh(true);this.Da.Gh(1000);
this.Da.EZ(99000);this.Ma.H(AtF);this.Ma.Af(true);this.Ma.T(A.aaR(A.acf.A6n));this.
Ma.Gh(50);this.Ma.EZ(2000);this.Ma.AT3(A._GetAutoObject(A.acj.DV).AAk());this.Ur.
H(Ada);this.Ur.Af(true);this.Ur.T(A.aaR(A.acf.A8N));this.Ur.Gh(-1);this.Ur.EZ(1);
this.Iz(this.Z,-1);this.Iz(this.Ay,-1);this.J(this.Nu,0);this.J(this.Da,0);this.
J(this.Ma,0);this.J(this.Ur,0);this.Nu.Acn([B=this.Nu,B.F0]);this.Nu.FU([this,this.
D2,this.Gv]);this.Nu.AkX(A.aaL(A.ach.Edit));this.Nu.Lz([B=this.Nu,B.Azl]);this.Nu.
KF(A.aaL(A.ach.Aog));this.Nu.Au([B=this.FP,B.Cb,B.Cd]);this.Nu.CI(this.FP);this.
Nu.A$s([B=this.FP,B.ATH,B.A1v]);this.Nu.A$r([B=this.FP,B.ATG,B.A1u]);this.Da.FU([
this,this.D2,this.Gv]);this.Da.Lz([B=this.Nu,B.Azl]);this.Da.KF(A.aaL(A.ach.Aog)
);this.Da.Au([B=this.FP,B.A9C,B.ATO]);this.Ma.FU([this,this.D2,this.Gv]);this.Ma.
Lz([B=this.Nu,B.Azl]);this.Ma.KF(A.aaL(A.ach.Aog));this.Ma.Au([B=this.FP,B.A9A,B.
ATM]);this.Ma.A$F([this,this.BlR]);this.Ur.FU([this,this.D2,this.Gv]);this.Ur.Au([
B=this.O5,B.Cb,B.Cd]);this.Ur.CI(this.O5);this.Init(aArg);},_Done:function(){this.
__proto__=C.Ch;this.FP._Done();this.O5._Done();this.Nu._Done();this.Da._Done();this.
Ma._Done();this.Ur._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.
call(this);this.FP._ReInit();this.O5._ReInit();this.Nu._ReInit();this.Da._ReInit(
);this.Ma._ReInit();this.Ur._ReInit();this.Jl(A.aaR(A.acf.Settings));this.Hl.R(A.
aaR(A.acf.Atx));this.Da.T(A.aaR(A.acf.KX));this.Ma.T(A.aaR(A.acf.A6n));this.Ur.T(
A.aaR(A.acf.A8N));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.FP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.O5)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Nu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Da)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ma)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ur)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::WeightRecordingSettingsScreen"};C.AVE={Zg:
null,Init:function(aArg){var B;A.zX([this,this.Af6],[B=A._GetAutoObject(A.Device.
Device),B.ATn,B.A1f],0);A.pe([this,this.Af6],this);},A40:function(G){A._GetAutoObject(
A.Device.Device).AV(37,true,A.jV,0,[this,this.BcP]);},A2N:function(G){var F;if(this.
A_===1){var BR=this.D_;this.D_=this.D_-A._GetAutoObject(A.acj.DV).AAk();if(this.
D_<this.Amj)this.D_=this.Amj;if(this.DX!==BR){if(!!this.J_)(F=this.J_,F[2].call(
F[0],this.D_));A.abo(this.J_,0);}}if(this.A_===2){var BR=this.DX;this.DX=this.DX-
A._GetAutoObject(A.acj.DV).AAk();if(this.DX<this.D_)this.DX=this.D_;if(this.DX!==
BR){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.DX));A.abo(this.J9,0);}}this.DL(
this);this.An();},A3o:function(G){var F;if(this.A_===1){var BR=this.D_;this.D_=this.
D_+A._GetAutoObject(A.acj.DV).AAk();if(this.D_>this.DX)this.D_=this.DX;if(this.D_
!==BR){if(!!this.J_)(F=this.J_,F[2].call(F[0],this.D_));A.abo(this.J_,0);}}if(this.
A_===2){var BR=this.DX;this.DX=this.DX+A._GetAutoObject(A.acj.DV).AAk();if(this.
DX>this.Ame)this.DX=this.Ame;if(this.DX!==BR){if(!!this.J9)(F=this.J9,F[2].call(
F[0],this.DX));A.abo(this.J9,0);}}this.DL(this);this.An();},GK:function(G){this.
P9.R(AID+A._GetAutoObject(A.Device.Converter).Tr(this.D_,2,true));this.P8.R(AID+
A._GetAutoObject(A.Device.Converter).Tr(this.DX,2,true));this.SV.R(A._GetAutoObject(
A.acj.DV).AaS());this.Zg.R(this.SV.String);},A4z:function(G){var B;var At=(A.Device.
PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))A._GetAutoObject(
A.Device.Device).As7(this);},A3h:function(At1){if(At1===1)return this.P9;else if(
At1===2)return this.P8;else return null;},_Init:function(aArg){C.AcN._Init.call(
this,aArg);A.acg.Text._Init.call(this.Zg={I:this},0);this.__proto__=C.AVE;this.T(
A.aaR(A.acf.AC2));this.Ame=2000;this.Amj=20;this.Background.H(KN);this.V.H(BC);this.
V.R(A.aaR(A.acf.AC2)+A.aaR(A.acf.Colon));this.V.A6(0x12);this.Ak_.H(AYv);this.Ak$.
H(AYw);this.Ro.H(AYx);this.QY.H(AYy);this.P8.H(AYz);this.P9.H(AIE);this.SV.H(AYA
);this.Zg.H(AYB);this.Zg.Jk(false);this.Zg.A6(0x12);this.Zg.L(0xFF000000);this.Iz(
this.H$,-8);this.J(this.Zg,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));
this.Zg.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.AcN;
this.Zg._Done();C.AcN._Done.call(this);},_ReInit:function(){C.AcN._ReInit.call(this
);this.Zg._ReInit();this.T(A.aaR(A.acf.AC2));this.V.R(A.aaR(A.acf.AC2)+A.aaR(A.acf.
Colon));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.Zg.S(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.AcN._Mark.call(this,D);if((B=this.Zg)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::SettingsItemThresholdsWeightGain"
};C.ACa={M:Pp,A8m:function(){},H:function(E){if(A.aaY(this.M,E))return;this.M=E;
this.A8m();},_Init:function(aArg){A.Graphics.HB._Init.call(this,aArg);this.__proto__=
C.ACa;},_className:"Application::AbstractPath"};C.AqT={DR:null,DZ:null,RB:null,Ad_:
null,Qn:null,Ad9:null,Avb:1,A5U:0,BdL:false,AAf:true,CS:function(){this.Bh3(this
);},Init:function(aArg){var B;this.Bb(this.Ad_);A.zX([this,this.Bh3],[B=this.Ad_
,B.A9K,B.Bci],0);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.Ad9.R(String.fromCharCode(
A._GetAutoObject(A.Device.Converter).Bjj(this.Avb+this.A5U)));if(this.Avb===1)this.
Qn.R(A.aaR(A.acf.ANY));else this.Qn.R(A.aaR(A.acf.BiT));},CD:function(G){if(this.
AAf)this.AAf=false;else if(this.DR.BdV()===false)A.pe([this,this.A39],this);else
if(this.DR.AAw())this.DR.Ads();A.zV([this,this.Aa2],A._GetAutoObject(A.Device.Device
).Am,0);},E7:function(G){A.z9([this,this.Aa2],A._GetAutoObject(A.Device.Device).
Am,0);},A39:function(G){this.BdL=true;A._GetAutoObject(C.A7).FD();},Bh3:function(
G){var B;var Bel=(C.WH.isPrototypeOf(B=this.Ad_.AW)?B:null);if(!!Bel){var AzA=A.
_NewObject(A.Device.ActionToString,0);this.RB.R(AzA.LJ(Bel.Action));}},Io:function(
G){var CA=(C.WH.isPrototypeOf(G)?G:null);if(!CA)return;this.DR.QI(CA.Action);this.
Bm9(this.Avb+1);},BCh:function(G){if(A._GetAutoObject(C.PH).MM(2048))A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(8);else A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(
3);},Bm9:function(E){if(this.Avb===E)return;this.Avb=E;this.An();},Aa2:function(
G){if((this.BdL===false)&&(this.DR.BdV()===false))A.pe([this,this.A39],this);},_Init:
function(aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0
);C.CG._Init.call(this.RB={I:this},0);C.ASt._Init.call(this.Ad_={I:this},0);C.CG.
_Init.call(this.Qn={I:this},0);A.acg.Text._Init.call(this.Ad9={I:this},0);this.__proto__=
C.AqT;this.Background.L(A.jb.CW);this.N.H(Vh);this.N.Y(true);this.Du(C.IV);this.
DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.RB.H(AYC);this.RB.L(A.jb.Text);
this.Ad_.H(AYD);this.Qn.H(AYE);this.Qn.R(A.aaR(A.acf.ANY));this.Qn.L(A.jb.Text);
this.Ad9.H(AYF);this.Ad9.R(AYG);this.Ad9.L(A.jb.Text);this.J(this.DZ,0);this.J(this.
RB,0);this.J(this.Ad_,0);this.J(this.Qn,0);this.J(this.Ad9,0);this.N.CF=[this,this.
A39];this.N.Cf=[this,this.BCh];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.
AeX));this.RB.S(A.aaL(A.fl.EN));this.RB.AZ(A.aaL(A.fl.Ag));this.RB.Co(A.aaL(A.fl.
Ak));this.Ad_.A4x=[this,this.Io];this.Qn.S(A.aaL(A.fl.EN));this.Qn.AZ(A.aaL(A.fl.
Ag));this.Qn.Co(A.aaL(A.fl.Ak));this.Ad9.S(A.aaL(A.fl.H8));this.DR=A._GetAutoObject(
C.DR);this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.
RB._Done();this.Ad_._Done();this.Qn._Done();this.Ad9._Done();C.AB._Done.call(this
);},_ReInit:function(){C.AB._ReInit.call(this);this.DZ._ReInit();this.RB._ReInit(
);this.Ad_._ReInit();this.Qn._ReInit();this.Ad9._ReInit();this.Qn.R(A.aaR(A.acf.
ANY));this.RB.S(A.aaL(A.fl.EN));this.RB.AZ(A.aaL(A.fl.Ag));this.RB.Co(A.aaL(A.fl.
Ak));this.Qn.S(A.aaL(A.fl.EN));this.Qn.AZ(A.aaL(A.fl.Ag));this.Qn.Co(A.aaL(A.fl.
Ak));this.CS();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.DR)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.RB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad_)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Qn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad9)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::ActionScreen"};C.ASt={Ii:null,A4x:null,Cs:
null,Z:null,Ay:null,A5d:0,Init:function(aArg){A.zV([this,this.AB1],this.Ii,0);A.
zV([this,this.Bh0],A._GetAutoObject(A.Device.Helper).W,0);A.zV([this,this.Au_],A.
_GetAutoObject(A.Device.Helper).W,0);A.pe([this,this.AB1],this);},Bb:function(E){
var A36=this.AW;A.Core.P.Bb.call(this,E);if(this.AW!==A36)A.abo([this,this.A9K,this.
Bci],0);},DG:function(G){var B;var Fm=0;var X=this.AW;switch(this.Cs.CR){case 6:
Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.
Q1(X,Fm,0x415);if((Fm===5)&&!X){var ALT=this.AW;while(!X){ALT=this.Q1(ALT,2,0x415
);if(!!ALT)X=this.Q1(ALT,Fm,0x415);else break;}}if(!!X)this.Bb(X);var G2=(C.WH.isPrototypeOf(
B=this.AW)?B:null);if(!!G2)this.A5d=(C.WH.isPrototypeOf(B=this.AW)?B:null).Action;
else this.A5d=0;A.pe([this,this.M9],this);},A2G:function(Ek){var EU=A._GetAutoObject(
C.DR).Bd3(Ek,this.A4x);this.J(EU,0);},ApE:function(){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){var Ad5=X;X=X.Ai;if(((Ad5.U&0x400)===0x400))this.HT(
Ad5);}},AB1:function(G){this.ApE();var O;var CC=A._GetAutoObject(C.PH).Np();for(
O=0;O<CC;O=O+1){var TA=A._GetAutoObject(C.PH).OY(O);this.A2G(TA);}A.pe([this,this.
Bh0],this);A.pe([this,this.BrD],this);A.pe([this,this.Au_],this);},BrD:function(
G){var B;var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400
)){var Aa=(C.WH.isPrototypeOf(X)?X:null);if(!!Aa&&(Aa.Action!==1))Aa.Aq(!!A._GetAutoObject(
A.Device.Helper).W.Id);}X=X.Ai;}},Au_:function(G){var B;var X=this.Z.Ai;while(!!
X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WH.isPrototypeOf(
X)?X:null);if(!!Aa){if(Aa.Action===8)Aa.AUu(A._GetAutoObject(A.Device.Helper).W.
IsWatch);else if(Aa.Action===4)Aa.AUu(A._GetAutoObject(A.Device.Helper).W.IsAlarm
);else if(Aa.Action===8192)Aa.AUu(A._GetAutoObject(A.Device.Helper).W.IsDry);}}X=
X.Ai;}},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((
B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},Bh0:function(G){var B;var X=this.
Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WH.isPrototypeOf(
X)?X:null);if(!!Aa){if(A._GetAutoObject(C.PH).MM(Aa.Action)&&A._GetAutoObject(C.
DR).A5T(A._GetAutoObject(A.Device.Helper).W,Aa.Action)){Aa.Aq(true);Aa.Y(true);if(
this.A5d===Aa.Action)this.Bb(Aa);}else{Aa.Aq(false);Aa.Y(false);}}}X=X.Ai;}A.pe([
this,this.M9],this);},M9:function(G){var B;this.Z.VU(null,null);if(!!this.AW&&((
this.AW.U&0x400)===0x400))this.Z.HM(this.AW,true,null,null);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.Core.BH._Init.call(this.Cs={I:this},0);A.Core.
Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.ASt;this.H(AYH);this.Cs.Filter=147;this.Z.A1(0xB);this.Z.H(AIF);this.Z.J6(9);this.
Ay.A1(0xA);this.Ay.H(AYI);this.J(this.Z,0);this.J(this.Ay,0);this.Cs.BI=[this,this.
DG];this.Cs.D3=[this,this.DG];this.Z.Eq=[this,this.Fo];this.Ii=A._GetAutoObject(
C.PH);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.Cs._Done();
this.Z._Done();this.Ay._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Cs._ReInit();this.Z._ReInit();this.Ay._ReInit();}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ii)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.A4x)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ManualActionScreenGrid"
};C.Fv={Eo:null,AL:null,Text:null,Ap:null,_Init:function(aArg){C.OverlayMenu._Init.
call(this,aArg);C.Eo._Init.call(this.Eo={I:this},0);A.acg.AL._Init.call(this.AL={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.Ap._Init.call(this.
Ap={I:this},0);this.__proto__=C.Fv;this.N.Aq(false);this.Eo.H(BC);this.Eo.Aq(false
);this.AL.H(Fi);this.AL.L(A.jb.Aeu);this.Text.H(BC);this.Text.R(AYJ);this.Text.L(
0xFF000000);this.Ap.H(Pp);this.Ap.L(A.jb.Text);this.J(this.Eo,0);this.J(this.AL,
0);this.J(this.Text,0);this.J(this.Ap,0);this.N.Cu(A.aaL(A.ach.AeX));this.Text.S(
A.aaL(A.fl.Ak));this.Ap.Ax(A.aaL(A.ach.ADQ));},_Done:function(){this.__proto__=C.
OverlayMenu;this.Eo._Done();this.AL._Done();this.Text._Done();this.Ap._Done();C.
OverlayMenu._Done.call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this
);this.Eo._ReInit();this.AL._ReInit();this.Text._ReInit();this.Ap._ReInit();this.
Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D
);if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AL)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::ScreenOverlayMenu"};C.Abf={Init:
function(aArg){this.V.S(A.aaL(A.fl.Ak));},H3:function(G){},Aj:function(Ae){C.BW.
Aj.call(this,Ae);var FX=A.jb.Aeu;var G1=A.jb.CW;if(this.Hn){FX=A.jb.Text;G1=A.jb.
Bm;}if(!this.LX){this.Background.L(A.jb.CW);this.V.L(A.jb.CM);}else if(this.QO){
this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(this.KU){this.Background.L(
A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.Hz.L(A.
jb.CW);this.H$.L(A.jb.CW);},Ho:function(G){var B;var Gk=this.DC.G8;var CB=(C.CG.
isPrototypeOf(B=this.DC.Ck)?B:null);if(!CB)return;CB.S(A.aaL(A.fl.Ak));CB.AZ(A.aaL(
A.fl.Bi));CB.L(this.V.AR);if(!!this.AC)CB.R(this.AC.Ge(Gk));else CB.R(Xz);CB.H(A.
abK(CB.M,[this.DC.Ww,(B=this.DC.M)[3]-B[1]]));},_Init:function(aArg){C.BW._Init.
call(this,aArg);this.__proto__=C.Abf;this.DC.AFV(170);this.DC.Oh(C.CG);this.Init(
aArg);},_className:"Application::ActionSettingsItemGroup"};C.AjH={C$:null,Init:function(
aArg){this.V.Text.A6(0x11);this.V.Text.Hp(10);this.V.S(A.aaL(A.fl.Ak));},Aj:function(
Ae){C.Cn.Aj.call(this,Ae);var FX=A.jb.Aeu;var G1=A.jb.CW;if(this.Hn){FX=A.jb.Text;
G1=A.jb.Bm;}if(!this.LX){this.Background.L(A.jb.CW);this.V.L(A.jb.CM);}else if(this.
QO){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(this.KU){this.Background.
L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}},_Init:function(
aArg){C.Cn._Init.call(this,aArg);A.acg.Ap._Init.call(this.C$={I:this},0);this.__proto__=
C.AjH;this.C$.H(AYK);this.C$.Cx(1);this.J(this.C$,0);this.C$.Ax(A.aaL(A.ach.AjR)
);this.Init(aArg);},_Done:function(){this.__proto__=C.Cn;this.C$._Done();C.Cn._Done.
call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.C$._ReInit();},_Mark:
function(D){var B;C.Cn._Mark.call(this,D);if((B=this.C$)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::ActionsSettingsItem"};C.AMF={Z:null,R8:null,TQ:null
,TR:null,TS:null,Ad8:null,X5:null,VN:null,VO:null,Abe:null,Ay:null,Init:function(
aArg){this.Bb(this.R8);},DG:function(G){C.Fv.DG.call(this,G);this.M9(this);},H3:
function(G){this.Bhf(this);},Lx:function(){if(!this.BS){this.BS=A._NewObject(C.N
,0);this.BS.CF=[this,this.Bhf];this.BS.Cf=null;this.BS.Ce=null;this.BS.CT(A.jV);
this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YQ));}return this.BS;},ABE:function(){A.
_GetAutoObject(C.AutoActions).Clear();if(!!this.X5.Q&&!A._GetAutoObject(C.AutoActions
).Contains(this.X5.Q))A._GetAutoObject(C.AutoActions).J(this.X5.Q);if(!!this.VN.
Q&&!A._GetAutoObject(C.AutoActions).Contains(this.VN.Q))A._GetAutoObject(C.AutoActions
).J(this.VN.Q);if(!!this.VO.Q&&!A._GetAutoObject(C.AutoActions).Contains(this.VO.
Q))A._GetAutoObject(C.AutoActions).J(this.VO.Q);if(!!this.Abe.Q&&!A._GetAutoObject(
C.AutoActions).Contains(this.Abe.Q))A._GetAutoObject(C.AutoActions).J(this.Abe.Q
);A._GetAutoObject(C.AutoActions).Cj();},Bhf:function(G){if(this.BBp()===true){this.
ABE();this.Aa4(this);}else A._GetAutoObject(A.Device.Device).AV(27,true,A.jV,0,null
);},BBp:function(){return(!!this.X5.C9(this.X5.Q)||!!this.VN.C9(this.VN.Q))||!!this.
VO.C9(this.VO.Q);},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.
Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},M9:function(G){var B;this.
Z.VU(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HM(this.AW,true
,null,null);},BCv:function(G){var B;A._GetAutoObject(A.Device.Device).ResetAutoActions(
this);this.X5.At8(this);this.VN.At8(this);this.VO.At8(this);this.Abe.At8(this);}
,_Init:function(aArg){C.Fv._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this
},0);C.Abf._Init.call(this.R8={I:this},0);C.Abf._Init.call(this.TQ={I:this},0);C.
Abf._Init.call(this.TR={I:this},0);C.Abf._Init.call(this.TS={I:this},0);C.AvG._Init.
call(this.Ad8={I:this},0);C.AutoAction._Init.call(this.X5={I:this},0);C.AutoAction.
_Init.call(this.VN={I:this},0);C.AutoAction._Init.call(this.VO={I:this},0);C.AutoAction.
_Init.call(this.Abe={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.AMF;var B;this.H(Qw);this.Text.R(A.aaR(A.acf.TT));this.Z.H(LL);this.Z.J6(1);this.
R8.H(Ain);this.R8.Aq(true);this.R8.Af(true);this.R8.T(A._GetAutoObject(A.Device.
Helper).MY(A.aaR(A.acf.AjG),NJ,AIG));this.TQ.H(Vi);this.TQ.Aq(true);this.TQ.Af(true
);this.TQ.T(A._GetAutoObject(A.Device.Helper).MY(A.aaR(A.acf.AjG),NJ,AIH));this.
TR.H(AaC);this.TR.Aq(true);this.TR.Af(true);this.TR.T(A._GetAutoObject(A.Device.
Helper).MY(A.aaR(A.acf.AjG),NJ,AII));this.TS.H(AlJ);this.TS.Aq(true);this.TS.Af(
true);this.TS.T(A._GetAutoObject(A.Device.Helper).MY(A.aaR(A.acf.AjG),NJ,AIJ));this.
Ad8.H(AyQ);this.Ad8.Af(true);this.Ad8.T(A.aaR(A.acf.Bah));this.VN.Index=1;this.VO.
Index=2;this.Abe.Index=3;this.Ay.H(IC);this.J(this.Z,0);this.J(this.R8,0);this.J(
this.TQ,0);this.J(this.TR,0);this.J(this.TS,0);this.J(this.Ad8,0);this.J(this.Ay
,0);this.Z.Eq=[this,this.Fo];this.R8.ZL(A.aaL(A.fl.H8));this.R8.ZM(A.aaL(A.fl.H8
));this.R8.Au([B=this.X5,B.Cb,B.Cd]);this.R8.CI(this.X5);this.TQ.ZL(A.aaL(A.fl.H8
));this.TQ.ZM(A.aaL(A.fl.H8));this.TQ.Au([B=this.VN,B.Cb,B.Cd]);this.TQ.CI(this.
VN);this.TR.ZL(A.aaL(A.fl.H8));this.TR.ZM(A.aaL(A.fl.H8));this.TR.Au([B=this.VO,
B.Cb,B.Cd]);this.TR.CI(this.VO);this.TS.ZL(A.aaL(A.fl.H8));this.TS.ZM(A.aaL(A.fl.
H8));this.TS.Au([B=this.Abe,B.Cb,B.Cd]);this.TS.CI(this.Abe);this.Ad8.AQ=[this,this.
BCv];this.Init(aArg);},_Done:function(){this.__proto__=C.Fv;this.Z._Done();this.
R8._Done();this.TQ._Done();this.TR._Done();this.TS._Done();this.Ad8._Done();this.
X5._Done();this.VN._Done();this.VO._Done();this.Abe._Done();this.Ay._Done();C.Fv.
_Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.Z._ReInit();this.
R8._ReInit();this.TQ._ReInit();this.TR._ReInit();this.TS._ReInit();this.Ad8._ReInit(
);this.X5._ReInit();this.VN._ReInit();this.VO._ReInit();this.Abe._ReInit();this.
Ay._ReInit();this.Text.R(A.aaR(A.acf.TT));this.R8.T(A._GetAutoObject(A.Device.Helper
).MY(A.aaR(A.acf.AjG),NJ,AIG));this.TQ.T(A._GetAutoObject(A.Device.Helper).MY(A.
aaR(A.acf.AjG),NJ,AIH));this.TR.T(A._GetAutoObject(A.Device.Helper).MY(A.aaR(A.acf.
AjG),NJ,AII));this.TS.T(A._GetAutoObject(A.Device.Helper).MY(A.aaR(A.acf.AjG),NJ
,AIJ));this.Ad8.T(A.aaR(A.acf.Bah));},_Mark:function(D){var B;C.Fv._Mark.call(this
,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.R8)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.TQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TR)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.TS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad8
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X5)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.VN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.VO)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Abe)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::ActionChainSettingsOverlayMenu"};C.Cp={BL:
A.abi(27,0,null),Dx:function(){return 16;},C9:function(aIndex){if(aIndex>=27)return-
1;return this.BL.Get(aIndex);},D0:function(A8){var O=0;while(O<27){if(this.BL.Get(
O)===A8)return O;O=O+1;}return-1;},H_:function(){var O=0;var max=-1;while(O<27){
if(this.BL.Get(O)>max)max=this.BL.Get(O);O=O+1;}return max;},_Init:function(aArg
){C.AC._Init.call(this,aArg);(this.BL=[]).__proto__=C.Cp.BL;this.__proto__=C.Cp;
},_className:"Application::ArraySelection"};C.AutoAction={Ii:null,Ads:null,ActionToString:
null,Index:0,Init:function(aArg){A.zV([this,this.At8],this.Ads,0);A.pe([this,this.
At8],this);},Dx:function(){return this.Ii.Np();},C9:function(aIndex){if(aIndex>=
this.Dx())return-1;return this.Ii.OY(aIndex);},Ge:function(aIndex){return this.ActionToString.
BU(this.C9(aIndex));},D0:function(A8){var O=0;while(O<this.Dx()){if(this.Ii.OY(O
)===A8)return O;O=O+1;}return-1;},H_:function(){var O=0;var max=-1;while(O<this.
Dx()){if(this.Ii.OY(O)>max)max=this.Ii.OY(O);O=O+1;}return max;},At8:function(G){
this.Q=this.Ads.OY(this.Index);A.abo([this,this.Cb,this.Cd],0);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.ActionToString._Init.call(this.ActionToString={
I:this},0);this.__proto__=C.AutoAction;this.Ii=A._GetAutoObject(C.Avr);this.Ads=
A._GetAutoObject(C.AutoActions);this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.ActionToString._Done();C.AC._Done.call(this);},_ReInit:function(){C.AC.
_ReInit.call(this);this.ActionToString._ReInit();},_Mark:function(D){var B;C.AC.
_Mark.call(this,D);if((B=this.Ii)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ads)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ActionToString)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AutoAction"};C.AML={At5:0,Init:function(aArg
){var B;A.zX([this,this.BfM],[B=A._GetAutoObject(A.Device.Device),B.A9o,B.Bb4],0
);A.zX([this,this.BfJ],[B=A._GetAutoObject(A.Device.Device),B.ATa,B.A1a],0);A.pe([
this,this.BfM],this);A.pe([this,this.BfJ],this);},Clear:function(){C.VT.Clear.call(
this);this.At5=0;},Cj:function(){A._GetAutoObject(A.Device.Device).Asj(this.At5);
A._GetAutoObject(A.Device.Device).Ask(this.toString());},BfM:function(G){this.At5=
A._GetAutoObject(A.Device.Device).PH;A.we(this,0);},BfJ:function(G){this.EP(A._GetAutoObject(
A.Device.Device).Avd);A.we(this,0);},MM:function(Ek){if((this.At5&(((B=Ek)<0)?B+
0x100000000:B))===(((B=Ek)<0)?B+0x100000000:B))return true;return false;},AVu:function(
Ek){this.At5=this.At5|(((B=Ek)<0)?B+0x100000000:B);},_Init:function(aArg){C.VT._Init.
call(this,aArg);this.__proto__=C.AML;this.Init(aArg);},_className:"Application::ActiveActionsClass"
};C.PH={_Init:function(){C.AML._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AMM={VQ:null,Ay:null,Z:null,J2:null,CS:function(
){this.Ai7(this);},Init:function(aArg){A.zV([this,this.Ai7],this.VQ,0);A.pe([this
,this.Ai7],this);},DG:function(G){C.Fv.DG.call(this,G);this.M9(this);},Lx:function(
){if(!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.Ey];this.BS.Cf=[
this,this.A4e];this.BS.Ce=[this,this.A4J];this.BS.C6(A.aaL(A.ach.ArT));this.BS.Cu(
A.aaL(A.ach.ArL));this.BS.C5(A.aaL(A.ach.YQ));}return this.BS;},Ey:function(G){if(
this.Bz9()>0){this.ABE();this.Aa4(this);}else A._GetAutoObject(A.Device.Device).
AV(28,true,A.jV,0,null);},Ai7:function(G){this.ApE();var O;for(O=0;O<this.VQ.Np(
);O=O+1){var TA=A._GetAutoObject(C.PH).OY(O);this.A2j(TA);}this.J(this.J2,0);A.aaS([
this,this.M9],this);},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]
);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},M9:function(G){var
B;this.Z.VU(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HM(this.
AW,true,null,null);},A2j:function(Hb){var AzA=A._NewObject(A.Device.ActionToString
,0);var Aa=A._NewObject(C.SB,0);Aa.T(AzA.BU(Hb));Aa.Af(true);Aa.G8=Hb;Aa.A$e(this.
VQ.MM(Hb));this.J(Aa,0);this.ZW(Aa);},ApE:function(){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){var Ad5=X;X=X.Ai;if(((Ad5.U&0x400)===0x400))this.HT(
Ad5);}},ABE:function(){var B;this.VQ.Clear();var X=this.Z.Ai;while(!!X&&!((X.U&0x200
)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.J2)){var Aa=(C.SB.isPrototypeOf(
X)?X:null);if(!!Aa){this.VQ.J(Aa.G8);if(Aa.ATl())this.VQ.AVu(Aa.G8);}else A.ab5(
"%s",AyR);}X=X.Ai;}this.VQ.Cj();},Bz9:function(){var B;var A5e=0;var X=this.Z.Ai;
while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.J2)){var
Aa=(C.SB.isPrototypeOf(X)?X:null);if(!!Aa){if(Aa.ATl())A5e=A5e+1;}else A.ab5("%s"
,AyR);}X=X.Ai;}return A5e;},A4e:function(G){var B;var Aa=(C.SB.isPrototypeOf(B=this.
AW)?B:null);if(!!Aa){var AAU=(C.SB.isPrototypeOf(B=Aa.Ai)?B:null);if(!!AAU){this.
AhZ(AAU,Aa);A.pe([this,this.M9],this);}}},A4J:function(G){var B;var Aa=(C.SB.isPrototypeOf(
B=this.AW)?B:null);if(!!Aa){var ABq=(C.SB.isPrototypeOf(B=Aa.AJ)?B:null);if(!!ABq
){this.AhZ(Aa,ABq);A.pe([this,this.M9],this);}}},Arn:function(G){var B;A._GetAutoObject(
A.Device.Device).ResetActiveActions(this);A.pe([this,this.Ai7],this);},_Init:function(
aArg){C.Fv._Init.call(this,aArg);C.Ay._Init.call(this.Ay={I:this},0);A.Core.Z._Init.
call(this.Z={I:this},0);C.AvG._Init.call(this.J2={I:this},0);this.__proto__=C.AMM;
this.H(Qw);this.Text.R(A.aaR(A.acf.AER));this.Ay.H(IC);this.Z.H(LL);this.Z.J6(1);
this.J2.H(AyS);this.J2.Af(true);this.J2.T(A.aaR(A.acf.Arn));this.J(this.Ay,0);this.
J(this.Z,0);this.J(this.J2,0);this.Z.Eq=[this,this.Fo];this.J2.AQ=[this,this.Arn
];this.VQ=A._GetAutoObject(C.PH);this.Init(aArg);},_Done:function(){this.__proto__=
C.Fv;this.Ay._Done();this.Z._Done();this.J2._Done();C.Fv._Done.call(this);},_ReInit:
function(){C.Fv._ReInit.call(this);this.Ay._ReInit();this.Z._ReInit();this.J2._ReInit(
);this.Text.R(A.aaR(A.acf.AER));this.J2.T(A.aaR(A.acf.Arn));this.CS();},_Mark:function(
D){var B;C.Fv._Mark.call(this,D);if((B=this.VQ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.J2)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActiveActionsSettingsMenu"
};C.SB={G8:0,Init:function(aArg){this.V.S(A.aaL(A.fl.Ak));this.V.Text.A6(0x11);this.
V.Text.Hp(10);},Bl:function(aSize){C.Uy.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,this.ME.M[0]));},Aj:function(Ae){var B;C.Uy.Aj.call(this,Ae);var Hg=((Ae&0x10
)===0x10);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;var FX=A.jb.Aeu;var G1=A.jb.
Bm;if(this.Hn){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hg){this.Background.L(FX);this.V.L(A.
jb.CM);}else if(GH){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(Fz){this.
Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);
}this.LX=Hg;this.KU=Fz;this.QO=GH;},H3:function(G){this.A4H(this);},A4H:function(
G){this.AFC(!this.Am4);},A$e:function(E){this.AFC(E);},ATl:function(){return this.
Am4;},_Init:function(aArg){C.Uy._Init.call(this,aArg);this.__proto__=C.SB;this.ME.
H(AYL);this.Init(aArg);},_className:"Application::EnumItemCheckBox"};C.VT={CC:0,
Ii:A.abi(17,0,null),OY:function(HD){return this.Ii.Get(HD);},Np:function(){return this.
CC;},Clear:function(){var O;for(O=0;O<17;O=O+1)this.Ii.Set(O,0);this.CC=0;},J:function(
Ek){if(this.CC>=17)A.ab5("%s",AtG);else{this.Ii.Set(this.CC,Ek);this.CC=this.CC+
1;}},Cj:function(){},EP:function(Adg){var AJ1=Adg.indexOf(String.fromCharCode(0x2C
),0);var A2H=A.jV;var O=0;this.CC=0;while(O<17)if(Adg===A.jV){this.Ii.Set(O,0);O++;
}else{if(AJ1===-1){A2H=Adg;Adg=A.jV;}else{A2H=A.abV(Adg,AJ1);Adg=A.ab1(Adg,0,AJ1+
1);}var TA=A.abZ(A2H,0,10)|0;if(this.AEu(TA)){this.Ii.Set(this.CC,TA);this.CC=this.
CC+1;O++;}AJ1=Adg.indexOf(String.fromCharCode(0x2C),0);}if(Adg!==A.jV)A.ab5("%s"
,AIK);},toString:function(){var A3X=(((B=this.Ii.Get(0))<0)?B+0x100000000:B).toFixed(
);var O;for(O=1;O<this.CC;O=O+1)A3X=(A3X+AIL)+(((B=this.Ii.Get(O))<0)?B+0x100000000:
B).toFixed();return A3X;},Ax8:function(HD,Ek){if(HD>=this.CC){A.ab5("%s",((((AYM+
HD.toFixed())+AYN)+this.CC.toFixed())+AYO)+AYP);return;}this.Ii.Set(HD,Ek);},Contains:
function(Ek){var O;for(O=0;O<this.CC;O=O+1)if(this.Ii.Get(O)===Ek)return true;return false;
},AEu:function(Ek){return true;},D0:function(Ek){var O;for(O=0;O<this.CC;O=O+1)if(
this.Ii.Get(O)===Ek)return O;return-1;},_Init:function(aArg){(this.Ii=[]).__proto__=
C.VT.Ii;this.__proto__=C.VT;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::ActionsList"
};C.ANs={Init:function(aArg){var B;A.zX([this,this.BfW],[B=A._GetAutoObject(A.Device.
Device),B.A9z,B.Bca],0);A.pe([this,this.BfW],this);},Cj:function(){A._GetAutoObject(
A.Device.Device).AkQ(this.toString());},AEu:function(Ek){switch(Ek){case 2048:case
8192:case 1024:case 16384:case 131072:return false;default:return true;}},BfW:function(
G){this.EP(A._GetAutoObject(A.Device.Device).AutoActions);A.we(this,0);},_Init:function(
aArg){C.VT._Init.call(this,aArg);this.__proto__=C.ANs;this.Init(aArg);},_className:
"Application::AutoActionsClass"};C.AutoActions={_Init:function(){C.ANs._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.
WH={VP:null,KJ:null,A8l:A.jV,Action:0,A5V:false,A$4:false,BaN:false,Bl:function(
aSize){C.Fs.Bl.call(this,aSize);this.Rj.H(this.MJ.M);this.OX.H(this.Rj.M);},Aj:function(
Ae){C.Fs.Aj.call(this,Ae);if(!this.LX){this.KJ.Uj.L(A.jb.Anu);this.KJ.Q3.Y(true);
this.KJ.Q3.L(A.jb.ARP);}else if(this.QO){this.KJ.Uj.L(A.jb.Bm);this.KJ.Q3.Y(false
);}else if(this.KU){this.KJ.Uj.L(A.jb.Bm);this.KJ.Q3.Y(false);}else{this.KJ.Uj.L(
A.jb.Text);this.KJ.Q3.Y(true);this.KJ.Q3.L(A.jb.CW);}},Bm8:function(E){if(this.Action===
E)return;this.Action=E;},Boc:function(E){if(this.A8l===E)return;this.A8l=E;this.
VP.Text.R(E);},AUu:function(E){if(this.BaN===E)return;this.BaN=E;this.KJ.BoZ(!this.
KJ.AVU);},AGa:function(E){if(this.A$4===E)return;this.A$4=E;this.KJ.Y(!this.KJ.Ft(
));},A_F:function(E){if(this.A5V===E)return;this.A5V=E;this.VP.Y(E);},_Init:function(
aArg){C.Fs._Init.call(this,aArg);C.VP._Init.call(this.VP={I:this},0);C.KJ._Init.
call(this.KJ={I:this},0);this.__proto__=C.WH;this.H(AYQ);this.Background.H(AYR);
this.G$.Aq(false);this.G$.Y(false);this.VP.H(AYS);this.VP.Y(false);this.KJ.H(AYT
);this.KJ.Y(false);this.J(this.VP,0);this.J(this.KJ,0);this.MJ.Ax(A.aaL(A.ach.ANZ
));},_Done:function(){this.__proto__=C.Fs;this.VP._Done();this.KJ._Done();C.Fs._Done.
call(this);},_ReInit:function(){C.Fs._ReInit.call(this);this.VP._ReInit();this.KJ.
_ReInit();},_Mark:function(D){var B;C.Fs._Mark.call(this,D);if((B=this.VP)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.KJ)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MenuItemActionScreen"};C.VP={AL:null,Text:null,BY:null,Init:function(
aArg){this.Text.H(this.M);this.BY.H(this.M);this.AL.H(this.M);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);A.acg.Text.
_Init.call(this.Text={I:this},0);A.acg.BY._Init.call(this.BY={I:this},0);this.__proto__=
C.VP;this.AL.H(AYU);this.AL.L(A.jb.BkQ);this.H(AYV);this.Text.H(AYW);this.Text.L(
A.jb.Text);this.BY.H(AYX);this.BY.NC(1);this.BY.L(A.jb.Text);this.J(this.AL,0);this.
J(this.Text,0);this.J(this.BY,0);this.Text.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:
function(){this.__proto__=A.Core.P;this.AL._Done();this.Text._Done();this.BY._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
AL._ReInit();this.Text._ReInit();this.BY._ReInit();this.Text.S(A.aaL(A.fl.Ak));}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AL)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionInfo"};C.KJ={Q3:null
,Uj:null,AVU:false,BoZ:function(E){if(this.AVU===E)return;this.AVU=E;if(E){this.
Uj.Ax(A.aaL(A.ach.AC9));this.Q3.Ax(A.aaL(A.ach.AC9));}else{this.Uj.Ax(A.aaL(A.ach.
Arh));this.Q3.Ax(A.aaL(A.ach.Arh));}},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.Ap._Init.call(this.Q3={I:this},0);A.acg.Ap._Init.call(this.Uj={I:this
},0);this.__proto__=C.KJ;this.H(AyT);this.Q3.H(AyT);this.Q3.Cx(1);this.Uj.H(AyT);
this.Uj.Cx(0);this.J(this.Q3,0);this.J(this.Uj,0);this.Q3.Ax(A.aaL(A.ach.Arh));this.
Uj.Ax(A.aaL(A.ach.Arh));},_Done:function(){this.__proto__=A.Core.P;this.Q3._Done(
);this.Uj._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Q3._ReInit();this.Uj._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Q3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Uj).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PlusMinusAction"};C.ASR={
FI:null,Bx:null,Ds:null,Dk:null,KC:null,ZC:10,ArH:0,AE2:0,AS5:0,Azz:false,L$:false
,BdU:false,Init:function(aArg){var B;if(A._GetAutoObject(A.Device.Device).Am.Lr(
))A._GetAutoObject(A.Device.Device).AV(41,true,A._GetAutoObject(A.Device.Device).
Am.HO().toFixed(),0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(
A.Device.Helper).AqW(A._GetAutoObject(A.Device.Helper).W);A.zX([this,this.AA9],this.
Dc.Q,0);A.zX([this,this.BCe],this.Ds.Q,0);A.zX([this,this.ABZ],this.Dk.Q,0);A.zX([
this,this.ABZ],this.Dk.HL.Q,0);A.zX([this,this.ABZ],[this,this.ATs,this.AF_],0);
A.zX([this,this.GK],[B=A._GetAutoObject(A.Device.Device),B.A_x,B.BcF],0);A.zX([this
,this.Bgs],this.Bx.Q,0);A.pe([this,this.AA9],this);A.pe([this,this.GK],this);A.pe([
this,this.ABZ],this);A.pe([this,this.Bgs],this);},CD:function(G){if(!this.Azz){this.
Azz=true;A.pe([this,this.Add],this);}else C.H5.CD.call(this,G);},AgE:function(G){
this.AS5=this.ZC;this.Bd2(this);},Ey:function(G){A._GetAutoObject(A.Device.Helper
).W.E9();A._GetAutoObject(C.A7).FD();},AuW:function(){this.N.CT(A.jV);this.N.C6(
A.aaL(A.ach.AEd));this.N.Ce=[this,this.Azk];},Amr:function(G){A._GetAutoObject(C.
A7).Cc(55);},AF_:function(E){if(this.ZC===E)return;this.ZC=E;A.abo([this,this.ATs
,this.AF_],0);},Bd2:function(G){var F;if(!this.ZC||(this.BdU===true)){A._GetAutoObject(
A.Device.Device).AV(24,false,CK,0,null);if(this.AE2===1)A._GetAutoObject(A.Device.
Device).AV(26,true,A.jV,2000,null);else A._GetAutoObject(A.Device.Device).AV(23,
true,this.AE2.toFixed(),2000,null);this.Ey(this);return;}this.FI.Gu();this.FI.EF(
A._GetAutoObject(A.Device.Helper).W.AnimalType);this.FI.Og(A._GetAutoObject(A.Device.
Helper).W.Breed);this.FI.Rm(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);this.
FI.J7(A._GetAutoObject(A.Device.Helper).W.Gender);this.FI.O7(A._GetAutoObject(A.
Device.Helper).W.IsRegistrationNoticePending);this.FI.Ny(A._GetAutoObject(A.Device.
Helper).W.NaisId);this.FI.NA(A._GetAutoObject(A.Device.Helper).W.TransponderId);
this.FI.S6(A._GetAutoObject(A.Device.Helper).W.VisualId);var AlV=A._GetAutoObject(
A.Device.Helper).A2B(this.FI,(F=this.Dk.H6.Hw,F[1].call(F[0])),A._GetAutoObject(
A.Device.Device).Am);if(!AlV)this.Ajm();else{A._GetAutoObject(A.Device.Helper).AK1(
this.FI,AlV,(F=this.Dk.H6.Hw,F[1].call(F[0])),this.ZC-1,[this,this.Aqi]);A._GetAutoObject(
A.Device.Device).AV(24,false,CK,0,null);}},GK:function(G){var B;if(A._GetAutoObject(
A.Device.Helper).Anv())this.Da.Y(true);else this.Da.Y(false);if(this.L$){this.Ds.
Y(false);this.Bx.T(A.aaR(A.acf.ADe));this.Bx.AFE(A.aaL(A.ach.AcA));}else{this.Ds.
Y(true);this.Bx.T(A.aaR(A.acf.Ac0));this.Bx.AFE(null);}if((this.Z.Bkp(this.AW)>=
0)&&(((this.AW.U&0x1)===0x1)===false))this.JT(this.Z.Ua(this.AW,0x1));this.An();
},AT0:function(E){if(this.ArH===E)return;this.ArH=E;A.abo([this,this.A9O,this.AT0
],0);},ABZ:function(G){var F;var AKN=(F=this.Dk.Q,F[1].call(F[0]));var AAK=-1;switch((
F=this.Dk.H6.Hw,F[1].call(F[0]))){case 0:AAK=AKN+((F=A._GetAutoObject(A.Device.Helper
).BeB(A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,A._GetAutoObject(
A.Device.Helper).W.Gender),F[1].call(F[0]))*(this.ZC-1));break;case 1:AAK=(AKN+this.
ZC)-1;break;case 3:case 2:case 5:case 4:switch(this.Dk.HL.AC.Q){case 0:AAK=(AKN+
this.ZC)-1;break;case 1:AAK=(AKN-this.ZC)+1;break;default:throw new Error(AYY+this.
Dk.HL.AC.Q.toFixed());}break;default:throw new Error(AYZ+this.Dk.HL.AC.Q.toFixed(
));}this.AT0(AAK);},BCe:function(G){A.pe([this,this.GK],this);A.pe([this,this.AuF
],this);},AA9:function(G){A._GetAutoObject(A.Device.Helper).AWq(A._GetAutoObject(
A.Device.Helper).W,A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,this.
L$);A.pe([this,this.ABZ],this);},Aqi:function(G){var F;var At=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!At)return;switch(At.Id){case 22:case 21:case 48:if((
At.Id===48)&&(At.PopupState===7))this.Aqc();else switch((F=this.Dk.H6.Hw,F[1].call(
F[0]))){case 3:case 2:case 5:case 4:this.JT(this.Dk);break;case 0:this.JT(this.Ds
);break;case 1:this.JT(this.Bx);break;default:throw new Error(AyU+(F=this.Dk.H6.
Hw,F[1].call(F[0])).toFixed());}break;case 25:this.JT(this.Bx);break;case 47:if(
At.PopupState===7)this.Aqc();else{this.JT(this.Dk);this.JT(this.Bx);}break;case 43:{
this.JT(this.Dk);this.JT(this.Ds);}break;case 42:{this.JT(this.Dk);this.JT(this.
Bx);}break;case 41:break;default:A.ab5("%s%e",AtH,At.Id);}},Ajm:function(){this.
FI.Cj(A._GetAutoObject(A.Device.Device).Am);this.AE2=this.AE2+1;if(A._GetAutoObject(
A.Device.Helper).Anv()){if(A._GetAutoObject(A.Device.Device).Bt.Lr()){A._GetAutoObject(
A.Device.Device).AV(24,false,Vj,0,null);A._GetAutoObject(A.Device.Device).AV(50,
true,A._GetAutoObject(A.Device.Device).Bt.HO().toFixed(),0,null);}else{var Mm=A.
_GetAutoObject(A.Device.Device).Am.L9(0,this.FI.Id);A._GetAutoObject(A.Device.Device
).Tb(Mm);var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(this.FI.
Id);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(this.FI.DateOfBirth);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}this.Aqc();},Aqc:function(){var B;var F,Cv;if(!!(F=this.Bx.
Q,F[1].call(F[0]))){(F=this.Bx.Q,F[2].call(F[0],F[1].call(F[0])+1));if(this.L$)(
Cv=this.Ds.Q,Cv[2].call(Cv[0],(F=this.Bx.Q,F[1].call(F[0]))));}if(!this.L$)(Cv=this.
Ds.Q,Cv[2].call(Cv[0],A._GetAutoObject(A.Device.Helper).Ba5(A._GetAutoObject(A.Device.
Device).EartagNrAssignmentMode,this.Gender.Animal.Gender,(F=this.Ds.Q,F[1].call(
F[0])),this.Ds.Aj_(),this.Ds.Aka())));var I8=null;switch((F=this.Dk.H6.Hw,F[1].call(
F[0]))){case 3:I8=[B=A._GetAutoObject(A.Device.Device),B.AwM,B.Azc];break;case 2:
I8=[B=A._GetAutoObject(A.Device.Device),B.AwN,B.Azd];break;case 4:case 5:I8=[B=A.
_GetAutoObject(A.Device.Device),B.AnT,B.Apa];break;default:;}if(!!I8){switch((F=
this.Dk.Kw.Wb,F[1].call(F[0]))){case 1:I8[2].call(I8[0],A._GetAutoObject(A.Device.
Helper).W.VisualId-1);break;case 0:I8[2].call(I8[0],A._GetAutoObject(A.Device.Helper
).W.VisualId+1);break;default:;}(F=this.Dk.Q,F[2].call(F[0],I8[1].call(I8[0])));
}var X1=100-((this.ZC/this.AS5)*100);A._GetAutoObject(A.Device.Device).AV(24,true
,(((this.AS5.toFixed()+AtI)+(X1|0).toFixed())+AtI)+(F=this.Dk.Q,F[1].call(F[0])).
toFixed(),0,[this,this.BCo]);this.AF_(this.ZC-1);A.aaS([this,this.Bd2],null);},BCo:
function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.
PopupState===5))this.BdU=true;},Aqj:function(G){var F;C.H5.Aqj.call(this,G);var Apw=
0;switch((F=this.B1.Q,F[1].call(F[0]))){case 0:case 2:Apw=A._GetAutoObject(A.Device.
Device).Aea;break;case 1:Apw=730;break;default:A.ab5("%s%e",AlF,(F=this.B1.Q,F[1
].call(F[0])));}A._GetAutoObject(A.Device.Helper).W.Rm(A._GetAutoObject(A.Device.
Helper).Dq()-A._GetAutoObject(A.Device.Helper).Am_(Apw));(F=this.Da.Q,F[2].call(
F[0],this.Da.Aon));switch(this.B1.AC.Q){case 0:{this.KC.Jm(A.aaR(A.acf.ANU));this.
KC.I2(A.aaR(A.acf.ANV));}break;case 1:{this.KC.Jm(A.aaR(A.acf.Bi3));this.KC.I2(A.
aaR(A.acf.Bi4));}break;case 2:{this.KC.Jm(A.aaR(A.acf.Blc));this.KC.I2(A.aaR(A.acf.
Bld));}break;default:throw new Error(AlF);}},Afm:function(E){if(this.L$===E)return;
this.L$=E;A.abo([this,this.AwP,this.Afm],0);},AuF:function(G){var F,Cv,Tw;this.Afm(((
F=this.Bx.Q,F[1].call(F[0]))===(Cv=this.Ds.Q,Cv[1].call(Cv[0])))&&!!(Tw=this.Bx.
Q,Tw[1].call(Tw[0])));A.pe([this,this.GK],this);},Bgs:function(G){A.pe([this,this.
AuF],this);},ATs:function(){return this.ZC;},A9O:function(){return this.ArH;},AwP:
function(){return this.L$;},_Init:function(aArg){C.H5._Init.call(this,aArg);C.Ar8.
_Init.call(this.Bx={I:this},0);C.Rt._Init.call(this.Ds={I:this},0);C.AHd._Init.call(
this.Dk={I:this},0);C.AVG._Init.call(this.KC={I:this},0);this.__proto__=C.ASR;var
B;this.Du(C.ADS);this.Bx.H(AoY);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.Ac0));this.
Bx.AkU(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ald));this.Bx.AkV(A.
aaR(A.acf.Afe));this.Ds.H(AY0);this.Ds.Af(true);this.Ds.T(A.aaR(A.acf.UE));this.
Ds.AsF(false);this.Dk.H(AY1);this.Dk.Af(true);this.Dk.T(A.aaR(A.acf.A7_));this.Dk.
By(0);this.KC.H(AY2);this.KC.Af(true);this.KC.T(A.aaR(A.acf.A9f));this.KC.Gh(1);
this.KC.EZ(500);this.KC.I2(A.aaR(A.acf.ANV));this.KC.Jm(A.aaR(A.acf.ANU));this.KC.
A_7(A.aaR(A.acf.ArH)+A.aaR(A.acf.Colon));this.Iz(this.Ay,-1);this.J(this.Bx,-1);
this.J(this.Ds,-1);this.J(this.Dk,-1);this.J(this.KC,-1);this.FI=A._NewObject(A.
Device.Animal,0);this.Bx.AQ=[this,this.Add];this.Bx.Lz([this,this.Add]);this.Bx.
KF(A.aaL(A.ach.AcA));this.Bx.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnW,B.NA
]);this.Bx.O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl]);this.Bx.Qd([B=A._GetAutoObject(
A.Device.Device),B.UH,B.Vm]);this.Bx.UJ([B=A._GetAutoObject(A.Device.Device),B.AnQ
,B.Ao$]);this.Bx.Afm([this,this.AwP,this.Afm]);this.Ds.FU([this,this.D2,this.Gv]
);this.Ds.Lz([this,this.Add]);this.Ds.KF(A.aaL(A.ach.AcA));this.Ds.UL([B=this.Gender.
Animal,B.WW,B.J7]);this.Ds.O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl]);this.
Ds.Qd([B=A._GetAutoObject(A.Device.Device),B.UH,B.Vm]);this.Ds.UJ([B=A._GetAutoObject(
A.Device.Device),B.AnQ,B.Ao$]);this.Ds.Au([B=A._GetAutoObject(A.Device.Helper).W
,B.AnU,B.Ny]);this.Ds.AnX([B=this.AnimalType.Animal,B.Qc,B.EF]);this.Dk.FU([this
,this.D2,this.Gv]);this.Dk.Lz([B=this.Dk,B.F0]);this.Dk.KF(A.aaL(A.ach.Edit));this.
Dk.Au([B=A._GetAutoObject(A.Device.Helper).W,B.Ash,B.S6]);this.Dk.A_G(A._GetAutoObject(
A.Device.Helper).W);this.KC.Au([this,this.ATs,this.AF_]);this.KC.BnA([this,this.
A9O,this.AT0]);this.Init(aArg);},_Done:function(){this.__proto__=C.H5;this.Bx._Done(
);this.Ds._Done();this.Dk._Done();this.KC._Done();C.H5._Done.call(this);},_ReInit:
function(){C.H5._ReInit.call(this);this.Bx._ReInit();this.Ds._ReInit();this.Dk._ReInit(
);this.KC._ReInit();this.Bx.T(A.aaR(A.acf.Ac0));this.Bx.AkU(((A.aaR(A.acf.Ok)+A.
aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ald));this.Bx.AkV(A.aaR(A.acf.Afe));this.Ds.T(
A.aaR(A.acf.UE));this.Dk.T(A.aaR(A.acf.A7_));this.KC.T(A.aaR(A.acf.A9f));this.KC.
I2(A.aaR(A.acf.ANV));this.KC.Jm(A.aaR(A.acf.ANU));this.KC.A_7(A.aaR(A.acf.ArH)+A.
aaR(A.acf.Colon));},_Mark:function(D){var B;C.H5._Mark.call(this,D);if((B=this.FI
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Ds)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dk)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.KC)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalsScreen"
};C.AU9={BW:null,RatingMode:null,Lx:function(){if(!this.BS){this.BS=A._NewObject(
C.N,0);this.BS.Ce=null;this.BS.Cf=null;this.BS.CF=[this,this.Aa4];this.BS.CT(A.jV
);this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YQ));}return this.BS;},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);C.BW._Init.call(this.BW={I:this},0);C.
RatingMode._Init.call(this.RatingMode={I:this},0);this.__proto__=C.AU9;var B;this.
H(Qw);this.BW.H(Ao2);this.BW.T(A.aaR(A.acf.BaX));this.J(this.BW,0);this.BW.Au([B=
this.RatingMode,B.Cb,B.Cd]);this.BW.CI(this.RatingMode);},_Done:function(){this.
__proto__=C.OverlayMenu;this.BW._Done();this.RatingMode._Done();C.OverlayMenu._Done.
call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.BW._ReInit(
);this.RatingMode._ReInit();this.BW.T(A.aaR(A.acf.BaX));},_Mark:function(D){var B;
C.OverlayMenu._Mark.call(this,D);if((B=this.BW)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.RatingMode)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingOverlay"
};C.RatingMode={RatingModeToString:null,Init:function(aArg){var B;A.zX([this,this.
Bg5],[B=A._GetAutoObject(A.Device.Device),B.ATx,B.A1m],0);A.pe([this,this.Bg5],this
);},Dx:function(){return 2;},Ge:function(aIndex){return this.RatingModeToString.
BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).AxD(E);},Bg5:function(G){this.Q=A._GetAutoObject(A.Device.Device).RatingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.RatingModeToString._Init.call(this.RatingModeToString={I:this},0);this.
__proto__=C.RatingMode;this.BL.Set(0,0);this.BL.Set(1,1);this.Init(aArg);},_Done:
function(){this.__proto__=C.Cp;this.RatingModeToString._Done();C.Cp._Done.call(this
);},_ReInit:function(){C.Cp._ReInit.call(this);this.RatingModeToString._ReInit();
},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=this.RatingModeToString).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingMode"};C.AOc={Xc:
function(G){C.AmW.Xc.call(this,G);if(A._GetAutoObject(A.Device.Helper).W.ArC()){
A._GetAutoObject(A.Device.Helper).W.AkZ(false);A._GetAutoObject(A.Device.Helper).
W.Cj(A._GetAutoObject(A.Device.Device).Am);}},_Init:function(aArg){C.AmW._Init.call(
this,aArg);this.__proto__=C.AOc;},_className:"Application::ControlMeasureTemperatureScreen"
};C.Hk={DM:A.jV,T:function(E){if(this.DM===E)return;this.DM=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);this.__proto__=C.Hk;},_className:"Application::BaseItem"
};C.AWF={BW:null,WeightRecordingMode:null,Lx:function(){if(!this.BS){this.BS=A._NewObject(
C.N,0);this.BS.Ce=null;this.BS.Cf=null;this.BS.CF=[this,this.Aa4];this.BS.CT(A.jV
);this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YQ));}return this.BS;},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);C.BW._Init.call(this.BW={I:this},0);C.
WeightRecordingMode._Init.call(this.WeightRecordingMode={I:this},0);this.__proto__=
C.AWF;var B;this.H(Qw);this.BW.H(Ao2);this.BW.T(A.aaR(A.acf.Atx));this.BW.EZ(1);
this.J(this.BW,0);this.BW.Au([B=this.WeightRecordingMode,B.Cb,B.Cd]);this.BW.CI(
this.WeightRecordingMode);},_Done:function(){this.__proto__=C.OverlayMenu;this.BW.
_Done();this.WeightRecordingMode._Done();C.OverlayMenu._Done.call(this);},_ReInit:
function(){C.OverlayMenu._ReInit.call(this);this.BW._ReInit();this.WeightRecordingMode.
_ReInit();this.BW.T(A.aaR(A.acf.Atx));},_Mark:function(D){var B;C.OverlayMenu._Mark.
call(this,D);if((B=this.BW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WeightRecordingMode
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeighingOverlay"};C.WeightRecordingMode={
WeightRecordingModeToString:null,Dx:function(){return 2;},Ge:function(aIndex){return this.
WeightRecordingModeToString.BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this
,E);A._GetAutoObject(A.Device.Device).AxQ(E);},Init:function(aArg){var B;A.zX([this
,this.Bia],[B=A._GetAutoObject(A.Device.Device),B.A_w,B.BcE],0);A.pe([this,this.
Bia],this);},Bia:function(G){this.Q=A._GetAutoObject(A.Device.Device).WeightRecordingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.WeightRecordingModeToString._Init.call(this.WeightRecordingModeToString={
I:this},0);this.__proto__=C.WeightRecordingMode;this.BL.Set(0,0);this.BL.Set(1,1
);this.Init(aArg);},_Done:function(){this.__proto__=C.Cp;this.WeightRecordingModeToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
WeightRecordingModeToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(
this,D);if((B=this.WeightRecordingModeToString)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::WeightRecordingMode"};C.Abp={BooleanToAutoOnOff:null,Ge:
function(aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.BooleanToAutoOnOff.
BU(aIndex);},_Init:function(aArg){C.D5._Init.call(this,aArg);A.Device.BooleanToAutoOnOff.
_Init.call(this.BooleanToAutoOnOff={I:this},0);this.__proto__=C.Abp;},_Done:function(
){this.__proto__=C.D5;this.BooleanToAutoOnOff._Done();C.D5._Done.call(this);},_ReInit:
function(){C.D5._ReInit.call(this);this.BooleanToAutoOnOff._ReInit();},_Mark:function(
D){var B;C.D5._Mark.call(this,D);if((B=this.BooleanToAutoOnOff)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AutoOnOff"};C.Ayu={A8m:function(){var B;this.
Ax9(1);this.JD(0,3);this.V2(0,0,(B=this.M)[3]-B[1]);this.A5Z(0,(((B=this.M)[2]-B[
0])/2)|0,0);this.A5Z(0,(B=this.M)[2]-B[0],(B=this.M)[3]-B[1]);this.V_(0);},_Init:
function(aArg){C.ACa._Init.call(this,aArg);this.__proto__=C.Ayu;},_className:"Application::Triangle"
};C.AUJ={Z:null,Init:function(aArg){this.Bzu(this);},Bzt:function(Qx){var Aa=A._NewObject(
C.AOk,0);Aa.H(BC);Aa.T(Qx);Aa.Af(true);Aa.Aq(false);Aa.Bh(true);this.J(Aa,0);this.
At7(this);},At7:function(G){var B;var Al3=1;var A3N=0;var X=this.Z.Ai;var CA=null;
var Lf=null;while(!!X&&!((X.U&0x200)===0x200)){CA=(C.Pe.isPrototypeOf(X)?X:null);
if(((X.U&0x400)===0x400)&&!!CA){var ALW=(B=CA.V.B_.A71(CA.V.String,0,-1))[2]-B[0
];if(!!(C.KZ.isPrototypeOf(X)?X:null))ALW=ALW+20;if(A3N<ALW)A3N=ALW;CA.H(A.abL(CA.
M,120));CA.H(A.abI(CA.M,28));CA.H(A.abM(CA.M,this.M[0]));CA.H(A.abO(CA.M,((B=this.
M)[3]-B[1])-(Al3*28)));Al3=Al3+1;}else{Lf=(A.acg.C_.isPrototypeOf(X)?X:null);if(((
X.U&0x400)===0x400)&&!!Lf){var Dj=((B=this.M)[3]-B[1])-((Al3-1)*28);Lf.DO([this.
M[0],Lf.Ev[1]]);Lf.DO([Lf.Ev[0],Dj]);Lf.DE([this.M[0]+120,Lf.EG[1]]);Lf.DE([Lf.EG[
0],Dj]);}}X=X.Ai;}this.BC8(A3N,28);},BC8:function(aWidth,ByD){var B;var X=this.Z.
Ai;var CA=null;var Lf=null;aWidth=aWidth+20;if(aWidth>(C.Ata[0]-10))aWidth=C.Ata[
0]-10;while(!!X&&!((X.U&0x200)===0x200)){CA=(C.Pe.isPrototypeOf(X)?X:null);if(((
X.U&0x400)===0x400)&&!!CA){CA.V.Text.A6(0x14);CA.V.Text.Hp(10);CA.H(A.abL(CA.M,aWidth
));CA.H(A.abI(CA.M,ByD));CA.H(A.abM(CA.M,this.M[2]-((B=CA.M)[2]-B[0])));}else{Lf=(
A.acg.C_.isPrototypeOf(X)?X:null);if(((X.U&0x400)===0x400)&&!!Lf){Lf.DO([this.M[
2]-aWidth,Lf.Ev[1]]);Lf.DE([this.M[2],Lf.EG[1]]);}}X=X.Ai;}},Bzu:function(G){var
Aa=A._GetAutoObject(C.B4).Arr;while(!!Aa){if(!!(C.AxX.isPrototypeOf(Aa)?Aa:null)
){var EJ=(C.AxX.isPrototypeOf(Aa)?Aa:null);this.Bzs(EJ.DM,EJ.AQ,EJ.Bw,EJ.ARX);}else
if(!!(C.AxZ.isPrototypeOf(Aa)?Aa:null)){var EJ=(C.AxZ.isPrototypeOf(Aa)?Aa:null);
this.Bzz(EJ.DM,EJ.AQ,EJ.Bw,EJ.WV,EJ.Xe);}else if(!!(C.ZS.isPrototypeOf(Aa)?Aa:null
)){var EJ=(C.ZS.isPrototypeOf(Aa)?Aa:null);this.Bzr(EJ.DM,EJ.AQ,EJ.Bw);}else if(
!!(C.Ak4.isPrototypeOf(Aa)?Aa:null)){var EJ=(C.Ak4.isPrototypeOf(Aa)?Aa:null);this.
Bzt(EJ.DM);}else if(!!(C.AGH.isPrototypeOf(Aa)?Aa:null))this.BzA();Aa=Aa.MN;}A._GetAutoObject(
C.B4).Clear();A.pe([this,this.At7],this);},Bzr:function(Qx,Adn,Air){var Aa=A._NewObject(
C.KZ,0);Aa.H(BC);Aa.T(Qx);Aa.AQ=Adn;Aa.Af(true);Aa.Aq(Air);Aa.Bh(true);this.J(Aa
,0);this.At7(this);},BzA:function(){var Lf=A._NewObject(A.acg.C_,0);Lf.L(A.jb.Bm
);Lf.Af(true);Lf.NC(3);this.J(Lf,0);this.At7(this);},Bzs:function(Qx,Adn,Air,A1W
){var Aa=A._NewObject(C.Am8,0);Aa.H(BC);Aa.T(Qx);Aa.AQ=Adn;Aa.Af(true);Aa.Aq(Air
);Aa.Bh(true);Aa.Au(A1W);this.J(Aa,0);this.At7(this);},Bzz:function(Qx,Adn,Air,A35
,AgO){var Aa=A._NewObject(C.AOj,0);Aa.H(BC);Aa.T(Qx);Aa.AQ=Adn;Aa.Af(true);Aa.Aq(
Air);Aa.Bh(true);Aa.Boz(A35);Aa.AGm(AgO);this.J(Aa,0);this.At7(this);},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);
this.__proto__=C.AUJ;this.H(Qw);this.Z.H(Qw);this.J(this.Z,0);this.Init(aArg);},
_Done:function(){this.__proto__=C.OverlayMenu;this.Z._Done();C.OverlayMenu._Done.
call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Z._ReInit(
);},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Z)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayMenu"};C.AfD={_Init:
function(){A.acl.AfD._Init.call(this,0);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.A$0={Arr:null,AhJ:null,NZ:function(Qx){var EJ=A._NewObject(
C.Ak4,0);EJ.DM=Qx;this.J(EJ);},Clear:function(){this.Arr=null;this.AhJ=null;},F$:
function(){var Lf=A._NewObject(C.AGH,0);this.J(Lf);},J:function(Bdg){if(!this.Arr
){this.Arr=Bdg;this.AhJ=this.Arr;}else{this.AhJ.MN=Bdg;this.AhJ=this.AhJ.MN;}},TU:
function(Qx,Adn){var EJ=A._NewObject(C.ZS,0);EJ.DM=Qx;EJ.AQ=Adn;this.J(EJ);},Bij:
function(Qx,Adn,A1W){var EJ=A._NewObject(C.AxX,0);EJ.DM=Qx;EJ.AQ=Adn;EJ.ARX=A1W;
this.J(EJ);},Abg:function(Qx){var EJ=A._NewObject(C.ZS,0);EJ.DM=Qx;EJ.Bw=false;this.
J(EJ);},ACe:function(Qx,Adn,A35,AgO){var EJ=A._NewObject(C.AxZ,0);EJ.DM=Qx;EJ.AQ=
Adn;EJ.WV=A35;EJ.Xe=AgO;this.J(EJ);},_Init:function(aArg){this.__proto__=C.A$0;A.
h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.Arr)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AhJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Application::OptionsOverlayManagerClass"
};C.B4={_Init:function(){C.A$0._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AxY={MN:null,_Init:function(aArg){this.__proto__=
C.AxY;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.MN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::OptionsOverlayItem"};C.APh={AmU:null,Asl:function(E){if(this.AmU===
E)return;if(!!this.Ab)this.Ab.ZW(this);if(!!this.AmU)this.Arj(this.AmU,A._GetAutoObject(
C.Ate),null,null,null,null,false);this.AmU=E;if(!!this.AmU)this.Ak9(this.AmU,A._GetAutoObject(
C.Ate),null,null,null,null,null,null,null,false);},_Init:function(aArg){A.Core.P.
_Init.call(this,aArg);this.__proto__=C.APh;this.H(BC);},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.AmU)&&(B._cycle!=D))B._Mark(B._cycle=D);}
,_className:"Application::FooterContainer"};C.W3={_Init:function(){C.APh._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.
Oj={Init:function(aArg){var C4=A._NewObject(C.AUK,0);C4.H(this.M);this.Ak9(C4,A.
_GetAutoObject(C.Aol),null,A._GetAutoObject(C.Aol),A._GetAutoObject(C.Aol),null,
null,null,null,false);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.
__proto__=C.Oj;this.H(Qw);this.Init(aArg);},_className:"Application::OverlayContainer"
};C.Ate={_Init:function(){C.AVI._Init.call(this,0);this.ADc=200;},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.AUK={AL:null,_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);this.
__proto__=C.AUK;this.H(AIM);this.C1(0);this.AL.A1(0x3F);this.AL.H(AIM);this.AL.L(
0xAAFFFFFF);this.J(this.AL,0);},_Done:function(){this.__proto__=A.Core.P;this.AL.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.AL._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AL)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::OverlayShade"};
C.AVH={Sw:function(){var B;var Ao=(A.acl.Afw.isPrototypeOf(B=A.acl.AeG.Sw.call(this
))?B:null);if(!Ao)throw new Error(AtD);Ao.Cr.Cy=255;Ao.Cr.B5=0;return Ao;},Sv:function(
){var B;var Ao=(A.acl.AxW.isPrototypeOf(B=A.acl.AeG.Sv.call(this))?B:null);if(!Ao
)throw new Error(AtD);Ao.E4.Cy=0;Ao.E4.B5=255;Ao.Dw=true;return Ao;},_Init:function(
aArg){A.acl.AeG._Init.call(this,aArg);this.__proto__=C.AVH;},_className:"Application::ShadeOverlayTransition"
};C.Aol={_Init:function(){C.AVH._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.Alh={Aon:0,A27:false,Init:function(aArg){
},Aj:function(Ae){var F;C.IA.Aj.call(this,Ae);this.BX.L(this.V.AR);if(!!this.Q){
var BEf=(F=this.Q,F[1].call(F[0]));if((F=this.Q,F[1].call(F[0]))>0)this.BX.R((A.
_GetAutoObject(A.Device.Converter).Alv(BEf)+CK)+A._GetAutoObject(A.acj.DV).Agr()
);else this.BX.R(A.aaR(A.acf.Afe));}},Km:function(G){var B;var Bh9=(this.A27===false
)&&(this.AM<=this.Gt);if(Bh9)this.By(this.Aon);this.A5D(this.AM,4);if(Bh9){this.
By(this.AM-this.Akp);this.A27=true;}C.IA.Km.call(this,G);},Kh:function(G){this.A5D(
this.AM,5);C.IA.Kh.call(this,G);},By:function(E){this.A5D(E,4);E=(((E+((this.Akp
/2)|0))/this.Akp)|0)*this.Akp;if(!E)this.A27=false;C.IA.By.call(this,E);},AhR:function(
E){if(this.Aon===E)return;this.Aon=E;},A5D:function(Byk,GD){this.AT3(A._GetAutoObject(
A.acj.DV).BeF(Byk,GD));},_Init:function(aArg){C.IA._Init.call(this,aArg);this.__proto__=
C.Alh;this.H(KN);this.Aon=this.Gt;this.Iz(this.H$,-1);this.Init(aArg);},_className:
"Application::SettingsItemWeight"};C.BFH={None:0,Left:1,BGf:2,Right:3};C.AmY={XI:
null,FG:null,Eo:null,Background:null,AnI:null,Gj:null,K1:A.jV,AEK:null,Init:function(
aArg){var B;A.zV([this,this.Aa2],A._GetAutoObject(A.Device.Device).Am,0);A.zX([this
,this.A4K],[B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj],0);A.pe([this,this.
L4],this);A.pe([this,this.A4K],this);this.Bb(this.Eo);},Aj:function(Ae){C.OverlayMenu.
Aj.call(this,Ae);this.DL(this);},Lx:function(){if(!this.BS)this.BS=A._NewObject(
C.N,0);return this.BS;},E7:function(G){C.OverlayMenu.E7.call(this,G);A._GetAutoObject(
A.Device.Device).Am.Bk(this.XI);},CD:function(G){C.OverlayMenu.CD.call(this,G);this.
ALw();},AgD:function(G){var Aa=(C.ACJ.isPrototypeOf(G)?G:null);var Hu;if(!!Aa)Hu=
Aa.Hu;else Hu=this.Gj.FS();if(Hu>=A._GetAutoObject(A.Device.Device).Am.B8())return;
A._GetAutoObject(A.Device.Helper).GW(Hu);A.pe([this,this.Aa4],this);},ALw:function(
){},Aa2:function(G){this.An();},A4B:function(G){if(this.Gj.FS()<(A._GetAutoObject(
A.Device.Device).Am.B8()-1))this.Gj.GX(this.Gj.FS()+1);},A4C:function(G){if(this.
Gj.FS()>0)this.Gj.GX(this.Gj.FS()-1);},DL:function(G){var Gl=A._GetAutoObject(A.
Device.Device).Am.B8();var M$=this.BS;if(!M$)return;M$.C5(A.aaL(A.ach.AeU));M$.CF=[
this,this.Aa4];if(Gl<=0){M$.Cu(null);M$.C6(null);M$.Cf=null;M$.Ce=null;M$.W6=false;
M$.ZV=false;}else if(Gl===1){M$.Cu(null);M$.C6(A.aaL(A.ach.AeV));M$.Cf=null;M$.Ce=[
this,this.AgD];M$.W6=false;M$.ZV=false;}else{M$.Cu(A.aaL(A.ach.ArL));M$.C6(A.aaL(
A.ach.ArT));M$.Cf=[this,this.A4B];M$.Ce=[this,this.A4C];M$.W6=true;M$.ZV=true;}}
,L4:function(G){this.Bht(this);this.XI=A._GetAutoObject(A.Device.Device).Am.Filter;
this.ALw();},Bor:function(E){if(this.AEK===E)return;this.AEK=E;A.pe([this,this.BCb
],this);},BCb:function(G){this.Bht(this);},Bht:function(G){var B;if(!!this.FG)this.
HT(this.FG);this.FG=(C.EE.isPrototypeOf(B=A._NewObject(this.AEK,0))?B:null);if(!
!this.FG){this.FG.H(AY3);this.J(this.FG,0);}},A4K:function(G){if(!!A._GetAutoObject(
A.Device.Device).Am.Filter&&!!A._GetAutoObject(A.Device.Device).Am.Filter.DN(1,4
))this.Gj.Dm(A.aaR(A.acf.ASZ));else this.Gj.Dm(this.K1);},Dm:function(E){if(this.
K1===E)return;this.K1=E;A.pe([this,this.A4K],this);},_Init:function(aArg){C.OverlayMenu.
_Init.call(this,aArg);C.Eo._Init.call(this.Eo={I:this},0);A.acg.AL._Init.call(this.
Background={I:this},0);A.acg.AL._Init.call(this.AnI={I:this},0);C.Gj._Init.call(
this.Gj={I:this},0);this.__proto__=C.AmY;this.H(Qw);this.Eo.H(BC);this.Eo.A__(A.
jb.CW);this.Eo.A_$(A.jb.Text);this.Background.H(Fi);this.Background.L(A.jb.Bp8);
this.AnI.H(AIN);this.AnI.L(A.jb.CW);this.Gj.H(AIN);this.Gj.Oh(C.ACJ);this.AEK=C.
AQm;this.K1=A.aaR(A.acf.AwA);this.J(this.Eo,0);this.J(this.Background,0);this.J(
this.AnI,0);this.J(this.Gj,0);this.Eo.AQ=[this,this.AgD];this.Eo.Acp(A._NewObject(
C.YL,0));this.Gj.ZJ(A._GetAutoObject(A.Device.Device).Am);this.Gj.ZN([this,this.
AgD]);this.Init(aArg);},_Done:function(){this.__proto__=C.OverlayMenu;this.Eo._Done(
);this.Background._Done();this.AnI._Done();this.Gj._Done();C.OverlayMenu._Done.call(
this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Eo._ReInit();this.
Background._ReInit();this.AnI._ReInit();this.Gj._ReInit();this.Dm(A.aaR(A.acf.AwA
));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.XI)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.FG)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.AnI)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gj)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalSearchOverlay"};C.ACJ={
AP:null,DT:null,Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,((aSize[0]*65)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);
this.DT.H([this.V.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this
,Ae);this.DT.Dh(this.V.AR);},Init:function(aArg){},Ci:function(Ad){if(!this.AY)return;
this.Hu=Ad;if(!!this.AY){this.T(this.AY.CH(Ad,1).toFixed());this.DT.EF(this.AY.Anm(
Ad,14));this.DT.AFF(this.AY.Jf(Ad,13));this.DT.Afl(this.AY.H9(Ad,8));this.DT.UN(
this.AY.H9(Ad,11));this.DT.Afo(this.AY.H9(Ad,12));this.DT.Afq(this.AY.CH(Ad,5));
this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.AP={I:this},0);C.DT._Init.call(this.DT={I:this},0);this.__proto__=C.ACJ;this.
H(Ou);this.AP.L(A.jb.Bc);this.DT.H(AY4);this.J(this.AP,0);this.J(this.DT,0);this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.DT._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit(
);this.DT._ReInit();},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.
AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::CalfListSmallItem"};C.YL={Q:null,Init:function(aArg){var
B;this.ABy(this);this.Au([B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj]);},AFm:
function(G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q&&!!(F=this.Q,
F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(A.Device.
Int32FilterCriterion.isPrototypeOf(B=Filter.DN(1,4))?B:null);}else{Filter=A._NewObject(
A.Device.Filter,0);FilterCriterion=null;}if(!!FilterCriterion)Filter.NE(FilterCriterion
);var Ajq=this.AkL();if(Ajq>0){FilterCriterion=A._NewObject(A.Device.Int32FilterCriterion
,0);FilterCriterion.Initialize(1,4,Ajq,false);Filter.CY(FilterCriterion);}if(!!this.
Q)(F=this.Q,F[2].call(F[0],Filter));this.AX.Afh(false);},BxJ:function(s){this.AFm(
s);},ABy:function(G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q&&!!(
F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(
A.Device.Int32FilterCriterion.isPrototypeOf(B=Filter.DN(1,4))?B:null);if(!!FilterCriterion
)Filter.NE(FilterCriterion);(F=this.Q,F[2].call(F[0],Filter));}},BH9:function(s){
this.ABy(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.
Adf],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Adf],E,0);if(!!E)A.pe([this,this.
Adf],this);},C7:function(G){var B;var F;if(!(F=this.Q,F[1].call(F[0]))){this.AX.
Axl(-1);return;}var Azv=(A.Device.Int32FilterCriterion.isPrototypeOf(B=(F=this.Q
,F[1].call(F[0])).DN(1,4))?B:null);if(!Azv){this.AX.Axl(0);this.AX.Afh(true);}else
this.AX.Axl(Azv.A4);},Adf:function(s){this.C7(s);},_Init:function(aArg){C.Akd._Init.
call(this,aArg);this.__proto__=C.YL;this.AX.Axl(0);this.AX.Dl=[this,this.BxJ];this.
Init(aArg);},_Mark:function(D){var B;C.Akd._Mark.call(this,D);if((B=this.Q)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::HeaderSearchAnimal"
};C.Arm={BirthType:null,EaseOfDelivery:null,Bx:null,Ei:null,Ab6:null,G9:null,Cq:
null,Ab4:null,ANC:false,Init:function(aArg){this.ANC=A._GetAutoObject(A.Device.Helper
).W.ArW();if(this.ANC)this.Afg(A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight
);else this.Afg(0);if(!A._GetAutoObject(A.Device.Helper).W.TransponderId){this.Bx.
Lz([this,this.Add]);this.Bx.KF(A.aaL(A.ach.AcA));this.Bx.AQ=[this,this.Add];}this.
Ei.AsF(!!A._GetAutoObject(A.Device.Helper).W.NaisId);A.zX([this,this.GK],this.Ei.
Q,0);A.zX([this,this.GK],this.Bx.Q,0);A.pe([this,this.GK],this);},AgE:function(G
){if(((this.Ei.As0===false)&&!!A._GetAutoObject(A.Device.Helper).W.NaisId)&&A._GetAutoObject(
A.Device.Helper).AR1(A._GetAutoObject(A.Device.Helper).W.NaisId)){A._GetAutoObject(
A.Device.Device).AV(21,true,A._GetAutoObject(A.Device.Converter).Ach(A._GetAutoObject(
A.Device.Helper).W.NaisId),0,null);return;}A._GetAutoObject(A.Device.Helper).W.Cj(
A._GetAutoObject(A.Device.Device).Am);if(this.KX>0){if(this.ANC){var Ad=A._GetAutoObject(
A.Device.Device).Bt.L9(0,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeightId);
if(Ad>=0){var B3=A._NewObject(A.Device.Rating,0);B3.EP(Ad,A._GetAutoObject(A.Device.
Device).Bt);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(A._GetAutoObject(A.Device.
Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}else A.ab5("%s%i"
,AY5,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeightId);}else if(A._GetAutoObject(
A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HO().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.KX);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);B3.Cj(
A._GetAutoObject(A.Device.Device).Bt);}}A._GetAutoObject(C.A7).FD();},Ey:function(
G){A._GetAutoObject(A.Device.Helper).W.EP(A._GetAutoObject(A.Device.Helper).W.CN
,A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(C.A7).FD();},AuW:function(
){this.N.CT(A.jV);this.N.C6(A.aaL(A.ach.Ant));this.N.Ce=[this,this.Azk];},Amr:function(
G){A._GetAutoObject(C.A7).Cc(32);},GK:function(G){var F;var Kn=(F=this.Ei.Q,F[1].
call(F[0]));var ABW=(F=this.Bx.Q,F[1].call(F[0]));var A5x=true;if(!!Kn&&(ABW===Kn
))A5x=false;A._GetAutoObject(A.Device.Helper).JI(this.Bx,A5x);this.Ei.Bns(!A5x);
},_Init:function(aArg){C.H5._Init.call(this,aArg);C.BirthType._Init.call(this.BirthType={
I:this},0);C.EaseOfDelivery._Init.call(this.EaseOfDelivery={I:this},0);C.Ar8._Init.
call(this.Bx={I:this},0);C.Rt._Init.call(this.Ei={I:this},0);C.AcM._Init.call(this.
Ab6={I:this},0);C.BW._Init.call(this.G9={I:this},0);C.Tc._Init.call(this.Cq={I:this
},0);C.BW._Init.call(this.Ab4={I:this},0);this.__proto__=C.Arm;var B;this.Bx.H(Aim
);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.Ac0));this.Bx.AkU(((A.aaR(A.acf.Ok)+A.aaR(
A.acf.Colon))+CK)+A.aaR(A.acf.Ald));this.Bx.AkV(A.aaR(A.acf.Afe));this.Ei.H(Aim);
this.Ei.Af(true);this.Ei.T(A.aaR(A.acf.UE));this.Ab6.H(AIi);this.Ab6.Af(true);this.
Ab6.T(A.aaR(A.acf.GS));this.G9.H(Aim);this.G9.Af(true);this.G9.T(A.aaR(A.acf.Ar9
));this.Cq.H(Aim);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.Aez));this.Cq.AGe(true);
this.Ab4.H(Aim);this.Ab4.Af(true);this.Ab4.T(A.aaR(A.acf.Ag7));this.Iz(this.Ay,-
1);this.J(this.Bx,-1);this.J(this.Ei,-1);this.J(this.Ab6,-1);this.J(this.G9,-1);
this.J(this.Cq,-1);this.J(this.Ab4,-1);this.BirthType.Md(A._GetAutoObject(A.Device.
Helper).W);this.EaseOfDelivery.Md(A._GetAutoObject(A.Device.Helper).W);this.Bx.Au([
B=A._GetAutoObject(A.Device.Helper).W,B.AnW,B.NA]);this.Ei.FU([this,this.D2,this.
Gv]);this.Ei.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnU,B.Ny]);this.Ab6.FU([
this,this.D2,this.Gv]);this.Ab6.Au([B=A._GetAutoObject(A.Device.Helper).W,B.Ash,
B.S6]);this.G9.Au([B=this.BirthType,B.Cb,B.Cd]);this.G9.CI(this.BirthType);this.
Cq.FU([this,this.D2,this.Gv]);this.Cq.Lz([B=this.Cq,B.F0]);this.Cq.KF(A.aaL(A.ach.
Edit));this.Cq.Act([B=A._GetAutoObject(A.Device.Helper).W,B.AwJ,B.Rm]);this.Ab4.
Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.Ab4.CI(this.EaseOfDelivery);this.Init(
aArg);},_Done:function(){this.__proto__=C.H5;this.BirthType._Done();this.EaseOfDelivery.
_Done();this.Bx._Done();this.Ei._Done();this.Ab6._Done();this.G9._Done();this.Cq.
_Done();this.Ab4._Done();C.H5._Done.call(this);},_ReInit:function(){C.H5._ReInit.
call(this);this.BirthType._ReInit();this.EaseOfDelivery._ReInit();this.Bx._ReInit(
);this.Ei._ReInit();this.Ab6._ReInit();this.G9._ReInit();this.Cq._ReInit();this.
Ab4._ReInit();this.Bx.T(A.aaR(A.acf.Ac0));this.Bx.AkU(((A.aaR(A.acf.Ok)+A.aaR(A.
acf.Colon))+CK)+A.aaR(A.acf.Ald));this.Bx.AkV(A.aaR(A.acf.Afe));this.Ei.T(A.aaR(
A.acf.UE));this.Ab6.T(A.aaR(A.acf.GS));this.G9.T(A.aaR(A.acf.Ar9));this.Cq.T(A.aaR(
A.acf.Aez));this.Ab4.T(A.aaR(A.acf.Ag7));},_Mark:function(D){var B;C.H5._Mark.call(
this,D);if((B=this.BirthType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EaseOfDelivery
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ei)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab6)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.G9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cq)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ab4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EditAnimalDataScreen"
};C.AcM={FQ:null,AX:null,A_:0,H3:function(G){C.Dv.H3.call(this,G);if(!this.A_)this.
F0(this);else this.Hf(this);},Aj:function(Ae){C.Dv.Aj.call(this,Ae);this.Hz.Y(false
);this.H$.Y(false);if(this.A_===1){this.Bb(this.AX);if(this.Hn){this.AX.FT(A.jb.
CM);this.Background.L(A.jb.CW);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CW);this.
Background.L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Hn)this.AX.FT(A.jb.CM);
else this.AX.FT(A.jb.CW);this.Bb(null);}},By:function(E){var F;var BR=this.AM;C.
Dv.By.call(this,E);if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM
));A.abo(this.Q,0);}A.abo([this,this.UF,this.Bcf],0);},DL:function(G){var F;if(!
this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.
E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.
Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Alc((F=
this.N,F[1].call(F[0])));}},F0:function(G){this.Ez(1);},Hf:function(G){this.Ez(0
);},Ez:function(ES){var F;if(!this.A_)this.FQ.AjY((F=this.N,F[1].call(F[0])));this.
A_=ES;if(this.A_<0)this.A_=0;else if(this.A_>1)this.A_=1;if(this.A_===1)this.AX.
Ta(7);this.DL(this);this.An();},_Init:function(aArg){C.Dv._Init.call(this,aArg);
C.ARV._Init.call(this.AX={I:this},0);this.__proto__=C.AcM;this.H(Tv);this.EZ(999999
);this.V.R(AtJ);this.V.L(A.jb.Bm);this.Hz.Y(false);this.H$.Y(false);this.AX.H(AY6
);this.AX.AT$(6);this.J(this.AX,0);this.AX.Au([this,this.UF,this.Bcf]);this.FQ=A.
_NewObject(C.AeO,0);},_Done:function(){this.__proto__=C.Dv;this.AX._Done();C.Dv.
_Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.AX._ReInit();
},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))
B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemID"
};C.WeightRecordingScope={WeightRecordingScopeToString:null,Dx:function(){return 4;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=4))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=4))return A.jV;return this.WeightRecordingScopeToString.
BU(aIndex);},D0:function(A8){return A8;},H_:function(){return 3;},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.WeightRecordingScopeToString._Init.call(
this.WeightRecordingScopeToString={I:this},0);this.__proto__=C.WeightRecordingScope;
},_Done:function(){this.__proto__=C.AC;this.WeightRecordingScopeToString._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.WeightRecordingScopeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.WeightRecordingScopeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightRecordingScope"
};C.Avj={Z:null,Q9:null,Od:null,Eh:null,P5:null,P2:null,P3:null,Ay:null,D5:null,
ReasonOfLeaving:null,AhX:null,Nk:0,Ana:false,ACN:true,APa:false,AsV:false,Init:function(
aArg){A.zX([this,this.A_D],[this,this.A96,this.AUc],0);this.AhO(A._GetAutoObject(
A.Device.Helper).W.Aie(2));this.ReasonOfLeaving.Au(this.ReasonOfLeaving.D0(A._GetAutoObject(
A.Device.Helper).W.ReasonOfLeaving));A.pe([this,this.A_D],this);},DG:function(G){
var B;var Fm=0;var X=this.AW;switch(this.Cs.CR){case 6:Fm=2;break;case 7:Fm=7;break;
case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.Q1(X,Fm,0x414);if(!!X)this.
Bb(X);if(!!X&&((X.U&0x400)===0x400))this.Z.HM(X,true,null,null);},Amt:function(G
){A._GetAutoObject(C.A7).FD();},Aqn:function(G){var F;if(A._GetAutoObject(A.Device.
Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(A.
Device.Device).Bt.HO().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.Nk);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).Dq());B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}if(this.Ana){A._GetAutoObject(A.Device.Helper).W.Afn(false
);if(!A._GetAutoObject(A.Device.Helper).W.AnimalType)A._GetAutoObject(A.Device.Helper
).A73(A._GetAutoObject(A.Device.Helper).Dq(),this.AsV);}A._GetAutoObject(A.Device.
Helper).W.AGd(this.ReasonOfLeaving.C9((F=this.Od.Q,F[1].call(F[0]))));if(this.ACN
)A._GetAutoObject(A.Device.Helper).W.NA(0);if(this.AsV)A._GetAutoObject(A.Device.
Helper).W.Axn(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);this.Baz();},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[
1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},AhO:function(E){
if(this.Nk===E)return;this.Nk=E;},AnR:function(){return this.Nk;},Bgu:function(G
){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!At)return;if((At.PopupState===
4)||(At.PopupState===3)){A._GetAutoObject(C.A7).FD();A._GetAutoObject(A.Device.Helper
).As5();}},A_D:function(G){switch(this.AsV){case false:this.Eh.T(A.aaR(A.acf.AWH
));break;case true:this.Eh.T(A.aaR(A.acf.Bsb));break;default:;}},AUc:function(E){
if(this.AsV===E)return;this.AsV=E;},A96:function(){return this.AsV;},Baz:function(
){A._GetAutoObject(A.Device.Device).AV(15,true,A._GetAutoObject(A.Device.Helper).
W.VisualId.toFixed(),2000,[this,this.Bgu]);},BnS:function(E){if(this.APa===E)return;
this.APa=E;},Bmd:function(){return this.APa;},Bni:function(E){if(this.ACN===E)return;
this.ACN=E;},Bl4:function(){return this.ACN;},Bnq:function(E){if(this.Ana===E)return;
this.Ana=E;},Bl$:function(){return this.Ana;},_Init:function(aArg){C.AB._Init.call(
this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Z4._Init.call(this.Q9={I:this
},0);C.Atd._Init.call(this.Od={I:this},0);C.Alh._Init.call(this.Eh={I:this},0);C.
Z4._Init.call(this.P5={I:this},0);C.Z4._Init.call(this.P2={I:this},0);C.Z4._Init.
call(this.P3={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.D5._Init.call(this.
D5={I:this},0);C.ReasonOfLeaving._Init.call(this.ReasonOfLeaving={I:this},0);A.Device.
AhX._Init.call(this.AhX={I:this},0);this.__proto__=C.Avj;var B;this.N.Y(true);this.
N.CT(A.aaR(A.acf.Unregister));this.Du(C.IV);this.Z.H(Fi);this.Z.J6(1);this.Q9.H(
AaC);this.Q9.Af(true);this.Q9.T(A.aaR(A.acf.Ana));this.Q9.Bh(true);this.Q9.ZQ(false
);this.Q9.Gh(-1);this.Q9.EZ(1);this.Od.H(Vi);this.Od.Af(true);this.Od.T(A.aaR(A.
acf.ReasonOfLeaving));this.Od.Bh(true);this.Od.ZQ(false);this.Eh.H(AlH);this.Eh.
Af(true);this.Eh.T(A.aaR(A.acf.AWH));this.Eh.Bh(false);this.Eh.Gh(1000);this.Eh.
EZ(999000);this.P5.H(Vi);this.P5.Af(true);this.P5.T(A.aaR(A.acf.A6a));this.P5.Bh(
true);this.P5.ZQ(false);this.P5.By(1);this.P5.Gh(-1);this.P5.EZ(1);this.P2.H(AaC
);this.P2.Af(true);this.P2.T(A.aaR(A.acf.A6b));this.P2.Bh(true);this.P2.ZQ(false
);this.P2.By(1);this.P2.Gh(-1);this.P2.EZ(1);this.P3.H(Vi);this.P3.Af(true);this.
P3.T(A.aaR(A.acf.A6O));this.P3.Bh(true);this.P3.ZQ(false);this.P3.By(1);this.P3.
Gh(-1);this.P3.EZ(1);this.Ay.H(AyM);this.D5.Au(0);this.J(this.Z,0);this.J(this.Q9
,0);this.J(this.Od,0);this.J(this.Eh,0);this.J(this.P5,0);this.J(this.P2,0);this.
J(this.P3,0);this.J(this.Ay,0);this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo
];this.Q9.Au([B=this.D5,B.Cb,B.Cd]);this.Q9.CI(this.D5);this.Q9.Afs([this,this.Bl$
,this.Bnq]);this.Od.FU([this,this.D2,this.Gv]);this.Od.Lz([B=this.Od,B.F0]);this.
Od.KF(A.aaL(A.ach.Edit));this.Od.Au([B=this.ReasonOfLeaving,B.Cb,B.Cd]);this.Od.
CI(this.ReasonOfLeaving);this.Od.An0(this.AhX);this.Eh.Au([this,this.AnR,this.AhO
]);this.P5.Au([B=this.D5,B.Cb,B.Cd]);this.P5.CI(this.D5);this.P5.Afs([this,this.
Bmd,this.BnS]);this.P2.Au([B=this.D5,B.Cb,B.Cd]);this.P2.CI(this.D5);this.P2.Afs([
this,this.A96,this.AUc]);this.P3.Au([B=this.D5,B.Cb,B.Cd]);this.P3.CI(this.D5);this.
P3.Afs([this,this.Bl4,this.Bni]);this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Z._Done();this.Q9._Done();this.Od._Done();this.Eh._Done();this.P5._Done(
);this.P2._Done();this.P3._Done();this.Ay._Done();this.D5._Done();this.ReasonOfLeaving.
_Done();this.AhX._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.Z._ReInit();this.Q9._ReInit();this.Od._ReInit();this.Eh._ReInit(
);this.P5._ReInit();this.P2._ReInit();this.P3._ReInit();this.Ay._ReInit();this.D5.
_ReInit();this.ReasonOfLeaving._ReInit();this.AhX._ReInit();this.N.CT(A.aaR(A.acf.
Unregister));this.Q9.T(A.aaR(A.acf.Ana));this.Od.T(A.aaR(A.acf.ReasonOfLeaving));
this.Eh.T(A.aaR(A.acf.AWH));this.P5.T(A.aaR(A.acf.A6a));this.P2.T(A.aaR(A.acf.A6b
));this.P3.T(A.aaR(A.acf.A6O));},_Mark:function(D){var B;C.AB._Mark.call(this,D);
if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q9)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Od)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.P5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P2)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.P3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.ReasonOfLeaving)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhX)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::AnimalActionUnregisterScreen"};C.
AVG={Aj8:null,PV:null,AvH:AY7,Bl:function(aSize){C.IA.Bl.call(this,aSize);this.V.
H([0,0,aSize[0],40]);this.BX.H([0,40,aSize[0],80]);this.Hz.H([0,this.BX.M[1],40,
this.BX.M[3]]);this.H$.H([aSize[0]-40,this.BX.M[1],aSize[0],this.BX.M[3]]);},Aj:
function(Ae){var F;C.IA.Aj.call(this,Ae);this.PV.L(this.V.AR);if(!!this.Aj8){if((
F=this.Aj8,F[1].call(F[0]))===-1)this.PV.R(this.AvH+AIO);else this.PV.R((this.AvH+
CK)+(F=this.Aj8,F[1].call(F[0])).toFixed());}else this.PV.R(this.AvH);},A4i:function(
G){this.An();},BnA:function(E){if(A.aaZ(this.Aj8,E))return;if(!!this.Aj8)A.z$([this
,this.A4i],this.Aj8,0);this.Aj8=E;if(!!E)A.zX([this,this.A4i],E,0);if(!!E)A.pe([
this,this.A4i],this);},A_7:function(E){if(this.AvH===E)return;this.AvH=E;this.An(
);},_Init:function(aArg){C.IA._Init.call(this,aArg);C.CG._Init.call(this.PV={I:this
},0);this.__proto__=C.AVG;this.H(AY8);this.V.H(AY9);this.V.A6(0x12);this.PV.H(AY_
);this.PV.A6(0x12);this.PV.L(A.jb.Bm);this.J(this.PV,0);this.PV.S(A.aaL(A.fl.Ag)
);this.PV.AZ(A.aaL(A.fl.Ak));this.PV.Co(null);},_Done:function(){this.__proto__=
C.IA;this.PV._Done();C.IA._Done.call(this);},_ReInit:function(){C.IA._ReInit.call(
this);this.PV._ReInit();this.PV.S(A.aaL(A.fl.Ag));this.PV.AZ(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.IA._Mark.call(this,D);if((B=this.Aj8)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);if((B=this.PV)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemValueExtra"
};C.AMV={Z:null,J1:null,SQ:null,Ay:null,Ara:2500,AN$:24,DG:function(G){var B;var
Fm=0;var X=this.AW;switch(this.Cs.CR){case 6:Fm=2;break;case 7:Fm=7;break;case 4:
Fm=4;break;case 5:Fm=5;break;default:;}X=this.Q1(X,Fm,0x414);if(!!X)this.Bb(X);if(
!!X&&((X.U&0x400)===0x400))this.Z.HM(X,true,null,null);},Amt:function(G){A._GetAutoObject(
C.A7).FD();},Aqn:function(G){},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1)
)[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},Bnl:function(
E){if(this.Ara===E)return;this.Ara=E;},Bl6:function(){return this.Ara;},Bnm:function(
E){if(this.AN$===E)return;this.AN$=E;},Bl7:function(){return this.AN$;},BlU:function(
G){var F,Cv;this.J1.BX.L(this.J1.V.AR);if(!!this.J1.Q)this.J1.BX.R((((String.fromCharCode(((
F=this.J1.Q,F[1].call(F[0]))+10000).toFixed().charCodeAt(1)||0)+AfY)+String.fromCharCode(((
Cv=this.J1.Q,Cv[1].call(Cv[0]))+10000).toFixed().charCodeAt(2)||0))+CK)+this.J1.
AHG);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);C.IA._Init.call(this.J1={I:this},0);C.IA._Init.call(this.SQ={I:this
},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.AMV;this.N.Y(true);this.
Du(C.IV);this.Z.H(Fi);this.Z.J6(1);this.J1.H(AlH);this.J1.Af(true);this.J1.T(A.aaR(
A.acf.Ara));this.J1.Bh(false);this.J1.Gh(0);this.J1.EZ(5000);this.J1.I2(A.aaR(A.
acf.Agu));this.J1.Jm(A.aaR(A.acf.Agu));this.J1.AT3(100);this.SQ.H(Vi);this.SQ.Af(
true);this.SQ.T(A.aaR(A.acf.A$_));this.SQ.Bh(true);this.SQ.By(24);this.SQ.Gh(10);
this.SQ.EZ(33);this.SQ.I2(AY$);this.Ay.H(AyM);this.J(this.Z,0);this.J(this.J1,0);
this.J(this.SQ,0);this.J(this.Ay,0);this.N.C5(A.aaL(A.ach.YQ));this.Z.Eq=[this,this.
Fo];this.J1.Au([this,this.Bl6,this.Bnl]);this.J1.A$F([this,this.BlU]);this.SQ.Au([
this,this.Bl7,this.Bnm]);},_Done:function(){this.__proto__=C.AB;this.Z._Done();this.
J1._Done();this.SQ._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(
){C.AB._ReInit.call(this);this.Z._ReInit();this.J1._ReInit();this.SQ._ReInit();this.
Ay._ReInit();this.J1.T(A.aaR(A.acf.Ara));this.J1.I2(A.aaR(A.acf.Agu));this.J1.Jm(
A.aaR(A.acf.Agu));this.SQ.T(A.aaR(A.acf.A$_));},_Mark:function(D){var B;C.AB._Mark.
call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.J1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.SQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalActionNewbornCareScreen"
};C.Ar$={EaseOfDelivery:null,BirthType:null,Bx:null,Ds:null,Dk:null,Cq:null,Eh:null
,G9:null,Ls:null,Nk:0,L$:false,Init:function(aArg){A.zX([this,this.GK],this.Bx.Q
,0);A.zX([this,this.GK],this.Ds.Q,0);A.zX([this,this.AA9],this.Dc.Q,0);A.zX([this
,this.Bf4],this.Cq.Dn,0);A.zX([this,this.BfY],this.Da.Q,0);A.zX([this,this.AuF],
this.Bx.Q,0);A.zX([this,this.AuF],this.Ds.Q,0);A.pe([this,this.AA9],this);A.pe([
this,this.GK],this);A.pe([this,this.Bf4],this);A.pe([this,this.BfY],this);A.pe([
this,this.AuF],this);},Ey:function(G){A._GetAutoObject(A.Device.Helper).W.E9();A.
_GetAutoObject(C.A7).FD();},AgE:function(G){var F;A._GetAutoObject(A.Device.Helper
).W.EF((F=this.B1.Q,F[1].call(F[0])));if(!!A._GetAutoObject(A.Device.Helper).Ah2
){var Amd=A._GetAutoObject(A.Device.Helper).Ah2.APy();A._GetAutoObject(A.Device.
Helper).W.Acq(Amd);A._GetAutoObject(A.Device.Helper).W.An5(Amd);}var AlV=A._GetAutoObject(
A.Device.Helper).A2B(A._GetAutoObject(A.Device.Helper).W,(F=this.Dk.H6.Hw,F[1].call(
F[0])),A._GetAutoObject(A.Device.Device).Am);if(!AlV){this.Ajm();A.pe([this,this.
Bx8],this);}else A._GetAutoObject(A.Device.Helper).AK1(A._GetAutoObject(A.Device.
Helper).W,AlV,(F=this.Dk.H6.Hw,F[1].call(F[0])),0,[this,this.Aqi]);},AuW:function(
){this.N.CT(A.jV);this.N.C6(A.aaL(A.ach.AEn));this.N.Ce=[this,this.Azk];},Amr:function(
G){A._GetAutoObject(C.A7).Cc(49);},Ajm:function(){var B;var F;A._GetAutoObject(A.
Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var Mm=A._GetAutoObject(
A.Device.Device).Am.L9(0,A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(
A.Device.Device).Tb(Mm);var BeW=false;if(A._GetAutoObject(A.Device.Helper).Anv()
){if(A._GetAutoObject(A.Device.Device).Bt.Lr()){BeW=true;A._GetAutoObject(A.Device.
Device).AV(50,true,A._GetAutoObject(A.Device.Device).Bt.HO().toFixed(),0,null);}
else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.Id);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(A._GetAutoObject(
A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}if(
A._GetAutoObject(A.Device.Helper).A8s()&&(BeW===false)){if(A._GetAutoObject(A.Device.
Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(A.
Device.Device).Bt.HO().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.Nk);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}var I8=null;switch((F=this.
Dk.H6.Hw,F[1].call(F[0]))){case 3:I8=[B=A._GetAutoObject(A.Device.Device),B.AwM,
B.Azc];break;case 2:I8=[B=A._GetAutoObject(A.Device.Device),B.AwN,B.Azd];break;case
4:case 5:I8=[B=A._GetAutoObject(A.Device.Device),B.AnT,B.Apa];break;default:;}if(
!!I8)switch((F=this.Dk.Kw.Wb,F[1].call(F[0]))){case 1:I8[2].call(I8[0],A._GetAutoObject(
A.Device.Helper).W.VisualId-1);break;case 0:I8[2].call(I8[0],A._GetAutoObject(A.
Device.Helper).W.VisualId+1);break;default:;}A._GetAutoObject(A.Device.Helper).Ba5(
A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,this.Gender.Animal.Gender
,(F=this.Ds.Q,F[1].call(F[0])),this.Ds.Aj_(),this.Ds.Aka());},AqG:function(G){A.
_GetAutoObject(C.A7).FD();},Bx8:function(s){this.AqG(s);},AhO:function(E){if(this.
Nk===E)return;this.Nk=E;A.abo([this,this.AnR,this.AhO],0);},GK:function(G){if(A.
_GetAutoObject(A.Device.Helper).Anv())this.Da.Y(true);else this.Da.Y(false);if(A.
_GetAutoObject(A.Device.Helper).A8s())this.Eh.Y(true);else this.Eh.Y(false);if(this.
L$){this.Ds.Y(false);this.Bx.T(A.aaR(A.acf.ADe));this.Bx.AFE(A.aaL(A.ach.AcA));}
else{this.Ds.Y(true);this.Bx.T(A.aaR(A.acf.Ac0));this.Bx.AFE(null);}},AA9:function(
G){A._GetAutoObject(A.Device.Helper).AWq(A._GetAutoObject(A.Device.Helper).W,A._GetAutoObject(
A.Device.Device).EartagNrAssignmentMode,this.L$);},Bf4:function(G){A.pe([this,this.
BhY],this);},BfY:function(G){A.pe([this,this.BhY],this);},BhY:function(G){var F,
Cv,Tw;switch(A._GetAutoObject(A.Device.Device).WeightRecordingScope){case 0:this.
Eh.AhR(A._GetAutoObject(A.Device.Helper).Aie(A._GetAutoObject(A.Device.Helper).AbP((
F=this.B1.Q,F[1].call(F[0]))),(Cv=this.Cq.Dn,Cv[1].call(Cv[0])),2,(Tw=this.B1.Q,
Tw[1].call(Tw[0]))));break;case 2:this.Eh.AhR(A._GetAutoObject(A.Device.Helper).
Aie(this.KX,(F=this.Cq.Dn,F[1].call(F[0])),2,(Cv=this.B1.Q,Cv[1].call(Cv[0]))));
break;default:;}},Aqi:function(G){var F;var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!At)return;switch(At.Id){case 22:case 21:switch((F=this.Dk.H6.Hw,F[
1].call(F[0]))){case 3:case 2:case 5:case 4:this.JT(this.Dk);break;case 0:this.JT(
this.Ds);break;case 1:this.JT(this.Bx);break;default:throw new Error(AyU+(F=this.
Dk.H6.Hw,F[1].call(F[0])).toFixed());}break;case 43:{this.JT(this.Dk);this.JT(this.
Ds);}break;case 25:case 42:{this.JT(this.Dk);this.JT(this.Bx);}break;case 41:break;
default:A.ab5("%s%e",AtH,At.Id);}},Aqj:function(G){var F;C.H5.Aqj.call(this,G);var
Apw=0;switch((F=this.B1.Q,F[1].call(F[0]))){case 0:case 2:Apw=A._GetAutoObject(A.
Device.Device).Aea;break;case 1:Apw=730;break;default:A.ab5("%s%e",AlF,(F=this.B1.
Q,F[1].call(F[0])));}(F=this.Cq.Dn,F[2].call(F[0],A._GetAutoObject(A.Device.Helper
).Dq()-A._GetAutoObject(A.Device.Helper).Am_(Apw)));(F=this.Da.Q,F[2].call(F[0],
this.Da.Aon));this.Eh.AhR(A._GetAutoObject(A.Device.Helper).W.Aie(1));},Afm:function(
E){if(this.L$===E)return;this.L$=E;A.abo([this,this.AwP,this.Afm],0);},AuF:function(
G){var F,Cv,Tw;this.Afm(((F=this.Bx.Q,F[1].call(F[0]))===(Cv=this.Ds.Q,Cv[1].call(
Cv[0])))&&!!(Tw=this.Bx.Q,Tw[1].call(Tw[0])));A.pe([this,this.GK],this);},AnR:function(
){return this.Nk;},AwP:function(){return this.L$;},_Init:function(aArg){C.H5._Init.
call(this,aArg);C.EaseOfDelivery._Init.call(this.EaseOfDelivery={I:this},0);C.BirthType.
_Init.call(this.BirthType={I:this},0);C.Ar8._Init.call(this.Bx={I:this},0);C.Rt.
_Init.call(this.Ds={I:this},0);C.AHd._Init.call(this.Dk={I:this},0);C.Tc._Init.call(
this.Cq={I:this},0);C.Alh._Init.call(this.Eh={I:this},0);C.BW._Init.call(this.G9={
I:this},0);C.BW._Init.call(this.Ls={I:this},0);this.__proto__=C.Ar$;var B;this.Du(
C.ADR);this.CJ.H(Adb);this.Bx.H(AoY);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.Ac0)
);this.Bx.AkU(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ald));this.Bx.
AkV(A.aaR(A.acf.Afe));this.Ds.H(AoY);this.Ds.Af(true);this.Ds.T(A.aaR(A.acf.UE));
this.Ds.AsF(false);this.Dk.H(AZa);this.Dk.Af(true);this.Dk.T(A.aaR(A.acf.GS));this.
Dk.By(0);this.Cq.H(Adb);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.Aez));this.Cq.AGe(
true);this.Eh.H(Adb);this.Eh.Af(true);this.Eh.T(A.aaR(A.acf.Nk));this.Eh.Gh(1000
);this.Eh.EZ(999000);this.G9.H(Adb);this.G9.Af(true);this.G9.T(A.aaR(A.acf.Ar9));
this.Ls.H(Adb);this.Ls.Af(true);this.Ls.T(A.aaR(A.acf.Ag7));this.J(this.Bx,-2);this.
J(this.Ds,-2);this.J(this.Dk,-2);this.J(this.Cq,-2);this.J(this.Eh,-2);this.Iz(this.
Ay,-1);this.J(this.G9,-1);this.J(this.Ls,-1);this.EaseOfDelivery.Md(A._GetAutoObject(
A.Device.Helper).W);this.BirthType.Md(A._GetAutoObject(A.Device.Helper).W);this.
Bx.AQ=[this,this.Add];this.Bx.Lz([this,this.Add]);this.Bx.KF(A.aaL(A.ach.AcA));this.
Bx.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnW,B.NA]);this.Bx.O6([B=A._GetAutoObject(
A.Device.Device),B.UG,B.Vl]);this.Bx.Qd([B=A._GetAutoObject(A.Device.Device),B.UH
,B.Vm]);this.Bx.UJ([B=A._GetAutoObject(A.Device.Device),B.AnQ,B.Ao$]);this.Bx.Afm([
this,this.AwP,this.Afm]);this.Ds.FU([this,this.D2,this.Gv]);this.Ds.Lz([this,this.
Add]);this.Ds.KF(A.aaL(A.ach.AcA));this.Ds.UL([B=this.Gender.Animal,B.WW,B.J7]);
this.Ds.O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl]);this.Ds.Qd([B=A._GetAutoObject(
A.Device.Device),B.UH,B.Vm]);this.Ds.UJ([B=A._GetAutoObject(A.Device.Device),B.AnQ
,B.Ao$]);this.Ds.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnU,B.Ny]);this.Ds.
AnX([B=this.AnimalType.Animal,B.Qc,B.EF]);this.Dk.FU([this,this.D2,this.Gv]);this.
Dk.Lz([B=this.Dk,B.F0]);this.Dk.KF(A.aaL(A.ach.Edit));this.Dk.Au([B=A._GetAutoObject(
A.Device.Helper).W,B.Ash,B.S6]);this.Dk.A_G(A._GetAutoObject(A.Device.Helper).W);
this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Lz([B=this.Cq,B.F0]);this.Cq.KF(A.aaL(
A.ach.Edit));this.Cq.Act([B=A._GetAutoObject(A.Device.Helper).W,B.AwJ,B.Rm]);this.
Eh.Au([this,this.AnR,this.AhO]);this.G9.Au([B=this.BirthType,B.Cb,B.Cd]);this.G9.
CI(this.BirthType);this.Ls.Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.Ls.CI(this.
EaseOfDelivery);this.Init(aArg);},_Done:function(){this.__proto__=C.H5;this.EaseOfDelivery.
_Done();this.BirthType._Done();this.Bx._Done();this.Ds._Done();this.Dk._Done();this.
Cq._Done();this.Eh._Done();this.G9._Done();this.Ls._Done();C.H5._Done.call(this);
},_ReInit:function(){C.H5._ReInit.call(this);this.EaseOfDelivery._ReInit();this.
BirthType._ReInit();this.Bx._ReInit();this.Ds._ReInit();this.Dk._ReInit();this.Cq.
_ReInit();this.Eh._ReInit();this.G9._ReInit();this.Ls._ReInit();this.Bx.T(A.aaR(
A.acf.Ac0));this.Bx.AkU(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ald
));this.Bx.AkV(A.aaR(A.acf.Afe));this.Ds.T(A.aaR(A.acf.UE));this.Dk.T(A.aaR(A.acf.
GS));this.Cq.T(A.aaR(A.acf.Aez));this.Eh.T(A.aaR(A.acf.Nk));this.G9.T(A.aaR(A.acf.
Ar9));this.Ls.T(A.aaR(A.acf.Ag7));},_Mark:function(D){var B;C.H5._Mark.call(this
,D);if((B=this.EaseOfDelivery)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BirthType
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ds)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dk)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Cq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.G9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ls)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalTransponderDataScreen"
};C.AHP={Ic:null,Ah7:null,Ahg:null,Ah8:null,Ahh:null,AnimalType:null,Background:
null,Oe:null,RC:null,V:null,Ue:null,YT:null,Ab1:null,Qb:null,DM:A.jV,AHf:true,CS:
function(){this.An();},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Aoz();this.
Ayv();},Aoz:function(){var F,Cv;var LU=0;var AmI=0;var Al8=0;var Ij=0;if((((!!this.
Ah7&&!!this.Ah8)&&!!this.Ahg)&&!!this.Ahh)&&!!this.AnimalType){AmI=(F=this.Ah7,F[
1].call(F[0]));Al8=(F=this.Ahg,F[1].call(F[0]));LU=A._GetAutoObject(A.Device.Helper
).Mo((F=this.Ah8,F[1].call(F[0])),(Cv=this.Ahh,Cv[1].call(Cv[0])));Ij=(F=this.AnimalType
,F[1].call(F[0]));}var Lh=A.jb.Text;var AzD=A.jb.CW;if(!!LU){var AMd=A._GetAutoObject(
A.acj.DV).Al2(LU,AmI,Al8);AzD=A._GetAutoObject(A.acj.DV).AAj(AMd,Ij);Lh=A._GetAutoObject(
A.acj.DV).AAl(AMd,Ij);}this.Background.L(AzD);this.Ue.L(Lh);this.RC.L(Lh);this.Oe.
L(Lh);this.Ab1.L(Lh);if(Lh===A.jb.Bm)this.YT.L(Lh);else this.YT.L(A.jb.CM);this.
V.L(Lh);this.Qb.L(Lh);},Ayv:function(){var F,Cv;var LU=0;var AmI=0;var Al8=0;if(((
!!this.Ah7&&!!this.Ah8)&&!!this.Ahg)&&!!this.Ahh){AmI=(F=this.Ah7,F[1].call(F[0]
));Al8=(F=this.Ahg,F[1].call(F[0]));LU=A._GetAutoObject(A.Device.Helper).Mo((F=this.
Ah8,F[1].call(F[0])),(Cv=this.Ahh,Cv[1].call(Cv[0])));}if(!!LU){var AMd=A._GetAutoObject(
A.acj.DV).Al2(LU,AmI,Al8);this.RC.R(A._GetAutoObject(A.Device.Converter).Tr(AMd,
2,true));this.Oe.Y(true);this.RC.Y(true);this.Qb.Y(false);}else{this.Oe.Y(false);
this.RC.Y(false);this.Qb.Y(true);}this.Ue.R(this.BAM(Al8-AmI,LU));this.Ab1.Y(this.
AHf);this.YT.Y(this.AHf);this.Oe.R(A._GetAutoObject(A.acj.DV).AaS());},BAM:function(
A2g,Ais){var B;if(Ais<0){A.ab5("%s",AZb);return A.jV;}var IE=(AZc+A._GetAutoObject(
A.acj.DV).Agr())+CK;var F_=A._GetAutoObject(A.Device.Converter).Alv(A2g);if(!A2g
)F_=A.abU(F_,AZd,0);else if(A2g>0)F_=A.abU(F_,AIP,0);IE=this.Bhb(IE,AZe,F_);if(Ais===
1)IE=IE+A.aaR(A.acf.BkM);else{IE=IE+A.aaR(A.acf.BkN);IE=this.Bhb(IE,AZf,Ais.toFixed(
));}return IE;},Bhb:function(aString,Bdm,By8){if(aString===A.jV){A.ab5("%s",AZg);
return A.jV;}var A33=aString.indexOf(Bdm,0);if(A33>=0){aString=A.ab1(aString,A33
,Bdm.length);aString=A.abU(aString,By8,A33);}return aString;},AUs:function(E){if(
A.aaZ(this.Ah7,E))return;if(!!this.Ah7)A.z$([this,this.C7],this.Ah7,0);this.Ah7=
E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},Bnx:function(
E){if(A.aaZ(this.Ahg,E))return;if(!!this.Ahg)A.z$([this,this.C7],this.Ahg,0);this.
Ahg=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},AUt:function(
E){if(A.aaZ(this.Ah8,E))return;if(!!this.Ah8)A.z$([this,this.C7],this.Ah8,0);this.
Ah8=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},Bny:function(
E){if(A.aaZ(this.Ahh,E))return;if(!!this.Ahh)A.z$([this,this.C7],this.Ahh,0);this.
Ahh=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},C7:function(
G){this.An();},T:function(E){if(this.DM===E)return;this.DM=E;this.V.R(E);},A$E:function(
E){if(this.AHf===E)return;this.AHf=E;this.An();},EF:function(E){if(A.aaZ(this.AnimalType
,E))return;if(!!this.AnimalType)A.z$([this,this.C7],this.AnimalType,0);this.AnimalType=
E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this
},0);C.CG._Init.call(this.Oe={I:this},0);A.acg.Text._Init.call(this.RC={I:this},
0);C.CG._Init.call(this.V={I:this},0);C.CG._Init.call(this.Ue={I:this},0);A.acg.
Ap._Init.call(this.YT={I:this},0);A.acg.Ap._Init.call(this.Ab1={I:this},0);C.CG.
_Init.call(this.Qb={I:this},0);this.__proto__=C.AHP;this.H(Af3);this.Background.
A1(0x3F);this.Background.H(Af3);this.Oe.H(AZh);this.Oe.R(A._GetAutoObject(A.acj.
DV).AaS());this.Oe.A6(0x9);this.Oe.L(A.jb.Text);this.RC.H(AZi);this.RC.A6(0x14);
this.RC.R(A.aaR(A.acu.AkH));this.RC.L(A.jb.Text);this.V.A1(0x1D);this.V.H(AZj);this.
V.R(A.aaR(A.acf.Au$));this.V.A6(0x12);this.V.L(A.jb.Text);this.Ue.H(AaB);this.YT.
A1(0x14);this.YT.H(AIQ);this.YT.Cx(1);this.Ab1.A1(0x14);this.Ab1.H(AIQ);this.Ab1.
Cx(0);this.Qb.H(AZk);this.Qb.R(A.aaR(A.acf.A5S));this.J(this.Background,0);this.
J(this.Oe,0);this.J(this.RC,0);this.J(this.V,0);this.J(this.Ue,0);this.J(this.YT
,0);this.J(this.Ab1,0);this.J(this.Qb,0);this.Oe.S(A.aaL(A.fl.EN));this.Oe.AZ(A.
aaL(A.fl.Ag));this.Oe.Co(A.aaL(A.fl.HN));this.RC.S(A.aaL(A.fl.AeN));this.V.S(A.aaL(
A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.fl.Bi));this.Ue.S(A.aaL(A.
fl.Ag));this.Ue.AZ(A.aaL(A.fl.Ak));this.Ue.Co(A.aaL(A.fl.Bi));this.YT.Ax(A.aaL(A.
ach.ACm));this.Ab1.Ax(A.aaL(A.ach.ACm));this.Ic=A._NewObject(A.Device.Rating,0);
this.Qb.S(A.aaL(A.fl.Ag));this.Qb.AZ(A.aaL(A.fl.Ak));this.Qb.Co(A.aaL(A.fl.Bi));
},_Done:function(){this.__proto__=A.Core.P;this.Background._Done();this.Oe._Done(
);this.RC._Done();this.V._Done();this.Ue._Done();this.YT._Done();this.Ab1._Done(
);this.Qb._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Background._ReInit();this.Oe._ReInit();this.RC._ReInit();this.V.
_ReInit();this.Ue._ReInit();this.YT._ReInit();this.Ab1._ReInit();this.Qb._ReInit(
);this.RC.R(A.aaR(A.acu.AkH));this.V.R(A.aaR(A.acf.Au$));this.Qb.R(A.aaR(A.acf.A5S
));this.Oe.S(A.aaL(A.fl.EN));this.Oe.AZ(A.aaL(A.fl.Ag));this.Oe.Co(A.aaL(A.fl.HN
));this.RC.S(A.aaL(A.fl.AeN));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));
this.V.Co(A.aaL(A.fl.Bi));this.Ue.S(A.aaL(A.fl.Ag));this.Ue.AZ(A.aaL(A.fl.Ak));this.
Ue.Co(A.aaL(A.fl.Bi));this.Qb.S(A.aaL(A.fl.Ag));this.Qb.AZ(A.aaL(A.fl.Ak));this.
Qb.Co(A.aaL(A.fl.Bi));this.CS();},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Ic)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ah7)&&((B=B[0]).
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahg)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ah8)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahh)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AnimalType)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Oe)._cycle!=D)B._Mark(B._cycle=D);if((B=this.RC)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ue)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.YT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Qb)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::WeightGainItem"};C.AWI={Animal:null,Rating:null,Cs:null,AD:null,A0:
0,Ho:function(G){var B;if(!this.Animal||!this.Rating)return;var Gk=this.AD.G8;var
CB=(C.AHP.isPrototypeOf(B=this.AD.Ck)?B:null);if(!CB)return;CB.EF([B=this.Animal
,B.Qc,B.EF]);CB.Bnx([B=A._GetAutoObject(A.Device.Device),B.AFk,B.AJB]);CB.Bny([B=
this.Rating,B.A_k,B.OnSetTimestamp]);switch(Gk%this.A0){case 1:{CB.AUs([B=this.Animal
,B.A9W,B.AFW]);CB.AUt([B=this.Animal,B.A_l,B.AGo]);CB.T(A.aaR(A.acf.Au$));}break;
default:if(this.Animal.ArW()){CB.AUs([B=this.Animal,B.ATj,B.Axi]);CB.AUt([B=this.
Animal,B.ATB,B.AxK]);CB.T(A.aaR(A.acf.AMB));}else{CB.AUs([B=this.Animal,B.ATj,B.
Axi]);CB.AUt([B=this.Animal,B.ATB,B.AxK]);CB.T(A.aaR(A.acf.Bie));}}if(this.A0>1)
CB.A$E(true);else CB.A$E(false);CB.H(A.abK(CB.M,[(B=this.AD.M)[2]-B[0],this.AD.GT
]));},DG:function(G){if(this.A0>0)switch(this.Cs.CR){case 6:this.CF(this);break;
case 7:this.Ce(this);break;default:this.Cs.MG=true;}},Md:function(E){if(this.Animal===
E)return;this.Animal=E;if(!this.Animal)this.JH(0);else if(this.Animal.TimestampLastWeighing===
this.Animal.TimestampFirstWeighing)this.JH(1);else{this.JH(2);this.AD.GX(1);this.
AD.HM(this.AD.Gw,true,null,null);}if(this.A0>0)this.AD.Ab3(0,this.A0-1);},Ak0:function(
E){if(this.Rating===E)return;this.Rating=E;if(this.A0>0)this.AD.Ab3(0,this.A0-1);
},CF:function(G){if(this.AD.Gw>0)this.AD.GX(this.AD.Gw-1);else this.AD.GX(this.A0-
1);this.AD.HM(this.AD.Gw,true,null,null);},Ce:function(G){if(this.AD.Gw<(this.A0-
1))this.AD.GX(this.AD.Gw+1);else this.AD.GX(0);this.AD.HM(this.AD.Gw,true,null,null
);},JH:function(E){if(this.A0===E)return;this.A0=E;this.AD.JH(this.A0);A.abo([this
,this.Ase,this.JH],0);},Ase:function(){return this.A0;},_Init:function(aArg){A.Core.
P._Init.call(this,aArg);A.Core.BH._Init.call(this.Cs={I:this},0);A.Core.CO._Init.
call(this.AD={I:this},0);this.__proto__=C.AWI;this.H(Af3);this.Cs.Filter=147;this.
AD.A1(0x3F);this.AD.H(Af3);this.AD.Oh(C.AHP);this.AD.Afp(160);this.AD.GX(0);this.
AD.JH(2);this.J(this.AD,0);this.Cs.BI=[this,this.DG];this.Cs.D3=[this,this.DG];this.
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
A.jb.CW;G1=A.jb.Text;}if(!Hg){this.Background.L(A.jb.CW);this.V.L(A.jb.CM);}else
if(GH){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(Fz){this.Background.
L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.LX=Hg;
this.KU=Fz;this.QO=GH;},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=
C.Ej;this.H(KN);this.V.H(BC);this.ZQ(true);this.Init(aArg);},_className:"Application::MenuItemDoubleRow"
};C.Afa={KY:null,GN:A.jV,Bl:function(aSize){C.Ej.Bl.call(this,aSize);this.KY.H([
0,aSize[1]-40,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);this.KY.
L(this.V.AR);},Init:function(aArg){},Acp:function(E){if(this.GN===E)return;this.
GN=E;this.KY.R(E);},_Init:function(aArg){C.Ej._Init.call(this,aArg);C.CG._Init.call(
this.KY={I:this},0);this.__proto__=C.Afa;this.H(KN);this.Background.H(KN);this.V.
H(Ac_);this.V.R(LM);this.KY.H(HC);this.KY.R(AZl);this.J(this.KY,0);this.V.S(A.aaL(
A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(null);this.KY.S(A.aaL(A.fl.Ag));this.
KY.AZ(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.
KY._Done();C.Ej._Done.call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.
KY._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.KY.S(A.aaL(
A.fl.Ag));this.KY.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ej._Mark.call(this
,D);if((B=this.KY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemDoubleCaption"
};C.Ar8={ACR:null,Q:null,A3:null,AF:null,Ir:null,L$:null,Ap:null,ER:null,AOP:A.jV
,AOQ:A.jV,Bl:function(aSize){C.Afa.Bl.call(this,aSize);if(!this.ACR)this.KY.H([].
concat(0,this.KY.M.slice(1,4)));else this.KY.H([].concat(this.Ap.M[2],this.KY.M.
slice(1,4)));},Aj:function(Ae){var F,Cv,Tw;C.Afa.Aj.call(this,Ae);var BdQ=false;
if(!!this.Q){if(!(F=this.Q,F[1].call(F[0]))){if(this.ApU)this.Acp(this.AOP);else
this.Acp(this.AOQ);}else{this.Acp(A._GetAutoObject(A.Device.Converter).Ayt((F=this.
Q,F[1].call(F[0]))));if((((!!this.Ir&&!!this.A3)&&!!this.AF)&&!!this.L$)&&(((F=this.
Ir,F[1].call(F[0]))===1)||(!(Cv=this.Ir,Cv[1].call(Cv[0]))&&(Tw=this.L$,Tw[1].call(
Tw[0])))))BdQ=true;}}this.ER.Y(BdQ);this.Ap.L(this.V.AR);A.pe([this,this.Agz],this
);},C7:function(G){this.An();},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)
A.pe([this,this.C7],this);},AFE:function(E){if(this.ACR===E)return;this.ACR=E;this.
Ap.Ax(E);this.BkT();},O6:function(E){if(A.aaZ(this.A3,E))return;if(!!this.A3)A.z$([
this,this.Aa3],this.A3,0);this.A3=E;if(!!E)A.zX([this,this.Aa3],E,0);if(!!E)A.pe([
this,this.Aa3],this);},Qd:function(E){if(A.aaZ(this.AF,E))return;if(!!this.AF)A.
z$([this,this.Aa5],this.AF,0);this.AF=E;if(!!E)A.zX([this,this.Aa5],E,0);if(!!E)
A.pe([this,this.Aa5],this);},Aa5:function(G){this.An();},Aa3:function(G){this.An(
);},UJ:function(E){if(A.aaZ(this.Ir,E))return;if(!!this.Ir)A.z$([this,this.Ams],
this.Ir,0);this.Ir=E;if(!!E)A.zX([this,this.Ams],E,0);if(!!E)A.pe([this,this.Ams
],this);},Ams:function(G){this.An();},Agz:function(G){var F,Cv;if((!this.Ir||!this.
A3)||!this.AF)return;var A3J=this.KY.AfB([(this.KY.String.length-(F=this.AF,F[1].
call(F[0])))-(Cv=this.A3,Cv[1].call(Cv[0])),0]);var A44=this.KY.AfB([this.KY.String.
length-(F=this.AF,F[1].call(F[0])),0]);var ABP=this.KY.De(0x0);this.ER.H([A3J[0]-
1,ABP[1],A44[0]+1,ABP[3]]);},AkU:function(E){if(this.AOP===E)return;this.AOP=E;this.
An();},AkV:function(E){if(this.AOQ===E)return;this.AOQ=E;this.An();},Afm:function(
E){if(A.aaZ(this.L$,E))return;if(!!this.L$)A.z$([this,this.A4p],this.L$,0);this.
L$=E;if(!!E)A.zX([this,this.A4p],E,0);if(!!E)A.pe([this,this.A4p],this);},A4p:function(
G){this.An();},_Init:function(aArg){C.Afa._Init.call(this,aArg);A.acg.Ap._Init.call(
this.Ap={I:this},0);A.acg.BY._Init.call(this.ER={I:this},0);this.__proto__=C.Ar8;
this.Ap.H(Aig);this.ER.H(AZm);this.ER.NC(2);this.ER.L(A.jb.E5);this.J(this.Ap,0);
this.J(this.ER,0);this.KY.Rn([this,this.Agz]);},_Done:function(){this.__proto__=
C.Afa;this.Ap._Done();this.ER._Done();C.Afa._Done.call(this);},_ReInit:function(
){C.Afa._ReInit.call(this);this.Ap._ReInit();this.ER._ReInit();},_Mark:function(
D){var B;C.Afa._Mark.call(this,D);if((B=this.ACR)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ir)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
L$)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.ER)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemTransponderId"
};C.SetTransponderScreen={Ip:0,Aa1:4,Be0:false,Be8:true,Be7:false,BdX:true,BeZ:false
,Amw:function(G){C.Rs.Amw.call(this,G);if(A._GetAutoObject(A.Device.Helper).BeY(
)){this.Ip=A._GetAutoObject(A.Device.Helper).W8.Id;var AiW=A._GetAutoObject(A.Device.
Helper).AR4(this.Ip);if(AiW)A._GetAutoObject(A.Device.Device).AV(107,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),0,[this,this.A4u]);else{this.Aa1=A._GetAutoObject(
A.Device.Helper).AR5(this.Ip);var Bfs=false;if((this.Aa1===3)||(this.Aa1===2))Bfs=
A._GetAutoObject(A.Device.Helper).A8t(this.Ip,A._GetAutoObject(A.Device.Helper).
W);if(Bfs)A._GetAutoObject(A.Device.Device).AV(21,true,A._GetAutoObject(A.Device.
Converter).Ayt(this.Ip),0,null);else switch(this.Aa1){case 2:{var BG=A._GetAutoObject(
A.Device.Converter).Aov(this.Ip);A._GetAutoObject(A.Device.Device).AV(46,true,BG.
toFixed(),0,[this,this.A4u]);}break;case 3:case 1:case 0:case 4:this.A5i();break;
default:throw new Error(AIR+this.Aa1.toFixed());}}}},Ey:function(G){A._GetAutoObject(
C.A7).FD();},AJC:function(s){this.Ey(s);},A5i:function(){if((this.Aa1===3)||(this.
Aa1===2)){if((this.BdX&&(A._GetAutoObject(A.Device.Helper).W.NaisId>0))&&(A._GetAutoObject(
A.Device.Helper).W.NaisId!==this.Ip)){A._GetAutoObject(A.Device.Device).AV(69,true
,A.jV,0,[this,this.A4u]);return;}else this.BDm();}if(this.Be0)A._GetAutoObject(A.
Device.Helper).BpR(this.Ip);A._GetAutoObject(A.Device.Helper).W.NA(this.Ip);this.
BeZ=true;this.BDo();this.Ey(this);},A4u:function(G){var At=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!!At)switch(At.Id){case 46:if(At.PopupState===4)this.
A5i();break;case 107:switch(At.PopupState){case 7:{this.Be0=true;this.A5i();}break;
case 8:this.Ey(this);break;default:;}break;case 69:if(At.PopupState===4)this.Ey(
this);break;default:A.ab5("%s%e",AIS,At.Id);}},BDm:function(){A._GetAutoObject(A.
Device.Helper).W.Ny(this.Ip);if(this.Be7&&(A._GetAutoObject(A.Device.Converter).
Tn(this.Ip)===10)){var BdB=Math.trunc((this.Ip%1000000000000)/10000000000);if(!BdB&&(
A._GetAutoObject(A.Device.Helper).W.AnimalType===2))A._GetAutoObject(A.Device.Helper
).W.EF(0);else if((BdB===1)&&(A._GetAutoObject(A.Device.Helper).W.AnimalType!==2
))A._GetAutoObject(A.Device.Helper).W.EF(2);}},BDo:function(){if(this.Be8){A._GetAutoObject(
A.Device.Helper).W.S6(A._GetAutoObject(A.Device.Helper).A5$(A._GetAutoObject(A.Device.
Device).Alr,A._GetAutoObject(A.Device.Helper).W));if(A._GetAutoObject(A.Device.Device
).Alr===1)A._GetAutoObject(A.Device.Helper).Ba6();}},_Init:function(aArg){C.Rs._Init.
call(this,aArg);this.__proto__=C.SetTransponderScreen;this.N.Y(true);this.Du(C.IV
);this.Number.R(A.aaR(A.acf.Pa));this.Jr.H(AZn);this.I5.H(Ve);this.Ak2(1);this.N.
CF=[this,this.AJC];this.N.C5(A.aaL(A.ach.E6));},_ReInit:function(){C.Rs._ReInit.
call(this);this.Number.R(A.aaR(A.acf.Pa));},_className:"Application::SetTransponderScreen"
};C.AD3={Gr:null,Lw:null,KD:null,CS:function(){this.An();},Init:function(aArg){this.
An();},Aj:function(Ae){C.EE.Aj.call(this,Ae);this.Lw.R(A._GetAutoObject(A.acj.DV
).Agr());this.KD.R(A._GetAutoObject(A.acj.DV).AaS());},_Init:function(aArg){C.EE.
_Init.call(this,aArg);A.acg.Text._Init.call(this.Gr={I:this},0);A.acg.Text._Init.
call(this.Lw={I:this},0);A.acg.Text._Init.call(this.KD={I:this},0);this.__proto__=
C.AD3;this.Background.L(A.jb.Text);this.Gr.H(AZo);this.Gr.A6(0x11);this.Gr.R(A.aaR(
A.acf.Date));this.Gr.L(A.jb.Bm);this.Lw.H(AZp);this.Lw.A6(0x11);this.Lw.L(A.jb.Bm
);this.KD.H(AZq);this.KD.L(A.jb.Bm);this.J(this.Gr,0);this.J(this.Lw,0);this.J(this.
KD,0);this.Gr.S(A.aaL(A.fl.Ag));this.Lw.S(A.aaL(A.fl.Ag));this.KD.S(A.aaL(A.fl.Ag
));this.Init(aArg);},_Done:function(){this.__proto__=C.EE;this.Gr._Done();this.Lw.
_Done();this.KD._Done();C.EE._Done.call(this);},_ReInit:function(){C.EE._ReInit.
call(this);this.Gr._ReInit();this.Lw._ReInit();this.KD._ReInit();this.Gr.R(A.aaR(
A.acf.Date));this.Gr.S(A.aaL(A.fl.Ag));this.Lw.S(A.aaL(A.fl.Ag));this.KD.S(A.aaL(
A.fl.Ag));this.CS();},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.
Gr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Lw)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.KD)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineWeights"
};C.AHT={MC:null,Hs:null,Ih:null,AP:null,A$:null,F_:0,Ij:0,Ai_:false,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.
Background.M,((aSize[0]*65)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|
0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Hs.H([this.V.M[2],0
,((aSize[0]*65)/100)|0,aSize[1]]);this.A$.H([this.Hs.M[2]-1,0,this.Hs.M[2]+1,aSize[
1]]);this.MC.H([this.Background.M[2],0,aSize[0],aSize[1]]);this.Ih.H(this.MC.M);
},Aj:function(Ae){C.Ba.Aj.call(this,Ae);if(this.Ai_){this.Ih.R(RJ);this.Ih.L(A.jb.
Text);this.MC.L(this.Background.AR);}else{this.Ih.R(A._GetAutoObject(A.Device.Converter
).Tr(this.F_,2,true));this.Ih.L(A._GetAutoObject(A.acj.DV).AAl(this.F_,this.Ij));
this.MC.L(A._GetAutoObject(A.acj.DV).AAj(this.F_,this.Ij));}this.Hs.L(this.V.AR);
},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Al5=this.AY.Hx(
Ad,6);var AmB=this.AY.CH(Ad,8);if(this.Hu>0){var BAh=this.AY.Hx(this.Hu-1,6);var
BC3=this.AY.CH(this.Hu-1,8);var LU=A._GetAutoObject(A.Device.Helper).Mo(BAh,Al5);
if(!!LU){this.Ai_=false;this.F_=A._GetAutoObject(A.acj.DV).Al2(LU,BC3,AmB);}else{
this.Ai_=true;this.F_=0;}}else{this.Ai_=true;this.F_=0;}this.T(A._GetAutoObject(
A.acj.K0).ADt(Al5));this.Hs.R(A._GetAutoObject(A.Device.Converter).Alv(AmB));this.
Ij=A._GetAutoObject(A.Device.Helper).W.AnimalType;this.An();}},_Init:function(aArg
){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.MC={I:this},0);A.acg.Text.
_Init.call(this.Hs={I:this},0);A.acg.Text._Init.call(this.Ih={I:this},0);A.acg.AL.
_Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=
C.AHT;this.V.H(NI);this.MC.H(AtK);this.Hs.H(AIT);this.Hs.A6(0x12);this.Hs.R(Pq);
this.Hs.L(A.jb.Text);this.Ih.H(AIU);this.Ih.R(Pq);this.Ih.L(A.jb.Text);this.AP.H(
Ao3);this.AP.L(A.jb.Bc);this.A$.H(Ao4);this.A$.L(A.jb.Bc);this.J(this.MC,0);this.
J(this.Hs,0);this.J(this.Ih,0);this.J(this.AP,0);this.J(this.A$,0);this.Hs.S(A.aaL(
A.fl.Ag));this.Ih.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.MC._Done();this.Hs._Done();this.Ih._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.MC._ReInit(
);this.Hs._ReInit();this.Ih._ReInit();this.AP._ReInit();this.A$._ReInit();this.Hs.
S(A.aaL(A.fl.Ag));this.Ih.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.MC)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hs)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ih)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::WeightListItem"};C.WeightListScreen={Bg:null,Wj:null,Aic:null,Tl:null
,K1:A.jV,CS:function(){this.An();},Aj:function(Ae){C.AB.Aj.call(this,Ae);var LU=
A._GetAutoObject(A.Device.Helper).Mo(A._GetAutoObject(A.Device.Helper).W.TimestampFirstWeighing
,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing);if(!!LU){var F_=A._GetAutoObject(
A.acj.DV).Al2(LU,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(
A.Device.Helper).W.LastBodyWeight);var Ad7=A.aaR(A.acf.Biz);Ad7=A._GetAutoObject(
A.Device.Helper).MY(Ad7,NJ,A._GetAutoObject(A.Device.Converter).Tr(F_,2,true));Ad7=
A._GetAutoObject(A.Device.Helper).MY(Ad7,AoW,A._GetAutoObject(A.acj.DV).AaS());this.
Tl.R(Ad7);this.Aic.L(A._GetAutoObject(A.acj.DV).AAj(F_,A._GetAutoObject(A.Device.
Helper).W.AnimalType));this.Tl.L(A._GetAutoObject(A.acj.DV).AAl(F_,A._GetAutoObject(
A.Device.Helper).W.AnimalType));}else{this.Tl.R(A.aaR(A.acf.AWG));this.Aic.L(A.jb.
ARP);this.Tl.L(A.jb.Text);}},CD:function(G){var FB=A._NewObject(A.Device.Filter,
0);var H1=A._NewObject(A.Device.Int32FilterCriterion,0);H1.Initialize(1,0,A._GetAutoObject(
A.Device.Helper).W.Id,true);FB.CY(H1);var Adt=A._NewObject(A.Device.Int32FilterCriterion
,0);Adt.Initialize(8,2,0,true);FB.CY(Adt);A._GetAutoObject(A.Device.Device).Bt.Bk(
FB);this.Ax$(this);},E7:function(G){A._GetAutoObject(A.Device.Device).Bt.Bk(null
);},Ax$:function(G){this.Bg=A._NewObject(C.Gj,0);this.Bg.Oh(C.AHT);this.Bg.H(AyP
);this.Bg.ZJ(A._GetAutoObject(A.Device.Device).Bt);this.Bg.Dm(this.K1);this.J(this.
Bg,0);this.Bb(this.Bg);},AnP:function(G){A._GetAutoObject(C.A7).FD();},Dm:function(
E){if(this.K1===E)return;this.K1=E;if(!!this.Bg)this.Bg.Dm(E);},_Init:function(aArg
){C.AB._Init.call(this,aArg);C.AD3._Init.call(this.Wj={I:this},0);A.acg.AL._Init.
call(this.Aic={I:this},0);A.acg.Text._Init.call(this.Tl={I:this},0);this.__proto__=
C.WeightListScreen;this.Background.H(Cg);this.N.Y(true);this.Du(C.IV);this.Wj.H(
Pr);this.K1=A.aaR(A.acf.AkI);this.Aic.A1(0x1D);this.Aic.H(HC);this.Tl.A1(0x1D);this.
Tl.H(HC);this.Tl.A6(0x12);this.Tl.R(Pq);this.J(this.Wj,0);this.J(this.Aic,0);this.
J(this.Tl,0);this.N.CF=[this,this.AnP];this.N.C5(A.aaL(A.ach.E6));this.Tl.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.AB;this.Wj._Done();this.Aic._Done(
);this.Tl._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.Wj._ReInit();this.Aic._ReInit();this.Tl._ReInit();this.Dm(A.aaR(A.acf.AkI
));this.Tl.S(A.aaL(A.fl.Ag));this.CS();},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wj)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Aic)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Tl
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightListScreen"};C.
My={DR:null,AcW:null,ASu:11,EH:0,A59:true,ACt:false,H3:function(G){if(A._GetAutoObject(
A.Device.Device).Am.B8()>0)this.EQ(4);else A._GetAutoObject(A.Device.Device).AV(
30,true,A.jV,0,null);},CD:function(G){if(this.DR.AAw())this.DR.Ads();else if((this.
EH===2)&&A._GetAutoObject(A.Device.Helper).W.ArC())this.EQ(5);else this.EQ(1);},
E7:function(G){if(this.EH===1)this.EQ(0);},Ey:function(G){this.EQ(0);A._GetAutoObject(
C.A7).FD();},BDE:function(){A._GetAutoObject(A.Device.Device).Ah6();},A5o:function(
){A._GetAutoObject(A.Device.Device).Aop();},A_J:function(E){if(this.ACt===E)return;
this.ACt=E;A.abo([this,this.BlZ,this.A_J],0);},EQ:function(E){var B;if(this.EH===
E)return;this.EH=E;switch(E){case 1:{A._GetAutoObject(A.Device.Helper).Alb();A.zX([
this,this.ALe],[B=A._GetAutoObject(A.Device.Helper),B.Asf,B.Ak1],0);A.z$([this,this.
AA0],[B=this.DR,B.S1,B.EQ],0);this.BDE();}break;case 3:{A.z$([this,this.ALe],[B=
A._GetAutoObject(A.Device.Helper),B.Asf,B.Ak1],0);this.A5o();this.BBA();}break;case
2:{A._GetAutoObject(A.Device.Helper).As5();if(!A._GetAutoObject(A.Device.Device).
AutoRegistrationMode&&this.A59)this.BDp();else this.BDs();}break;case 4:{A.z$([this
,this.ALe],[B=A._GetAutoObject(A.Device.Helper),B.Asf,B.Ak1],0);this.A5o();A._GetAutoObject(
A.Device.Helper).As5();A.zX([this,this.Bgc],[B=A._GetAutoObject(A.Device.Device)
,B.AwV,B.Azh],0);A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(this.ASu);}
break;case 5:this.Bhx();break;case 6:{A.zX([this,this.AA0],[B=this.DR,B.S1,B.EQ]
,0);this.DR.Ads();}break;case 0:{A.z$([this,this.ALe],[B=A._GetAutoObject(A.Device.
Helper),B.Asf,B.Ak1],0);this.A5o();}break;default:throw new Error(AyV);}A.abo([this
,this.S1,this.BxV],0);},BxV:function(Ar){this.EQ(Ar);},ALe:function(G){if(!!A._GetAutoObject(
A.Device.Helper).W8){if(this.EH===1)this.EQ(3);else A.ab5("%s%e",AZr,this.EH);}else
A.ab5("%s",AIV);},BDp:function(){A._GetAutoObject(A.Device.Device).AV(13,true,A.
jV,0,[this,this.BBP]);},BBP:function(G){var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!!At&&((At.PopupState===4)||(At.PopupState===3))){if(this.Bd1(false
))A._GetAutoObject(C.A7).Cc(31);else{A._GetAutoObject(A.Device.Helper).Alb();this.
EQ(1);}}else if(!!At&&(At.PopupState===5)){A._GetAutoObject(A.Device.Helper).Alb(
);this.EQ(1);}},Bd1:function(Ajm){if(A._GetAutoObject(A.Device.Device).Am.Lr()){
A._GetAutoObject(A.Device.Device).AV(41,true,A._GetAutoObject(A.Device.Device).Am.
HO().toFixed(),0,null);return false;}A._GetAutoObject(A.Device.Helper).W.Gu();A.
_GetAutoObject(A.Device.Helper).AqW(A._GetAutoObject(A.Device.Helper).W);A._GetAutoObject(
A.Device.Helper).W.NA(A._GetAutoObject(A.Device.Helper).W8.Id);if(!!A._GetAutoObject(
A.Device.Helper).Ah2){var Amd=A._GetAutoObject(A.Device.Helper).Ah2.APy();A._GetAutoObject(
A.Device.Helper).W.Acq(Amd);A._GetAutoObject(A.Device.Helper).W.An5(Amd);}if(A._GetAutoObject(
A.Device.Helper).AR5(A._GetAutoObject(A.Device.Helper).W.TransponderId)===3)A._GetAutoObject(
A.Device.Helper).W.Ny(A._GetAutoObject(A.Device.Helper).W.TransponderId);A._GetAutoObject(
A.Device.Helper).W.S6(A._GetAutoObject(A.Device.Helper).Bio(A._GetAutoObject(A.Device.
Device).AgX,A._GetAutoObject(A.Device.Helper).W));if(Ajm){A._GetAutoObject(A.Device.
Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var Mm=A._GetAutoObject(A.Device.
Device).Am.L9(0,A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.
Device).Tb(Mm);if(A._GetAutoObject(A.Device.Helper).Anv()){if(A._GetAutoObject(A.
Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HO().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
A._GetAutoObject(A.Device.Helper).AbP(A._GetAutoObject(A.Device.Helper).W.AnimalType
));B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}if(!A._GetAutoObject(A.Device.Device).AgX)A._GetAutoObject(
A.Device.Helper).Ba6();}return true;},BBA:function(){if(!!A._GetAutoObject(A.Device.
Helper).W8){var AJ6=true;if(A._GetAutoObject(A.Device.Helper).W8.Id!==A._GetAutoObject(
A.Device.Helper).W.TransponderId){AJ6=A._GetAutoObject(A.Device.Helper).A8F(A._GetAutoObject(
A.Device.Helper).W8.Id);if(!AJ6&&(A._GetAutoObject(A.Device.Device).AutoRegistrationMode===
1)){this.Bd1(true);AJ6=A._GetAutoObject(A.Device.Helper).A8F(A._GetAutoObject(A.
Device.Helper).W8.Id);}}if(AJ6)this.EQ(5);else this.EQ(2);}else{A.ab5("%s",AIV);
return;}},Bgc:function(G){var B;if(A._GetAutoObject(A.Device.Device).OverlayMenu
!==this.ASu){A.z$([this,this.Bgc],[B=A._GetAutoObject(A.Device.Device),B.AwV,B.Azh
],0);if(A._GetAutoObject(A.Device.Helper).W.ArC())this.EQ(5);else this.EQ(1);}},
Bhx:function(){if(this.ACt===true)this.EQ(6);else A._GetAutoObject(C.A7).Cc(24);
},BDs:function(){A._GetAutoObject(A.Device.Device).AV(36,true,A.jV,0,[this,this.
BCI]);},BCI:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(
!!At&&((At.PopupState===4)||(At.PopupState===3))){A._GetAutoObject(A.Device.Helper
).Alb();this.EQ(1);}},AA0:function(G){if(!this.DR.EH)this.EQ(1);},A4h:function(G
){},Bx6:function(s){this.A4h(s);},BlZ:function(){return this.ACt;},S1:function(){
return this.EH;},_Init:function(aArg){C.Rs._Init.call(this,aArg);A.acg.Text._Init.
call(this.AcW={I:this},0);this.__proto__=C.My;this.N.Y(true);this.Du(C.ArD);this.
Number.H(AZs);this.Number.R(A.aaR(A.acf.Bas));this.Jr.H(AZt);this.I5.H(AZu);this.
AcW.H(AZv);this.AcW.R(AZw);this.AcW.L(A.jb.Text);this.J(this.AcW,0);this.N.CF=[this
,this.Ey];this.N.Cf=[this,this.Bx6];this.N.C5(A.aaL(A.ach.E6));this.Number.S(A.aaL(
A.fl.Ag));this.AcW.S(A.aaL(A.fl.H8));this.DR=A._GetAutoObject(C.DR);},_Done:function(
){this.__proto__=C.Rs;this.AcW._Done();C.Rs._Done.call(this);},_ReInit:function(
){C.Rs._ReInit.call(this);this.AcW._ReInit();this.Number.R(A.aaR(A.acf.Bas));this.
Number.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Rs._Mark.call(this,D);if((B=
this.DR)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AcW)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::ActionScanScreen"};C.A5W={AutoActions:null,
ActionToString:null,AnimalTypeToString:null,ApP:-1,EH:0,Bzv:function(){var Bhc=false;
var OD=A._GetAutoObject(A.Device.Helper).W.IsAlarm;if(A._GetAutoObject(A.Device.
Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(A.
Device.Device).Bt.HO().toFixed(),0,null);else if(OD){Bhc=true;var B3=A._NewObject(
A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.
Id);A._GetAutoObject(A.Device.Helper).Ax7(B3,5);B3.OnSetAppearance(3);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(
A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.Helper).Ax7(B3
,5);B3.OnSetAppearance(1);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}A._GetAutoObject(
A.Device.Helper).W.EP(A._GetAutoObject(A.Device.Helper).W.CN,A._GetAutoObject(A.
Device.Device).Am);if(Bhc)A._GetAutoObject(A.Device.Helper).W.UN(false);if(OD)A.
_GetAutoObject(A.Device.Helper).W.Aok(false);else A._GetAutoObject(A.Device.Helper
).W.Aok(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);if(A._GetAutoObject(A.Device.Helper).W.IsAlarm)A._GetAutoObject(A.Device.Device
).AV(17,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Nb]);else A._GetAutoObject(A.Device.Device).AV(18,true,A._GetAutoObject(A.Device.
Helper).W.VisualId.toFixed(),2000,[this,this.Nb]);},Bzx:function(){A._GetAutoObject(
A.Device.Helper).W.AHb(!A._GetAutoObject(A.Device.Helper).W.IsWatch);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);if(A._GetAutoObject(
A.Device.Helper).W.IsWatch)A._GetAutoObject(A.Device.Device).AV(19,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Nb]);else A._GetAutoObject(
A.Device.Device).AV(20,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),2000,[this,this.Nb]);},QI:function(Ek){switch(Ek){case 4:this.Bzv();break;case
128:A._GetAutoObject(C.A7).Cc(7);break;case 16:A._GetAutoObject(C.A7).Cc(36);break;
case 1:A._GetAutoObject(C.A7).Cc(10);break;case 2:A._GetAutoObject(C.A7).Cc(11);
break;case 8:this.Bzx();break;case 64:A._GetAutoObject(C.A7).Cc(29);break;case 32:
A._GetAutoObject(C.A7).Cc(48);break;case 256:A._GetAutoObject(C.A7).Cc(21);break;
case 512:A._GetAutoObject(C.A7).Cc(30);break;case 1024:this.BBx();break;case 262144:
this.BDU();break;case 2048:this.Ads();break;case 4096:this.BdT(false);break;case
8192:this.Bzw();break;case 16384:this.BBw();break;case 32768:this.BzW();break;case
524288:this.BzX();break;case 65536:this.BAl();break;case 131072:this.BDh();break;
case 0:break;default:throw new Error(AZx);}},Bd3:function(Ek,By2){var EU=A._NewObject(
C.WH,0);EU.Aco(false);EU.Af(true);EU.AQ=By2;EU.Bm8(Ek);switch(Ek){case 1:{EU.T(A.
aaR(A.acf.Aoq));EU.DD(A.aaL(A.ach.AMr));}break;case 2:{EU.T(A.aaR(A.acf.Bac));EU.
DD(A.aaL(A.ach.AMs));}break;case 4:{EU.T(A.aaR(A.acf.Alarm));EU.DD(A.aaL(A.ach.AMt
));EU.AGa(true);}break;case 8:{EU.T(A.aaR(A.acf.AsS));EU.DD(A.aaL(A.ach.AMu));EU.
AGa(true);}break;case 16:{EU.T(A.aaR(A.acf.AM2));EU.DD(A.aaL(A.ach.AMv));}break;
case 32:{EU.T(A.aaR(A.acf.AnimalLoss));EU.DD(A.aaL(A.ach.AMw));}break;case 64:{EU.
T(A.aaR(A.acf.Unregister));EU.DD(A.aaL(A.ach.AMx));}break;case 128:{EU.T(A.aaR(A.
acf.Edit));EU.DD(A.aaL(A.ach.AMy));}break;case 256:{EU.T(A.aaR(A.acf.Weighing));
EU.DD(A._GetAutoObject(A.acj.DV).BA5());}break;case 512:{EU.T(A.aaR(A.acf.AST));
EU.DD(A.aaL(A.ach.AMj));}break;case 1024:{EU.T(A.aaR(A.acf.LinkTransponder));EU.
DD(A.aaL(A.ach.AMk));}break;case 262144:{EU.T(A.aaR(A.acf.UnlinkTransponder));EU.
DD(A.aaL(A.ach.AMq));}break;case 2048:{EU.T(A.aaR(A.acf.TT));EU.DD(A.aaL(A.ach.AMl
));}break;case 4096:{EU.T(A.aaR(A.acf.Calving));EU.DD(A.aaL(A.ach.AMm));}break;case
8192:{EU.T(A.aaR(A.acf.DryOff));EU.DD(A.aaL(A.ach.AMn));EU.AGa(true);}break;case
16384:{EU.T(A.aaR(A.acf.BjM));EU.DD(A.aaL(A.ach.AMo));}break;case 131072:{EU.T(A.
aaR(A.acf.Bp4));EU.DD(A.aaL(A.ach.AMp));}break;default:A.ab5("%s",(AZy+Ek.toFixed(
))+AZz);}return EU;},BAy:function(){this.ApP=this.ApP+1;if(this.ApP>=this.AutoActions.
Np())this.EQ(0);else this.EQ(2);},BC7:function(){this.ApP=-1;},AAw:function(){return(
this.ApP>-1)&&!this.BBq();},BBq:function(){return this.ApP>=this.AutoActions.Np(
);},EQ:function(E){if(this.EH===E)return;this.EH=E;switch(E){case 1:this.BAy();break;
case 2:{var TA=this.AutoActions.OY(this.ApP);if(this.A5T(A._GetAutoObject(A.Device.
Helper).W,TA))this.QI(TA);else A._GetAutoObject(A.Device.Device).AV(64,true,(this.
ActionToString.LJ(TA)+AtI)+this.AnimalTypeToString.LJ(A._GetAutoObject(A.Device.
Helper).W.AnimalType),0,[this,this.Nb]);}break;case 0:this.BC7();break;default:throw new
Error(AyV);}A.abo([this,this.S1,this.EQ],0);},Nb:function(G){var At=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!At)return;if((At.Id===63)&&(At.PopupState===7))this.
BdT(true);if((At.Id===32)&&(At.PopupState===7))A._GetAutoObject(C.A7).Cc(45);if((((
At.PopupState===4)||(At.PopupState===3))||(At.PopupState===8))&&this.AAw())this.
EQ(1);},BdV:function(){return!!A._GetAutoObject(A.Device.Helper).W&&(A._GetAutoObject(
A.Device.Device).Am.L9(0,A._GetAutoObject(A.Device.Helper).W.Id)>=0);},BBx:function(
){if(!A._GetAutoObject(A.Device.Helper).W.TransponderId)A._GetAutoObject(C.A7).Cc(
45);else A._GetAutoObject(A.Device.Device).AV(32,true,A.jV,0,[this,this.Nb]);},Ads:
function(){this.EQ(1);},BC5:function(){var OD=A._GetAutoObject(A.Device.Helper).
W.IsAlarm;if(OD&&(!!A._GetAutoObject(A.Device.Helper).W.WorstAssessment&&(A._GetAutoObject(
A.Device.Helper).W.WorstAssessment!==5))){if(A._GetAutoObject(A.Device.Device).Bt.
Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(A.Device.Device
).Bt.HO().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();
B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.
Helper).Ax7(B3,5);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}A._GetAutoObject(
A.Device.Helper).W.EP(A._GetAutoObject(A.Device.Helper).W.CN,A._GetAutoObject(A.
Device.Device).Am);A._GetAutoObject(A.Device.Helper).W.UN(false);if(OD)A._GetAutoObject(
A.Device.Helper).W.Aok(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AV(18,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Nb]);},BC6:function(){A._GetAutoObject(
A.Device.Helper).W.AHb(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AV(20,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Nb]);},BdT:function(BAC){if(
!A._GetAutoObject(A.Device.Helper).W.NaisId&&(BAC===false))A._GetAutoObject(A.Device.
Device).AV(63,true,A.jV,0,[this,this.Nb]);else A._GetAutoObject(C.A7).Cc(54);},Bzw:
function(){A._GetAutoObject(A.Device.Helper).W.Asy(!A._GetAutoObject(A.Device.Helper
).W.IsDry);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);if(A._GetAutoObject(A.Device.Helper).W.IsDry)A._GetAutoObject(A.Device.Device
).AV(54,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Nb]);else A._GetAutoObject(A.Device.Device).AV(55,true,A._GetAutoObject(A.Device.
Helper).W.VisualId.toFixed(),2000,[this,this.Nb]);},BBw:function(){if(!A._GetAutoObject(
A.Device.Helper).W.NaisId)A._GetAutoObject(C.A7).Cc(81);else A._GetAutoObject(A.
Device.Device).AV(69,true,A.jV,0,[this,this.Nb]);},BzW:function(){if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){if(A._GetAutoObject(A.Device.Helper
).Akr(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)){A._GetAutoObject(A.Device.
Helper).W.Afn(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);A._GetAutoObject(A.Device.Device).AV(65,true,A.jV,2000,[this,this.Nb
]);}else{A._GetAutoObject(A.Device.Helper).W.O7(false);A._GetAutoObject(A.Device.
Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(A.Device.Device
).AV(60,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Nb]);}}},BAl:function(){A._GetAutoObject(A.Device.Helper).W.Afn(false);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){if(A._GetAutoObject(A.Device.Helper
).Akr(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)){A._GetAutoObject(A.Device.
Helper).W.Afn(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);A._GetAutoObject(A.Device.Device).AV(65,true,A.jV,2000,[this,this.Nb
]);}else if(!A._GetAutoObject(A.Device.Helper).W.NaisIdMother)A._GetAutoObject(A.
Device.Device).AV(104,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),2000,[this,this.Nb]);else A._GetAutoObject(A.Device.Device).AV(61,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Nb]);}},A5T:function(CV,Ek
){var QS=false;switch(Ek){case 32768:QS=CV.IsRegistrationNoticePending&&!!CV.NaisIdMother;
break;case 524288:QS=CV.IsRegistrationNoticePending&&!CV.NaisIdMother;break;case
4096:case 8192:switch(CV.AnimalType){case 1:QS=true;break;default:;}break;case 512:
switch(CV.AnimalType){case 0:QS=true;break;default:;}break;case 0:break;case 4:case
32:case 2048:case 65536:case 128:case 16:case 16384:case 1024:case 262144:case 2:
case 1:case 8:case 64:case 256:case 131072:QS=true;break;default:A.ab5("%s",AZA+
Ek.toFixed());}return QS;},BDh:function(){if(!A._GetAutoObject(A.Device.Helper).
W.NaisId)A._GetAutoObject(C.A7).Cc(80);else A._GetAutoObject(A.Device.Device).AV(
69,true,A.jV,0,[this,this.Nb]);},BDU:function(){if(!A._GetAutoObject(A.Device.Helper
).W.TransponderId)A._GetAutoObject(A.Device.Device).AV(85,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),0,[this,this.Nb]);else{A._GetAutoObject(A.
Device.Helper).W.NA(0);A._GetAutoObject(A.Device.Helper).W.S6(A._GetAutoObject(A.
Device.Helper).A5$(A._GetAutoObject(A.Device.Device).Aow,A._GetAutoObject(A.Device.
Helper).W));A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);A._GetAutoObject(A.Device.Device).AV(86,true,A._GetAutoObject(A.Device.Helper
).W.VisualId.toFixed(),2000,[this,this.Nb]);}},BzX:function(){if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){A._GetAutoObject(A.Device.Helper
).W.O7(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);A._GetAutoObject(A.Device.Device).AV(98,true,A._GetAutoObject(A.Device.Helper
).W.VisualId.toFixed(),2000,[this,this.Nb]);}},S1:function(){return this.EH;},_Init:
function(aArg){A.Device.ActionToString._Init.call(this.ActionToString={I:this},0
);A.Device.AnimalTypeToString._Init.call(this.AnimalTypeToString={I:this},0);this.
__proto__=C.A5W;this.AutoActions=A._GetAutoObject(C.AutoActions);A.h7++;},_Done:
function(){this.__proto__=null;this.ActionToString._Done();this.AnimalTypeToString.
_Done();A.h7--;},_ReInit:function(){this.ActionToString._ReInit();this.AnimalTypeToString.
_ReInit();},_Mark:function(D){var B;if((B=this.AutoActions)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ActionToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AnimalTypeToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B.
_Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::ActionsHelperClass"
};C.AMD={Si:null,AqY:null,EQ:function(E){if(this.EH===E)return;C.My.EQ.call(this
,E);switch(E){case 1:this.Du(C.ArD);break;case 5:case 6:this.Du(C.IV);break;case
3:case 4:case 2:case 0:break;default:throw new Error(AyV);}},A4h:function(G){A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(2);},_Init:function(aArg){C.My._Init.call(this
,aArg);C.CG._Init.call(this.Si={I:this},0);C.AME._Init.call(this.AqY={I:this},0);
this.__proto__=C.AMD;this.A_J(true);this.Si.H(AZB);this.Si.R(A.aaR(A.acf.TT));this.
Si.L(A.jb.Text);this.AqY.H(AZC);this.J(this.Si,0);this.J(this.AqY,0);this.N.Cu(A.
aaL(A.ach.AeX));this.Si.S(A.aaL(A.fl.Ag));this.Si.AZ(A.aaL(A.fl.HN));this.Si.Co(
A.aaL(A.fl.Bi));},_Done:function(){this.__proto__=C.My;this.Si._Done();this.AqY.
_Done();C.My._Done.call(this);},_ReInit:function(){C.My._ReInit.call(this);this.
Si._ReInit();this.AqY._ReInit();this.Si.R(A.aaR(A.acf.TT));this.Si.S(A.aaL(A.fl.
Ag));this.Si.AZ(A.aaL(A.fl.HN));this.Si.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var
B;C.My._Mark.call(this,D);if((B=this.Si)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AqY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionChainScanScreen"
};C.ManualActionScanScreen={Ii:null,Kb:null,A4h:function(G){if(this.Ii.MM(2048))
A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(8);else A._GetAutoObject(A.Device.
Device).UpdateOverlayMenu(3);},_Init:function(aArg){C.My._Init.call(this,aArg);A.
acg.Text._Init.call(this.Kb={I:this},0);this.__proto__=C.ManualActionScanScreen;
this.Kb.H(AZD);this.Kb.LC(true);this.Kb.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+
CK)+A.aaR(A.acf.ACh));this.Kb.L(A.jb.Text);this.J(this.Kb,0);this.N.Cu(A.aaL(A.ach.
AeX));this.Kb.S(A.aaL(A.fl.Ag));this.Ii=A._GetAutoObject(C.PH);},_Done:function(
){this.__proto__=C.My;this.Kb._Done();C.My._Done.call(this);},_ReInit:function(){
C.My._ReInit.call(this);this.Kb._ReInit();this.Kb.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.
Colon))+CK)+A.aaR(A.acf.ACh));this.Kb.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.My._Mark.call(this,D);if((B=this.Ii)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Kb)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ManualActionScanScreen"
};C.AME={Z:null,Init:function(aArg){var B;A.zV([this,this.AB1],A._GetAutoObject(
C.AutoActions),0);A.zV([this,this.Au_],A._GetAutoObject(A.Device.Helper).W,0);A.
pe([this,this.AB1],this);A.pe([this,this.Au_],this);this.H(A.abK(this.M,AZE));this.
Z.H(A.abK(this.Z.M,A.abe([(B=this.M)[2]-B[0],B[3]-B[1]],AZF)));},BdI:function(G){
var B;var Al3=0;var AzX=0;var BdZ;var X=this.Z.Ai;var CA=null;BdZ=((((B=this.M)[
2]-B[0])-(A._GetAutoObject(C.AutoActions).Np()*58))/2)|0;while(!!X&&!((X.U&0x200
)===0x200)){CA=(C.WH.isPrototypeOf(X)?X:null);if(((X.U&0x400)===0x400)&&!!CA){CA.
H(A.abK(CA.M,AZG));CA.H(A.abM(CA.M,(AzX*58)+BdZ));CA.H(A.abO(CA.M,Al3*58));if(AzX>=
3){Al3=Al3+1;AzX=0;}else AzX=AzX+1;}X=X.Ai;}this.Bb(null);},A2G:function(Ek){var
EU=A._GetAutoObject(C.DR).Bd3(Ek,null);this.J(EU,0);this.BdI(this);},ApE:function(
){var B;var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var Ad5=X;X=X.Ai;if(((
Ad5.U&0x400)===0x400))this.HT(Ad5);}},AB1:function(G){this.ApE();var O;var CC=A.
_GetAutoObject(C.AutoActions).Np();for(O=0;O<CC;O=O+1){var TA=A._GetAutoObject(C.
AutoActions).OY(O);this.A2G(TA);}A.pe([this,this.BdI],this);A.pe([this,this.Au_]
,this);A.pe([this,this.BD4],this);},Au_:function(G){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WH.isPrototypeOf(
X)?X:null);Aa.AGa(false);}X=X.Ai;}},BD4:function(G){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WH.isPrototypeOf(
X)?X:null);var BzM=A._GetAutoObject(C.AutoActions).Np();if(!!Aa){var O;Aa.A_F(false
);for(O=0;O<BzM;O=O+1)if(Aa.Action===A._GetAutoObject(C.AutoActions).OY(O)){Aa.A_F(
true);Aa.Boc(AZH+(O+1).toFixed());}}}X=X.Ai;}},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);this.__proto__=C.AME;this.
Z.J6(0);this.J(this.Z,0);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.
P;this.Z._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Z._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D
);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionChainScreenGrid"
};C.DR={_Init:function(){C.A5W._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AQh={Lv:null,Us:null,Init:function(aArg){
this.Lv.R(A._GetAutoObject(A.acj.Temperature).Amc());},_Init:function(aArg){C.Df.
_Init.call(this,aArg);A.acg.Text._Init.call(this.Lv={I:this},0);C.CG._Init.call(
this.Us={I:this},0);this.__proto__=C.AQh;this.Lv.H(AZI);this.Lv.A6(0x12);this.Lv.
L(A.jb.Text);this.Us.H(Ao5);this.Us.R((A.aaR(A.acf.AhJ)+AIW)+A.aaR(A.acf.Kv));this.
Us.A6(0x12);this.Us.L(A.jb.Text);this.J(this.Lv,0);this.J(this.Us,0);this.Lv.S(A.
aaL(A.fl.Ag));this.Us.S(A.aaL(A.fl.Ak));this.Us.AZ(A.aaL(A.fl.Bi));this.Init(aArg
);},_Done:function(){this.__proto__=C.Df;this.Lv._Done();this.Us._Done();C.Df._Done.
call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Lv._ReInit();this.Us.
_ReInit();this.Us.R((A.aaR(A.acf.AhJ)+AIW)+A.aaR(A.acf.Kv));this.Lv.S(A.aaL(A.fl.
Ag));this.Us.S(A.aaL(A.fl.Ak));this.Us.AZ(A.aaL(A.fl.Bi));},_Mark:function(D){var
B;C.Df._Mark.call(this,D);if((B=this.Lv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Us)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdTemperatures"
};C.AD1={JG:null,D1:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text.
_Init.call(this.JG={I:this},0);A.acg.Text._Init.call(this.D1={I:this},0);this.__proto__=
C.AD1;this.JG.H(AZJ);this.JG.LC(true);this.JG.A6(0x14);this.JG.R(A.aaR(A.acf.Aib
)+AIX);this.JG.L(A.jb.Text);this.D1.H(Ao5);this.D1.LC(true);this.D1.R(A.aaR(A.acf.
AGI));this.D1.L(A.jb.Text);this.J(this.JG,0);this.J(this.D1,0);this.JG.S(A.aaL(A.
fl.Ak));this.D1.S(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=C.Df;this.JG.
_Done();this.D1._Done();C.Df._Done.call(this);},_ReInit:function(){C.Df._ReInit.
call(this);this.JG._ReInit();this.D1._ReInit();this.JG.R(A.aaR(A.acf.Aib)+AIX);this.
D1.R(A.aaR(A.acf.AGI));this.JG.S(A.aaL(A.fl.Ak));this.D1.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.Df._Mark.call(this,D);if((B=this.JG)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdRatings"
};C.Uh={Jj:null,_Init:function(aArg){C.Df._Init.call(this,aArg);C.CG._Init.call(
this.Jj={I:this},0);this.__proto__=C.Uh;this.Jj.H(AIY);this.Jj.R((((A.aaR(A.acf.
R_)+Adc)+AIZ)+A.aaR(A.acf.Bbj))+Ps);this.Jj.A6(0x12);this.Jj.L(A.jb.Text);this.J(
this.Jj,0);this.Jj.S(A.aaL(A.fl.Ag));this.Jj.AZ(A.aaL(A.fl.Ak));this.Jj.Co(A.aaL(
A.fl.Bi));},_Done:function(){this.__proto__=C.Df;this.Jj._Done();C.Df._Done.call(
this);},_ReInit:function(){C.Df._ReInit.call(this);this.Jj._ReInit();this.Jj.R((((
A.aaR(A.acf.R_)+Adc)+AIZ)+A.aaR(A.acf.Bbj))+Ps);this.Jj.S(A.aaL(A.fl.Ag));this.Jj.
AZ(A.aaL(A.fl.Ak));this.Jj.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Df._Mark.
call(this,D);if((B=this.Jj)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdAnimalInfos"
};C.AQj={Lw:null,KD:null,CS:function(){this.Bau();},Init:function(aArg){this.Bau(
);},Bau:function(){this.Lw.R(A._GetAutoObject(A.acj.DV).Agr());this.KD.R(A._GetAutoObject(
A.acj.DV).AaS());},_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text._Init.
call(this.Lw={I:this},0);C.CG._Init.call(this.KD={I:this},0);this.__proto__=C.AQj;
this.Lw.H(AZK);this.Lw.A6(0x12);this.Lw.L(A.jb.Text);this.KD.H(Ao5);this.KD.L(A.
jb.Text);this.J(this.Lw,0);this.J(this.KD,0);this.Lw.S(A.aaL(A.fl.Ag));this.KD.S(
A.aaL(A.fl.Ag));this.KD.AZ(A.aaL(A.fl.Ak));this.KD.Co(A.aaL(A.fl.Bi));this.Init(
aArg);},_Done:function(){this.__proto__=C.Df;this.Lw._Done();this.KD._Done();C.Df.
_Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Lw._ReInit();
this.KD._ReInit();this.Lw.S(A.aaL(A.fl.Ag));this.KD.S(A.aaL(A.fl.Ag));this.KD.AZ(
A.aaL(A.fl.Ak));this.KD.Co(A.aaL(A.fl.Bi));this.CS();},_Mark:function(D){var B;C.
Df._Mark.call(this,D);if((B=this.Lw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KD
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdWeights"};C.
ANS={MC:null,Hs:null,Ih:null,AP:null,A$:null,F_:0,AaY:0,Ij:0,Ai_:false,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.
Background.M,((aSize[0]*65)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|
0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Hs.H([this.V.M[2],0
,((aSize[0]*65)/100)|0,aSize[1]]);this.A$.H([this.Hs.M[2]-1,0,this.Hs.M[2]+1,aSize[
1]]);this.MC.H([this.Background.M[2],0,aSize[0],aSize[1]]);this.Ih.H(this.MC.M);
},Aj:function(Ae){C.Ba.Aj.call(this,Ae);if(this.Ai_){this.Ih.R(RJ);this.Ih.L(A.jb.
Text);this.MC.L(this.Background.AR);}else{this.Ih.R(A._GetAutoObject(A.Device.Converter
).Tr(this.F_,2,true));this.Ih.L(A._GetAutoObject(A.acj.DV).AAl(this.F_,this.Ij));
this.MC.L(A._GetAutoObject(A.acj.DV).AAj(this.F_,this.Ij));}if(this.AaY>0)this.Hs.
R(A._GetAutoObject(A.Device.Converter).Alv(this.AaY));else this.Hs.R(RJ);this.Hs.
L(this.V.AR);},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Mw=
this.AY.CH(Ad,1);var Au5=this.AY.Hx(Ad,24);var AKP=this.AY.CH(Ad,23);var Au6=this.
AY.Hx(Ad,19);this.AaY=this.AY.CH(Ad,18);if((Au5>0)&&(Au5!==Au6)){var LU=A._GetAutoObject(
A.Device.Helper).Mo(Au5,Au6);if(!!LU){this.Ai_=false;this.F_=A._GetAutoObject(A.
acj.DV).Al2(LU,AKP,this.AaY);}else{this.Ai_=true;this.F_=0;}}else{this.Ai_=true;
this.F_=0;}this.T(Mw.toFixed());this.Ij=this.AY.Anm(Ad,14);this.An();}},_Init:function(
aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.MC={I:this},0);A.acg.Text.
_Init.call(this.Hs={I:this},0);A.acg.Text._Init.call(this.Ih={I:this},0);A.acg.AL.
_Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=
C.ANS;this.V.H(NI);this.MC.H(AtK);this.Hs.H(AIT);this.Hs.A6(0x12);this.Hs.R(Pq);
this.Hs.L(A.jb.Text);this.Ih.H(AIU);this.Ih.R(Pq);this.Ih.L(A.jb.Text);this.AP.H(
Ao3);this.AP.L(A.jb.Bc);this.A$.H(Ao4);this.A$.L(A.jb.Bc);this.J(this.MC,0);this.
J(this.Hs,0);this.J(this.Ih,0);this.J(this.AP,0);this.J(this.A$,0);this.Hs.S(A.aaL(
A.fl.Ag));this.Ih.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.MC._Done();this.Hs._Done();this.Ih._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.MC._ReInit(
);this.Hs._ReInit();this.Ih._ReInit();this.AP._ReInit();this.A$._ReInit();this.Hs.
S(A.aaL(A.fl.Ag));this.Ih.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.MC)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hs)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ih)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::CalfListWeightItem"};C.Nj={MB:null,AP:null,A$:null,GC:null,XH:0,Init:
function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.MB.H([0,0,((aSize[
0]*30)/100)|0,aSize[1]]);this.V.H(this.MB.M);this.Background.H([].concat(this.MB.
M[2],this.Background.M.slice(1,4)));this.Background.H(A.abN(this.Background.M,aSize[
0]));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.GC.H([this.V.M[2],
0,this.V.M[2]+(((aSize[0]*30)/100)|0),aSize[1]]);this.A$.H([this.GC.M[2]-1,0,this.
GC.M[2]+1,aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.GC.L(this.V.AR
);if(!!this.XH&&(this.XH!==5)){this.MB.L(A._GetAutoObject(A.acj.Assessment).QK(this.
XH));this.V.L(A._GetAutoObject(A.acj.Assessment).XQ(this.XH));}else this.MB.L(this.
Background.AR);},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var
Mw=this.AY.CH(Ad,1);var L6=this.AY.Jf(Ad,13);var Al9=this.AY.Jf(Ad,17);var Amg=this.
AY.H9(Ad,11);var AzE=this.AY.Hx(Ad,4);var Age=A._GetAutoObject(A.Device.Helper).
Mo(AzE,A._GetAutoObject(A.Device.Helper).Dq());this.XH=A._GetAutoObject(A.Device.
Helper).AMZ(L6,Amg,Al9);this.T(Mw.toFixed());if(Age<100)this.GC.R((Age.toFixed()+
CK)+A.aaR(A.acf.AMC));else this.GC.R(A._GetAutoObject(A.acj.K0).ADu(AzE,A._GetAutoObject(
A.Device.Helper).Dq(),AI0));this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.MB={I:this},0);A.acg.AL._Init.call(this.AP={I:this
},0);A.acg.AL._Init.call(this.A$={I:this},0);A.acg.Text._Init.call(this.GC={I:this
},0);this.__proto__=C.Nj;this.MB.H(AtK);this.Background.H(AZL);this.V.H(NI);this.
AP.H(Ao3);this.AP.L(A.jb.Bc);this.A$.H(Ao4);this.A$.L(A.jb.Bc);this.GC.H(AyW);this.
J(this.MB,-3);this.J(this.AP,0);this.J(this.A$,0);this.J(this.GC,0);this.GC.S(A.
aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.MB._Done(
);this.AP._Done();this.A$._Done();this.GC._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.MB._ReInit();this.AP._ReInit();this.A$._ReInit(
);this.GC._ReInit();this.GC.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.MB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GC
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListAnimalInfosItem"
};C.ANQ={AjX:null,Os:null,AP:null,A$:null,JB:null,AK7:0,A3I:0,Init:function(aArg
){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.
M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-
1,0,this.V.M[2]+1,aSize[1]]);this.Os.H([this.V.M[2],0,((aSize[0]*65)/100)|0,aSize[
1]]);this.AjX.H(this.Os.M);this.A$.H([this.Os.M[2]-1,0,this.Os.M[2]+1,aSize[1]]);
this.JB.H([this.Os.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this
,Ae);this.JB.Dh(this.V.AR);if(this.AK7>0){this.AjX.L(A._GetAutoObject(A.acj.Assessment
).QK(this.A3I));this.Os.L(A._GetAutoObject(A.acj.Assessment).XQ(this.A3I));}else{
this.AjX.L(this.Background.AR);this.Os.L(this.V.AR);}},Ci:function(Ad){if(!this.
AY)return;this.Hu=Ad;if(!!this.AY){var IK=this.AY.CH(Ad,0);var Mw=this.AY.CH(Ad,
1);this.AK7=this.AY.CH(Ad,5);this.A3I=this.AY.Jf(Ad,17);this.T(Mw.toFixed());if(
this.AK7>0)this.Os.R(A._GetAutoObject(A.Device.Converter).Alo(this.AK7));else this.
Os.R(RJ);var XG=A._GetAutoObject(A.Device.Helper).Z_(6);A._GetAutoObject(A.Device.
Device).Tb(Ad);var A1Q=A._GetAutoObject(A.Device.Helper).Bke(A._GetAutoObject(A.
Device.Device).Bt,9,IK,XG,0);this.JB.A_Y(A1Q.Get(3));this.JB.A_0(A1Q.Get(2));this.
JB.A_Z(A1Q.Get(1));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AjX={I:this},0);A.acg.Text._Init.call(this.Os={I:this},
0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},
0);C.JB._Init.call(this.JB={I:this},0);this.__proto__=C.ANQ;this.Os.A6(0x12);this.
Os.R(Pq);this.Os.L(A.jb.Text);this.AP.H(Ao3);this.AP.L(A.jb.Bc);this.A$.H(Ao4);this.
A$.L(A.jb.Bc);this.JB.H(AZM);this.J(this.AjX,0);this.J(this.Os,0);this.J(this.AP
,0);this.J(this.A$,0);this.J(this.JB,0);this.Os.S(A.aaL(A.fl.Ag));this.Init(aArg
);},_Done:function(){this.__proto__=C.Ba;this.AjX._Done();this.Os._Done();this.AP.
_Done();this.A$._Done();this.JB._Done();C.Ba._Done.call(this);},_ReInit:function(
){C.Ba._ReInit.call(this);this.AjX._ReInit();this.Os._ReInit();this.AP._ReInit();
this.A$._ReInit();this.JB._ReInit();this.Os.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.Ba._Mark.call(this,D);if((B=this.AjX)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Os)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JB)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListTemperatureItem"};C.JB={AfL:null,
ColoredCounterAttrSet:null,ACW:0,ACX:0,ACV:0,K6:0,Aj:function(Ae){var B;A.Core.P.
Aj.call(this,Ae);var AK0;var AMi;var ALu;var Amo=0;if(this.ACV>0){AK0=this.ACV.toFixed(
);Amo+=AK0.length;}else{AK0=AZN;Amo++;}if(this.ACX>0){AMi=this.ACX.toFixed();Amo+=
AMi.length;}else{AMi=AyX;Amo++;}if(this.ACW>0){ALu=this.ACW.toFixed();Amo+=ALu.length;
}else{ALu=AIO;Amo++;}if(Amo<=4)this.ColoredCounterAttrSet.AhP(A.aaL(A.fl.Ag));else
if(Amo<=5)this.ColoredCounterAttrSet.AhP(A.aaL(A.fl.Ak));else this.ColoredCounterAttrSet.
AhP(A.aaL(A.fl.Bi));this.AfL.R(((((AZO+AK0)+AZP)+AMi)+AZQ)+ALu);},A_Z:function(E
){if(this.ACW===E)return;this.ACW=E;this.An();},A_0:function(E){if(this.ACX===E)
return;this.ACX=E;this.An();},A_Y:function(E){if(this.ACV===E)return;this.ACV=E;
this.An();},Dh:function(E){if(this.K6===E)return;this.K6=E;this.ColoredCounterAttrSet.
AhM(E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Avq._Init.call(
this.AfL={I:this},0);A.Graphics.AttrSet._Init.call(this.ColoredCounterAttrSet={I:
this},0);this.__proto__=C.JB;this.H(AI1);this.AfL.A1(0x3F);this.AfL.H(AI1);this.
AfL.R(Pq);this.ColoredCounterAttrSet.Bnj(A.jb.E5);this.ColoredCounterAttrSet.A_O(
A.jb.Ie);this.ColoredCounterAttrSet.A_N(A.jb.Gn);this.ColoredCounterAttrSet.AhM(
A.jb.Text);this.K6=A.jb.Text;this.J(this.AfL,0);this.AfL.A_I(this.ColoredCounterAttrSet
);this.ColoredCounterAttrSet.AhP(A.aaL(A.fl.Ag));this.ColoredCounterAttrSet.A_K(
null);},_Done:function(){this.__proto__=A.Core.P;this.AfL._Done();this.ColoredCounterAttrSet.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.AfL._ReInit();this.ColoredCounterAttrSet._ReInit();this.ColoredCounterAttrSet.
AhP(A.aaL(A.fl.Ag));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AfL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ColoredCounterAttrSet)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::ColoredCounter"};C.ANP={Aud:null
,AcB:null,AcC:null,AcD:null,JB:null,AP:null,A$:null,Ec:null,LF:null,AcY:null,K7:
null,K8:null,AKa:0,AJ$:0,AJ_:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(
this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[
1]]);this.AcB.H([this.V.M[2],0,((aSize[0]*42)/100)|0,aSize[1]]);this.AcY.H(this.
AcB.M);this.A$.H([this.AcB.M[2]-1,0,this.AcB.M[2]+1,aSize[1]]);this.AcC.H([this.
AcB.M[2],0,((aSize[0]*54)/100)|0,aSize[1]]);this.K7.H(this.AcC.M);this.Ec.H([this.
AcC.M[2]-1,0,this.AcC.M[2]+1,aSize[1]]);this.AcD.H([this.AcC.M[2],0,((aSize[0]*65
)/100)|0,aSize[1]]);this.K8.H(this.AcD.M);this.LF.H([this.AcD.M[2]-1,0,this.AcD.
M[2]+1,aSize[1]]);this.JB.H([this.AcD.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae
){C.Ba.Aj.call(this,Ae);this.JB.Dh(this.V.AR);this.AcB.L(A._GetAutoObject(A.acj.
Assessment).QK(this.AJ_));this.AcC.L(A._GetAutoObject(A.acj.Assessment).QK(this.
AJ$));this.AcD.L(A._GetAutoObject(A.acj.Assessment).QK(this.AKa));this.AcY.L(A._GetAutoObject(
A.acj.Assessment).XQ(this.AJ_));this.K7.L(A._GetAutoObject(A.acj.Assessment).XQ(
this.AJ$));this.K8.L(A._GetAutoObject(A.acj.Assessment).XQ(this.AKa));this.AcY.Y(
!this.AJ_);this.K7.Y(!this.AJ$);this.K8.Y(!this.AKa);this.JB.A_Y(this.Aud.Get(3)
);this.JB.A_0(this.Aud.Get(2));this.JB.A_Z(this.Aud.Get(1));},Ci:function(Ad){if(
!this.AY)return;this.Hu=Ad;if(!!this.AY){var IK=this.AY.CH(Ad,0);var Mw=this.AY.
CH(Ad,1);this.T(Mw.toFixed());A._GetAutoObject(A.Device.Device).Tb(Ad);this.AJ_=
A._GetAutoObject(A.Device.Helper).A3i(A._GetAutoObject(A.Device.Device).Bt,IK,0);
this.AJ$=A._GetAutoObject(A.Device.Helper).A3i(A._GetAutoObject(A.Device.Device).
Bt,IK,-1);this.AKa=A._GetAutoObject(A.Device.Helper).A3i(A._GetAutoObject(A.Device.
Device).Bt,IK,-2);this.Aud=A._GetAutoObject(A.Device.Helper).A7L(A._GetAutoObject(
A.Device.Device).Bt,IK,0,0);this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.AcB={I:this},0);A.acg.AL._Init.call(this.AcC={I:
this},0);A.acg.AL._Init.call(this.AcD={I:this},0);C.JB._Init.call(this.JB={I:this
},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this
},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.AL._Init.call(this.LF={I:this
},0);A.acg.Text._Init.call(this.AcY={I:this},0);A.acg.Text._Init.call(this.K7={I:
this},0);A.acg.Text._Init.call(this.K8={I:this},0);this.__proto__=C.ANP;this.AP.
L(A.jb.Bc);this.A$.L(A.jb.Bc);this.Ec.L(A.jb.Bc);this.LF.L(A.jb.Bc);this.AcY.R(Ao6
);this.K7.R(Ao6);this.K8.R(Ao6);this.J(this.AcB,0);this.J(this.AcC,0);this.J(this.
AcD,0);this.J(this.JB,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.
J(this.LF,0);this.J(this.AcY,0);this.J(this.K7,0);this.J(this.K8,0);this.AcY.S(A.
aaL(A.fl.Ag));this.K7.S(A.aaL(A.fl.Ag));this.K8.S(A.aaL(A.fl.Ag));this.Aud=A._NewObject(
A.Device.Int32ArrayWrapper,0);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.AcB._Done();this.AcC._Done();this.AcD._Done();this.JB._Done();this.AP.
_Done();this.A$._Done();this.Ec._Done();this.LF._Done();this.AcY._Done();this.K7.
_Done();this.K8._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.
call(this);this.AcB._ReInit();this.AcC._ReInit();this.AcD._ReInit();this.JB._ReInit(
);this.AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.LF._ReInit();this.AcY.
_ReInit();this.K7._ReInit();this.K8._ReInit();this.AcY.S(A.aaL(A.fl.Ag));this.K7.
S(A.aaL(A.fl.Ag));this.K8.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.Aud)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AcB).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.AcC)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AcD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JB)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LF)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AcY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K7
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K8)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::CalfListRatingItem"};C.Anp={Ib:null,XT:false,Bl:function(aSize){var
B;this.Ib.H([(aSize[0]-((B=this.Ib.M)[2]-B[0]))-10,0,aSize[0]-10,40]);this.V.H([
10,0,this.Ib.M[0]-10,40]);C.T5.Bl.call(this,aSize);},Aj:function(Ae){C.T5.Aj.call(
this,Ae);if(this.XT)this.Ib.Cx(1);else this.Ib.Cx(0);},Km:function(G){if(this.XT
)C.T5.Km.call(this,G);},Kh:function(G){if(this.XT)C.T5.Kh.call(this,G);},TO:function(
AI){C.T5.TO.call(this,AI);if(!!AI){this.H(A.abI(this.M,80));this.XT=true;this.ZQ(
true);}else{this.H(A.abI(this.M,40));this.XT=false;this.ZQ(false);}},_Init:function(
aArg){C.T5._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ib={I:this},0);this.__proto__=
C.Anp;this.V.A6(0x11);this.Ib.H(AIm);this.Ib.Cx(0);this.J(this.Ib,0);this.V.Co(A.
aaL(A.fl.Bi));this.Ib.Ax(A.aaL(A.ach.Ars));},_Done:function(){this.__proto__=C.T5;
this.Ib._Done();C.T5._Done.call(this);},_ReInit:function(){C.T5._ReInit.call(this
);this.Ib._ReInit();this.V.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.T5._Mark.
call(this,D);if((B=this.Ib)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::GroupFilterItem"
};C.AGH={_Init:function(aArg){C.AxY._Init.call(this,aArg);this.__proto__=C.AGH;}
,_className:"Application::OptionsOverlaySeparator"};C.Ak4={DM:A.jV,Bw:true,_Init:
function(aArg){C.AxY._Init.call(this,aArg);this.__proto__=C.Ak4;},_className:"Application::OptionsOverlayNode"
};C.ZS={AQ:null,_Init:function(aArg){C.Ak4._Init.call(this,aArg);this.__proto__=
C.ZS;},_Mark:function(D){var B;C.Ak4._Mark.call(this,D);if((B=this.AQ)&&((B=B[0]
)._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayActivabaleNode"
};C.AOk={Aj:function(Ae){C.Pe.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(
this.Hn){FX=A.jb.Text;G1=A.jb.Bm;}this.Background.L(FX);this.V.L(G1);},_Init:function(
aArg){C.Pe._Init.call(this,aArg);this.__proto__=C.AOk;},_className:"Application::DarkThemeTextItem"
};C.Pe={Background:null,BY:null,V:null,Aq$:0,Hn:false,Init:function(aArg){},Bl:function(
aSize){C.Hk.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize)
);this.BY.H(A.abK(this.BY.M,aSize));this.V.H(A.abK(this.V.M,aSize));},Aj:function(
Ae){C.Hk.Aj.call(this,Ae);this.BY.L(this.Aq$);},T:function(E){if(this.DM===E)return;
this.DM=E;this.V.R(E);},Bh:function(E){if(this.Hn===E)return;this.Hn=E;this.An();
},AnZ:function(E){if(this.Aq$===E)return;this.Aq$=E;this.An();},_Init:function(aArg
){C.Hk._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);A.acg.
BY._Init.call(this.BY={I:this},0);C.CG._Init.call(this.V={I:this},0);this.__proto__=
C.Pe;this.H(BC);this.Background.H(AI2);this.BY.H(BC);this.BY.NC(2);this.BY.L(A.jb.
RA);this.V.H(AZR);this.Aq$=A.jb.RA;this.J(this.Background,0);this.J(this.BY,0);this.
J(this.V,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.
fl.Bi));this.Init(aArg);},_Done:function(){this.__proto__=C.Hk;this.Background._Done(
);this.BY._Done();this.V._Done();C.Hk._Done.call(this);},_ReInit:function(){C.Hk.
_ReInit.call(this);this.Background._ReInit();this.BY._ReInit();this.V._ReInit();
this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.fl.Bi));},_Mark:
function(D){var B;C.Hk._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::TextItem"};C.AQm={Eu:null,I0:null
,_Init:function(aArg){C.EE._Init.call(this,aArg);A.acg.Text._Init.call(this.Eu={
I:this},0);A.acg.Text._Init.call(this.I0={I:this},0);this.__proto__=C.AQm;this.H(
Ou);this.Background.H(Ou);this.Eu.H(AI3);this.Eu.R(A.aaR(A.acf.GS));this.Eu.A6(0x11
);this.Eu.L(A.jb.Text);this.I0.A1(0x3F);this.I0.H(AI4);this.I0.Hp(5);this.I0.A6(
0x14);this.I0.R(A.aaR(A.acf.AHo));this.I0.L(A.jb.Text);this.J(this.Eu,0);this.J(
this.I0,0);this.Eu.S(A.aaL(A.fl.Ag));this.I0.S(A.aaL(A.fl.Ag));},_Done:function(
){this.__proto__=C.EE;this.Eu._Done();this.I0._Done();C.EE._Done.call(this);},_ReInit:
function(){C.EE._ReInit.call(this);this.Eu._ReInit();this.I0._ReInit();this.Eu.R(
A.aaR(A.acf.GS));this.I0.R(A.aaR(A.acf.AHo));this.Eu.S(A.aaL(A.fl.Ag));this.I0.S(
A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.Eu).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.I0)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineStatusSmall"};C.DT={SM:null,SN:null,AeY:null,Ahs:null,Q4:null
,K6:0,LastTemperature:0,Arf:0,AnimalType:0,IsAlarm:false,IsFever:false,IsWatch:false
,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);switch(this.AnimalType){case 1:{this.
SM.Ax(A.aaL(A.ach.Awc));this.SN.Ax(A.aaL(A.ach.Awc));}break;case 2:{this.SM.Ax(A.
aaL(A.ach.Awf));this.SN.Ax(A.aaL(A.ach.Awf));}break;default:{this.SM.Ax(A.aaL(A.
ach.AeT));this.SN.Ax(A.aaL(A.ach.AeT));}}this.SM.L(A._GetAutoObject(A.acj.Assessment
).QK(this.Arf));var Aqp;if(this.IsWatch)Aqp=A.aaL(A.ach.ARq);else if(this.IsFever
){Aqp=A.aaL(A.ach.ARp);switch(A._GetAutoObject(A.Device.Converter).AjK(this.LastTemperature
,this.AnimalType)){case 3:this.Q4.L(A.jb.Gn);break;case 2:this.Q4.L(A.jb.Ie);break;
case 1:this.Q4.L(A.jb.E5);break;case 0:this.Q4.L(A.jb.AfP);break;default:;}}else
if(this.IsAlarm){Aqp=A.aaL(A.ach.ARo);if(!this.Arf||(this.Arf===5))this.Q4.L(A.jb.
Gn);else this.Q4.L(0xFF000000);}else Aqp=null;this.AeY.Ax(Aqp);this.Ahs.Ax(Aqp);
this.Q4.Ax(Aqp);if(A._GetAutoObject(A.acj.Assessment).QK(this.Arf)===A.jb.E5)this.
SN.L(this.K6);},EF:function(E){if(this.AnimalType===E)return;this.AnimalType=E;this.
An();},AFF:function(E){if(this.Arf===E)return;this.Arf=E;this.An();},Dh:function(
E){if(this.K6===E)return;this.K6=E;this.An();},Afo:function(E){if(this.IsWatch===
E)return;this.IsWatch=E;this.An();},UN:function(E){if(this.IsFever===E)return;this.
IsFever=E;this.An();},Afl:function(E){if(this.IsAlarm===E)return;this.IsAlarm=E;
this.An();},Afq:function(E){if(this.LastTemperature===E)return;this.LastTemperature=
E;this.An();},E9:function(){this.EF(0);this.AFF(0);this.Afl(false);this.UN(false
);this.Afo(false);this.Afq(0);this.Dh(A.jb.Text);},_Init:function(aArg){A.Core.P.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.SM={I:this},0);A.acg.Ap._Init.call(
this.SN={I:this},0);A.acg.Ap._Init.call(this.AeY={I:this},0);A.acg.Ap._Init.call(
this.Ahs={I:this},0);A.acg.Ap._Init.call(this.Q4={I:this},0);this.__proto__=C.DT;
this.H(AlK);this.SM.A1(0x3F);this.SM.H(AlK);this.SM.L(A.jb.CM);this.SM.A6(0x12);
this.SM.Cx(0);this.SN.A1(0x3F);this.SN.H(AlK);this.SN.L(0xFF000000);this.SN.A6(0x12
);this.SN.Cx(1);this.AeY.A1(0x3F);this.AeY.H(AlK);this.AeY.L(0xFF000000);this.AeY.
Cx(0);this.Ahs.A1(0x3F);this.Ahs.H(AlK);this.Ahs.Cx(1);this.Q4.A1(0x3F);this.Q4.
H(AlK);this.Q4.L(A.jb.CW);this.Q4.Cx(2);this.K6=A.jb.Text;this.J(this.SM,0);this.
J(this.SN,0);this.J(this.AeY,0);this.J(this.Ahs,0);this.J(this.Q4,0);this.SM.Ax(
A.aaL(A.ach.AeT));this.SN.Ax(A.aaL(A.ach.AeT));},_Done:function(){this.__proto__=
A.Core.P;this.SM._Done();this.SN._Done();this.AeY._Done();this.Ahs._Done();this.
Q4._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(
this);this.SM._ReInit();this.SN._ReInit();this.AeY._ReInit();this.Ahs._ReInit();
this.Q4._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.
SM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SN)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AeY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahs)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Q4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalHeadIcon"
};C.ANM={Ci:function(Ad){C.AjZ.Ci.call(this,Ad);if(!!this.AY){var BBu=this.AY.H9(
Ad,12);var BzE=this.AY.SI(Ad,15);this.AbE.R(A._GetAutoObject(A.Device.Helper).Mo(
BzE,A._GetAutoObject(A.Device.Helper).Dq()).toFixed());this.SO.Y(BBu);this.An();
}},_Init:function(aArg){C.AjZ._Init.call(this,aArg);this.__proto__=C.ANM;},_className:
"Application::CalfListAlarmItem"};C.ADX={D1:null,ML:null,_Init:function(aArg){C.
Ui._Init.call(this,aArg);A.acg.Text._Init.call(this.D1={I:this},0);A.acg.Ap._Init.
call(this.ML={I:this},0);this.__proto__=C.ADX;this.D1.H(Ao5);this.D1.LC(true);this.
D1.R(A.aaR(A.acf.A62));this.D1.L(A.jb.Text);this.ML.H(AZS);this.ML.Jk(false);this.
ML.L(A.jb.Text);this.ML.A6(0x12);this.J(this.D1,-2);this.J(this.ML,0);this.D1.S(
A.aaL(A.fl.Ak));this.ML.Ax(A.aaL(A.ach.AEk));},_Done:function(){this.__proto__=C.
Ui;this.D1._Done();this.ML._Done();C.Ui._Done.call(this);},_ReInit:function(){C.
Ui._ReInit.call(this);this.D1._ReInit();this.ML._ReInit();this.D1.R(A.aaR(A.acf.
A62));this.D1.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ui._Mark.call(this,D
);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ML)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeadlineIdAlarm"};C.Ku={Background:null,BY:
null,ADm:0,ACA:0,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Background.L(this.
ADm);this.BY.L(this.ACA);},Axh:function(E){if(this.ADm===E)return;this.ADm=E;this.
An();},AFy:function(E){if(this.ACA===E)return;this.ACA=E;this.An();},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.Ap._Init.call(this.Background={I:this
},0);A.acg.Ap._Init.call(this.BY={I:this},0);this.__proto__=C.Ku;this.H(Ao7);this.
Background.A1(0x3C);this.Background.H(Ao7);this.Background.Cx(1);this.BY.A1(0x3C
);this.BY.H(Ao7);this.ADm=A.jb.E5;this.ACA=A.jb.Text;this.J(this.Background,0);this.
J(this.BY,0);this.Background.Ax(A.aaL(A.ach.Ku));this.BY.Ax(A.aaL(A.ach.Ku));},_Done:
function(){this.__proto__=A.Core.P;this.Background._Done();this.BY._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background.
_ReInit();this.BY._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::ColoredCircle"};C.Am8={Q:null,PO:
null,A8q:false,Bl:function(aSize){C.KZ.Bl.call(this,aSize);this.V.H([].concat(this.
PO.M[2]-this.V.Text.Jn,this.V.M.slice(1,4)));},Aj:function(Ae){C.KZ.Aj.call(this
,Ae);this.PO.L(this.V.AR);},Axm:function(E){if(this.A8q===E)return;this.A8q=E;if(
E)this.PO.R(AZT);else this.PO.R(AI5);},Hh:function(G){var F;if(!!this.Q)this.Axm((
F=this.Q,F[1].call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.Hh],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Hh],E,0);if(!!E)
A.pe([this,this.Hh],this);},_Init:function(aArg){C.KZ._Init.call(this,aArg);A.acg.
Text._Init.call(this.PO={I:this},0);this.__proto__=C.Am8;this.PO.A1(0x34);this.PO.
H(RG);this.PO.R(AI5);this.J(this.PO,0);this.PO.S(A.aaL(A.fl.APf));},_Done:function(
){this.__proto__=C.KZ;this.PO._Done();C.KZ._Done.call(this);},_ReInit:function(){
C.KZ._ReInit.call(this);this.PO._ReInit();},_Mark:function(D){var B;C.KZ._Mark.call(
this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.PO)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::DarkThemeCheckedMenuItem"};C.
APE={DY:function(G){C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aeh(4));},_Init:function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.APE;
},_className:"Application::HeaderAlarmListFilter"};C.AutoRegistrationMode={AutoRegistrationModeToString:
null,Dx:function(){return 3;},C9:function(aIndex){if((aIndex<0)||(aIndex>=3))return-
1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=3))return A.jV;return this.
AutoRegistrationModeToString.BU(aIndex);},D0:function(A8){return A8;},H_:function(
){return 2;},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.AutoRegistrationModeToString.
_Init.call(this.AutoRegistrationModeToString={I:this},0);this.__proto__=C.AutoRegistrationMode;
},_Done:function(){this.__proto__=C.AC;this.AutoRegistrationModeToString._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.AutoRegistrationModeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.AutoRegistrationModeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AutoRegistrationMode"
};C.AQn={Gr:null,Lv:null,Y$:null,Init:function(aArg){this.Lv.R(A._GetAutoObject(
A.acj.Temperature).Amc());},_Init:function(aArg){C.EE._Init.call(this,aArg);A.acg.
Text._Init.call(this.Gr={I:this},0);A.acg.Text._Init.call(this.Lv={I:this},0);A.
acg.Text._Init.call(this.Y$={I:this},0);this.__proto__=C.AQn;this.Background.L(A.
jb.Text);this.Gr.H(AI6);this.Gr.A6(0x11);this.Gr.R(A.aaR(A.acf.Date));this.Gr.L(
A.jb.Bm);this.Lv.H(AZU);this.Lv.A6(0x12);this.Lv.L(A.jb.Bm);this.Y$.H(AZV);this.
Y$.A6(0x12);this.Y$.R(A.aaR(A.acf.Bp));this.Y$.L(A.jb.Bm);this.J(this.Gr,0);this.
J(this.Lv,0);this.J(this.Y$,0);this.Gr.S(A.aaL(A.fl.Ag));this.Lv.S(A.aaL(A.fl.Ag
));this.Y$.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.
EE;this.Gr._Done();this.Lv._Done();this.Y$._Done();C.EE._Done.call(this);},_ReInit:
function(){C.EE._ReInit.call(this);this.Gr._ReInit();this.Lv._ReInit();this.Y$._ReInit(
);this.Gr.R(A.aaR(A.acf.Date));this.Y$.R(A.aaR(A.acf.Bp));this.Gr.S(A.aaL(A.fl.Ag
));this.Lv.S(A.aaL(A.fl.Ag));this.Y$.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.EE._Mark.call(this,D);if((B=this.Gr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Lv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y$)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeadlineTemperatures"};C.TY={Lp:null,Akb:false,Init:function(
aArg){var B;A.zX([this,this.BcI],[B=A._GetAutoObject(A.Device.Device),B.AE9,B.AJr
],0);this.AHh(this);A.pe([this,this.Apb],this);},DG:function(G){var D8=(A.Core.BH.
isPrototypeOf(G)?G:null);switch(D8.CR){case 6:this.OG(this);break;case 7:this.Nc(
this);break;default:D8.MG=true;}},CD:function(G){var B;if(!!this.Lp)this.Lp.CD(this
);C.AB.CD.call(this,G);},E7:function(G){var B;if(!!this.Lp)this.Lp.E7(this);C.AB.
E7.call(this,G);},AnP:function(G){A._GetAutoObject(C.A7).FD();},AHh:function(G){
var B;if(!!this.Lp){this.Lp.E7(this);this.HT(this.Lp);}if(this.Akb)switch(A._GetAutoObject(
A.Device.Device).Ea){case 0:this.Lp=A._NewObject(C.AM6,0);break;case 1:this.Lp=A.
_NewObject(C.AM7,0);break;case 3:this.Lp=A._NewObject(C.AM5,0);break;case 2:this.
Lp=A._NewObject(C.AM8,0);break;default:throw new Error(AI7);}else switch(A._GetAutoObject(
A.Device.Device).Ea){case 0:this.Lp=A._NewObject(C.AM9,0);break;case 1:this.Lp=A.
_NewObject(C.ANg,0);break;case 3:this.Lp=A._NewObject(C.ANa,0);break;case 2:this.
Lp=A._NewObject(C.ANl,0);break;default:throw new Error(AI7);}this.HU(this);this.
J(this.Lp,0);this.Lp.H(Fi);this.Lp.ZN([this,this.A1C]);this.Lp.CD(this);this.Bb(
this.Lp);},BcI:function(s){this.AHh(s);},Bpa:function(G){A._GetAutoObject(A.Device.
Device).Aff(0);},AUH:function(G){A._GetAutoObject(A.Device.Device).Aff(1);},AUG:
function(G){A._GetAutoObject(A.Device.Device).Aff(3);},AUI:function(G){A._GetAutoObject(
A.Device.Device).Aff(2);},HU:function(G){this.N.C5(A.aaL(A.ach.E6));this.N.HA(A.
jV);this.N.CF=[this,this.AnP];this.N.AFL(A.aaL(A.fl.Ak));},Apb:function(s){this.
HU(s);},BnX:function(E){if(this.Akb===E)return;this.Akb=E;A.pe([this,this.BcI],this
);},A$Z:function(G){this.BnX(!this.Akb);},Bpd:function(G){A._GetAutoObject(A.Device.
Device).AV(31,true,A.jV,0,null);},Nc:function(G){},BH8:function(s){this.Nc(s);},
OG:function(G){},BH7:function(s){this.OG(s);},Bga:function(G){var FW=A._GetAutoObject(
A.Device.Device).Ea;FW=FW+1;if(FW>=4)FW=0;A._GetAutoObject(A.Device.Device).Aff(
FW);},BCn:function(G){var FW=A._GetAutoObject(A.Device.Device).Ea;FW=FW-1;if(FW<
0)FW=3;A._GetAutoObject(A.Device.Device).Aff(FW);},Agx:function(G){},A1C:function(
s){this.Agx(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);this.__proto__=
C.TY;this.Background.H(Cg);this.N.Y(true);this.N.O8(true);this.N.O9(true);this.Du(
C.AQc);this.Init(aArg);},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Lp)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::AnimalInfoScreen"
};C.Ea={AQ:null,AttrSet:null,Dp:null,CD:function(G){},AJq:function(s){this.CD(s);
},E7:function(G){A._GetAutoObject(A.Device.Device).Bt.Bk(null);},Ay_:function(s){
this.E7(s);},ZN:function(E){if(A.aa0(this.AQ,E))return;this.AQ=E;this.Dp.BI=E;},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Graphics.AttrSet._Init.call(
this.AttrSet={I:this},0);A.Core.BH._Init.call(this.Dp={I:this},0);this.__proto__=
C.Ea;this.H(RH);this.AttrSet.A_O(A.jb.Gn);this.AttrSet.A_N(A.jb.Ie);this.AttrSet.
AhM(A.jb.Text);this.Dp.Filter=1;this.AttrSet.AhP(A.aaL(A.fl.Ak));this.AttrSet.A_K(
null);},_Done:function(){this.__proto__=A.Core.P;this.AttrSet._Done();this.Dp._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
AttrSet._ReInit();this.Dp._ReInit();this.AttrSet.AhP(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AttrSet)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoContent"};C.AM9={Sb:
null,Abk:null,TX:null,TW:null,Sf:null,QW:null,Sg:null,Sd:null,Se:null,Sc:null,CS:
function(){var B;this.Sb.Ci(this);this.Abk.Ci(this);this.TX.Ci(this);this.TW.Ci(
this);this.Sf.Ci(this);this.QW.Ci(this);this.Sg.Ci(this);this.Sd.Ci(this);this.Se.
Ci(this);this.Sc.Ci(this);},GK:function(G){C.Sh.GK.call(this,G);switch(A._GetAutoObject(
A.Device.Helper).W.AnimalType){case 0:case 2:{this.Sb.Y(true);this.Abk.Y(false);
this.Sd.Y(false);this.Se.Y(false);this.Sc.Y(false);this.Sf.Y(true);this.QW.Y(true
);this.Sg.Y(true);}break;case 1:{this.Sb.Y(false);this.Abk.Y(true);this.Sd.Y(true
);this.Se.Y(true);this.Sc.Y(true);this.Sf.Y(false);this.QW.Y(false);this.Sg.Y(false
);}break;default:A.ab5("%s%e",AlF,A._GetAutoObject(A.Device.Helper).W.AnimalType
);}A.pe([this,this.M9],this);},_Init:function(aArg){C.Sh._Init.call(this,aArg);C.
Sb._Init.call(this.Sb={I:this},0);C.AM4._Init.call(this.Abk={I:this},0);C.TX._Init.
call(this.TX={I:this},0);C.TW._Init.call(this.TW={I:this},0);C.Sf._Init.call(this.
Sf={I:this},0);C.QW._Init.call(this.QW={I:this},0);C.Sg._Init.call(this.Sg={I:this
},0);C.Sd._Init.call(this.Sd={I:this},0);C.Se._Init.call(this.Se={I:this},0);C.Sc.
_Init.call(this.Sc={I:this},0);this.__proto__=C.AM9;this.Sb.H(BC);this.Sb.Af(true
);this.Sb.Bh(false);this.Abk.H(HC);this.Abk.Af(true);this.Abk.Bh(false);this.TX.
H(Pr);this.TX.Af(true);this.TX.Bh(true);this.TW.H(AaB);this.TW.Af(true);this.TW.
Bh(false);this.Sf.H(AlI);this.Sf.Af(true);this.Sf.Bh(true);this.QW.H(AoZ);this.QW.
Af(true);this.QW.Bh(false);this.Sg.H(Ao0);this.Sg.Af(true);this.Sg.Bh(true);this.
Sd.H(Vh);this.Sd.Af(true);this.Sd.Bh(true);this.Se.H(AZW);this.Se.Af(true);this.
Se.Bh(false);this.Sc.H(AZX);this.Sc.Af(true);this.Sc.Bh(true);this.J(this.Sb,0);
this.J(this.Abk,0);this.J(this.TX,0);this.J(this.TW,0);this.J(this.Sf,0);this.J(
this.QW,0);this.J(this.Sg,0);this.J(this.Sd,0);this.J(this.Se,0);this.J(this.Sc,
0);},_Done:function(){this.__proto__=C.Sh;this.Sb._Done();this.Abk._Done();this.
TX._Done();this.TW._Done();this.Sf._Done();this.QW._Done();this.Sg._Done();this.
Sd._Done();this.Se._Done();this.Sc._Done();C.Sh._Done.call(this);},_ReInit:function(
){C.Sh._ReInit.call(this);this.Sb._ReInit();this.Abk._ReInit();this.TX._ReInit();
this.TW._ReInit();this.Sf._ReInit();this.QW._ReInit();this.Sg._ReInit();this.Sd.
_ReInit();this.Se._ReInit();this.Sc._ReInit();this.CS();},_Mark:function(D){var B;
C.Sh._Mark.call(this,D);if((B=this.Sb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Abk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TX)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.TW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sf)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.QW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sg)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Sd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Se).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Sc)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfos"};C.ANl={Alg:function(Mg){if(!Mg)return;var FB=A._NewObject(
A.Device.Filter,0);var H1=A._NewObject(A.Device.Int32FilterCriterion,0);H1.Initialize(
1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CY(H1);var Adt=A._NewObject(
A.Device.Int32FilterCriterion,0);Adt.Initialize(8,2,0,true);FB.CY(Adt);Mg.Bk(FB);
},AEz:function(){if(!A._GetAutoObject(A.Device.Device).Bt)return false;var PE=A.
_GetAutoObject(A.Device.Device).Bt.B8();if(PE<2)return false;var BDO=A._GetAutoObject(
A.Device.Device).Bt.Hx(0,6);var BDP=A._GetAutoObject(A.Device.Device).Bt.Hx(PE-1
,6);var A28=A._NewObject(A.Core.Bp,0);A28.Initialize(BDO);var A5c=A._NewObject(A.
Core.Bp,0);A5c.Initialize(BDP);if((A28.Acm()!==A5c.Acm())||(A28.Year!==A5c.Year)
)return true;else return false;},_Init:function(aArg){C.Abm._Init.call(this,aArg
);this.__proto__=C.ANl;this.AT9(C.AHT);this.AT_(C.AD3);this.ATZ(C.QW);this.Asu(A.
aaR(A.acf.AWG));this.Dm(A.aaR(A.acf.AkI));},_ReInit:function(){C.Abm._ReInit.call(
this);this.Asu(A.aaR(A.acf.AWG));this.Dm(A.aaR(A.acf.AkI));},_className:"Application::AnimalWeights"
};C.ANg={Alg:function(Mg){if(!Mg)return;var FB=A._NewObject(A.Device.Filter,0);var
H1=A._NewObject(A.Device.Int32FilterCriterion,0);H1.Initialize(1,0,A._GetAutoObject(
A.Device.Helper).W.Id,true);FB.CY(H1);var ABO=A._NewObject(A.Device.Int32FilterCriterion
,0);ABO.Initialize(7,2,0,true);FB.CY(ABO);Mg.Bk(FB);},AEz:function(){return A._GetAutoObject(
A.Device.Device).Bt.B8()>0;},_Init:function(aArg){C.Abm._Init.call(this,aArg);this.
__proto__=C.ANg;this.AT9(C.AV3);this.AT_(C.AQn);this.ATZ(C.TX);this.Asu(A.aaR(A.
acf.A8O));this.Dm(A.aaR(A.acf.Asa));},_ReInit:function(){C.Abm._ReInit.call(this
);this.Asu(A.aaR(A.acf.A8O));this.Dm(A.aaR(A.acf.Asa));},_className:"Application::AnimalTemperatures"
};C.AU8={V0:null,V1:null,Ye:null,Ag5:null,KL:null,AP:null,A$:null,Ec:null,LF:null
,Aoj:null,K7:null,K8:null,Z7:null,Z8:null,Init:function(aArg){},Bl:function(aSize
){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.Background.M,((aSize[0]*
60)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[
2]-1,0,this.V.M[2]+1,aSize[1]]);this.KL.H([this.V.M[2],0,this.Background.M[2],aSize[
1]]);this.A$.H([this.Background.M[2]-1,0,this.Background.M[2]+1,aSize[1]]);this.
V0.H([this.Background.M[2],0,this.Background.M[2]+22,aSize[1]]);this.Ec.H([this.
V0.M[2]-1,0,this.V0.M[2]+1,aSize[1]]);this.V1.H([this.V0.M[2],0,this.V0.M[2]+22,
aSize[1]]);this.LF.H([this.V1.M[2]-1,0,this.V1.M[2]+1,aSize[1]]);this.Ye.H([this.
V1.M[2],0,this.V1.M[2]+22,aSize[1]]);this.Aoj.H([this.Ye.M[2]-1,0,this.Ye.M[2]+1
,aSize[1]]);this.Ag5.H([this.Ye.M[2],0,aSize[0],aSize[1]]);this.K7.H(this.V0.M);
this.K8.H(this.V1.M);this.Z7.H(this.Ye.M);this.Z8.H(this.Ag5.M);},Aj:function(Ae
){C.Ba.Aj.call(this,Ae);this.KL.L(this.V.AR);},Ci:function(Ad){if(!this.AY)return;
this.Hu=Ad;if(!!this.AY){var Al5=this.AY.Hx(Ad,6);var A2o=this.AY.Jf(Ad,3);var A24=
this.AY.Jf(Ad,2);var A23=this.AY.Jf(Ad,5);var A42=this.AY.Jf(Ad,4);this.T(A._GetAutoObject(
A.acj.K0).ADt(Al5));this.KL.R(A._GetAutoObject(A.acj.K0).A7F(Al5));this.V0.L(A._GetAutoObject(
A.acj.Assessment).QK(A2o));this.V1.L(A._GetAutoObject(A.acj.Assessment).QK(A24));
this.Ye.L(A._GetAutoObject(A.acj.Assessment).QK(A23));this.Ag5.L(A._GetAutoObject(
A.acj.Assessment).QK(A42));this.K7.L(A._GetAutoObject(A.acj.Assessment).XQ(A2o));
this.K8.L(A._GetAutoObject(A.acj.Assessment).XQ(A24));this.Z7.L(A._GetAutoObject(
A.acj.Assessment).XQ(A23));this.Z8.L(A._GetAutoObject(A.acj.Assessment).XQ(A42));
this.K7.Y(A2o===5);this.K8.Y(A24===5);this.Z7.Y(A23===5);this.Z8.Y(A42===5);this.
An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.
V0={I:this},0);A.acg.AL._Init.call(this.V1={I:this},0);A.acg.AL._Init.call(this.
Ye={I:this},0);A.acg.AL._Init.call(this.Ag5={I:this},0);A.acg.Text._Init.call(this.
KL={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.
A$={I:this},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.AL._Init.call(this.
LF={I:this},0);A.acg.AL._Init.call(this.Aoj={I:this},0);A.acg.Text._Init.call(this.
K7={I:this},0);A.acg.Text._Init.call(this.K8={I:this},0);A.acg.Text._Init.call(this.
Z7={I:this},0);A.acg.Text._Init.call(this.Z8={I:this},0);this.__proto__=C.AU8;this.
V.H(NI);this.V0.H(AZY);this.V1.H(AZZ);this.Ye.H(AZ0);this.Ag5.H(AZ1);this.KL.R(Pq
);this.KL.L(A.jb.Text);this.AP.L(A.jb.Bc);this.A$.L(A.jb.Bc);this.Ec.L(A.jb.Bc);
this.LF.L(A.jb.Bc);this.Aoj.L(A.jb.Bc);this.K7.H(AZ2);this.K7.R(RJ);this.K8.H(AZ3
);this.K8.R(RJ);this.Z7.H(AZ4);this.Z7.R(RJ);this.Z8.H(AZ5);this.Z8.R(RJ);this.J(
this.V0,0);this.J(this.V1,0);this.J(this.Ye,0);this.J(this.Ag5,0);this.J(this.KL
,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.LF,0);this.
J(this.Aoj,0);this.J(this.K7,0);this.J(this.K8,0);this.J(this.Z7,0);this.J(this.
Z8,0);this.KL.S(A.aaL(A.fl.Ag));this.K7.S(A.aaL(A.fl.Ag));this.K8.S(A.aaL(A.fl.Ag
));this.Z7.S(A.aaL(A.fl.Ag));this.Z8.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.V0._Done();this.V1._Done();this.Ye._Done();this.Ag5._Done(
);this.KL._Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.LF._Done(
);this.Aoj._Done();this.K7._Done();this.K8._Done();this.Z7._Done();this.Z8._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.V0._ReInit(
);this.V1._ReInit();this.Ye._ReInit();this.Ag5._ReInit();this.KL._ReInit();this.
AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.LF._ReInit();this.Aoj._ReInit(
);this.K7._ReInit();this.K8._ReInit();this.Z7._ReInit();this.Z8._ReInit();this.KL.
S(A.aaL(A.fl.Ag));this.K7.S(A.aaL(A.fl.Ag));this.K8.S(A.aaL(A.fl.Ag));this.Z7.S(
A.aaL(A.fl.Ag));this.Z8.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(
this,D);if((B=this.V0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V1)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Ye)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ag5)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.KL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LF)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aoj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K7)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.K8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z7)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Z8)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RatingListItem"};C.AQl={Gr:null,Zf:null,Zb:null,Zc:null,Zd:null,Ze:
null,_Init:function(aArg){C.EE._Init.call(this,aArg);A.acg.Text._Init.call(this.
Gr={I:this},0);A.acg.Text._Init.call(this.Zf={I:this},0);A.acg.Text._Init.call(this.
Zb={I:this},0);A.acg.Text._Init.call(this.Zc={I:this},0);A.acg.Text._Init.call(this.
Zd={I:this},0);A.acg.Text._Init.call(this.Ze={I:this},0);this.__proto__=C.AQl;this.
Background.L(A.jb.Text);this.Gr.H(AI6);this.Gr.A6(0x11);this.Gr.R(A.aaR(A.acf.Date
));this.Gr.L(A.jb.Bm);this.Zf.H(AIY);this.Zf.A6(0x12);this.Zf.R(A.aaR(A.acf.Bp));
this.Zf.L(A.jb.Bm);this.Zb.H(AZ6);this.Zb.A6(0x12);this.Zb.R(A.aaR(A.acf.AU_));this.
Zb.L(A.jb.Bm);this.Zc.H(AZ7);this.Zc.A6(0x12);this.Zc.R(A.aaR(A.acf.AU$));this.Zc.
L(A.jb.Bm);this.Zd.H(AZ8);this.Zd.A6(0x12);this.Zd.R(A.aaR(A.acf.APb));this.Zd.L(
A.jb.Bm);this.Ze.H(AZ9);this.Ze.A6(0x12);this.Ze.R(A.aaR(A.acf.AOa));this.Ze.L(A.
jb.Bm);this.J(this.Gr,0);this.J(this.Zf,0);this.J(this.Zb,0);this.J(this.Zc,0);this.
J(this.Zd,0);this.J(this.Ze,0);this.Gr.S(A.aaL(A.fl.Ag));this.Zf.S(A.aaL(A.fl.Ag
));this.Zb.S(A.aaL(A.fl.Ag));this.Zc.S(A.aaL(A.fl.Ag));this.Zd.S(A.aaL(A.fl.Ag));
this.Ze.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.EE;this.Gr._Done();
this.Zf._Done();this.Zb._Done();this.Zc._Done();this.Zd._Done();this.Ze._Done();
C.EE._Done.call(this);},_ReInit:function(){C.EE._ReInit.call(this);this.Gr._ReInit(
);this.Zf._ReInit();this.Zb._ReInit();this.Zc._ReInit();this.Zd._ReInit();this.Ze.
_ReInit();this.Gr.R(A.aaR(A.acf.Date));this.Zf.R(A.aaR(A.acf.Bp));this.Zb.R(A.aaR(
A.acf.AU_));this.Zc.R(A.aaR(A.acf.AU$));this.Zd.R(A.aaR(A.acf.APb));this.Ze.R(A.
aaR(A.acf.AOa));this.Gr.S(A.aaL(A.fl.Ag));this.Zf.S(A.aaL(A.fl.Ag));this.Zb.S(A.
aaL(A.fl.Ag));this.Zc.S(A.aaL(A.fl.Ag));this.Zd.S(A.aaL(A.fl.Ag));this.Ze.S(A.aaL(
A.fl.Ag));},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.Gr)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Zf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Zb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zc)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Zd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ze)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeadlineRatings"};C.ANa={Alg:function(Mg){if(!Mg)return;
var FB=A._NewObject(A.Device.Filter,0);var H1=A._NewObject(A.Device.Int32FilterCriterion
,0);H1.Initialize(1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CY(H1);var
ABv=A._NewObject(A.Device.AssessmentFilterCriterion,0);ABv.Initialize(3,5,0,true
);FB.CY(ABv);Mg.Bk(FB);},AEz:function(){if(!A._GetAutoObject(A.Device.Device).Bt
)return false;return A._GetAutoObject(A.Device.Device).Bt.B8()>0;},_Init:function(
aArg){C.Abm._Init.call(this,aArg);this.__proto__=C.ANa;this.AT9(C.AU8);this.AT_(
C.AQl);this.ATZ(C.TW);this.Asu(A.aaR(A.acf.Ax3));this.Dm(A.aaR(A.acf.AnO));},_ReInit:
function(){C.Abm._ReInit.call(this);this.Asu(A.aaR(A.acf.Ax3));this.Dm(A.aaR(A.acf.
AnO));},_className:"Application::AnimalRatings"};C.IQ={B_:null,Z:null,V:null,UR:
5,T:function(E){C.Jc.T.call(this,E);this.V.R(E);},Dh:function(E){C.Jc.Dh.call(this
,E);this.V.L(E);},S:function(E){if(this.B_===E)return;this.B_=E;this.V.S(this.B_
);},Avt:function(G){var B;var NV=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NV)return;
if(((B=NV.De(0x1))[2]-B[0])>((B=NV.M)[2]-B[0]))this.S(A.aaL(A.fl.HN));},KG:function(
E){if(this.UR===E)return;this.UR=E;this.Z.H([].concat(E,this.Z.M.slice(1,4)));},
ABp:function(G){A.pe([this,this.Avt],this);},_Init:function(aArg){C.Jc._Init.call(
this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);A.acg.Text._Init.call(this.V={
I:this},0);this.__proto__=C.IQ;this.Z.A1(0x3F);this.Z.H(AI8);this.Z.A$G(5);this.
Z.J6(3);this.V.A1(0x34);this.V.H(AaD);this.V.Jk(true);this.V.A6(0x11);this.V.L(A.
jb.Text);this.V.Af(true);this.J(this.Z,0);this.J(this.V,0);this.Z.Eq=[this,this.
ABp];this.V.S(A.aaL(A.fl.Ky));},_Done:function(){this.__proto__=C.Jc;this.Z._Done(
);this.V._Done();C.Jc._Done.call(this);},_ReInit:function(){C.Jc._ReInit.call(this
);this.Z._ReInit();this.V._ReInit();this.V.S(A.aaL(A.fl.Ky));},_Mark:function(D){
var B;C.Jc._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoItem"};C.Sb={Age:0,Aj:function(Ae){C.FC.
Aj.call(this,Ae);this.T(A.aaR(A.acf.R_));if(this.Age>=0)this.KI((this.Age.toFixed(
)+CK)+A.aaR(A.acf.Kv));else this.KI(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.
Ci.call(this,G);if(!A._GetAutoObject(A.Device.Helper).W.DateOfBirth)this.Age=-1;
else this.Age=A._GetAutoObject(A.Device.Helper).W.R_();this.An();},_Init:function(
aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Sb;},_className:"Application::AnimalInfoItemAge"
};C.Sf={A5J:0,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.AfQ));if(
this.A5J>0)this.KI((A._GetAutoObject(A.Device.Converter).Alv(this.A5J)+CK)+A._GetAutoObject(
A.acj.DV).Agr());else this.KI(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.Ci.call(
this,G);this.A5J=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight;this.An();},
_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Sf;},_className:
"Application::AnimalInfoItemWeight"};C.TX={Z:null,Em:null,EA:null,Fh:null,Qi:null
,Fg:null,Qj:null,AjF:0,PD:0,CS:function(){this.An();},Aj:function(Ae){C.JW.Aj.call(
this,Ae);this.T(A.aaR(A.acf.Bja));this.Fh.R(this.AjF.toFixed());this.Fg.R(this.PD.
toFixed());if(!!this.AjF||!!this.PD)this.Qj.R(AZ_+(this.AjF+this.PD).toFixed());
else this.Qj.R(A.aaR(A.acf.AS4));},Ci:function(G){C.JW.Ci.call(this,G);var Aln;Aln=
A._GetAutoObject(A.Device.Helper).Bkf(A._GetAutoObject(A.Device.Device).Bt,9,A._GetAutoObject(
A.Device.Helper).W.Id,0,0);this.AjF=Aln.Get(2);this.PD=Aln.Get(1);this.An();},Dh:
function(E){C.JW.Dh.call(this,E);this.Qi.L(E);this.Qj.L(E);},Ats:function(G){if(
!!this.AjF||!!this.PD){this.Fh.Y(true);this.Qi.Y(true);this.Fg.Y(true);}else{this.
Fh.Y(false);this.Qi.Y(false);this.Fg.Y(false);}this.Em.H(this.Fh.M);this.Em.Y(this.
Fh.Ft());this.EA.H(this.Fg.M);this.EA.Y(this.Fg.Ft());},Avt:function(G){var B;var
NV=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NV)return;if(((B=NV.De(0x1))[2]-B[0])>((
B=NV.M)[2]-B[0])){this.Fg.S(A.aaL(A.fl.Ak));this.Qi.S(A.aaL(A.fl.Ak));this.Fh.S(
A.aaL(A.fl.Ak));this.Qj.S(A.aaL(A.fl.Ak));}},ABp:function(G){A.pe([this,this.Avt
],this);},_Init:function(aArg){C.JW._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.acg.AL._Init.call(this.EA={
I:this},0);A.acg.Text._Init.call(this.Fh={I:this},0);A.acg.Text._Init.call(this.
Qi={I:this},0);A.acg.Text._Init.call(this.Fg={I:this},0);A.acg.Text._Init.call(this.
Qj={I:this},0);this.__proto__=C.TX;this.Z.H(AyY);this.Z.BoU(0);this.Z.J6(3);this.
Em.H(AZ$);this.Em.L(A.jb.Ie);this.EA.H(AyW);this.EA.L(A.jb.Gn);this.Fh.A1(0x34);
this.Fh.H(AaD);this.Fh.Hp(2);this.Fh.Jk(true);this.Fh.R(Vj);this.Fh.L(A.jb.Text);
this.Fh.Af(true);this.Qi.A1(0x34);this.Qi.H(AaD);this.Qi.Jk(true);this.Qi.R(AIP);
this.Qi.L(A.jb.Text);this.Qi.Af(true);this.Fg.A1(0x34);this.Fg.H(AaD);this.Fg.Hp(
2);this.Fg.Jk(true);this.Fg.R(Vj);this.Fg.L(A.jb.Bm);this.Fg.Af(true);this.Qj.A1(
0x34);this.Qj.H(AaD);this.Qj.Jk(true);this.Qj.R(Pq);this.Qj.L(A.jb.Text);this.Qj.
Af(true);this.J(this.Z,0);this.J(this.Em,0);this.J(this.EA,0);this.J(this.Fh,0);
this.J(this.Qi,0);this.J(this.Fg,0);this.J(this.Qj,0);this.Z.Eq=[this,this.ABp];
this.Fh.Rn([this,this.Ats]);this.Fh.S(A.aaL(A.fl.Ag));this.Qi.S(A.aaL(A.fl.Ag));
this.Fg.Rn([this,this.Ats]);this.Fg.S(A.aaL(A.fl.Ag));this.Qj.S(A.aaL(A.fl.Ag));
},_Done:function(){this.__proto__=C.JW;this.Z._Done();this.Em._Done();this.EA._Done(
);this.Fh._Done();this.Qi._Done();this.Fg._Done();this.Qj._Done();C.JW._Done.call(
this);},_ReInit:function(){C.JW._ReInit.call(this);this.Z._ReInit();this.Em._ReInit(
);this.EA._ReInit();this.Fh._ReInit();this.Qi._ReInit();this.Fg._ReInit();this.Qj.
_ReInit();this.Fh.S(A.aaL(A.fl.Ag));this.Qi.S(A.aaL(A.fl.Ag));this.Fg.S(A.aaL(A.
fl.Ag));this.Qj.S(A.aaL(A.fl.Ag));this.CS();},_Mark:function(D){var B;C.JW._Mark.
call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.EA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fh
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Qi)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Fg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Qj)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoItemTemperatureRatings"};C.QW={F_:0,Ij:0
,A3x:false,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A0a+A.aaR(A.acf.AHO));if(
this.A3x){this.KI((A._GetAutoObject(A.Device.Converter).Tr(this.F_,2,true)+CK)+A.
_GetAutoObject(A.acj.DV).AaS());this.Background.L(A._GetAutoObject(A.acj.DV).AAj(
this.F_,this.Ij));this.Dh(A._GetAutoObject(A.acj.DV).AAl(this.F_,this.Ij));}else{
this.KI(A.aaR(A.acf.Unknown));this.Background.L(A.jb.CM);this.Dh(A.jb.Text);}},Ci:
function(G){C.FC.Ci.call(this,G);var LU=A._GetAutoObject(A.Device.Helper).Mo(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing
);if(!!LU){this.A3x=true;this.F_=A._GetAutoObject(A.acj.DV).Al2(LU,A._GetAutoObject(
A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(A.Device.Helper).W.LastBodyWeight
);}else{this.A3x=false;this.F_=0;}this.Ij=A._GetAutoObject(A.Device.Helper).W.AnimalType;
this.An();},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.QW;
},_className:"Application::AnimalInfoItemAvgWeightGain"};C.TW={Z:null,Ga:null,Em:
null,EA:null,M0:null,Fh:null,Fg:null,Pg:null,AaU:0,AjF:0,PD:0,CS:function(){this.
An();},Aj:function(Ae){C.JW.Aj.call(this,Ae);this.T(A.aaR(A.acf.Ax3));this.M0.R(
this.AaU.toFixed());this.Fh.R(this.AjF.toFixed());this.Fg.R(this.PD.toFixed());}
,Ci:function(G){C.JW.Ci.call(this,G);var Aln;Aln=A._GetAutoObject(A.Device.Helper
).A7L(A._GetAutoObject(A.Device.Device).Bt,A._GetAutoObject(A.Device.Helper).W.Id
,0,0);this.AaU=Aln.Get(3);this.AjF=Aln.Get(2);this.PD=Aln.Get(1);this.An();},Ats:
function(G){if((!!this.AaU||!!this.AjF)||!!this.PD){this.M0.Y(true);this.Fh.Y(true
);this.Fg.Y(true);this.Pg.Y(false);}else{this.M0.Y(false);this.Fh.Y(false);this.
Fg.Y(false);this.Pg.Y(true);}this.Ga.H(this.M0.M);this.Ga.Y(this.M0.Ft());this.Em.
H(this.Fh.M);this.Em.Y(this.Fh.Ft());this.EA.H(this.Fg.M);this.EA.Y(this.Fg.Ft()
);},Avt:function(G){var B;var NV=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NV)return;
if(((B=NV.De(0x1))[2]-B[0])>((B=NV.M)[2]-B[0])){this.Fg.S(A.aaL(A.fl.Ak));this.Fh.
S(A.aaL(A.fl.Ak));this.M0.S(A.aaL(A.fl.Ak));}},ABp:function(G){A.pe([this,this.Avt
],this);},_Init:function(aArg){C.JW._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);A.acg.AL._Init.call(this.Ga={I:this},0);A.acg.AL._Init.call(this.Em={
I:this},0);A.acg.AL._Init.call(this.EA={I:this},0);A.acg.Text._Init.call(this.M0={
I:this},0);A.acg.Text._Init.call(this.Fh={I:this},0);A.acg.Text._Init.call(this.
Fg={I:this},0);A.acg.Text._Init.call(this.Pg={I:this},0);this.__proto__=C.TW;this.
Z.A1(0x3F);this.Z.H(AyY);this.Z.A$G(5);this.Z.J6(3);this.Ga.H(A0b);this.Ga.L(A.jb.
E5);this.Em.H(AI9);this.Em.L(A.jb.Ie);this.EA.H(A0c);this.EA.L(A.jb.Gn);this.M0.
A1(0x3C);this.M0.H(AaD);this.M0.Hp(2);this.M0.Jk(true);this.M0.R(Vj);this.M0.L(A.
jb.Text);this.M0.Af(true);this.Fh.A1(0x3C);this.Fh.H(AaD);this.Fh.Hp(2);this.Fh.
Jk(true);this.Fh.R(Vj);this.Fh.L(A.jb.Text);this.Fh.Af(true);this.Fg.A1(0x3C);this.
Fg.H(AaD);this.Fg.Hp(2);this.Fg.Jk(true);this.Fg.R(Vj);this.Fg.L(A.jb.Bm);this.Fg.
Af(true);this.Pg.A1(0x34);this.Pg.H(AaD);this.Pg.Jk(true);this.Pg.A6(0x11);this.
Pg.R(A.aaR(A.acf.AS4));this.Pg.L(A.jb.Text);this.Pg.Af(true);this.Pg.Y(false);this.
J(this.Z,0);this.J(this.Ga,0);this.J(this.Em,0);this.J(this.EA,0);this.J(this.M0
,0);this.J(this.Fh,0);this.J(this.Fg,0);this.J(this.Pg,0);this.Z.Eq=[this,this.ABp
];this.M0.Rn([this,this.Ats]);this.M0.S(A.aaL(A.fl.Ag));this.Fh.Rn([this,this.Ats
]);this.Fh.S(A.aaL(A.fl.Ag));this.Fg.Rn([this,this.Ats]);this.Fg.S(A.aaL(A.fl.Ag
));this.Pg.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.JW;this.Z._Done(
);this.Ga._Done();this.Em._Done();this.EA._Done();this.M0._Done();this.Fh._Done(
);this.Fg._Done();this.Pg._Done();C.JW._Done.call(this);},_ReInit:function(){C.JW.
_ReInit.call(this);this.Z._ReInit();this.Ga._ReInit();this.Em._ReInit();this.EA.
_ReInit();this.M0._ReInit();this.Fh._ReInit();this.Fg._ReInit();this.Pg._ReInit(
);this.Pg.R(A.aaR(A.acf.AS4));this.M0.S(A.aaL(A.fl.Ag));this.Fh.S(A.aaL(A.fl.Ag)
);this.Fg.S(A.aaL(A.fl.Ag));this.Pg.S(A.aaL(A.fl.Ag));this.CS();},_Mark:function(
D){var B;C.JW._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ga)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.M0)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Fh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fg)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Pg)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoItemRatings"};C.AMU={_Init:function(aArg){C.AqT._Init.call(
this,aArg);this.__proto__=C.AMU;this.A5U=1;this.RB.Co(A.aaL(A.fl.Ak));},_ReInit:
function(){C.AqT._ReInit.call(this);this.RB.Co(A.aaL(A.fl.Ak));},_className:"Application::AnimalActionActionsScreen"
};C.ARQ={O3:null,I1:null,Ia:null,IZ:null,Gz:null,Amt:function(G){A.pe([this,this.
BBU],this);},BBU:function(G){A._GetAutoObject(C.A7).Cc(3);},_Init:function(aArg){
C.Ch._Init.call(this,aArg);C.O3._Init.call(this.O3={I:this},0);C.BW._Init.call(this.
I1={I:this},0);C.Tc._Init.call(this.Ia={I:this},0);C.AHe._Init.call(this.IZ={I:this
},0);C.Rt._Init.call(this.Gz={I:this},0);this.__proto__=C.ARQ;var B;this.Jl(A.aaR(
A.acf.BaI));this.I1.H(Ain);this.I1.Af(true);this.I1.T(A.aaR(A.acf.Language));this.
I1.A$o(100);this.Ia.H(Vi);this.Ia.Af(true);this.Ia.T(A.aaR(A.acf.Date));this.Ia.
Bh(true);this.IZ.H(AaC);this.IZ.Af(true);this.IZ.T(A.aaR(A.acf.Bp));this.Gz.H(Aim
);this.Gz.Af(true);this.Gz.Y(true);this.Gz.T(A.aaR(A.acf.AGN));this.Gz.Bh(true);
this.Gz.AsF(false);this.Gz.A$w(true);this.Iz(this.Z,-1);this.Iz(this.Ay,-1);this.
J(this.I1,0);this.J(this.Ia,0);this.J(this.IZ,0);this.J(this.Gz,0);this.I1.ZL(A.
aaL(A.fl.H8));this.I1.ZM(A.aaL(A.fl.H8));this.I1.Au([B=this.O3,B.Cb,B.Cd]);this.
I1.CI(this.O3);this.Ia.Acn([B=this.Ia,B.F0]);this.Ia.FU([this,this.D2,this.Gv]);
this.Ia.AkX(A.aaL(A.ach.Edit));this.Ia.Act([B=A._GetAutoObject(A.Device.Helper),
B.Vk,B.Vn]);this.IZ.Acn([B=this.IZ,B.F0]);this.IZ.FU([this,this.D2,this.Gv]);this.
IZ.AkX(A.aaL(A.ach.Edit));this.IZ.Act([B=A._GetAutoObject(A.Device.Helper),B.Vk,
B.Vn]);this.Gz.Acn([B=this.Gz,B.F0]);this.Gz.FU([this,this.D2,this.Gv]);this.Gz.
AkX(A.aaL(A.ach.Edit));this.Gz.Au([B=A._GetAutoObject(A.Device.Device),B.ATu,B.A1k
]);},_Done:function(){this.__proto__=C.Ch;this.O3._Done();this.I1._Done();this.Ia.
_Done();this.IZ._Done();this.Gz._Done();C.Ch._Done.call(this);},_ReInit:function(
){C.Ch._ReInit.call(this);this.O3._ReInit();this.I1._ReInit();this.Ia._ReInit();
this.IZ._ReInit();this.Gz._ReInit();this.Jl(A.aaR(A.acf.BaI));this.I1.T(A.aaR(A.
acf.Language));this.Ia.T(A.aaR(A.acf.Date));this.IZ.T(A.aaR(A.acf.Bp));this.Gz.T(
A.aaR(A.acf.AGN));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.O3
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I1)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ia)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IZ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gz)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InitializationSettingsScreen"
};C.Abm={Bg:null,FG:null,Anr:null,Am$:null,Sz:null,A77:A.jV,K1:A.jV,ASj:null,ASk:
null,ADW:null,CD:function(G){var B;C.Ea.CD.call(this,G);A.zX([this,this.A37],[B=
A._GetAutoObject(A.Device.Helper).W,B.Rk,B.OnSetId],0);this.A37(this);},E7:function(
G){var B;A.z$([this,this.A37],[B=A._GetAutoObject(A.Device.Helper).W,B.Rk,B.OnSetId
],0);C.Ea.E7.call(this,G);},ZN:function(E){C.Ea.ZN.call(this,E);if(A.aa0(this.AQ
,E))return;if(!!this.Bg)this.Bg.ZN(E);},AT9:function(E){if(this.ASj===E)return;this.
ASj=E;if(!!this.Bg)this.Bg.Oh(E);},AT_:function(E){if(this.ASk===E)return;this.ASk=
E;this.Bqp(this);},ATZ:function(E){if(this.ADW===E)return;this.ADW=E;A.pe([this,
this.Bqo],this);},Asu:function(E){if(this.A77===E)return;this.A77=E;this.Sz.R(E);
},Dm:function(E){if(this.K1===E)return;this.K1=E;if(!!this.Bg)this.Bg.Dm(E);},Alg:
function(Mg){A.ab5("%s",AI_);},AEz:function(){A.ab5("%s",AlG);return false;},Ax$:
function(G){if(!!this.Bg)this.HT(this.Bg);this.Bg=A._NewObject(C.Gj,0);this.Bg.H(
AtL);this.Bg.ZJ(A._GetAutoObject(A.Device.Device).Bt);this.Bg.Dm(this.K1);this.Bg.
Oh(this.ASj);this.Bg.ZN(this.AQ);this.J(this.Bg,0);this.Bb(this.Bg);},Bqp:function(
G){var B;if(!!this.FG)this.HT(this.FG);this.FG=(C.EE.isPrototypeOf(B=A._NewObject(
this.ASk,0))?B:null);this.FG.H(HC);this.J(this.FG,0);},Bqo:function(G){var B;if(
!!this.Anr)this.HT(this.Anr);if(!!this.ADW&&this.AEz()){this.Anr=(C.Jc.isPrototypeOf(
B=A._NewObject(this.ADW,0))?B:null);this.Anr.H(BC);this.Anr.Bh(false);this.J(this.
Anr,0);this.Sz.Y(false);}else this.Sz.Y(true);},A37:function(G){this.Alg(A._GetAutoObject(
A.Device.Device).Bt);this.Ax$(this);},_Init:function(aArg){C.Ea._Init.call(this,
aArg);A.acg.AL._Init.call(this.Am$={I:this},0);C.CG._Init.call(this.Sz={I:this},
0);this.__proto__=C.Abm;this.Am$.H(BC);this.Am$.L(A.jb.CM);this.Sz.H(AIl);this.Sz.
A6(0x11);this.Sz.L(A.jb.Text);this.J(this.Am$,0);this.J(this.Sz,0);this.Sz.S(A.aaL(
A.fl.Ky));this.Sz.AZ(A.aaL(A.fl.HN));},_Done:function(){this.__proto__=C.Ea;this.
Am$._Done();this.Sz._Done();C.Ea._Done.call(this);},_ReInit:function(){C.Ea._ReInit.
call(this);this.Am$._ReInit();this.Sz._ReInit();this.Sz.S(A.aaL(A.fl.Ky));this.Sz.
AZ(A.aaL(A.fl.HN));},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.
Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.FG)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Anr)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Am$)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Sz)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoTable"
};C.Kt={AnimalListContentToString:null,Init:function(aArg){var B;A.zX([this,this.
BdF],[B=A._GetAutoObject(A.Device.Device),B.AE_,B.AJs],0);A.pe([this,this.BdF],this
);},Dx:function(){return 5;},Ge:function(aIndex){return this.AnimalListContentToString.
BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).ZH(E);},BdF:function(G){this.Q=A._GetAutoObject(A.Device.Device).WeightRecordingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.AnimalListContentToString._Init.call(this.AnimalListContentToString={
I:this},0);this.__proto__=C.Kt;this.BL.Set(0,0);this.BL.Set(1,14);this.BL.Set(2,
1);this.BL.Set(3,2);this.BL.Set(4,3);this.Init(aArg);},_Done:function(){this.__proto__=
C.Cp;this.AnimalListContentToString._Done();C.Cp._Done.call(this);},_ReInit:function(
){C.Cp._ReInit.call(this);this.AnimalListContentToString._ReInit();},_Mark:function(
D){var B;C.Cp._Mark.call(this,D);if((B=this.AnimalListContentToString)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalListContent"};C.ASp={I1:null
,Zq:null,Zz:null,Zw:null,ZA:null,Zr:null,Zu:null,Zx:null,Zy:null,Zt:null,O3:null
,_Init:function(aArg){C.Ch._Init.call(this,aArg);C.BW._Init.call(this.I1={I:this
},0);C.Nx._Init.call(this.Zq={I:this},0);C.Nx._Init.call(this.Zz={I:this},0);C.Nx.
_Init.call(this.Zw={I:this},0);C.Nx._Init.call(this.ZA={I:this},0);C.Nx._Init.call(
this.Zr={I:this},0);C.Nx._Init.call(this.Zu={I:this},0);C.Nx._Init.call(this.Zx={
I:this},0);C.Nx._Init.call(this.Zy={I:this},0);C.Nx._Init.call(this.Zt={I:this},
0);C.O3._Init.call(this.O3={I:this},0);this.__proto__=C.ASp;var B;this.Jl(A.aaR(
A.acf.Settings));this.I1.H(Ain);this.I1.Af(true);this.I1.T(A.aaR(A.acf.Language)
);this.I1.A$o(100);this.Zq.H(AtM);this.Zq.Af(true);this.Zq.T(A.aaR(A.acf.AC7));this.
Zq.Nz(16);this.Zz.H(AtN);this.Zz.Af(true);this.Zz.T(A.aaR(A.acf.AHI));this.Zz.Nz(
22);this.Zw.H(AtO);this.Zw.Af(true);this.Zw.T(A.aaR(A.acf.Temperature));this.Zw.
Nz(17);this.ZA.H(AyZ);this.ZA.Af(true);this.ZA.T(A.aaR(A.acf.AC4));this.ZA.Nz(42
);this.Zr.H(Ao8);this.Zr.Af(true);this.Zr.T(A.aaR(A.acf.Device));this.Zr.Nz(18);
this.Zu.H(Ao8);this.Zu.Af(true);this.Zu.T(A.aaR(A.acf.As2));this.Zu.Nz(19);this.
Zx.H(A0d);this.Zx.Af(true);this.Zx.T(A.aaR(A.acf.LinkTransponder));this.Zx.Nz(89
);this.Zy.H(A0e);this.Zy.Af(true);this.Zy.T(A.aaR(A.acf.UnlinkTransponder));this.
Zy.Nz(95);this.Zt.H(AyQ);this.Zt.Af(true);this.Zt.T(A.aaR(A.acf.ADk));this.Zt.Nz(
76);this.J(this.I1,0);this.J(this.Zq,0);this.J(this.Zz,0);this.J(this.Zw,0);this.
J(this.ZA,0);this.J(this.Zr,0);this.J(this.Zu,0);this.J(this.Zx,0);this.J(this.Zy
,0);this.J(this.Zt,0);this.I1.ZL(A.aaL(A.fl.H8));this.I1.ZM(A.aaL(A.fl.H8));this.
I1.Au([B=this.O3,B.Cb,B.Cd]);this.I1.CI(this.O3);this.Zq.AQ=[B=this.Zq,B.ND];this.
Zz.AQ=[B=this.Zz,B.ND];this.Zw.AQ=[B=this.Zw,B.ND];this.ZA.AQ=[B=this.ZA,B.ND];this.
Zr.AQ=[B=this.Zr,B.ND];this.Zu.AQ=[B=this.Zu,B.ND];this.Zx.AQ=[B=this.Zx,B.ND];this.
Zy.AQ=[B=this.Zy,B.ND];this.Zt.AQ=[B=this.Zt,B.ND];},_Done:function(){this.__proto__=
C.Ch;this.I1._Done();this.Zq._Done();this.Zz._Done();this.Zw._Done();this.ZA._Done(
);this.Zr._Done();this.Zu._Done();this.Zx._Done();this.Zy._Done();this.Zt._Done(
);this.O3._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this
);this.I1._ReInit();this.Zq._ReInit();this.Zz._ReInit();this.Zw._ReInit();this.ZA.
_ReInit();this.Zr._ReInit();this.Zu._ReInit();this.Zx._ReInit();this.Zy._ReInit(
);this.Zt._ReInit();this.O3._ReInit();this.Jl(A.aaR(A.acf.Settings));this.I1.T(A.
aaR(A.acf.Language));this.Zq.T(A.aaR(A.acf.AC7));this.Zz.T(A.aaR(A.acf.AHI));this.
Zw.T(A.aaR(A.acf.Temperature));this.ZA.T(A.aaR(A.acf.AC4));this.Zr.T(A.aaR(A.acf.
Device));this.Zu.T(A.aaR(A.acf.As2));this.Zx.T(A.aaR(A.acf.LinkTransponder));this.
Zy.T(A.aaR(A.acf.UnlinkTransponder));this.Zt.T(A.aaR(A.acf.ADk));},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.I1)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Zq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zz)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Zw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ZA)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Zr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zu)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Zx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zy
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zt)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.O3)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MainSettingsScreen"
};C.AM7={EY:null,Init:function(aArg){this.EY.AhS(A._NewObject(A.Core.Bp,0).Initialize(
A._GetAutoObject(A.Device.Helper).Dq()).Format(A.aaR(A.acf.Ahk)));},AVd:function(
){this.EY.Afi(this.APz());this.AaW=!this.EY.E3.A0;},Aji:function(G){this.EY.AhS(
A._NewObject(A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq()).Format(
A.aaR(A.acf.Ahk)));this.AVd();if(A._GetAutoObject(A.Device.Helper).W.TimestampLastTemperature>
0)this.Dm(A.aaR(A.acf.A9c));else this.Dm(A.aaR(A.acf.Asa));this.An();},APz:function(
){var BD=A._NewObject(C.Aq9,0);var QH=A._GetAutoObject(A.Device.Helper).AOS(A._GetAutoObject(
A.Device.Helper).Dq());var Dy=A._GetAutoObject(A.Device.Helper).Aq5(QH-(86400*this.
MO));BD.An2(A0f);BD.Rl([].concat(0,BD.Go.slice(1,4)));BD.Rl(A.abN(BD.Go,(QH-Dy)|
0));BD.Rl(A.abP(BD.Go,3400));BD.Rl([].concat(BD.Go.slice(0,3),4200));var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();BD.Axr(Gl);BD.Yz();if(Gl>0){var O=0;while(O<Gl){var Aqx=
A._GetAutoObject(A.Device.Device).Bt.CH(O,7);var Aqy=A._GetAutoObject(A.Device.Device
).Bt.Hx(O,6)-Dy;if(Aqx>0)BD.AqU(Aqy,Aqx);O=O+1;}}return BD;},_Init:function(aArg
){C.Lk._Init.call(this,aArg);C.ArB._Init.call(this.EY={I:this},0);this.__proto__=
C.AM7;this.EY.H(A0g);this.EY.T(A.aaR(A.acf.Temperature));this.EY.AFO(C.AHs);this.
J(this.EY,-2);this.Init(aArg);},_Done:function(){this.__proto__=C.Lk;this.EY._Done(
);C.Lk._Done.call(this);},_ReInit:function(){C.Lk._ReInit.call(this);this.EY._ReInit(
);this.EY.T(A.aaR(A.acf.Temperature));},_Mark:function(D){var B;C.Lk._Mark.call(
this,D);if((B=this.EY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoTemperatureGraph"
};C.AM8={Aam:null,Pm:null,Ahf:null,AaW:false,Init:function(aArg){this.Aam.AhS(A.
_NewObject(A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq()).Format(
A.aaR(A.acf.Ahk)));},Aj:function(Ae){C.Ea.Aj.call(this,Ae);this.Ahf.Y(this.AaW);
},CD:function(G){var B;C.Ea.CD.call(this,G);A.zX([this,this.Aji],[B=A._GetAutoObject(
A.Device.Helper),B.Vk,B.Vn],0);A.zV([this,this.Aji],A._GetAutoObject(A.Device.Device
).Bt,0);A.zX([this,this.AmG],[B=A._GetAutoObject(A.Device.Helper).W,B.Rk,B.OnSetId
],0);A.pe([this,this.AmG],this);},E7:function(G){var B;A.z$([this,this.Aji],[B=A.
_GetAutoObject(A.Device.Helper),B.Vk,B.Vn],0);A.z9([this,this.Aji],A._GetAutoObject(
A.Device.Device).Bt,0);A.z$([this,this.AmG],[B=A._GetAutoObject(A.Device.Helper).
W,B.Rk,B.OnSetId],0);C.Ea.E7.call(this,G);},AmG:function(G){var FB=A._NewObject(
A.Device.Filter,0);var H1=A._NewObject(A.Device.Int32FilterCriterion,0);H1.Initialize(
1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CY(H1);A._GetAutoObject(A.Device.
Device).Bt.Bk(FB);},Aji:function(G){this.Aam.AhS(A._NewObject(A.Core.Bp,0).Initialize(
A._GetAutoObject(A.Device.Helper).Dq()).Format(A.aaR(A.acf.Ahk)));this.BpK();this.
An();},BpK:function(){var B;var Gl=A._GetAutoObject(A.Device.Device).Bt.B8();var
Li=A._NewObject(C.Aq9,0);var VL=A._NewObject(C.Aq9,0);var QH=A._GetAutoObject(A.
Device.Helper).AOS(A._GetAutoObject(A.Device.Helper).Dq());var Dy=A._GetAutoObject(
A.Device.Helper).Aq5(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);Li.Rl([].concat(
0,Li.Go.slice(1,4)));Li.Rl(A.abN(Li.Go,(QH-Dy)|0));Li.Rl(A.abP(Li.Go,0));Li.Rl([
].concat(Li.Go.slice(0,3),150000));Li.An2(A0h);VL.Rl([].concat(0,VL.Go.slice(1,4
)));VL.Rl(A.abN(VL.Go,(QH-Dy)|0));VL.Rl(A.abP(VL.Go,0));VL.Rl([].concat(VL.Go.slice(
0,3),1500));VL.An2(A0i);Li.Axr(Gl);Li.Yz();VL.Axr(Gl);VL.Yz();if(Gl>0){var O=0;var
AaY=0;var AAM=0;var AKP=0;var A29=0;var Bej=true;while(O<Gl){var AmB=A._GetAutoObject(
A.Device.Device).Bt.CH(O,8);var Aba=A._GetAutoObject(A.Device.Device).Bt.Hx(O,6)-
Dy;if(AmB>0){Li.AqU(Aba,AmB);if(!A29){A29=Aba;AKP=AmB;}if(AAM>0){var LU=A._GetAutoObject(
A.Device.Helper).Mo(AAM,Aba);if(!!LU){var F_=A._GetAutoObject(A.acj.DV).Al2(LU,AaY
,AmB);if(Bej){VL.AqU(AAM,F_);Bej=false;}VL.AqU(Aba,F_);}}AaY=AmB;AAM=Aba;}O=O+1;
}var Ad7=A.acf.Bid;var F_=A._GetAutoObject(A.Device.Helper).Bkh(A29,AAM,AKP,AaY);
Ad7=A._GetAutoObject(A.Device.Helper).MY(Ad7,NJ,F_.toFixed());Ad7=A._GetAutoObject(
A.Device.Helper).MY(Ad7,AoW,A._GetAutoObject(A.acj.DV).AaS());this.Pm.It.R(Ad7);
}this.AaW=!Li.A0;if(this.AaW)this.Pm.It.R(A.jV);(C.Pm.isPrototypeOf(B=this.Pm.EY
)?B:null).AnX([B=A._GetAutoObject(A.Device.Helper).W,B.Qc,B.EF]);this.Aam.Afi(Li
);this.Pm.Afi(VL);},_Init:function(aArg){C.Ea._Init.call(this,aArg);C.ArB._Init.
call(this.Aam={I:this},0);C.ArB._Init.call(this.Pm={I:this},0);C.Ale._Init.call(
this.Ahf={I:this},0);this.__proto__=C.AM8;this.Aam.H(A0j);this.Aam.T(A.aaR(A.acf.
AfQ));this.Aam.AFO(C.AND);this.Pm.H(A0k);this.Pm.T(A.aaR(A.acf.AHO));this.Pm.AFO(
C.Pm);this.Ahf.H(RH);this.Ahf.R(A.aaR(A.acf.AkI));this.J(this.Aam,0);this.J(this.
Pm,0);this.J(this.Ahf,0);this.Init(aArg);},_Done:function(){this.__proto__=C.Ea;
this.Aam._Done();this.Pm._Done();this.Ahf._Done();C.Ea._Done.call(this);},_ReInit:
function(){C.Ea._ReInit.call(this);this.Aam._ReInit();this.Pm._ReInit();this.Ahf.
_ReInit();this.Aam.T(A.aaR(A.acf.AfQ));this.Pm.T(A.aaR(A.acf.AHO));this.Ahf.R(A.
aaR(A.acf.AkI));},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Aam
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pm)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ahf)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoWeightsGraph"
};C.AM5={AvR:null,AvQ:null,Ax5:null,Avo:null,VZ:null,AbM:null,AbL:null,AcK:null,
AfC:null,Init:function(aArg){this.VZ.AhS(A._NewObject(A.Core.Bp,0).Initialize(A.
_GetAutoObject(A.Device.Helper).Dq()).Format(A.aaR(A.acf.Ahk)));},A5B:function(G
){this.VZ.Acu(this.Avo);this.AbM.Acu(this.AvR);this.AbL.Acu(this.AvQ);this.AcK.Acu(
this.Ax5);},Ax4:function(){var Gl=A._GetAutoObject(A.Device.Device).Bt.B8();this.
Avo=A._NewObject(C.AjS,0);this.AvR=A._NewObject(C.AjS,0);this.AvQ=A._NewObject(C.
AjS,0);this.Ax5=A._NewObject(C.AjS,0);if(Gl>0){var O=Gl-1;while(O>=0){var D$=A._GetAutoObject(
A.Device.Device).Bt.Hx(O,6);this.At6(this.Avo,O,3,D$);this.At6(this.AvR,O,2,D$);
this.At6(this.AvQ,O,5,D$);this.At6(this.Ax5,O,4,D$);O=O-1;}}this.AaW=!(((this.Avo.
A0+this.AvQ.A0)+this.AvR.A0)+this.Ax5.A0);A.pe([this,this.A5B],this);},At6:function(
A19,Ad,A18,QB){var AlY=A._GetAutoObject(A.Device.Device).Bt.Jf(Ad,A18);if(!!AlY)
A19.OM(AlY,QB);},Acs:function(E){if(this.MO===E)return;C.Lk.Acs.call(this,E);if(
!!this.VZ)this.VZ.Acs(E);if(!!this.AbM)this.AbM.Acs(E);if(!!this.AbL)this.AbL.Acs(
E);if(!!this.AcK)this.AcK.Acs(E);this.AfC.Acs(E);},Aji:function(G){this.VZ.AhS(A.
_NewObject(A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq()).Format(
A.aaR(A.acf.Ahk)));this.Ax4();if(A._GetAutoObject(A.Device.Helper).W.TimestampLastAssessment>
0)this.Dm(A.aaR(A.acf.BlG));else this.Dm(A.aaR(A.acf.AnO));this.An();},_Init:function(
aArg){C.Lk._Init.call(this,aArg);C.AhW._Init.call(this.VZ={I:this},0);C.AhW._Init.
call(this.AbM={I:this},0);C.AhW._Init.call(this.AbL={I:this},0);C.AhW._Init.call(
this.AcK={I:this},0);C.AVa._Init.call(this.AfC={I:this},0);this.__proto__=C.AM5;
this.Dm(A.aaR(A.acf.AnO));this.VZ.H(A0l);this.VZ.R(A.aaR(A.acf.AGT));this.AbM.H(
A0m);this.AbM.R(A.aaR(A.acf.Feed));this.AbL.H(A0n);this.AbL.R(A.aaR(A.acf.AGV));
this.AcK.H(A0o);this.AcK.R(A.aaR(A.acf.AGW));this.AfC.H(A0p);this.J(this.VZ,-1);
this.J(this.AbM,-1);this.J(this.AbL,-1);this.J(this.AcK,-1);this.J(this.AfC,-1);
this.Init(aArg);},_Done:function(){this.__proto__=C.Lk;this.VZ._Done();this.AbM.
_Done();this.AbL._Done();this.AcK._Done();this.AfC._Done();C.Lk._Done.call(this);
},_ReInit:function(){C.Lk._ReInit.call(this);this.VZ._ReInit();this.AbM._ReInit(
);this.AbL._ReInit();this.AcK._ReInit();this.AfC._ReInit();this.Dm(A.aaR(A.acf.AnO
));this.VZ.R(A.aaR(A.acf.AGT));this.AbM.R(A.aaR(A.acf.Feed));this.AbL.R(A.aaR(A.
acf.AGV));this.AcK.R(A.aaR(A.acf.AGW));},_Mark:function(D){var B;C.Lk._Mark.call(
this,D);if((B=this.AvR)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvQ)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ax5)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Avo)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.VZ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AbM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbL)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AcK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AfC)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoRatingsGraph"
};C.AM6={EY:null,W4:null,AeD:null,A3v:false,Init:function(aArg){this.W4.AhS(A._NewObject(
A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq()).Format(A.aaR(A.acf.
Ahk)));},Bl:function(aSize){C.Lk.Bl.call(this,aSize);this.AeD.H(this.EY.M);},Aj:
function(Ae){C.Lk.Aj.call(this,Ae);var BDq=!this.AaW&&this.A3v;if(A._GetAutoObject(
A.Device.Helper).W.TimestampLastTemperature>0)this.AeD.R(A.aaR(A.acf.A9c));else this.
AeD.R(A.aaR(A.acf.Asa));if((A._GetAutoObject(A.Device.Helper).W.TimestampLastTemperature>
0)||(A._GetAutoObject(A.Device.Helper).W.TimestampLastAssessment>0))this.Dm(A.aaR(
A.acf.BlH));else this.Dm(A.aaR(A.acf.BlI));this.AeD.Y(BDq);},Aji:function(G){this.
W4.AhS(A._NewObject(A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq(
)).Format(A.aaR(A.acf.Ahk)));this.AaW=true;this.A3v=true;this.Ax4();this.AVd();this.
An();},AVd:function(){this.EY.Afi(this.APz());if(!!this.EY.E3&&(this.EY.E3.A0>0)
){this.AaW=false;this.A3v=false;}},APz:function(){var BD=A._NewObject(C.Aq9,0);var
QH=A._GetAutoObject(A.Device.Helper).AOS(A._GetAutoObject(A.Device.Helper).Dq());
var Dy=A._GetAutoObject(A.Device.Helper).Aq5(QH-(86400*this.MO));BD.An2(A0q);BD.
Rl([].concat(0,BD.Go.slice(1,4)));BD.Rl(A.abN(BD.Go,(QH-Dy)|0));BD.Rl(A.abP(BD.Go
,3400));BD.Rl([].concat(BD.Go.slice(0,3),4200));var Gl=A._GetAutoObject(A.Device.
Device).Bt.B8();BD.Axr(Gl);BD.Yz();if(Gl>0){var O=0;while(O<Gl){var Aqx=A._GetAutoObject(
A.Device.Device).Bt.CH(O,7);var Aqy=A._GetAutoObject(A.Device.Device).Bt.Hx(O,6)-
Dy;if(Aqx>0)BD.AqU(Aqy,Aqx);O=O+1;}}return BD;},Bkw:function(){var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();if(Gl>0){var Bg6=A._NewObject(C.AjS,0);var O=Gl-1;while(
O>=0){var D6=A._NewObject(A.Device.Rating,0);D6.EP(O,A._GetAutoObject(A.Device.Device
).Bt);var L6=A._GetAutoObject(A.Device.Helper).ADK(D6);if(!!L6)Bg6.OM(L6,D6.Timestamp
);O=O-1;}return Bg6;}else return null;},Ax4:function(){this.W4.Acu(this.Bkw());if(
!!this.W4.Om&&(this.W4.Om.A0>0))this.AaW=false;},_Init:function(aArg){C.Lk._Init.
call(this,aArg);C.ArB._Init.call(this.EY={I:this},0);C.AhW._Init.call(this.W4={I:
this},0);C.Ale._Init.call(this.AeD={I:this},0);this.__proto__=C.AM6;this.EY.H(AtL
);this.EY.T(A.aaR(A.acf.Temperature));this.EY.AFO(C.AHs);this.W4.H(AI$);this.W4.
R(A.aaR(A.acf.Rating));this.AeD.H(AtL);this.J(this.EY,-2);this.J(this.W4,-2);this.
J(this.AeD,-1);this.Init(aArg);},_Done:function(){this.__proto__=C.Lk;this.EY._Done(
);this.W4._Done();this.AeD._Done();C.Lk._Done.call(this);},_ReInit:function(){C.
Lk._ReInit.call(this);this.EY._ReInit();this.W4._ReInit();this.AeD._ReInit();this.
EY.T(A.aaR(A.acf.Temperature));this.W4.R(A.aaR(A.acf.Rating));},_Mark:function(D
){var B;C.Lk._Mark.call(this,D);if((B=this.EY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.W4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeD)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoSummaryGraph"};C.W$={Q:null,GA:null,GB:null
,Q5:null,AM:0,Gt:0,Gg:100,FM:0,Init:function(aArg){},H3:function(G){this.FM=1;C.
Ej.H3.call(this,G);},Bl:function(aSize){C.Ej.Bl.call(this,aSize);this.Q5.H([0,aSize[
1]-40,40,aSize[1]]);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);this.Q5.Y(this.Gt!==
this.Gg);this.Q5.L(this.V.AR);if((this.FM===4)||(this.FM===5))this.Q5.L(A.jb.E5);
},Amu:function(G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.Azi],this);
this.Bo.Aq(false);}this.Bo.Aq(true);},QN:function(G){if(this.FM===5)A.pe([this,this.
Azi],this);if(this.FM===4)A.pe([this,this.Azj],this);if(this.FM===1)A.pe(this.AQ
,this);this.FM=0;this.An();},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,
F[1].call(F[0])));},Adf:function(s){this.C7(s);},Au:function(E){if(A.aaZ(this.Q,
E))return;if(!!this.Q)A.z$([this,this.Adf],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.Adf],E,0);if(!!E)A.pe([this,this.Adf],this);},Amv:function(G){this.FM=4;this.
An();if(this.Bo.Bw){A.pe([this,this.Azj],this);this.Bo.Aq(false);}this.Bo.Aq(true
);},Km:function(G){this.FM=0;},Azj:function(s){this.Km(s);},Kh:function(G){this.
FM=0;},Azi:function(s){this.Kh(s);},By:function(E){if(E<this.Gt)E=this.Gt;if(E>this.
Gg)E=this.Gg;if(this.AM===E)return;this.AM=E;this.An();},Gh:function(E){if(this.
Gt===E)return;this.Gt=E;this.An();},EZ:function(E){if(this.Gg===E)return;this.Gg=
E;this.An();},_Init:function(aArg){C.Ej._Init.call(this,aArg);A.Core.BH._Init.call(
this.GA={I:this},0);A.Core.BH._Init.call(this.GB={I:this},0);A.acg.Ap._Init.call(
this.Q5={I:this},0);this.__proto__=C.W$;this.H(KN);this.GA.Filter=5;this.GB.Filter=
4;this.Background.H(KN);this.V.H(Ac_);this.V.R(LM);this.Q5.H(Ay0);this.J(this.Q5
,0);this.GA.BI=[this,this.Amu];this.GA.D3=[this,this.Amu];this.GB.BI=[this,this.
Amv];this.GB.D3=[this,this.Amv];this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak
));this.V.Co(null);this.Q5.Ax(A.aaL(A.ach.ANr));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ej;this.GA._Done();this.GB._Done();this.Q5._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.GA._ReInit();this.GB.
_ReInit();this.Q5._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));}
,_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
GB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q5)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::SettingsItemBaseVertically"};C.AVB={AC:null,CO:null,HR:
null,Bl:function(aSize){C.W$.Bl.call(this,aSize);this.CO.H([this.Q5.M[2],this.Q5.
M[1],this.M[2],this.Q5.M[3]]);},Aj:function(Ae){C.W$.Aj.call(this,Ae);this.CO.Ab3(
0,this.CO.A0-1);if(this.Gt!==this.Gg)this.Q5.Y(true);},Init:function(aArg){},C7:
function(G){var F;if(!!this.Q&&!!this.AC)this.By(this.AC.D0((F=this.Q,F[1].call(
F[0]))));},Km:function(G){var F;var BR=this.AM;C.W$.Km.call(this,G);this.By(this.
AM+1);if(this.AM!==BR){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[0],this.AC.C9(
this.AM)));A.abo(this.Q,0);}},Kh:function(G){var F;var BR=this.AM;C.W$.Kh.call(this
,G);this.By(this.AM-1);if(this.AM!==BR){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(
F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(E){var QT=0;if(this.Gt
!==this.Gg){if(E<this.Gt){E=this.Gg;QT=-this.CO.GT*this.CO.A0;}if(E>this.Gg){E=this.
Gt;QT=this.CO.GT;}}C.W$.By.call(this,E);if(!!QT)this.CO.Gi(QT);this.CO.GX(this.AM
);this.CO.HM(this.CO.Gw,true,this.HR,null);},Ho:function(G){var B;var Gk=this.CO.
G8;var CB=(C.CG.isPrototypeOf(B=this.CO.Ck)?B:null);if(!CB)return;CB.S(this.V.B_
);CB.AZ(A.aaL(A.fl.Ag));CB.L(this.V.AR);if(!!this.AC)CB.R(this.AC.Ge(Gk));else CB.
R(Xz);CB.H(A.abK(CB.M,[(B=this.CO.M)[2]-B[0],this.CO.GT]));},CI:function(E){if(this.
AC===E)return;this.AC=E;if(!!this.AC){this.Gh(0);this.EZ(this.AC.Dx()-1);this.CO.
JH(this.AC.Dx());this.CO.Ab3(0,this.CO.A0-1);}},_Init:function(aArg){C.W$._Init.
call(this,aArg);A.Core.CO._Init.call(this.CO={I:this},0);A.acl.Gp._Init.call(this.
HR={I:this},0);this.__proto__=C.AVB;this.H(KN);this.Q5.H(A0r);this.CO.Afp(40);this.
CO.Oh(C.CG);this.HR.W2(23);this.HR.HS(1);this.HR.Fu(200);this.J(this.CO,0);this.
V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.CO.Ho=[this,this.Ho];this.Init(
aArg);},_Done:function(){this.__proto__=C.W$;this.CO._Done();this.HR._Done();C.W$.
_Done.call(this);},_ReInit:function(){C.W$._ReInit.call(this);this.CO._ReInit();
this.HR._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;C.W$._Mark.call(this,D);if((B=this.AC)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.CO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HR)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemGroupVertically"};C.Sg={AMc:0
,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.AHO));if(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing!==A._GetAutoObject(A.Device.Helper).W.
TimestampLastWeighing)this.KI((A._GetAutoObject(A.Device.Converter).Alv(this.AMc
)+CK)+A._GetAutoObject(A.acj.DV).Agr());else this.KI(A.aaR(A.acf.Unknown));},Ci:
function(G){C.FC.Ci.call(this,G);this.AMc=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight-
A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight;this.An();},_Init:function(aArg
){C.FC._Init.call(this,aArg);this.__proto__=C.Sg;},_className:"Application::AnimalInfoItemWeightGain"
};C.AQc={Bc:null,Dg:null,Init:function(aArg){var B;A.zX([this,this.NK],[B=A._GetAutoObject(
A.Device.Device),B.AE9,B.AJr],0);},DY:function(G){C.IV.DY.call(this,G);this.Dg.Ax(
A._GetAutoObject(A.Device.Converter).Bir(A._GetAutoObject(A.Device.Device).Ea));
},_Init:function(aArg){C.IV._Init.call(this,aArg);A.acg.C_._Init.call(this.Bc={I:
this},0);A.acg.Ap._Init.call(this.Dg={I:this},0);this.__proto__=C.AQc;this.Bc.DE(
Ay1);this.Bc.DO(Ay2);this.Bc.L(A.jb.Bc);this.Dg.H(A0s);this.Dg.L(A.jb.Text);this.
J(this.Bc,0);this.J(this.Dg,0);this.Dg.Ax(A.aaL(A.ach.Akg));this.Init(aArg);},_Done:
function(){this.__proto__=C.IV;this.Bc._Done();this.Dg._Done();C.IV._Done.call(this
);},_ReInit:function(){C.IV._ReInit.call(this);this.Bc._ReInit();this.Dg._ReInit(
);},_Mark:function(D){var B;C.IV._Mark.call(this,D);if((B=this.Bc)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSelectedAnimalIdInfo"
};C.AOd={Z5:null,KM:null,MD:null,Timer:null,ACU:3,Aj:function(Ae){C.AB.Aj.call(this
,Ae);this.Z5.R(A._GetAutoObject(A.Device.Helper).MY(A.aaR(A.acf.Br8),NJ,this.ACU.
toFixed()));},CD:function(G){this.Timer.Aq(true);},E7:function(G){this.Timer.Aq(
false);},BCF:function(G){if(this.ACU>1){this.ACU=this.ACU-1;this.An();}else{this.
Timer.Aq(false);A._GetAutoObject(A.Device.Device).Aya();}},_Init:function(aArg){
C.AB._Init.call(this,aArg);A.acg.Text._Init.call(this.Z5={I:this},0);A.acg.Text.
_Init.call(this.KM={I:this},0);A.acg.Ap._Init.call(this.MD={I:this},0);A.Core.Timer.
_Init.call(this.Timer={I:this},0);this.__proto__=C.AOd;this.Background.L(A.jb.CW
);this.N.Y(true);this.Z5.H(A0t);this.Z5.LC(true);this.Z5.R(A.jV);this.Z5.L(A.jb.
Text);this.KM.H(A0u);this.KM.LC(true);this.KM.R(A.aaR(A.acf.A6t));this.KM.L(A.jb.
Text);this.MD.H(AJa);this.J(this.Z5,0);this.J(this.KM,0);this.J(this.MD,0);this.
Z5.S(A.aaL(A.fl.Ag));this.KM.S(A.aaL(A.fl.Ag));this.MD.Ax(A.aaL(A.ach.ACo));this.
Timer.MT=[this,this.BCF];},_Done:function(){this.__proto__=C.AB;this.Z5._Done();
this.KM._Done();this.MD._Done();this.Timer._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.Z5._ReInit();this.KM._ReInit();this.MD._ReInit(
);this.Timer._ReInit();this.KM.R(A.aaR(A.acf.A6t));this.Z5.S(A.aaL(A.fl.Ag));this.
KM.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Z5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KM)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.MD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Timer)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::ControlledPowerOffScreen"};C.ANW={KM:null,Am2:null
,QX:null,CS:function(){this.An();},Aj:function(Ae){C.Aes.Aj.call(this,Ae);if(A._GetAutoObject(
A.Device.Device).Abr<=10)this.KM.R(A.aaR(A.acf.BiD));else this.KM.R(A.aaR(A.acf.
A6u));},_Init:function(aArg){C.Aes._Init.call(this,aArg);A.acg.Text._Init.call(this.
KM={I:this},0);A.acg.Ap._Init.call(this.Am2={I:this},0);C.CG._Init.call(this.QX={
I:this},0);this.__proto__=C.ANW;this.Td.H(AJb);this.MD.H(AtP);this.KM.H(A0v);this.
KM.LC(true);this.KM.L(A.jb.Text);this.Am2.H(AJa);this.QX.H(A0w);this.QX.Y(true);
this.QX.R(A.aaR(A.acf.AVb));this.QX.L(A.jb.Text);this.J(this.KM,0);this.J(this.Am2
,0);this.J(this.QX,0);this.KM.S(A.aaL(A.fl.Ag));this.Am2.Ax(A.aaL(A.ach.ACo));this.
QX.S(A.aaL(A.fl.Ag));this.QX.AZ(A.aaL(A.fl.Ak));this.QX.Co(A.aaL(A.fl.Bi));},_Done:
function(){this.__proto__=C.Aes;this.KM._Done();this.Am2._Done();this.QX._Done();
C.Aes._Done.call(this);},_ReInit:function(){C.Aes._ReInit.call(this);this.KM._ReInit(
);this.Am2._ReInit();this.QX._ReInit();this.QX.R(A.aaR(A.acf.AVb));this.KM.S(A.aaL(
A.fl.Ag));this.QX.S(A.aaL(A.fl.Ag));this.QX.AZ(A.aaL(A.fl.Ak));this.QX.Co(A.aaL(
A.fl.Bi));this.CS();},_Mark:function(D){var B;C.Aes._Mark.call(this,D);if((B=this.
KM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Am2)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.QX)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ChargeWarningScreen"
};C.AMS={_Init:function(aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.AMS;this.
OP.Aq(false);this.OP.Af(false);this.OP.Y(false);},_className:"Application::AlarmListFilterScreen"
};C.AWC={_Init:function(aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.AWC;this.
Pl.Aq(false);this.Pl.Af(false);this.Pl.Y(false);},_className:"Application::WatchListFilterScreen"
};C.APG={DY:function(G){C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.
Converter).Aeh(5));},_Init:function(aArg){C.KA._Init.call(this,aArg);this.__proto__=
C.APG;},_className:"Application::HeaderControlListFilter"};C.AQe={DY:function(G){
C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aeh(6));},_Init:
function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.AQe;},_className:"Application::HeaderWatchListFilter"
};C.AQi={D1:null,Nq:null,_Init:function(aArg){C.Ui._Init.call(this,aArg);C.CG._Init.
call(this.D1={I:this},0);A.acg.Ap._Init.call(this.Nq={I:this},0);this.__proto__=
C.AQi;this.D1.H(Ao5);this.D1.R(A.aaR(A.acf.A63));this.D1.L(A.jb.Text);this.Nq.H(
A0x);this.Nq.L(A.jb.Text);this.Nq.A6(0x12);this.J(this.D1,-2);this.J(this.Nq,0);
this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(A.fl.Bi));this.Nq.Ax(A.aaL(A.ach.AEc)
);},_Done:function(){this.__proto__=C.Ui;this.D1._Done();this.Nq._Done();C.Ui._Done.
call(this);},_ReInit:function(){C.Ui._ReInit.call(this);this.D1._ReInit();this.Nq.
_ReInit();this.D1.R(A.aaR(A.acf.A63));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.Ui._Mark.call(this,D);if((B=this.D1)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Nq)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdWatch"};C.ANR={Ci:function(Ad){C.AjZ.Ci.call(this,Ad);if(
!!this.AY){var OD=this.AY.H9(Ad,8);var BEc=this.AY.SI(Ad,21);this.AbE.R(A._GetAutoObject(
A.Device.Helper).Mo(BEc,A._GetAutoObject(A.Device.Helper).Dq()).toFixed());this.
SO.Y(OD);this.An();}},_Init:function(aArg){C.AjZ._Init.call(this,aArg);this.__proto__=
C.ANR;},_className:"Application::CalfListWatchItem"};C.Ui={Ahv:null,Ahx:null,_Init:
function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ahv={I:this},
0);A.acg.Ap._Init.call(this.Ahx={I:this},0);this.__proto__=C.Ui;this.Ahv.H(A0y);
this.Ahv.L(A.jb.Text);this.Ahv.A6(0x12);this.Ahx.H(A0z);this.Ahx.L(A.jb.Text);this.
Ahx.A6(0x12);this.Iz(this.DT,-1);this.J(this.Ahv,0);this.J(this.Ahx,0);this.Ahv.
Ax(A.aaL(A.ach.ArR));this.Ahx.Ax(A.aaL(A.ach.Ahr));},_Done:function(){this.__proto__=
C.Df;this.Ahv._Done();this.Ahx._Done();C.Df._Done.call(this);},_ReInit:function(
){C.Df._ReInit.call(this);this.Ahv._ReInit();this.Ahx._ReInit();},_Mark:function(
D){var B;C.Df._Mark.call(this,D);if((B=this.Ahv)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ahx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdFlags"
};C.Aq9={Go:A.wg,OZ:A.wf,Rl:function(E){if(A.aaY(this.Go,E))return;this.Go=E;},An2:
function(E){if(A.aaX(this.OZ,E))return;this.OZ=E;},_Init:function(aArg){A.acv.ACT.
_Init.call(this,aArg);this.__proto__=C.Aq9;},_className:"Application::BoundCoordList"
};C.AjZ={Un:null,WT:null,Uo:null,WU:null,SO:null,ZB:null,AbE:null,AP:null,A$:null
,Ec:null,LF:null,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize
);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[
0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Un.H([this.
V.M[2],0,((aSize[0]*42)/100)|0,aSize[1]]);this.WT.H(this.Un.M);this.A$.H([this.Un.
M[2]-1,0,this.Un.M[2]+1,aSize[1]]);this.Uo.H([this.Un.M[2],0,((aSize[0]*54)/100)|
0,aSize[1]]);this.WU.H(this.Uo.M);this.Ec.H([this.Uo.M[2]-1,0,this.Uo.M[2]+1,aSize[
1]]);this.SO.H([this.Uo.M[2],0,((aSize[0]*65)/100)|0,aSize[1]]);this.ZB.H(this.SO.
M);this.LF.H([this.SO.M[2]-1,0,this.SO.M[2]+1,aSize[1]]);this.AbE.H([this.SO.M[2
],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);var Lh=this.V.AR;
this.Un.AFy(Lh);this.WT.L(Lh);this.Uo.AFy(Lh);this.WU.L(Lh);this.SO.AFy(Lh);this.
ZB.L(Lh);this.AbE.L(Lh);this.ZB.Y(!this.SO.Ft());},Ci:function(Ad){if(!this.AY)return;
this.Hu=Ad;var Mw=this.AY.CH(Ad,1);var Ij=this.AY.Anm(Ad,14);var Au1=this.AY.CH(
Ad,5);var L6=this.AY.Jf(Ad,13);this.T(Mw.toFixed());if(!!L6){this.Un.Y(true);this.
Un.Axh(A._GetAutoObject(A.acj.Assessment).Bet(L6));this.WT.Y(false);}else{this.Un.
Y(false);this.WT.Y(true);}if(Au1>0){this.Uo.Y(true);this.Uo.Axh(A._GetAutoObject(
A.acj.Assessment).Bet(A._GetAutoObject(A.Device.Converter).Atl(Ij,Au1)));this.WU.
Y(false);}else{this.Uo.Y(false);this.WU.Y(true);}this.An();},_Init:function(aArg
){C.Ba._Init.call(this,aArg);C.Ku._Init.call(this.Un={I:this},0);A.acg.Text._Init.
call(this.WT={I:this},0);C.Ku._Init.call(this.Uo={I:this},0);A.acg.Text._Init.call(
this.WU={I:this},0);C.Ku._Init.call(this.SO={I:this},0);A.acg.Text._Init.call(this.
ZB={I:this},0);A.acg.Text._Init.call(this.AbE={I:this},0);A.acg.AL._Init.call(this.
AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);A.acg.AL._Init.call(this.
Ec={I:this},0);A.acg.AL._Init.call(this.LF={I:this},0);this.__proto__=C.AjZ;this.
WT.H(A0A);this.WT.R(Ao6);this.WU.H(Ao7);this.WU.R(Ao6);this.SO.Axh(A.jb.RA);this.
ZB.H(Ao7);this.ZB.R(RJ);this.AP.L(A.jb.Bc);this.A$.L(A.jb.Bc);this.Ec.L(A.jb.Bc);
this.LF.L(A.jb.Bc);this.J(this.Un,0);this.J(this.WT,0);this.J(this.Uo,0);this.J(
this.WU,0);this.J(this.SO,0);this.J(this.ZB,0);this.J(this.AbE,0);this.J(this.AP
,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.LF,0);this.WT.S(A.aaL(A.fl.Ag
));this.WU.S(A.aaL(A.fl.Ag));this.ZB.S(A.aaL(A.fl.Ag));this.AbE.S(A.aaL(A.fl.Ag)
);this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.Un._Done();this.WT.
_Done();this.Uo._Done();this.WU._Done();this.SO._Done();this.ZB._Done();this.AbE.
_Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.LF._Done();C.Ba._Done.
call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.Un._ReInit();this.WT.
_ReInit();this.Uo._ReInit();this.WU._ReInit();this.SO._ReInit();this.ZB._ReInit(
);this.AbE._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.
LF._ReInit();this.WT.S(A.aaL(A.fl.Ag));this.WU.S(A.aaL(A.fl.Ag));this.ZB.S(A.aaL(
A.fl.Ag));this.AbE.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this
,D);if((B=this.Un)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WT)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Uo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WU)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.SO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ZB
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbE)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LF)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListFlagItem"};C.DS={PT:null,AnH:null
,E3:null,DS:null,Ar3:0,Ar4:0,A8u:0,Anc:0,Ark:0,Init:function(aArg){this.ATU(6);this.
ATV(8);this.AT6(A.jb.AW);this.AT7(3);},Aj:function(Ae){var B;A.Core.P.Aj.call(this
,Ae);this.DS.Bnn([this.DS.Abz[0],(B=this.DS.M)[3]-B[1]]);this.W5(this);},ATT:function(
E){if(this.PT===E)return;this.PT=E;this.DS.ATT(E);},AT7:function(E){if(this.Ar4===
E)return;this.Ar4=E;this.DS.AT7(E);},AT6:function(E){if(this.Ar3===E)return;this.
Ar3=E;this.DS.AT6(E);this.DS.Bnr(E);},W5:function(G){var B;while(!!this.DS.Ai)this.
HT(this.DS.Ai);if(!this.E3)return;this.DS.An2([((this.E3.OZ[0]*((B=this.M)[2]-B[
0]))/(this.E3.Go[2]-this.E3.Go[0]))|0,this.DS.OZ[1]]);this.DS.An2([this.DS.OZ[0]
,((this.E3.OZ[1]*((B=this.M)[3]-B[1]))/(this.E3.Go[3]-this.E3.Go[1]))|0]);var O;
var Dj=this.DS.OZ[1];var D$;var A5M=this.E3.Go[1];var BlF=(((B=this.DS.M)[3]-B[1
])/this.DS.OZ[1])|0;for(O=0;O<BlF;O=O+1){D$=A._NewObject(A.acg.Text,0);D$.H([0,((((
B=this.M)[3]-B[1])-(O*Dj))-(this.AnH.Ascent+this.AnH.Descent))+2,((B=this.M)[2]-
B[0])-this.Ar4,(((B=this.M)[3]-B[1])-(O*Dj))+2]);D$.L(this.A8u);D$.S(this.AnH);D$.
A6(0x24);if(O>0)D$.R(this.AKq(A5M));else D$.R(this.AKZ());A5M=A5M+this.E3.OZ[1];
this.J(D$,0);}},BHW:function(s){this.W5(s);},Bog:function(E){if(this.AnH===E)return;
this.AnH=E;this.An();},AzS:function(A1O){var B;if(!this.E3||(this.E3.Go[3]===this.
E3.Go[1]))return 0;return(((A1O-this.E3.Go[1])*((B=this.M)[3]-B[1]))/(this.E3.Go[
3]-this.E3.Go[1]))|0;},Afi:function(E){if(this.E3===E)return;this.E3=E;if(!E)this.
DS.Afi(null);else{var BD=A._NewObject(A.acv.ACT,0);BD.Axr(this.E3.AEP);BD.Yz();var
JL=E.Ama;while(!!JL){BD.AqU(this.Bz7(JL.Qo),this.Bz8(JL.Qp));JL=JL.Ai;}this.DS.Afi(
BD);this.An();}},Bz7:function(Byi){var B;if(!this.E3||(this.E3.Go[2]===this.E3.Go[
0]))return 0;return((Byi-this.E3.Go[0])*((B=this.M)[2]-B[0]))/(this.E3.Go[2]-this.
E3.Go[0]);},Bz8:function(A1O){var B;if(!this.E3||(this.E3.Go[3]===this.E3.Go[1])
)return 0;return((A1O-this.E3.Go[1])*((B=this.M)[3]-B[1]))/(this.E3.Go[3]-this.E3.
Go[1]);},AKq:function(Apr){return Apr.toFixed();},AKZ:function(){return A.jV;},ATV:
function(E){if(this.Anc===E)return;this.Anc=E;this.DS.ATV(E);},ATU:function(E){if(
this.Ark===E)return;this.Ark=E;this.DS.ATU(E);},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acv.DS._Init.call(this.DS={I:this},0);this.__proto__=C.DS;this.
H(AJc);this.A8u=A.jb.Text;this.DS.A1(0x3F);this.DS.H(AJc);this.DS.BoG(A0B);this.
DS.Bnb(A.jb.RA);this.DS.Bn0(A.jb.Bc);this.DS.Bo3(A.jb.RA);this.J(this.DS,0);this.
PT=A.aaL(A.acv.ADb);this.AnH=A.aaL(A.fl.Bi);this.Init(aArg);},_Done:function(){this.
__proto__=A.Core.P;this.DS._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.DS._ReInit();this.Bog(A.aaL(A.fl.Bi));},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.PT)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AnH)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.E3)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DS)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::Graph"};C.AND={AKq:function(Apr){return A._GetAutoObject(
A.Device.Converter).AyD(Apr,0);},AKZ:function(){return A._GetAutoObject(A.acj.DV
).Agr();},_Init:function(aArg){C.DS._Init.call(this,aArg);this.__proto__=C.AND;}
,_className:"Application::BodyWeightGraph"};C.Pm={JX:null,EA:null,Em:null,Ga:null
,IR:null,IS:null,Init:function(aArg){this.ATT(null);},W5:function(G){var B;var F;
C.DS.W5.call(this,G);var ALt=0;var AMh=0;if(!!this.JX){ALt=this.AzS(A._GetAutoObject(
A.Device.Helper).ADJ((F=this.JX,F[1].call(F[0]))));AMh=this.AzS(A._GetAutoObject(
A.Device.Helper).ADI((F=this.JX,F[1].call(F[0]))));}this.Ga.H(A.abP(this.Ga.M,0)
);this.Ga.H([].concat(this.Ga.M.slice(0,3),((B=this.M)[3]-B[1])-AMh));this.IR.H(
A.abO(this.IR.M,(this.Ga.M[3]-((((B=this.IR.M)[3]-B[1])/2)|0))-2));this.Em.H(A.abP(
this.Em.M,this.Ga.M[3]));this.Em.H([].concat(this.Em.M.slice(0,3),((B=this.M)[3]-
B[1])-ALt));this.IS.H(A.abO(this.IS.M,(this.Em.M[3]-((((B=this.IS.M)[3]-B[1])/2)|
0))+2));this.EA.H(A.abP(this.EA.M,this.Em.M[3]));this.EA.H([].concat(this.EA.M.slice(
0,3),(B=this.M)[3]-B[1]));},AKq:function(Apr){return A._GetAutoObject(A.Device.Converter
).Tr(Apr,0,true);},AKZ:function(){return A._GetAutoObject(A.acj.DV).AaS();},AnX:
function(E){if(A.aaZ(this.JX,E))return;if(!!this.JX)A.z$([this,this.Ai$],this.JX
,0);this.JX=E;if(!!E)A.zX([this,this.Ai$],E,0);if(!!E)A.pe([this,this.Ai$],this);
},Ai$:function(G){this.An();},_Init:function(aArg){C.DS._Init.call(this,aArg);A.
acg.AL._Init.call(this.EA={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.
acg.AL._Init.call(this.Ga={I:this},0);A.acg.AL._Init.call(this.IR={I:this},0);A.
acg.AL._Init.call(this.IS={I:this},0);this.__proto__=C.Pm;this.EA.A1(0xD);this.EA.
H(Aav);this.EA.L(A.jb.Gn);this.Em.A1(0xD);this.Em.H(Tu);this.Em.L(A.jb.Ie);this.
Ga.A1(0xD);this.Ga.H(Aau);this.Ga.L(A.jb.E5);this.IR.A1(0xD);this.IR.H(Aax);this.
IR.Aw5(A.jb.Ie);this.IR.Aw6(A.jb.Ie);this.IR.Aw8(A.jb.E5);this.IR.Aw7(A.jb.E5);this.
IS.A1(0xD);this.IS.H(Xy);this.IS.Aw5(A.jb.Gn);this.IS.Aw6(A.jb.Gn);this.IS.Aw8(A.
jb.Ie);this.IS.Aw7(A.jb.Ie);this.J(this.EA,-1);this.J(this.Em,-1);this.J(this.Ga
,-1);this.J(this.IR,-1);this.J(this.IS,-1);this.Init(aArg);},_Done:function(){this.
__proto__=C.DS;this.EA._Done();this.Em._Done();this.Ga._Done();this.IR._Done();this.
IS._Done();C.DS._Done.call(this);},_ReInit:function(){C.DS._ReInit.call(this);this.
EA._ReInit();this.Em._ReInit();this.Ga._ReInit();this.IR._ReInit();this.IS._ReInit(
);},_Mark:function(D){var B;C.DS._Mark.call(this,D);if((B=this.JX)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.EA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Em)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ga)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.IR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IS)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::WeightGainGraph"};C.ArB={EY:null,E3:null,St:null,It:
null,Bc:null,Ayk:A.jV,DM:A.jV,APB:null,Init:function(aArg){},Bl:function(aSize){
A.Core.P.Bl.call(this,aSize);this.Bc.H([].concat([0,aSize[1]-2],aSize));this.St.
H([30,0,aSize[0]-2,30]);this.It.H(this.St.M);if(!!this.EY)this.EY.H([30,this.St.
M[3],aSize[0],this.Bc.M[1]]);},AhS:function(E){if(this.Ayk===E)return;this.Ayk=E;
this.It.R(E);},T:function(E){if(this.DM===E)return;this.DM=E;this.St.R(E);},AFO:
function(E){if(this.APB===E)return;this.APB=E;this.Bqm(this);},Bqm:function(G){var
B;if(!!this.EY)this.HT(this.EY);this.EY=(C.DS.isPrototypeOf(B=A._NewObject(this.
APB,0))?B:null);if(!!this.EY){this.EY.H(A0C);this.EY.Afi(this.E3);this.J(this.EY
,0);}},Afi:function(E){if(this.E3===E)return;this.E3=E;if(!!this.EY)this.EY.Afi(
E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text._Init.call(this.
St={I:this},0);A.acg.Text._Init.call(this.It={I:this},0);A.acg.AL._Init.call(this.
Bc={I:this},0);this.__proto__=C.ArB;this.H(AaA);this.Aq(false);this.St.H(A0D);this.
St.A6(0x11);this.St.R(LM);this.St.L(A.jb.Text);this.It.A6(0x14);this.It.R(A.jV);
this.It.L(A.jb.Text);this.Bc.H(A0E);this.Bc.L(A.jb.Bc);this.J(this.St,0);this.J(
this.It,0);this.J(this.Bc,0);this.St.S(A.aaL(A.fl.Ak));this.It.S(A.aaL(A.fl.Ak));
this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.St._Done();this.
It._Done();this.Bc._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.
P._ReInit.call(this);this.St._ReInit();this.It._ReInit();this.Bc._ReInit();this.
St.S(A.aaL(A.fl.Ak));this.It.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.EY)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
E3)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.St)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.It)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::GraphItem"};C.ANc={Ag0:null,GX:function(E
){var F;C.Gj.GX.call(this,E);if(!!this.Ag0)(F=this.Ag0,F[2].call(F[0],E));},A_H:
function(E){if(A.aaZ(this.Ag0,E))return;if(!!this.Ag0)A.z$([this,this.A38],this.
Ag0,0);this.Ag0=E;if(!!E)A.zX([this,this.A38],E,0);if(!!E)A.pe([this,this.A38],this
);},A38:function(G){var F;if(!this.Ag0)return;(F=this.Ag0,F[2].call(F[0],this.FS(
)));},_Init:function(aArg){C.Gj._Init.call(this,aArg);this.__proto__=C.ANc;},_Mark:
function(D){var B;C.Gj._Mark.call(this,D);if((B=this.Ag0)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);},_className:"Application::AnimalScrollList"};C.AVa={Ry:null
,Qk:null,Yc:null,Yd:null,MO:0,CS:function(){this.An();},Bl:function(aSize){var B;
A.Core.P.Bl.call(this,aSize);this.Ry.H(A.abI(this.Ry.M,(((B=this.M)[3]-B[1])/2)|
0));this.Qk.H(A.abI(this.Qk.M,(((B=this.M)[3]-B[1])/2)|0));this.Ry.H(A.abO(this.
Ry.M,(((B=this.M)[3]-B[1])/2)|0));this.Qk.H(A.abO(this.Qk.M,(((B=this.M)[3]-B[1]
)/2)|0));},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Ry.R(A._GetAutoObject(
A.Device.Helper).MY(A.aaR(A.acf.Blz),NJ,this.MO.toFixed()));},Acs:function(E){if(
this.MO===E)return;this.MO=E;this.BDe(this);},BDe:function(G){var B;var AKy=(((B=
this.M)[2]-B[0])/this.MO)|0;this.Yc.H(A.abM(this.Yc.M,(((B=this.M)[2]-B[0])-(this.
MO*AKy))+(((AKy/2)-(((B=this.Yc.M)[2]-B[0])/2))|0)));this.Yd.H(A.abM(this.Yd.M,(((
B=this.M)[2]-B[0])-AKy)+(((AKy/2)-(((B=this.Yd.M)[2]-B[0])/2))|0)));this.An();},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text._Init.call(this.Ry={
I:this},0);A.acg.Text._Init.call(this.Qk={I:this},0);A.acg.Text._Init.call(this.
Yc={I:this},0);A.acg.Text._Init.call(this.Yd={I:this},0);this.__proto__=C.AVa;this.
H(BC);this.Ry.H(A0F);this.Ry.Hp(5);this.Ry.A6(0x11);this.Ry.L(A.jb.Text);this.Qk.
H(A0G);this.Qk.Hp(5);this.Qk.A6(0x14);this.Qk.R(A.aaR(A.acf.Aib));this.Qk.L(A.jb.
Text);this.Yc.H(A0H);this.Yc.R(AJd);this.Yc.L(A.jb.Text);this.Yd.H(A0I);this.Yd.
R(AJd);this.Yd.L(A.jb.Text);this.J(this.Ry,0);this.J(this.Qk,0);this.J(this.Yc,0
);this.J(this.Yd,0);this.Ry.S(A.aaL(A.fl.Ak));this.Qk.S(A.aaL(A.fl.Ak));this.Yc.
S(A.aaL(A.fl.H8));this.Yd.S(A.aaL(A.fl.H8));},_Done:function(){this.__proto__=A.
Core.P;this.Ry._Done();this.Qk._Done();this.Yc._Done();this.Yd._Done();A.Core.P.
_Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Ry._ReInit(
);this.Qk._ReInit();this.Yc._ReInit();this.Yd._ReInit();this.Qk.R(A.aaR(A.acf.Aib
));this.Ry.S(A.aaL(A.fl.Ak));this.Qk.S(A.aaL(A.fl.Ak));this.CS();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ry)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Qk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yc)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yd)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingsGraphScale"
};C.Lk={Wn:null,Aj5:null,K1:A.jV,MO:0,AaW:false,Init:function(aArg){var A2M=A._NewObject(
C.Kv,0);var O;for(O=0;O<3;O=O+1)if(A._GetAutoObject(A.Device.Helper).W.R_()<A2M.
C9(O))A2M.AnN=O+1;this.Wn.CI(A2M);},Aj:function(Ae){C.Ea.Aj.call(this,Ae);this.Aj5.
Y(this.AaW);if(this.AaW)this.Bb(null);else this.Bb(this.Wn);},CD:function(G){var
B;var F;C.Ea.CD.call(this,G);if(!(F=this.Wn.Q,F[1].call(F[0])))(F=this.Wn.Q,F[2].
call(F[0],this.Wn.AC.C9(0)));A.zX([this,this.AJG],[B=A._GetAutoObject(A.Device.Helper
),B.Vk,B.Vn],0);A.zV([this,this.AJG],A._GetAutoObject(A.Device.Device).Bt,0);A.zX([
this,this.AmG],[B=A._GetAutoObject(A.Device.Helper).W,B.Rk,B.OnSetId],0);A.pe([this
,this.AmG],this);},E7:function(G){var B;A.z$([this,this.AJG],[B=A._GetAutoObject(
A.Device.Helper),B.Vk,B.Vn],0);A.z9([this,this.AJG],A._GetAutoObject(A.Device.Device
).Bt,0);A.z$([this,this.AmG],[B=A._GetAutoObject(A.Device.Helper).W,B.Rk,B.OnSetId
],0);C.Ea.E7.call(this,G);},ZN:function(E){if(A.aa0(this.AQ,E))return;C.Ea.ZN.call(
this,E);this.Wn.AQ=E;},Acs:function(E){if(this.MO===E)return;this.MO=E;A.pe([this
,this.AmG],this);},BxR:function(Ar){this.Acs(Ar);},Aji:function(G){},AJG:function(
s){this.Aji(s);},Dm:function(E){if(this.K1===E)return;this.K1=E;this.Aj5.R(E);},
AmG:function(G){var FB=A._NewObject(A.Device.Filter,0);var Az3=A._NewObject(A.Device.
UInt32FilterCriterion,0);Az3.Initialize(6,2,(A._GetAutoObject(A.Device.Converter
).Aib()-((this.MO-1)*86400))-1,true);FB.CY(Az3);var H1=A._NewObject(A.Device.Int32FilterCriterion
,0);H1.Initialize(1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CY(H1);A._GetAutoObject(
A.Device.Device).Bt.Bk(FB);},Bmv:function(){return this.MO;},_Init:function(aArg
){C.Ea._Init.call(this,aArg);C.AVB._Init.call(this.Wn={I:this},0);C.Ale._Init.call(
this.Aj5={I:this},0);this.__proto__=C.Lk;this.Wn.H(BC);this.Aj5.H(RH);this.J(this.
Wn,0);this.J(this.Aj5,0);this.Wn.Au([this,this.Bmv,this.BxR]);this.Init(aArg);},
_Done:function(){this.__proto__=C.Ea;this.Wn._Done();this.Aj5._Done();C.Ea._Done.
call(this);},_ReInit:function(){C.Ea._ReInit.call(this);this.Wn._ReInit();this.Aj5.
_ReInit();},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Wn)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Aj5)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoGraph"};C.AOl={Wv:null,Y7:null,RatingMode:null,P4:null,_Init:
function(aArg){C.Ch._Init.call(this,aArg);C.Nx._Init.call(this.Wv={I:this},0);C.
BW._Init.call(this.Y7={I:this},0);C.RatingMode._Init.call(this.RatingMode={I:this
},0);C.IA._Init.call(this.P4={I:this},0);this.__proto__=C.AOl;var B;this.Hl.R(A.
aaR(A.acf.AC4));this.Jl(A.aaR(A.acf.A6X));this.Wv.H(Ao9);this.Wv.Af(true);this.Wv.
T(A.aaR(A.acf.Atx));this.Wv.Bh(true);this.Wv.Nz(23);this.Y7.H(A0J);this.Y7.Af(true
);this.Y7.T(A.aaR(A.acf.Bad));this.Y7.Bh(false);this.P4.H(AJe);this.P4.Af(true);
this.P4.T(A.aaR(A.acf.A6T));this.P4.Bh(true);this.P4.Gh(3);this.P4.EZ(14);this.P4.
I2(A.aaR(A.acf.Kv)+AtQ);this.P4.Jm(A.aaR(A.acf.GO)+AtQ);this.J(this.Wv,0);this.J(
this.Y7,0);this.J(this.P4,0);this.Wv.AQ=[B=this.Wv,B.ND];this.Y7.Au([B=this.RatingMode
,B.Cb,B.Cd]);this.Y7.CI(this.RatingMode);this.P4.Au([B=A._GetAutoObject(A.Device.
Device),B.A9M,B.Bck]);},_Done:function(){this.__proto__=C.Ch;this.Wv._Done();this.
Y7._Done();this.RatingMode._Done();this.P4._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.Wv._ReInit();this.Y7._ReInit();this.RatingMode.
_ReInit();this.P4._ReInit();this.Hl.R(A.aaR(A.acf.AC4));this.Jl(A.aaR(A.acf.A6X)
);this.Wv.T(A.aaR(A.acf.Atx));this.Y7.T(A.aaR(A.acf.Bad));this.P4.T(A.aaR(A.acf.
A6T));this.P4.I2(A.aaR(A.acf.Kv)+AtQ);this.P4.Jm(A.aaR(A.acf.GO)+AtQ);},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.Wv)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Y7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.RatingMode)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.P4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DataAcquisitionSettingsScreen"
};C.AvG={Init:function(aArg){this.V.Text.A6(0x11);this.V.Text.Hp(10);},Aj:function(
Ae){var B;C.Cn.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20
);var GH=this.Bo.Bw;var FX=A.jb.Aeu;var G1=A.jb.Bm;if(this.Hn){FX=A.jb.Bm;G1=A.jb.
Text;}if(!Hg){this.Background.L(FX);this.V.L(A.jb.CM);}else if(GH){this.Background.
L(A.jb.AW);this.V.L(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.AW);this.V.L(A.
jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.LX=Hg;this.KU=Fz;this.QO=GH;
},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.AvG;this.V.S(
A.aaL(A.fl.Ak));this.Init(aArg);},_ReInit:function(){C.Cn._ReInit.call(this);this.
V.S(A.aaL(A.fl.Ak));},_className:"Application::EnumItemText"};C.ADR={Ap:null,Init:
function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,
B.Qc,B.EF],0);A.pe([this,this.DY],this);},Dh:function(E){C.BT.Dh.call(this,E);this.
Ap.L(E);},DY:function(G){switch(A._GetAutoObject(A.Device.Helper).W.AnimalType){
case 0:this.Ap.Ax(A.aaL(A.ach.ADO));break;case 1:this.Ap.Ax(A.aaL(A.ach.APY));break;
case 2:this.Ap.Ax(A.aaL(A.ach.AP0));break;default:A.ab5("%s%e",Ay3,A._GetAutoObject(
A.Device.Helper).W.AnimalType);}},_Init:function(aArg){C.BT._Init.call(this,aArg
);A.acg.Ap._Init.call(this.Ap={I:this},0);this.__proto__=C.ADR;this.Ap.H(AtR);this.
J(this.Ap,0);this.Ap.Ax(A.aaL(A.ach.ADO));this.Init(aArg);},_Done:function(){this.
__proto__=C.BT;this.Ap._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.
call(this);this.Ap._ReInit();},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((
B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderNewAnimal"
};C.ADS={Ap:null,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Helper).W,B.Qc,B.EF],0);A.pe([this,this.DY],this);},Dh:function(E){C.BT.
Dh.call(this,E);this.Ap.L(E);},DY:function(G){switch(A._GetAutoObject(A.Device.Helper
).W.AnimalType){case 0:this.Ap.Ax(A.aaL(A.ach.ADP));break;case 1:this.Ap.Ax(A.aaL(
A.ach.APZ));break;case 2:this.Ap.Ax(A.aaL(A.ach.AP1));break;default:A.ab5("%s%e"
,Ay3,A._GetAutoObject(A.Device.Helper).W.AnimalType);}},_Init:function(aArg){C.BT.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={I:this},0);this.__proto__=C.ADS;
this.Ap.H(AtR);this.J(this.Ap,0);this.Ap.Ax(A.aaL(A.ach.ADP));this.Init(aArg);},
_Done:function(){this.__proto__=C.BT;this.Ap._Done();C.BT._Done.call(this);},_ReInit:
function(){C.BT._ReInit.call(this);this.Ap._ReInit();},_Mark:function(D){var B;C.
BT._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeaderNewAnimals"};C.FC={BX:null,Ayy:A.jV,Dh:function(E){C.JW.Dh.call(
this,E);this.BX.L(E);},KI:function(E){if(this.Ayy===E)return;this.Ayy=E;this.BX.
R(E);},_Init:function(aArg){C.JW._Init.call(this,aArg);C.CG._Init.call(this.BX={
I:this},0);this.__proto__=C.FC;this.BX.A1(0x34);this.BX.H(AyY);this.BX.A6(0x11);
this.BX.L(A.jb.Text);this.J(this.BX,0);this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(
A.fl.Ak));this.BX.Co(A.aaL(A.fl.Bi));},_Done:function(){this.__proto__=C.JW;this.
BX._Done();C.JW._Done.call(this);},_ReInit:function(){C.JW._ReInit.call(this);this.
BX._ReInit();this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));this.BX.Co(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.JW._Mark.call(this,D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMonochromeInfoItem"};C.
APk={WX:function(G){var B;this.AgU();this.Ave(A.aaR(A.acf.BkI),[this,this.Bph],[
B=A._GetAutoObject(A.Device.Device),B.A9N,B.Bcl]);A._GetAutoObject(C.B4).F$();this.
Jb(A.aaR(A.acf.AWc),[this,this.AUA],5);this.Jb(A.aaR(A.acf.AWa),[this,this.AUz],
7);this.Jb(A.aaR(A.acf.Aoq),[this,this.Axu],2);this.Jb(A.aaR(A.acf.Aec),[this,this.
AFu],1);this.Jb(A.aaR(A.acf.Avc),[this,this.AFo],0);A._GetAutoObject(C.B4).F$();
A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.Ar5)+A.aaR(A.acf.Colon));A._GetAutoObject(
A.Device.Device).Dr(6);},DG:function(G){},AbR:function(){return C.ACF;},AbS:function(
){return C.ADZ;},Rq:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).A7R());},HU:function(G){var F;C.GM.HU.call(this,G);if(this.AkE(
)===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjO((F=this.Fr,F[1].call(
F[0]))));this.N.Cf=[this,this.AaE];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false
);},AgG:function(){A._GetAutoObject(C.A7).Cc(44);},Bph:function(G){A._GetAutoObject(
A.Device.Device).Axk(!A._GetAutoObject(A.Device.Device).Arw);this.AoA(this);},AoA:
function(G){var Be=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();var Aw=Be.DN(
30,3);if(!!Aw)Be.NE(Aw);if(A._GetAutoObject(A.Device.Device).Arw){var AAL=A._NewObject(
A.Device.UInt32FilterCriterion,0);var A3F=A._GetAutoObject(A.Device.Helper).Dq()-
21600;AAL.Initialize(30,3,A3F,true);Be.CY(AAL);}A._GetAutoObject(A.Device.Device
).Am.Bk(Be);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.APk;
var B;this.Du(C.APU);this.Dm(A.aaR(A.acf.A8$));this.Axp([B=A._GetAutoObject(A.Device.
Device),B.A9L,B.Bcj]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(
A.acf.A8$));},_className:"Application::FreshCowListScreen"};C.APj={_Init:function(
aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.APj;this.JZ.Aq(false);this.JZ.
Af(false);this.JZ.Y(false);this.Is.Aq(false);this.Is.Af(false);this.Is.Y(false);
},_className:"Application::FreshCowListFilterScreen"};C.APU={DY:function(G){C.KA.
DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aeh(7));},_Init:
function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.APU;},_className:"Application::HeaderFreshCowListFilter"
};C.ADZ={JG:null,D1:null,_Init:function(aArg){C.Df._Init.call(this,aArg);C.CG._Init.
call(this.JG={I:this},0);C.CG._Init.call(this.D1={I:this},0);this.__proto__=C.ADZ;
this.A_3(1);this.JG.H(A0K);this.JG.R((A.aaR(A.acf.Calving)+Adc)+A.aaR(A.acf.BaR)
);this.JG.L(A.jb.Text);this.D1.H(A0L);this.D1.R(A.aaR(A.acf.AEH));this.D1.L(A.jb.
Text);this.J(this.JG,0);this.J(this.D1,0);this.JG.S(A.aaL(A.fl.Ak));this.JG.AZ(A.
aaL(A.fl.Bi));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(A.fl.Bi));},_Done:function(
){this.__proto__=C.Df;this.JG._Done();this.D1._Done();C.Df._Done.call(this);},_ReInit:
function(){C.Df._ReInit.call(this);this.JG._ReInit();this.D1._ReInit();this.JG.R((
A.aaR(A.acf.Calving)+Adc)+A.aaR(A.acf.BaR));this.D1.R(A.aaR(A.acf.AEH));this.JG.
S(A.aaL(A.fl.Ak));this.JG.AZ(A.aaL(A.fl.Bi));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(
A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.JG).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdFreshCow"};C.ACF={AHt:null,K4:null,U0:null,AP:null,A$:null
,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.
H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0)
);this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.U0.H([this.V.M[2],0,((
aSize[0]*72)/100)|0,aSize[1]]);this.A$.H([this.U0.M[2]-1,0,this.U0.M[2]+1,aSize[
1]]);this.K4.H([this.U0.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(
this,Ae);this.K4.L(this.V.AR);this.U0.Dh(this.V.AR);},Ci:function(Ad){if(!this.AY
)return;this.Hu=Ad;if(!!this.AY){var IK=this.AY.CH(Ad,0);var Mw=this.AY.CH(Ad,1);
var A3E=this.AY.CH(Ad,29);var Al4=this.AY.Hx(Ad,28);this.T(Mw.toFixed());this.K4.
R(A3E.toFixed());this.U0.Acs(A._GetAutoObject(A.Device.Device).Arv+1);this.U0.BoV(
Al4);this.U0.R(A._GetAutoObject(A.acj.K0).Aj9(Al4));A._GetAutoObject(A.Device.Device
).Tb(Ad);this.AqH(IK);this.Ax4();A._GetAutoObject(A.Device.Device).Bt.Bk(null);this.
An();}},A5B:function(G){this.U0.Acu(this.AHt);},Ax4:function(){var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();this.AHt=A._NewObject(C.AjS,0);if(Gl>0){var O=Gl-1;while(
O>=0){var D$=A._GetAutoObject(A.Device.Device).Bt.Hx(O,6);this.At6(this.AHt,O,9,
D$);O=O-1;}}A.pe([this,this.A5B],this);},At6:function(A19,Ad,A18,QB){var AlY=A._GetAutoObject(
A.Device.Device).Bt.Jf(Ad,A18);if(!!AlY)A19.OM(AlY,QB);},AqH:function(Adr){var FB=
A._NewObject(A.Device.Filter,0);var Az3=A._NewObject(A.Device.UInt32FilterCriterion
,0);Az3.Initialize(6,2,A._GetAutoObject(A.Device.Helper).Z_(A._GetAutoObject(A.Device.
Device).Arv)-1,true);FB.CY(Az3);var H1=A._NewObject(A.Device.Int32FilterCriterion
,0);H1.Initialize(1,0,Adr,true);FB.CY(H1);A._GetAutoObject(A.Device.Device).Bt.Bk(
FB);},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.Text._Init.call(this.
K4={I:this},0);C.AU7._Init.call(this.U0={I:this},0);A.acg.AL._Init.call(this.AP={
I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=C.ACF;this.AP.
L(A.jb.Bc);this.A$.L(A.jb.Bc);this.J(this.K4,0);this.J(this.U0,0);this.J(this.AP
,0);this.J(this.A$,0);this.K4.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.K4._Done();this.U0._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.K4._ReInit(
);this.U0._ReInit();this.AP._ReInit();this.A$._ReInit();this.K4.S(A.aaL(A.fl.Ag)
);},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AHt)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.K4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U0
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListFreshCowItem"
};C.AU7={AVQ:0,Init:function(aArg){},APr:function(){return A._GetAutoObject(A.Device.
Helper).Aq5(this.AVQ);},APt:function(){return this.APr()+(this.MO*86400);},BoV:function(
E){if(this.AVQ===E)return;this.AVQ=E;A.pe([this,this.W5],this);},_Init:function(
aArg){C.AhW._Init.call(this,aArg);this.__proto__=C.AU7;this.Bc.H(A0M);this.BoS(true
);this.Init(aArg);},_className:"Application::RatingHistoryFixedItem"};C.FactoryResetScope={
FactoryResetScopeToString:null,Dx:function(){if(this.K&&this.K.Dx)return this.K.
Dx.apply(this,arguments);else return C.FactoryResetScope.BvO.apply(this,arguments
);},BvO:function(){return 3;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=3))return A.
jV;return this.FactoryResetScopeToString.BU(this.C9(aIndex));},_Init:function(aArg
){C.Cp._Init.call(this,aArg);A.Device.FactoryResetScopeToString._Init.call(this.
FactoryResetScopeToString={I:this},0);this.__proto__=C.FactoryResetScope;this.BL.
Set(0,0);this.BL.Set(1,1);this.BL.Set(2,2);var Kd=this._variants();if(Kd){this.K={
};Kd._Init.call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);
this.__proto__=C.Cp;this.FactoryResetScopeToString._Done();C.Cp._Done.call(this);
},_ReInit:function(){C.Cp._ReInit.call(this);this.FactoryResetScopeToString._ReInit(
);if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;C.Cp._Mark.call(
this,D);if((B=this.FactoryResetScopeToString)._cycle!=D)B._Mark(B._cycle=D);if(this.
K)this.K._Mark(D);},_variants:function(){return A.acq.FactoryResetScope._variants(
);},K:null,_className:"Application::FactoryResetScope"};C.SetSaveTransponderScreen={
BhT:false,Init:function(aArg){this.BhT=!!A._GetAutoObject(A.Device.Helper).W.TransponderId;
},Ey:function(G){if(this.BeZ){A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);if(this.BhT)A._GetAutoObject(A.Device.Device).AV(106,true,A.
_GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),0,null);else A._GetAutoObject(
A.Device.Device).AV(67,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),0,null);}C.SetTransponderScreen.Ey.call(this,G);},_Init:function(aArg){C.SetTransponderScreen.
_Init.call(this,aArg);this.__proto__=C.SetSaveTransponderScreen;this.Init(aArg);
},_className:"Application::SetSaveTransponderScreen"};C.AS3={WX:function(G){this.
AgU();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.Settings),[this,this.A4F]);A._GetAutoObject(
C.B4).F$();this.AMO();A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.LinkTransponder));A.
_GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.ASg)+A.aaR(A.acf.
Colon));A._GetAutoObject(A.Device.Device).Dr(6);},DG:function(G){},AbR:function(
){return C.Aq_;},AbS:function(){return C.ArF;},Rq:function(G){A._GetAutoObject(A.
Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).ADB());},HU:function(G){C.
Mx.HU.call(this,G);if(this.AkE()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjO(A._GetAutoObject(A.Device.Converter).AMJ(this.Mb.ADD())));this.N.Cf=[this,
this.AaE];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false);},AgG:function(){A.
_GetAutoObject(C.A7).Cc(47);},A4F:function(G){A._GetAutoObject(A.Device.Device).
Dr(0);A._GetAutoObject(C.A7).Cc(89);},_Init:function(aArg){C.Mx._Init.call(this,
aArg);this.__proto__=C.AS3;this.Du(C.ADT);this.Dm(A.aaR(A.acf.A87));this.AT8(A._GetAutoObject(
C.AwC));},_ReInit:function(){C.Mx._ReInit.call(this);this.Dm(A.aaR(A.acf.A87));}
,_className:"Application::NoTransponderListScreen"};C.AS2={_Init:function(aArg){
C.Jd._Init.call(this,aArg);this.__proto__=C.AS2;this.JK.Aq(false);this.JK.Af(false
);this.JK.Y(false);},_className:"Application::NoTransponderListFilterScreen"};C.
ADT={DY:function(G){C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aeh(8));},_Init:function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.ADT;
},_className:"Application::HeaderNoTransponderListFilter"};C.ACn={Avs:null,Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.Avs.BU(aIndex);},_Init:
function(aArg){C.D5._Init.call(this,aArg);A.Device.BooleanToAssignedUnassignedString.
_Init.call(this.Avs={I:this},0);this.__proto__=C.ACn;},_Done:function(){this.__proto__=
C.D5;this.Avs._Done();C.D5._Done.call(this);},_ReInit:function(){C.D5._ReInit.call(
this);this.Avs._ReInit();},_Mark:function(D){var B;C.D5._Mark.call(this,D);if((B=
this.Avs)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AssignedUnassigned"
};C.AMI={Cn:null,Aek:null,Init:function(aArg){this.Bb(this.Cn);},Lx:function(){if(
!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.Aa4];this.BS.Cf=null;
this.BS.Ce=[this,this.A4g];this.BS.CT(A.jV);this.BS.Cu(null);this.BS.C5(A.aaL(A.
ach.AeU));}return this.BS;},AA2:function(G){var Aa=(C.AjH.isPrototypeOf(G)?G:null
);if(Aa===this.Cn)A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(3);else if(
Aa===this.Aek)A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(2);else throw new
Error(AJf);},_Init:function(aArg){C.Fv._Init.call(this,aArg);C.AjH._Init.call(this.
Cn={I:this},0);C.AjH._Init.call(this.Aek={I:this},0);this.__proto__=C.AMI;this.H(
Qw);this.Text.R(A.aaR(A.acf.ActionSettings));this.Cn.H(HC);this.Cn.T(A.aaR(A.acf.
AER));this.Aek.H(Pr);this.Aek.T(A.aaR(A.acf.TT));this.J(this.Cn,0);this.J(this.Aek
,0);this.Text.S(A.aaL(A.fl.Ak));this.Cn.AQ=[this,this.AA2];this.Aek.AQ=[this,this.
AA2];this.Init(aArg);},_Done:function(){this.__proto__=C.Fv;this.Cn._Done();this.
Aek._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.
Cn._ReInit();this.Aek._ReInit();this.Text.R(A.aaR(A.acf.ActionSettings));this.Cn.
T(A.aaR(A.acf.AER));this.Aek.T(A.aaR(A.acf.TT));this.Text.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.Fv._Mark.call(this,D);if((B=this.Cn)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aek)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionSettingsOverlayMenu"
};C.BHg={Undefined:0,BHe:1,BHf:2,IdScanned:3,BGa:4,BFf:5,BFV:6};C.AMW={Baz:function(
){A._GetAutoObject(A.Device.Device).AV(35,true,A._GetAutoObject(A.Device.Helper).
W.VisualId.toFixed(),2000,[this,this.Bgu]);},_Init:function(aArg){C.Avj._Init.call(
this,aArg);this.__proto__=C.AMW;this.D5.Au(1);this.AUc(true);},_className:"Application::AnimalActionPerishedScreen"
};C.AeO={We:null,Wf:null,Wg:null,Aho:null,Ahp:null,Ahq:null,CF:null,Cf:null,Ce:null
,Aor:A.jV,Aos:A.jV,Aot:A.jV,ArN:0,ArO:0,ArP:0,AhI:0,ZV:false,W6:false,As3:false,
Atg:false,Atf:false,AjY:function(Fk){this.CF=Fk.CF;this.Cf=Fk.Cf;this.Ce=Fk.Ce;this.
Aor=Fk.Aor;this.Aos=Fk.Aos;this.Aot=Fk.Aot;this.AhI=Fk.AhI;this.We=Fk.We;this.Wf=
Fk.Wf;this.Wg=Fk.Wg;this.Aho=Fk.Aho;this.Ahp=Fk.Ahp;this.Ahq=Fk.Ahq;this.Atf=Fk.
Atf;this.Atg=Fk.Atg;this.As3=Fk.As3;this.W6=Fk.W6;this.ZV=Fk.ZV;this.ArN=Fk.ArN;
this.ArO=Fk.ArO;this.ArP=Fk.ArP;},Alc:function(Fk){Fk.CF=this.CF;Fk.Cf=this.Cf;Fk.
Ce=this.Ce;Fk.HA(this.Aor);Fk.E8(this.Aos);Fk.CT(this.Aot);Fk.AFU(this.AhI);Fk.AFL(
this.We);Fk.Ass(this.Wf);Fk.An1(this.Wg);Fk.C5(this.Aho);Fk.Cu(this.Ahp);Fk.C6(this.
Ahq);Fk.O8(this.Atf);Fk.O9(this.Atg);Fk.As3=this.As3;Fk.W6=this.W6;Fk.ZV=this.ZV;
Fk.Bn2(this.ArN);Fk.AT2(this.ArO);Fk.A$d(this.ArP);},_Init:function(aArg){this.__proto__=
C.AeO;this.We=A.aaL(A.fl.Ak);this.Wf=A.aaL(A.fl.Ak);this.Wg=A.aaL(A.fl.Ak);A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){this.We=A.aaL(
A.fl.Ak);this.Wf=A.aaL(A.fl.Ak);this.Wg=A.aaL(A.fl.Ak);},_Mark:function(D){var B;
if((B=this.We)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wf)&&(B._cycle!=D))
B._Mark(B._cycle=D);if((B=this.Wg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Aho)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahp)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Ahq)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.CF)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cf)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ce)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::FooterState"};C.NewAnimalSetTransponderScreen={_Init:function(aArg
){C.Atc._Init.call(this,aArg);this.__proto__=C.NewAnimalSetTransponderScreen;this.
Du(C.ADR);},_className:"Application::NewAnimalSetTransponderScreen"};C.BK={AbA:null
,CountryToString:null,Dx:function(){return 40;},C9:function(aIndex){if((aIndex<0
)||(aIndex>=40))return-1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=
40))return A.jV;return this.CountryToString.LJ(aIndex);},D0:function(A8){return A8;
},H_:function(){return 39;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.
AbA)(F=this.AbA,F[2].call(F[0],E));},A2F:function(G){var F;if(!!this.AbA)this.Q=(
F=this.AbA,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb,this.Cd],0);},Aw_:
function(E){if(A.aaZ(this.AbA,E))return;if(!!this.AbA)A.z$([this,this.A2F],this.
AbA,0);this.AbA=E;if(!!this.AbA)A.zX([this,this.A2F],this.AbA,0);A.pe([this,this.
A2F],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.CountryToString.
_Init.call(this.CountryToString={I:this},0);this.__proto__=C.BK;},_Done:function(
){this.__proto__=C.AC;this.CountryToString._Done();C.AC._Done.call(this);},_ReInit:
function(){C.AC._ReInit.call(this);this.CountryToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.AbA)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::Country"};C.Pi={AC:null,Q:null,Background:null,Ix:null,Iw:null,Nh:
0,AM:0,Gt:0,Gg:0,AgC:function(G){this.Km(this);},Bl:function(aSize){A.Core.P.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));},Aj:function(
Ae){var B;A.Core.P.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40);if(IM){this.Background.
L(A.jb.AW);this.C1(256);}else{this.Background.L(this.Nh);this.C1(256);}},AgB:function(
G){this.Kh(this);},CI:function(E){if(this.AC===E)return;if(!!this.AC)A.z9([this,
this.A4D],this.AC,0);this.AC=E;if(!!E)A.zV([this,this.A4D],E,0);if(!!E)A.pe([this
,this.A4D],this);},CX:function(E){if(this.Nh===E)return;this.Nh=E;this.An();},Km:
function(G){var F;var BR=this.AM;this.By(this.AM+1);if(this.AM!==BR){if(!!this.Q&&
!!this.AC)(F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},Kh:function(
G){var F;var BR=this.AM;this.By(this.AM-1);if(this.AM!==BR){if(!!this.Q&&!!this.
AC)(F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(
E){if(E<this.Gt)E=this.Gg;if(E>this.Gg)E=this.Gt;if(this.AM===E)return;this.AM=E;
this.An();},Gh:function(E){if(this.Gt===E)return;this.Gt=E;this.An();},EZ:function(
E){if(this.Gg===E)return;this.Gg=E;this.An();},C7:function(G){var F;if(!!this.Q)
this.By(this.AC.D0((F=this.Q,F[1].call(F[0]))));},Au:function(E){if(A.aaZ(this.Q
,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},A4D:function(G){var F;if(!!this.
AC){this.Gh(0);this.EZ(this.AC.H_());if(!!this.Q)this.By(this.AC.D0((F=this.Q,F[
1].call(F[0]))));this.An();}},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.acg.AL._Init.call(this.Background={I:this},0);A.Core.BH._Init.call(this.Ix={
I:this},0);A.Core.BH._Init.call(this.Iw={I:this},0);this.__proto__=C.Pi;this.H(AJg
);this.Background.H(AlL);this.Ix.Filter=4;this.Iw.Filter=5;this.Nh=A.jb.CM;this.
J(this.Background,0);this.Ix.BI=[this,this.AgC];this.Ix.D3=[this,this.AgC];this.
Iw.BI=[this,this.AgB];this.Iw.D3=[this,this.AgB];},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Ix._Done();this.Iw._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit(
);this.Ix._ReInit();this.Iw._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.AC)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ix)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Iw)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::VerticalSelector"};C.Sc={A2x:A.jV,Aj:function(
Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.A6F));this.KI(this.A2x);},Ci:function(
G){C.FC.Ci.call(this,G);var Al4=A._GetAutoObject(A.Device.Helper).W.DateOfLastCalving;
if(!Al4)this.A2x=Xz;else this.A2x=A._GetAutoObject(A.acj.K0).Aj9(Al4);this.An();
},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Sc;},_className:
"Application::AnimalInfoItemCalvingDate"};C.Sd={A3D:0,Aj:function(Ae){C.FC.Aj.call(
this,Ae);this.T(A.aaR(A.acf.ASe));if(this.A3D>0)this.KI(this.A3D.toFixed());else
this.KI(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.Ci.call(this,G);this.A3D=A._GetAutoObject(
A.Device.Helper).W.LactationNumber;this.An();},_Init:function(aArg){C.FC._Init.call(
this,aArg);this.__proto__=C.Sd;},_className:"Application::AnimalInfoItemLactationNumber"
};C.EaseOfDelivery={Animal:null,EaseOfDeliveryToString:null,Dx:function(){return 5;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=5))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=5))return A.jV;return this.EaseOfDeliveryToString.
BU(aIndex);},D0:function(A8){return A8;},H_:function(){return 4;},Au:function(E){
C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.AkT(E);},A2Y:function(G){if(!!
this.Animal)this.Q=this.Animal.EaseOfDelivery;else this.Q=0;A.abo([this,this.Cb,
this.Cd],0);},Md:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.
z$([this,this.A2Y],[B=this.Animal,B.ATi,B.AkT],0);this.Animal=E;if(!!this.Animal
)A.zX([this,this.A2Y],[B=this.Animal,B.ATi,B.AkT],0);A.pe([this,this.A2Y],this);
},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.EaseOfDeliveryToString.
_Init.call(this.EaseOfDeliveryToString={I:this},0);this.__proto__=C.EaseOfDelivery;
},_Done:function(){this.__proto__=C.AC;this.EaseOfDeliveryToString._Done();C.AC.
_Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.EaseOfDeliveryToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.EaseOfDeliveryToString)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::EaseOfDelivery"};C.Breed={Animal:null
,BreedToString:null,Dx:function(){return 99;},C9:function(aIndex){if((aIndex<0)||(
aIndex>=99))return-1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=
99))return A.jV;return this.BreedToString.BU(aIndex);},D0:function(A8){return A8;
},H_:function(){return 98;},Au:function(E){C.AC.Au.call(this,E);if(!!this.Animal
)this.Animal.Og(E);},A2v:function(G){if(!!this.Animal)this.Q=this.Animal.Breed;else
this.Q=0;A.abo([this,this.Cb,this.Cd],0);},Md:function(E){var B;if(this.Animal===
E)return;if(!!this.Animal)A.z$([this,this.A2v],[B=this.Animal,B.AwH,B.Og],0);this.
Animal=E;if(!!this.Animal)A.zX([this,this.A2v],[B=this.Animal,B.AwH,B.Og],0);A.pe([
this,this.A2v],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
BreedToString._Init.call(this.BreedToString={I:this},0);this.__proto__=C.Breed;}
,_Done:function(){this.__proto__=C.AC;this.BreedToString._Done();C.AC._Done.call(
this);},_ReInit:function(){C.AC._ReInit.call(this);this.BreedToString._ReInit();
},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.BreedToString)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::Breed"};C.ASA={Wr:null,Y5:null,Ae7:null,Init:function(
aArg){this.Bb(this.Wr);},TJ:function(G){var Aa=(C.Cn.isPrototypeOf(G)?G:null);if(
!Aa)return;if(Aa===this.Y5)this.BzB();else if(Aa===this.Wr)this.BCu(this);else throw new
Error(AtC);A._GetAutoObject(A.Device.Device).Dr(0);},BCu:function(G){var B;var F;
var VH=(C.AmW.isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null
);if(!VH){A.ab5("%s",A0N);return;}VH.ALj(this);},BzB:function(){A._GetAutoObject(
A.Device.Helper).W.AHb(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AV(19,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,null);},_Init:function(aArg){C.OverlayMenu.
_Init.call(this,aArg);C.KZ._Init.call(this.Wr={I:this},0);C.KZ._Init.call(this.Y5={
I:this},0);C.Wa._Init.call(this.Ae7={I:this},0);this.__proto__=C.ASA;var B;this.
H(AaA);this.Wr.H(Pr);this.Wr.Aq(true);this.Wr.T(A.aaR(A.acf.Baf));this.Wr.Bh(true
);this.Y5.H(HC);this.Y5.Aq(true);this.Y5.T(A.aaR(A.acf.A52));this.Y5.Bh(true);this.
Ae7.H(BC);this.Ae7.T(A.aaR(A.acf.ADp));this.Ae7.Bh(true);this.J(this.Wr,0);this.
J(this.Y5,0);this.J(this.Ae7,0);this.Wr.AQ=[this,this.TJ];this.Y5.AQ=[this,this.
TJ];this.Ae7.ATP([B=A._GetAutoObject(A.Device.Device),B.Asd,B.AtU]);this.Init(aArg
);},_Done:function(){this.__proto__=C.OverlayMenu;this.Wr._Done();this.Y5._Done(
);this.Ae7._Done();C.OverlayMenu._Done.call(this);},_ReInit:function(){C.OverlayMenu.
_ReInit.call(this);this.Wr._ReInit();this.Y5._ReInit();this.Ae7._ReInit();this.Wr.
T(A.aaR(A.acf.Baf));this.Y5.T(A.aaR(A.acf.A52));this.Ae7.T(A.aaR(A.acf.ADp));},_Mark:
function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Wr)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Y5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae7)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::MeasurementReadyOverlay"};C.Wa={
Aj:function(Ae){C.Uy.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn
){FX=A.jb.Text;G1=A.jb.Bm;}if(!this.LX){this.Background.L(FX);this.V.L(A.jb.Anu);
}else if(this.QO){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(this.KU){
this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.
L(G1);}if(this.Am4){this.ME.Cx(1);this.ME.L(A.jb.Ie);}else{this.ME.Cx(0);this.ME.
L(A.jb.Bm);}},_Init:function(aArg){C.Uy._Init.call(this,aArg);this.__proto__=C.Wa;
},_className:"Application::DarkThemeMenuItemCheckBox"};C.Aww={C$:null,A3:null,AF:
null,AkF:null,Re:null,ER:null,ASS:LM,Bl:function(aSize){C.Cn.Bl.call(this,aSize);
var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=A.jb.Bm;G1=A.jb.Text;}this.Background.
L(FX);this.V.L(G1);this.Background.H(A.abK(this.Background.M,aSize));this.V.H([10
,aSize[1]-40,aSize[0]-10,aSize[1]]);},Aj:function(Ae){var F,Cv;C.Cn.Aj.call(this
,Ae);this.AkF.L(this.V.AR);this.Re.L(this.V.AR);this.Re.R(A0O);this.T(((this.ASS+
A.aaR(A.acf.Colon))+CK)+A._GetAutoObject(A.Device.Helper).Aox(840003123456789).toFixed(
));if(!!this.A3&&!!this.AF){var A3J=this.Re.AfB([(this.Re.String.length-(F=this.
AF,F[1].call(F[0])))-(Cv=this.A3,Cv[1].call(Cv[0])),0]);var A44=this.Re.AfB([this.
Re.String.length-(F=this.AF,F[1].call(F[0])),0]);var ABP=this.Re.De();this.ER.H([
A3J[0]-1,ABP[1],A44[0]+1,ABP[3]]);}else this.ER.H(this.Re.De());},DD:function(E){
if(this.C$===E)return;this.C$=E;this.AkF.Ax(E);},O6:function(E){if(A.aaZ(this.A3
,E))return;if(!!this.A3)A.z$([this,this.Aa3],this.A3,0);this.A3=E;if(!!E)A.zX([this
,this.Aa3],E,0);if(!!E)A.pe([this,this.Aa3],this);},Qd:function(E){if(A.aaZ(this.
AF,E))return;if(!!this.AF)A.z$([this,this.Aa5],this.AF,0);this.AF=E;if(!!E)A.zX([
this,this.Aa5],E,0);if(!!E)A.pe([this,this.Aa5],this);},Aa5:function(G){this.An(
);},Aa3:function(G){this.An();},AsE:function(E){if(this.ASS===E)return;this.ASS=
E;this.An();},_Init:function(aArg){C.Cn._Init.call(this,aArg);A.acg.Ap._Init.call(
this.AkF={I:this},0);A.acg.Text._Init.call(this.Re={I:this},0);A.acg.BY._Init.call(
this.ER={I:this},0);this.__proto__=C.Aww;this.H(KN);this.V.A6(0x11);this.AkF.H(Pp
);this.Re.H(A0P);this.ER.H(A0Q);this.ER.NC(2);this.ER.L(A.jb.E5);this.J(this.AkF
,0);this.J(this.Re,0);this.J(this.ER,0);this.Re.S(A.aaL(A.fl.Ag));},_Done:function(
){this.__proto__=C.Cn;this.AkF._Done();this.Re._Done();this.ER._Done();C.Cn._Done.
call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.AkF._ReInit();this.
Re._ReInit();this.ER._ReInit();this.Re.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;C.Cn._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.A3)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AkF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Re)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ER)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::MenuItemIdPreview"};C.AnimalSingleInfoScreen={AU2:0,Init:
function(aArg){var B;A.zX([this,this.BfQ],[B=A._GetAutoObject(A.Device.Device),B.
AE9,B.AJr],0);A.pe([this,this.BfQ],this);},HU:function(G){C.TY.HU.call(this,G);if(
this.Akb)this.N.Cu(A.aaL(A.ach.AD));else this.N.Cu(A.aaL(A.ach.ANX));this.N.C6(A.
aaL(A.ach.Options));this.N.E8(A.jV);this.N.CT(A.jV);this.N.Cf=[this,this.A$Z];this.
N.Ce=[this,this.WX];this.N.Ass(A.aaL(A.fl.Ak));this.N.An1(A.aaL(A.fl.Ak));},Nc:function(
G){this.Bga(this);},OG:function(G){this.BCn(this);},Ad$:function(AiC,AiD,ByG){A.
_GetAutoObject(C.B4).ACe(AiC,AiD,[this,this.A97,this.AUg],ByG);},WX:function(G){
if((A._GetAutoObject(A.Device.Device).Ea===3)&&!this.Akb){A._GetAutoObject(C.B4).
TU(A.aaR(A.acf.Bjg),[this,this.Bpd]);A._GetAutoObject(C.B4).F$();}this.Ad$(A.aaR(
A.acf.Rating),[this,this.AUG],3);this.Ad$(A.aaR(A.acf.AfQ),[this,this.AUI],2);this.
Ad$(A.aaR(A.acf.Temperature),[this,this.AUH],1);this.Ad$(A.aaR(A.acf.Aec),[this,
this.Bpa],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.Bjk
));A._GetAutoObject(A.Device.Device).Dr(6);},AUg:function(E){if(this.AU2===E)return;
this.AU2=E;A.abo([this,this.A97,this.AUg],0);},BfQ:function(G){this.AUg(A._GetAutoObject(
A.Device.Device).Ea);},A97:function(){return this.AU2;},_Init:function(aArg){C.TY.
_Init.call(this,aArg);this.__proto__=C.AnimalSingleInfoScreen;this.Init(aArg);},
_className:"Application::AnimalSingleInfoScreen"};C.AnimalMultiInfoScreen={VV:null
,Init:function(aArg){var B;A.zX([this,this.Aa2],[B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj],0);A.pe([this,this.BhZ],this);A.pe([this,this.Rq],this);},CD:function(
G){C.TY.CD.call(this,G);A.pe([this,this.Bh4],this);},AHh:function(G){C.TY.AHh.call(
this,G);if(!!this.Lp)this.AhZ(this.Lp,this.VV);},HU:function(G){C.TY.HU.call(this
,G);this.N.Cu(A.aaL(A.ach.ARN));this.N.C6(A.aaL(A.ach.ARO));if(this.Akb)this.N.AT2(
0);else this.N.AT2(1);this.N.A$d(A._GetAutoObject(A.Device.Converter).Biq(A._GetAutoObject(
A.Device.Device).Ea));this.N.E8(A.jV);this.N.CT(A.jV);this.N.Cf=[this,this.Bm3];
this.N.Ce=[this,this.Bpf];this.N.Ass(A.aaL(A.fl.Ak));this.N.An1(A.aaL(A.fl.Ak));
if(!A._GetAutoObject(A.Device.Device).Am.Q2()){this.N.IY.C1(100);this.N.Cf=null;
}else this.N.IY.C1(255);if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.N.Lo.
C1(100);this.N.Ce=null;}else this.N.Lo.C1(255);if(A._GetAutoObject(A.Device.Device
).Am.B8()<=1){this.N.Uk.C1(100);this.N.Ul.C1(100);}else{this.N.Uk.C1(255);this.N.
Ul.C1(255);}},Nc:function(G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)return;
var LT=A._GetAutoObject(A.Device.Helper).W.CN;LT=LT+1;if(LT>=A._GetAutoObject(A.
Device.Device).Am.B8())LT=0;A._GetAutoObject(A.Device.Helper).GW(LT);},OG:function(
G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)return;var LT=A._GetAutoObject(
A.Device.Helper).W.CN;LT=LT-1;if(LT<0)LT=A._GetAutoObject(A.Device.Device).Am.B8(
)-1;A._GetAutoObject(A.Device.Helper).GW(LT);},Agx:function(G){if(A._GetAutoObject(
A.Device.Helper).W.Id>0)A._GetAutoObject(C.A7).Cc(94);},Bm3:function(G){A._GetAutoObject(
A.Device.Device).Dr(10);},Bpf:function(G){this.Bga(this);},Rq:function(G){A._GetAutoObject(
A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).MK());A.pe([this,this.Bh4
],this);},BhZ:function(G){if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.VV.
Y(true);if(!A._GetAutoObject(A.Device.Device).Am.Q2()||!A._GetAutoObject(A.Device.
Device).Am.Filter)this.VV.R(A.aaR(A.acf.AEZ));else if(!A._GetAutoObject(A.Device.
Device).Am.Filter.DN(1,4)){if(A._GetAutoObject(A.Device.Helper).ADC(A._GetAutoObject(
A.Device.Device).Am.Filter)===1)this.VV.R(A.aaR(A.acf.AOO));else this.VV.R(A.aaR(
A.acf.AON));}else this.VV.R(A.aaR(A.acf.ASZ));}else this.VV.Y(false);},Bh4:function(
G){var BDl=A._GetAutoObject(A.Device.Helper).W.Id;var A47=A._GetAutoObject(A.Device.
Device).Am.L9(0,BDl);if(!A._GetAutoObject(A.Device.Device).Am.B8())A._GetAutoObject(
A.Device.Helper).GW(-1);else if(A47<0)A._GetAutoObject(A.Device.Helper).GW(0);},
Aa2:function(G){this.BhZ(this);this.HU(this);},_Init:function(aArg){C.TY._Init.call(
this,aArg);C.Ale._Init.call(this.VV={I:this},0);this.__proto__=C.AnimalMultiInfoScreen;
this.Du(C.AQb);this.VV.H(Fi);this.J(this.VV,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.TY;this.VV._Done();C.TY._Done.call(this);},_ReInit:function(){
C.TY._ReInit.call(this);this.VV._ReInit();},_Mark:function(D){var B;C.TY._Mark.call(
this,D);if((B=this.VV)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMultiInfoScreen"
};C.AM$={Q_:null,Ws:null,Ab5:null,Y8:null,Init:function(aArg){var B;var F;this.Bb(
this.Q_);if(!!A._GetAutoObject(C.A7).Q){var VH=(C.AnimalMultiInfoScreen.isPrototypeOf(
B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VH){A.ab5("%s",Ay4);
return;}else{if(VH.Akb)this.Q_.T(A.aaR(A.acf.Bg));else this.Q_.T(A.aaR(A.acf.EY)
);var AzY=A._GetAutoObject(A.Device.Device).Am.Filter;if(!AzY||A._GetAutoObject(
A.Device.Helper).ArV(AzY))this.Y8.Aq(false);else if(!A._GetAutoObject(A.Device.Device
).Am.B8()){this.Ws.Aq(false);this.Q_.Aq(false);}}}},TJ:function(G){var Aa=(C.Cn.
isPrototypeOf(G)?G:null);if(!Aa)return;A._GetAutoObject(A.Device.Device).Dr(0);if(
Aa===this.Ab5)A._GetAutoObject(C.A7).Cc(9);else if(Aa===this.Ws)A._GetAutoObject(
A.Device.Device).Dr(7);else if(Aa===this.Q_)this.BDQ();else if(Aa===this.Y8)this.
A2D();else throw new Error(AtC);},BDQ:function(){var B;var F;var VH=(C.AnimalMultiInfoScreen.
isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VH){A.
ab5("%s",Ay4);return;}VH.A$Z(this);},A2D:function(){var B;var F;var VH=(C.AnimalMultiInfoScreen.
isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VH){A.
ab5("%s",Ay4);return;}VH.Rq(this);},_Init:function(aArg){C.OverlayMenu._Init.call(
this,aArg);C.KZ._Init.call(this.Q_={I:this},0);C.KZ._Init.call(this.Ws={I:this},
0);C.KZ._Init.call(this.Ab5={I:this},0);C.KZ._Init.call(this.Y8={I:this},0);this.
__proto__=C.AM$;this.H(Af3);this.Q_.H(AaB);this.Q_.Aq(true);this.Q_.T(A.aaR(A.acf.
EY));this.Q_.Bh(true);this.Ws.H(Pr);this.Ws.Aq(true);this.Ws.T(A.aaR(A.acf.AVr));
this.Ws.Bh(true);this.Ab5.H(HC);this.Ab5.T(A.aaR(A.acf.Alg));this.Ab5.Bh(true);this.
Y8.H(BC);this.Y8.T(A.aaR(A.acf.ACL));this.Y8.Bh(true);this.J(this.Q_,0);this.J(this.
Ws,0);this.J(this.Ab5,0);this.J(this.Y8,0);this.Q_.AQ=[this,this.TJ];this.Ws.AQ=[
this,this.TJ];this.Ab5.AQ=[this,this.TJ];this.Y8.AQ=[this,this.TJ];this.Init(aArg
);},_Done:function(){this.__proto__=C.OverlayMenu;this.Q_._Done();this.Ws._Done(
);this.Ab5._Done();this.Y8._Done();C.OverlayMenu._Done.call(this);},_ReInit:function(
){C.OverlayMenu._ReInit.call(this);this.Q_._ReInit();this.Ws._ReInit();this.Ab5.
_ReInit();this.Y8._ReInit();this.Q_.T(A.aaR(A.acf.EY));this.Ws.T(A.aaR(A.acf.AVr
));this.Ab5.T(A.aaR(A.acf.Alg));this.Y8.T(A.aaR(A.acf.ACL));},_Mark:function(D){
var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Q_)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ws)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab5)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Y8)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMultiInfoOverlayMenu"
};C.Jh={Um:null,ED:null,YE:null,Background:null,Ap:null,Ix:null,Iw:null,Nh:0,AM:
0,Aj:function(Ae){var B;var F;A.Core.P.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10
);var IM=((Ae&0x40)===0x40);if(IM){this.Background.L(A.jb.AW);this.Ap.L(A.jb.Bm);
this.C1(256);}else if(Hg){this.Background.L(this.Nh);this.Ap.L(A.jb.Text);this.C1(
256);}else{this.Background.L(this.Nh);this.Ap.L(A.jb.Text);this.C1(128);}if(!this.
AM)this.Ap.Cx(0);else if(this.AM>0){if(A.aaZ(this.Um,[B=A._GetAutoObject(A.Device.
Device),B.AwS,B.Azf]))this.Ap.Cx(2);else if(A.aaZ(this.Um,[B=A._GetAutoObject(A.
Device.Device),B.AwR,B.Aze]))this.Ap.Cx(3);else if(!!this.YE&&((F=this.YE,F[1].call(
F[0]))===1))this.Ap.Cx(1);else this.Ap.Cx(0);}else if(A.aaZ(this.Um,[B=A._GetAutoObject(
A.Device.Device),B.AwS,B.Azf]))this.Ap.Cx(6);else if(A.aaZ(this.Um,[B=A._GetAutoObject(
A.Device.Device),B.AwR,B.Aze]))this.Ap.Cx(7);else if(!!this.YE&&((F=this.YE,F[1].
call(F[0]))===1))this.Ap.Cx(5);else this.Ap.Cx(4);},AgC:function(G){this.Km(this
);},AgB:function(G){this.Kh(this);},Km:function(G){this.By(1);},Kh:function(G){this.
By(-1);},Boa:function(E){if(A.aaZ(this.Um,E))return;if(!!this.Um)A.z$([this,this.
A4l],this.Um,0);this.Um=E;if(!!E)A.zX([this,this.A4l],this.Um,0);A.pe([this,this.
A4l],this);},UL:function(E){if(A.aaZ(this.ED,E))return;if(!!this.ED)A.z$([this,this.
AgA],this.ED,0);this.ED=E;if(!!E)A.zX([this,this.AgA],this.ED,0);if(!!E)A.pe([this
,this.AgA],this);},A4l:function(G){var F;if(!!this.Um)this.By((F=this.Um,F[1].call(
F[0])));},AgA:function(G){A.pe([this,this.BD3],this);},CX:function(E){if(this.Nh===
E)return;this.Nh=E;this.An();},By:function(E){var F;if(this.AM===E)return;this.AM=
E;if(!!this.Um)(F=this.Um,F[2].call(F[0],E));this.An();A.abo([this,this.UF,this.
By],0);},A_5:function(E){if(A.aaZ(this.YE,E))return;if(!!this.YE)A.z$([this,this.
AgA],this.YE,0);this.YE=E;if(!!E)A.zX([this,this.AgA],this.YE,0);if(!!E)A.pe([this
,this.AgA],this);},BD3:function(G){var F,Cv;if(!this.YE||!this.ED)return;this.Boa(
A._GetAutoObject(A.Device.Helper).BeB((F=this.YE,F[1].call(F[0])),(Cv=this.ED,Cv[
1].call(Cv[0]))));this.An();},UF:function(){return this.AM;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
A.acg.Ap._Init.call(this.Ap={I:this},0);A.Core.BH._Init.call(this.Ix={I:this},0);
A.Core.BH._Init.call(this.Iw={I:this},0);this.__proto__=C.Jh;this.H(AtS);this.Background.
A1(0x3F);this.Background.H(AtS);this.Ap.A1(0x3C);this.Ap.H(AtS);this.Ix.Filter=4;
this.Iw.Filter=5;this.Nh=A.jb.CM;this.J(this.Background,0);this.J(this.Ap,0);this.
Ap.Ax(A.aaL(A.ach.AVS));this.Ix.BI=[this,this.AgC];this.Iw.BI=[this,this.AgB];},
_Done:function(){this.__proto__=A.Core.P;this.Background._Done();this.Ap._Done();
this.Ix._Done();this.Iw._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Background._ReInit();this.Ap._ReInit();this.Ix._ReInit(
);this.Iw._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.Um)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ED)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.YE)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Ix)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Iw).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::IncOrDecrementSelector"
};C.AMH={WX:function(G){var B;var F;this.AgU();if(!!A._GetAutoObject(A.Device.Helper
).APp((F=this.Fr,F[1].call(F[0])),0,true))this.Ave(A.aaR(A.acf.A78),[this,this.Bpg
],[B=A._GetAutoObject(A.Device.Device),B.A9n,B.Bb3]);else A._GetAutoObject(C.B4).
Abg(A.aaR(A.acf.A78));A._GetAutoObject(C.B4).F$();this.Jb(A.aaR(A.acf.LinkTransponder
),[this,this.Boq],8);this.Jb(A.aaR(A.acf.TT),[this,this.AkQ],9);this.Jb(A.aaR(A.
acf.Bba),[this,this.Bo4],10);this.Jb(A.aaR(A.acf.AGR),[this,this.AUl],3);this.Jb(
A.aaR(A.acf.Aoq),[this,this.Axu],2);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NZ(A.aaR(A.acf.Ar5)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dr(6);},DG:function(G){},AbR:function(){return C.Aq_;},AbS:function(){return C.ArF;
},Rq:function(G){var F;A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).A7I((F=this.Fr,F[1].call(F[0]))));},HU:function(G){var F;C.GM.HU.
call(this,G);if(this.AkE()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjO((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.AaE];this.N.E8(A.jV);}this.
N.O8(false);this.N.O9(false);},AgG:function(){A._GetAutoObject(C.A7).Cc(52);},A4q:
function(G){C.GM.A4q.call(this,G);A.pe([this,this.A1w],this);},Bpg:function(G){A.
_GetAutoObject(A.Device.Device).AwY(!A._GetAutoObject(A.Device.Device).AqS);this.
AoA(this);},AoA:function(G){var F;var Be=A._GetAutoObject(A.Device.Device).Am.Filter.
Fc();A._GetAutoObject(A.Device.Helper).BpP(Be);if(A._GetAutoObject(A.Device.Device
).AqS){var A3l=A._GetAutoObject(A.Device.Helper).APp((F=this.Fr,F[1].call(F[0]))
,21600,true);Be.CY(A3l);}A._GetAutoObject(A.Device.Device).Am.Bk(Be);},_Init:function(
aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AMH;var B;this.Dm(A.aaR(A.acf.
AwA));this.Axp([B=A._GetAutoObject(A.Device.Device),B.A9m,B.Bb2]);},_ReInit:function(
){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.AwA));},_className:"Application::ActionListScreen"
};C.AMG={_Init:function(aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.AMG;},
_className:"Application::ActionListFilterScreen"};C.AQb={IX:null,I4:null,Bc:null
,MU:A.jV,Init:function(aArg){var B;A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.
Helper).W,B.A9$,B.A$z],0);A.zX([this,this.NK],[B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj],0);},Dh:function(E){C.IV.Dh.call(this,E);this.I4.L(E);},DY:function(
G){C.IV.DY.call(this,G);var AzY=A._GetAutoObject(A.Device.Device).Am.Filter;if(!
AzY||A._GetAutoObject(A.Device.Helper).ArV(AzY))this.IX.Y(false);else this.IX.Y(
true);if(A._GetAutoObject(A.Device.Helper).W.ArC())this.AxB(((A._GetAutoObject(A.
Device.Helper).W.CN+1).toFixed()+AJh)+A._GetAutoObject(A.Device.Device).Am.B8().
toFixed());else this.AxB(AJi);},AxB:function(E){if(this.MU===E)return;this.MU=E;
this.I4.R(E);},_Init:function(aArg){C.IV._Init.call(this,aArg);A.acg.Ap._Init.call(
this.IX={I:this},0);A.acg.Text._Init.call(this.I4={I:this},0);A.acg.C_._Init.call(
this.Bc={I:this},0);this.__proto__=C.AQb;this.HV.H(A0R);this.DT.H(A0S);this.IX.H(
A0T);this.IX.L(A.jb.Text);this.I4.H(AJj);this.I4.Hp(2);this.I4.LC(true);this.I4.
A6(0x12);this.I4.R(AJk);this.Bc.DE(Ay1);this.Bc.DO(Ay2);this.Bc.L(A.jb.Bc);this.
J(this.IX,0);this.J(this.I4,0);this.J(this.Bc,0);this.IX.Ax(A.aaL(A.ach.AeW));this.
I4.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.IV;this.
IX._Done();this.I4._Done();this.Bc._Done();C.IV._Done.call(this);},_ReInit:function(
){C.IV._ReInit.call(this);this.IX._ReInit();this.I4._ReInit();this.Bc._ReInit();
this.I4.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.IV._Mark.call(this,D);if((
B=this.IX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Bc)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSelectedAnimalIdFilteredInfo"
};C.Atm={Text:null,Bl:function(aSize){C.Pi.Bl.call(this,aSize);this.Text.H(A.abK(
this.Text.M,aSize));},Aj:function(Ae){var B;var F;C.Pi.Aj.call(this,Ae);if(!this.
AC||!this.Q)this.Text.R(Xz);else this.Text.R(this.AC.Ge((F=this.Q,F[1].call(F[0]
))));var IM=((Ae&0x40)===0x40);if(IM)this.Text.L(A.jb.Bm);else this.Text.L(A.jb.
Text);},_Init:function(aArg){C.Pi._Init.call(this,aArg);A.acg.Text._Init.call(this.
Text={I:this},0);this.__proto__=C.Atm;this.Text.R(RJ);this.J(this.Text,0);this.Text.
S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Pi;this.Text._Done();C.Pi.
_Done.call(this);},_ReInit:function(){C.Pi._ReInit.call(this);this.Text._ReInit(
);this.Text.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Pi._Mark.call(this,D);
if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TextSelector"
};C.ArS={C$:null,Bl:function(aSize){C.Pi.Bl.call(this,aSize);this.C$.H(A.abK(this.
C$.M,aSize));},Aj:function(Ae){var B;var F;C.Pi.Aj.call(this,Ae);if(!this.AC||!this.
Q)this.C$.Ax(null);else{this.C$.Ax(this.AC.ADx(this.AC.D0((F=this.Q,F[1].call(F[
0])))));this.C$.Cx(this.AC.ADz(this.AC.D0((F=this.Q,F[1].call(F[0])))));}var IM=((
Ae&0x40)===0x40);if(IM)this.C$.L(A.jb.Bm);else this.C$.L(A.jb.Text);},_Init:function(
aArg){C.Pi._Init.call(this,aArg);A.acg.Ap._Init.call(this.C$={I:this},0);this.__proto__=
C.ArS;this.H(AtS);this.C$.H(AJg);this.J(this.C$,0);},_Done:function(){this.__proto__=
C.Pi;this.C$._Done();C.Pi._Done.call(this);},_ReInit:function(){C.Pi._ReInit.call(
this);this.C$._ReInit();},_Mark:function(D){var B;C.Pi._Mark.call(this,D);if((B=
this.C$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::IconSelector"};
C.AvC={Wb:null,DirectionOfCountingToString:null,AeB:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return-1;return aIndex;
},Ge:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return A.jV;return this.
DirectionOfCountingToString.BU(aIndex);},D0:function(A8){return A8;},H_:function(
){return this.Dx()-1;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.Wb)(F=
this.Wb,F[2].call(F[0],E));},ADx:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx(
)))return null;return this.AeB.Atn(aIndex);},ADz:function(aIndex){if((aIndex<0)||(
aIndex>=this.Dx()))return-1;return this.AeB.Ato(aIndex);},A2R:function(G){var F;
if(!!this.Wb)this.Q=(F=this.Wb,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb
,this.Cd],0);},Afj:function(E){if(A.aaZ(this.Wb,E))return;if(!!this.Wb)A.z$([this
,this.A2R],this.Wb,0);this.Wb=E;if(!!this.Wb)A.zX([this,this.A2R],this.Wb,0);A.pe([
this,this.A2R],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
DirectionOfCountingToString._Init.call(this.DirectionOfCountingToString={I:this}
,0);A.Device.AeB._Init.call(this.AeB={I:this},0);this.__proto__=C.AvC;},_Done:function(
){this.__proto__=C.AC;this.DirectionOfCountingToString._Done();this.AeB._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.DirectionOfCountingToString.
_ReInit();this.AeB._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((
B=this.Wb)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.DirectionOfCountingToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeB)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::DirectionOfCounting"};C.AM3={Hw:null,ED:null,AnimalIdGenerationMethodToString:
null,Aeg:null,Dx:function(){return 4;},C9:function(aIndex){var F;var A8=-1;if((aIndex<
0)||(aIndex>=this.Dx()))return-1;switch(aIndex){case 0:A8=0;break;case 1:A8=1;break;
case 2:A8=this.BAP((F=this.ED,F[1].call(F[0])));break;case 3:A8=5;break;default:
throw new Error(A0U+aIndex.toFixed());}return A8;},Ge:function(aIndex){if((aIndex<
0)||(aIndex>=this.Dx()))return A.jV;return this.AnimalIdGenerationMethodToString.
BU(this.C9(aIndex));},D0:function(A8){var aIndex=-1;switch(A8){case 0:aIndex=0;break;
case 1:aIndex=1;break;case 2:case 3:case 4:aIndex=2;break;case 5:aIndex=3;break;
default:throw new Error(Bsd+A8.toFixed());}return aIndex;},H_:function(){return this.
Dx()-1;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.Hw)(F=this.Hw,F[2].
call(F[0],E));},ADx:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return null;
return this.Aeg.Atn(this.C9(aIndex));},ADz:function(aIndex){if((aIndex<0)||(aIndex>=
this.Dx()))return-1;return this.Aeg.Ato(this.C9(aIndex));},A2l:function(G){var F;
if(!!this.Hw)this.Q=(F=this.Hw,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb
,this.Cd],0);},Bm$:function(E){if(A.aaZ(this.Hw,E))return;if(!!this.Hw)A.z$([this
,this.A2l],this.Hw,0);this.Hw=E;if(!!this.Hw)A.zX([this,this.A2l],this.Hw,0);A.pe([
this,this.A2l],this);},UL:function(E){if(A.aaZ(this.ED,E))return;if(!!this.ED)A.
z$([this,this.AgA],this.ED,0);this.ED=E;if(!!this.ED)A.zX([this,this.AgA],this.ED
,0);A.pe([this,this.AgA],this);},AgA:function(G){A.pe([this,this.BzD],this);},BAP:
function(Mi){var RK=0;switch(Mi){case 0:RK=2;break;case 1:RK=3;break;case 2:RK=4;
break;default:throw new Error(Bse+Mi.toFixed());}return RK;},BzD:function(G){var
BfC=this.C9(this.D0(this.Q));if(this.Q!==BfC)this.Au(BfC);A.we(this,0);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.AnimalIdGenerationMethodToString._Init.
call(this.AnimalIdGenerationMethodToString={I:this},0);A.Device.Aeg._Init.call(this.
Aeg={I:this},0);this.__proto__=C.AM3;},_Done:function(){this.__proto__=C.AC;this.
AnimalIdGenerationMethodToString._Done();this.Aeg._Done();C.AC._Done.call(this);
},_ReInit:function(){C.AC._ReInit.call(this);this.AnimalIdGenerationMethodToString.
_ReInit();this.Aeg._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((
B=this.Hw)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ED)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AnimalIdGenerationMethodToString)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Aeg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalIdGeneration"
};C.AHd={FQ:null,Abn:null,Q:null,Fq:null,Fe:null,HL:null,WQ:null,AX:null,H6:null
,Kw:null,A_:0,AM:0,AlW:0,Init:function(aArg){var B;A.zX([this,this.BfP],[B=A._GetAutoObject(
A.Device.Device),B.AnQ,B.Ao$],0);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);if(this.
A_===1){if(this.Hn){this.AX.FT(A.jb.CM);this.HL.CX(A.jb.CM);this.WQ.CX(A.jb.CM);
this.Background.L(A.jb.CW);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CW);this.HL.
CX(A.jb.CW);this.WQ.CX(A.jb.CW);this.Background.L(A.jb.CM);this.V.L(A.jb.Text);}
}else{if(this.Hn){this.AX.FT(A.jb.CM);this.HL.CX(A.jb.CM);this.WQ.CX(A.jb.CM);}else{
this.AX.FT(A.jb.CW);this.HL.CX(A.jb.CW);this.WQ.CX(A.jb.CW);}this.Bb(null);}},H3:
function(G){C.Ej.H3.call(this,G);if(!this.A_)this.F0(this);else this.Hf(this);},
DL:function(G){var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(
F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(
F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(
F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(
null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;
default:this.FQ.Alc((F=this.N,F[1].call(F[0])));}},F0:function(G){this.Ez(1);},Hf:
function(G){this.Ez(0);},Ez:function(ES){var F;if(!this.A_&&!!this.N)this.FQ.AjY((
F=this.N,F[1].call(F[0])));this.A_=ES;if(this.A_<0)this.A_=0;else if(this.A_>1)this.
A_=1;switch(this.A_){case 0:this.Bb(null);break;case 1:{if(this.AX.A9I())this.Bb(
this.AX);else this.Bb(this.WQ);if(!this.AM)this.AX.Ta(2);else this.AX.Ta(7);}break;
default:throw new Error(AtT+this.A_.toFixed());}this.DL(this);this.An();},Au:function(
E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;
if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},C7:function(G
){var F;if(!!this.Q){this.By((F=this.Q,F[1].call(F[0])));A.abo([this,this.UF,this.
By],0);}},By:function(E){var F;if(this.AM===E)return;this.AM=E;if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));},OG:function(G){this.ABH(2);},Nc:function(G){this.ABH(
7);},ABH:function(GD){var B;var AzZ=(A.Core.P.isPrototypeOf(B=this.AW)?B:null);if(
!!AzZ){var AAT=(A.Core.P.isPrototypeOf(B=this.Q1(AzZ,GD,0x15))?B:null);if(!!AAT){
this.Bb(AAT);return true;}}return false;},ApC:function(G){A.pe([this,this.BfP],this
);},A5g:function(G){var B;var F;if(!this.H6.Hw){this.Kw.Afj(null);return;}switch((
F=this.H6.Hw,F[1].call(F[0]))){case 0:case 1:this.Kw.Afj(null);break;case 3:this.
Kw.Afj([B=A._GetAutoObject(A.Device.Device),B.ATg,B.A1c]);break;case 2:this.Kw.Afj([
B=A._GetAutoObject(A.Device.Device),B.ATh,B.A1d]);break;case 4:case 5:this.Kw.Afj([
B=A._GetAutoObject(A.Device.Device),B.AFc,B.AJv]);break;default:throw new Error(
Bsf+(F=this.H6.Hw,F[1].call(F[0])).toFixed());}},BfP:function(G){var F;if(!this.
H6.Hw)return;A.pe([this,this.A5g],this);var Auy=false;switch((F=this.H6.Hw,F[1].
call(F[0]))){case 3:case 2:case 5:case 4:{Auy=true;this.AX.A$R(-1);}break;case 0:
case 1:{Auy=false;this.AX.A$R(A._GetAutoObject(A.Device.Device).A3);}break;default:
throw new Error(AyU+(F=this.H6.Hw,F[1].call(F[0])).toFixed());}this.AX.Aq(Auy);this.
HL.Aq(Auy);this.HL.Y(Auy);if(((F=this.H6.Hw,F[1].call(F[0]))!==this.AlW)||(Auy===
false)){var BR=this.AM;this.By(A._GetAutoObject(A.Device.Helper).AM1((F=this.H6.
Hw,F[1].call(F[0])),A._GetAutoObject(A.Device.Helper).W));if(this.AM!==BR){if(!!
this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}if(A._GetAutoObject(
A.Device.Helper).BkW((F=this.H6.Hw,F[1].call(F[0])),A._GetAutoObject(A.Device.Helper
).W))this.AX.KG(A._GetAutoObject(A.Device.Device).A3);else this.AX.KG(0);this.AlW=(
F=this.H6.Hw,F[1].call(F[0]));},A_G:function(E){var B;if(this.Abn===E)return;if(
!!this.Abn){A.z$([this,this.ApC],[B=this.Abn,B.WW,B.J7],0);A.z$([this,this.ApC],[
B=this.Abn,B.AnU,B.Ny],0);A.z$([this,this.ApC],[B=this.Abn,B.AnW,B.NA],0);this.H6.
UL(null);}this.Abn=E;if(!!E){A.zX([this,this.ApC],[B=this.Abn,B.WW,B.J7],0);A.zX([
this,this.ApC],[B=this.Abn,B.AnU,B.Ny],0);A.zX([this,this.ApC],[B=this.Abn,B.AnW
,B.NA],0);this.H6.UL([B=this.Abn,B.WW,B.J7]);}if(!!E)A.pe([this,this.ApC],this);
},UF:function(){return this.AM;},_Init:function(aArg){C.Ej._Init.call(this,aArg);
A.Core.BH._Init.call(this.Fq={I:this},0);A.Core.BH._Init.call(this.Fe={I:this},0
);C.ArS._Init.call(this.HL={I:this},0);C.ArS._Init.call(this.WQ={I:this},0);C.Awm.
_Init.call(this.AX={I:this},0);C.AM3._Init.call(this.H6={I:this},0);C.AvC._Init.
call(this.Kw={I:this},0);this.__proto__=C.AHd;var B;this.H(Tv);this.V.Aq(false);
this.V.R(AtJ);this.V.L(A.jb.Bm);this.Fq.Filter=6;this.Fe.Filter=7;this.HL.H(Bsg);
this.HL.Aq(false);this.WQ.H(Bsh);this.AX.H(Bsi);this.AX.Aq(false);this.J(this.HL
,0);this.J(this.WQ,0);this.J(this.AX,0);this.FQ=A._NewObject(C.AeO,0);this.Fq.BI=[
this,this.OG];this.Fe.BI=[this,this.Nc];this.HL.CI(this.Kw);this.HL.Au([B=this.Kw
,B.Cb,B.Cd]);this.WQ.CI(this.H6);this.WQ.Au([B=this.H6,B.Cb,B.Cd]);this.AX.Au([this
,this.UF,this.By]);this.H6.Bm$([B=A._GetAutoObject(A.Device.Device),B.AnQ,B.Ao$]
);this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.Fq._Done();this.Fe.
_Done();this.HL._Done();this.WQ._Done();this.AX._Done();this.H6._Done();this.Kw.
_Done();C.Ej._Done.call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.
Fq._ReInit();this.Fe._ReInit();this.HL._ReInit();this.WQ._ReInit();this.AX._ReInit(
);this.H6._ReInit();this.Kw._ReInit();},_Mark:function(D){var B;C.Ej._Mark.call(
this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Abn)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.HL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WQ)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.H6).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Kw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemIDGeneration"};C.G7={AAg:null,Fq:null,Fe:null,G4:null,
Gd:null,ER:null,Nm:0,ANF:0,ACB:0,UR:0,Ba9:-1,ANE:false,Init:function(aArg){A.pe([
this,this.A1J],this);},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.ER.Y(this.
ANE);this.ER.H(A.wC(this.YI(this.ACB).M,this.YI((this.ACB+this.ANF)-1).M));},OG:
function(G){var D8=(A.Core.BH.isPrototypeOf(G)?G:null);var A2A=this.Bhl(2);if(A2A===
false)D8.MG=true;},Nc:function(G){var D8=(A.Core.BH.isPrototypeOf(G)?G:null);var
A2A=this.Bhl(7);if(A2A===false)D8.MG=true;},Bhl:function(GD){var B;var DW=(C.DH.
isPrototypeOf(B=this.AW)?B:null);DW=this.BeD(DW,GD,true);if(!!DW){this.Bb(DW);this.
AAg=(C.DH.isPrototypeOf(B=this.AW)?B:null);return true;}return false;},AdO:function(
G){A.ab5("%s",AlG);},G0:function(s){this.AdO(s);},FT:function(E){if(this.Nm===E)
return;this.Nm=E;this.Gd.CX(E);this.G4.CX(E);},Ta:function(GD){var B;switch(GD){
case 2:this.Bb(this.G4);break;case 7:this.Bb(this.Gd);break;default:A.ab5("%s%e"
,Bsj,GD);}this.AAg=(C.DH.isPrototypeOf(B=this.AW)?B:null);},L4:function(G){},A1J:
function(s){this.L4(s);},AFz:function(E){if(this.ANE===E)return;this.ANE=E;this.
An();},A_M:function(E){if(this.ANF===E)return;this.ANF=E;this.An();},A_L:function(
E){if(this.ACB===E)return;this.ACB=E;this.An();},YI:function(HD){var B9=null;switch(
HD){case-1:case 0:B9=this.Gd;break;case 1:B9=this.G4;break;default:A.ab5("%s",Aio
);}return B9;},KG:function(E){if(this.UR===E)return;this.UR=E;this.AmP();},AmP:function(
){A.ab5("%s",AlG);},BeD:function(Adl,GD,LX){var B;if(!!Adl){var Be;if(LX)Be=0x11;
else Be=0x0;switch(GD){case 2:Adl=(C.DH.isPrototypeOf(B=this.Arq(Adl,Be))?B:null
);break;case 7:Adl=(C.DH.isPrototypeOf(B=this.Ua(Adl,Be))?B:null);break;default:
throw new Error(Bsk);}}return Adl;},A$R:function(E){if(this.Ba9===E)return;this.
Ba9=E;var DW=this.Gd;var A2Z;while(!!DW){A2Z=!!E;DW.Aq(A2Z);DW.Y(A2Z);if(DW===this.
AAg)this.Bb(DW);DW=this.BeD(DW,2,false);if(E>0)E=E-1;}},_Init:function(aArg){A.Core.
P._Init.call(this,aArg);A.Core.BH._Init.call(this.Fq={I:this},0);A.Core.BH._Init.
call(this.Fe={I:this},0);C.DH._Init.call(this.G4={I:this},0);C.DH._Init.call(this.
Gd={I:this},0);A.acg.BY._Init.call(this.ER={I:this},0);this.__proto__=C.G7;this.
H(Bsl);this.Fq.Filter=6;this.Fe.Filter=7;this.Nm=A.jb.CM;this.G4.H(E_);this.Gd.H(
Bbm);this.ER.H(Bsm);this.ER.NC(2);this.ER.L(A.jb.E5);this.J(this.G4,0);this.J(this.
Gd,0);this.J(this.ER,0);this.Fq.BI=[this,this.OG];this.Fq.D3=[this,this.OG];this.
Fe.BI=[this,this.Nc];this.Fe.D3=[this,this.Nc];this.AAg=this.Gd;this.G4.Dl=[this
,this.G0];this.Gd.Dl=[this,this.G0];this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.Fq._Done();this.Fe._Done();this.G4._Done();this.Gd._Done();this.ER.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.Fq._ReInit();this.Fe._ReInit();this.G4._ReInit();this.Gd._ReInit();this.ER.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AAg)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);if((B=this.G4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ER)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::InputNumber"};C.ART={DB:null,CZ:null,Cw:null
,FT:function(E){if(this.Nm===E)return;C.HP.FT.call(this,E);this.Cw.CX(E);this.CZ.
CX(E);this.DB.CX(E);},YI:function(HD){var B9=null;switch(HD){case-1:case 0:B9=this.
Gd;break;case 1:B9=this.Cw;break;case 2:B9=this.CZ;break;case 3:B9=this.DB;break;
case 4:B9=this.G4;break;default:A.ab5("%s",Aio);}return B9;},_Init:function(aArg
){C.HP._Init.call(this,aArg);C.DH._Init.call(this.DB={I:this},0);C.DH._Init.call(
this.CZ={I:this},0);C.DH._Init.call(this.Cw={I:this},0);this.__proto__=C.ART;this.
H(Bsn);this.G4.H(AlL);this.DB.H(Bbn);this.CZ.H(Bbo);this.Cw.H(Bbp);this.Gd.H(Bso
);this.J(this.DB,-2);this.J(this.CZ,-2);this.J(this.Cw,-2);this.DB.Dl=[this,this.
G0];this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(){this.
__proto__=C.HP;this.DB._Done();this.CZ._Done();this.Cw._Done();C.HP._Done.call(this
);},_ReInit:function(){C.HP._ReInit.call(this);this.DB._ReInit();this.CZ._ReInit(
);this.Cw._ReInit();},_Mark:function(D){var B;C.HP._Mark.call(this,D);if((B=this.
DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber5"
};C.AWt={Ru:null,Ac5:null,AWs:0,CD:function(G){this.Ac5.Aq(true);},E7:function(G
){this.Ac5.Aq(false);},Bo2:function(E){if(this.AWs===E)return;this.AWs=E;this.Ru.
R((((A.aaR(A.acf.AWr)+Adc)+E.toFixed())+Bsp)+A.aaR(A.acf.Ln));},BmW:function(){return this.
AWs;},BCK:function(G){A._GetAutoObject(C.A7).Cc(3);A._GetAutoObject(A.Device.Device
).AnY(1);},_Init:function(aArg){C.Yh._Init.call(this,aArg);C.CG._Init.call(this.
Ru={I:this},0);A.acl.Gp._Init.call(this.Ac5={I:this},0);this.__proto__=C.AWt;this.
Ae8.H(Bsq);this.UY.R(A.jV);this.Ru.H(Bsr);this.Ru.R(A.aaR(A.acf.AWr)+Bbq);this.Ru.
L(A.jb.Text);this.Ac5.HS(1);this.Ac5.Fu(5000);this.Ac5.B5=100;this.J(this.Ru,0);
this.Ru.S(A.aaL(A.fl.Ag));this.Ru.AZ(A.aaL(A.fl.Ak));this.Ru.Co(A.aaL(A.fl.Bi));
this.Ac5.SZ=[this,this.BCK];this.Ac5.Q=[this,this.BmW,this.Bo2];},_Done:function(
){this.__proto__=C.Yh;this.Ru._Done();this.Ac5._Done();C.Yh._Done.call(this);},_ReInit:
function(){C.Yh._ReInit.call(this);this.Ru._ReInit();this.Ac5._ReInit();this.Ru.
R(A.aaR(A.acf.AWr)+Bbq);this.Ru.S(A.aaL(A.fl.Ag));this.Ru.AZ(A.aaL(A.fl.Ak));this.
Ru.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Yh._Mark.call(this,D);if((B=this.
Ru)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac5)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::UpdateScreen"};C.ASN={Le:null,Lu:null,Bfq:false,Init:
function(aArg){this.Bb(this.Dc);},Ey:function(G){var B;if(!!this.Le)this.Le.Ey(this
);C.WS.Ey.call(this,G);},AgE:function(G){var B;if(!!this.Le)this.Le.AgE(this);C.
WS.AgE.call(this,G);},CD:function(G){var B;if(!this.Bfq){this.Bfq=true;A.pe([this
,this.A4L],this);}else if(!this.Le){this.Le=A._NewObject(C.ASP,0);this.Le.A_1([this
,this.ABw]);this.L4(this);this.Le.L4(this);if(!A._GetAutoObject(A.Device.Helper).
W.NaisIdMother)this.Ey(this);else C.WS.CD.call(this,G);}else C.WS.CD.call(this,G
);},AqG:function(G){var B;if(!!this.Le)this.Le.AqG(this);},ABw:function(G){var B;
var F;this.L4(this);this.Le.L4(this);A.pe([this,this.Add],this);var Be3=this.L$;
this.Afg(A._GetAutoObject(A.Device.Helper).AbP(A._GetAutoObject(A.Device.Helper).
W.AnimalType));A._GetAutoObject(A.Device.Helper).AWq(A._GetAutoObject(A.Device.Helper
).W,A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,Be3);if(Be3)A._GetAutoObject(
A.Device.Helper).W.NA(A._GetAutoObject(A.Device.Helper).W.NaisId);A._GetAutoObject(
A.Device.Helper).W.S6(A._GetAutoObject(A.Device.Helper).AM1((F=this.Dk.H6.Hw,F[1
].call(F[0])),A._GetAutoObject(A.Device.Helper).W));this.JT(this.Dc);},A4L:function(
G){A._GetAutoObject(C.A7).Cc(79);},_Init:function(aArg){C.WS._Init.call(this,aArg
);C.Rt._Init.call(this.Lu={I:this},0);this.__proto__=C.ASN;var B;this.Lu.H(AlH);
this.Lu.Af(true);this.Lu.T(A.aaR(A.acf.AC3));this.Iz(this.Gq,-1);this.J(this.Lu,-
8);this.Lu.FU([this,this.D2,this.Gv]);this.Lu.Au([B=A._GetAutoObject(A.Device.Helper
).W,B.ATq,B.An7]);this.Init(aArg);},_Done:function(){this.__proto__=C.WS;this.Lu.
_Done();C.WS._Done.call(this);},_ReInit:function(){C.WS._ReInit.call(this);this.
Lu._ReInit();this.Lu.T(A.aaR(A.acf.AC3));},_Mark:function(D){var B;C.WS._Mark.call(
this,D);if((B=this.Le)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Lu)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalCalvingDataScreen"};C.
AEq={Ahb:null,Ahc:null,N5:null,N4:null,EX:null,Gc:null,Et:null,DB:null,CZ:null,Cw:
null,FT:function(E){if(this.Nm===E)return;C.Lq.FT.call(this,E);this.Cw.CX(E);this.
CZ.CX(E);this.DB.CX(E);this.Et.CX(E);this.Gc.CX(E);this.EX.CX(E);this.N4.CX(E);this.
N5.CX(E);this.Ahc.CX(E);this.Ahb.CX(E);},YI:function(HD){var B9=null;switch(HD){
case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;case 2:B9=this.CZ;break;case
3:B9=this.DB;break;case 4:B9=this.Et;break;case 5:B9=this.Gc;break;case 6:B9=this.
EX;break;case 7:B9=this.N4;break;case 8:B9=this.N5;break;case 9:B9=this.Ahc;break;
case 10:B9=this.Ahb;break;case 11:B9=this.G4;break;default:A.ab5("%s",Aio);}return B9;
},_Init:function(aArg){C.Lq._Init.call(this,aArg);C.DH._Init.call(this.Ahb={I:this
},0);C.DH._Init.call(this.Ahc={I:this},0);C.DH._Init.call(this.N5={I:this},0);C.
DH._Init.call(this.N4={I:this},0);C.DH._Init.call(this.EX={I:this},0);C.DH._Init.
call(this.Gc={I:this},0);C.DH._Init.call(this.Et={I:this},0);C.DH._Init.call(this.
DB={I:this},0);C.DH._Init.call(this.CZ={I:this},0);C.DH._Init.call(this.Cw={I:this
},0);this.__proto__=C.AEq;this.H(Bss);this.G4.H(AJl);this.Ahb.H(Ay5);this.Ahc.H(
A0V);this.N5.H(A0W);this.N4.H(A0X);this.EX.H(A0Y);this.Gc.H(A0Z);this.Et.H(A00);
this.DB.H(Bbr);this.CZ.H(A01);this.Cw.H(Bst);this.Gd.H(Bsu);this.J(this.Ahb,-2);
this.J(this.Ahc,-2);this.J(this.N5,-2);this.J(this.N4,-2);this.J(this.EX,-2);this.
J(this.Gc,-2);this.J(this.Et,-2);this.J(this.DB,-2);this.J(this.CZ,-2);this.J(this.
Cw,-2);this.Ahb.Dl=[this,this.G0];this.Ahc.Dl=[this,this.G0];this.N5.Dl=[this,this.
G0];this.N4.Dl=[this,this.G0];this.EX.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0
];this.Et.Dl=[this,this.G0];this.DB.Dl=[this,this.G0];this.CZ.Dl=[this,this.G0];
this.Cw.Dl=[this,this.G0];},_Done:function(){this.__proto__=C.Lq;this.Ahb._Done(
);this.Ahc._Done();this.N5._Done();this.N4._Done();this.EX._Done();this.Gc._Done(
);this.Et._Done();this.DB._Done();this.CZ._Done();this.Cw._Done();C.Lq._Done.call(
this);},_ReInit:function(){C.Lq._ReInit.call(this);this.Ahb._ReInit();this.Ahc._ReInit(
);this.N5._ReInit();this.N4._ReInit();this.EX._ReInit();this.Gc._ReInit();this.Et.
_ReInit();this.DB._ReInit();this.CZ._ReInit();this.Cw._ReInit();},_Mark:function(
D){var B;C.Lq._Mark.call(this,D);if((B=this.Ahb)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ahc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N5)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.N4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EX)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Gc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Et)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputNumber12"};C.HP={Q:null,AM:0,Aj:function(Ae){C.G7.Aj.call(this
,Ae);this.AmP();},AdO:function(G){var B;var F;var IK=A.jV;var B9=this.G4;while(!
!B9){if(B9.EB>0)IK=IK+B9.EB.toFixed();else IK=IK+String.fromCharCode(0x30);B9=(C.
DH.isPrototypeOf(B=this.Ua(B9,0x11))?B:null);}var BR=this.AM;this.By(A.wz(IK,-1,
10));if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.
Q,0);}},L4:function(G){},AmP:function(){var B;var F;if(!!this.Q){var DW=this.Gd;
var AdW=this.UR;var A8=(F=this.Q,F[1].call(F[0]));while(!!DW){if(A8>0){DW.Me(A8%
10);A8=(A8/10)|0;}else if(AdW>0)DW.Me(0);else DW.Me(-1);DW=(C.DH.isPrototypeOf(B=
this.Arq(DW,0x11))?B:null);AdW=AdW-1;}}},C7:function(G){var F;if(!!this.Q)this.By((
F=this.Q,F[1].call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)
A.pe([this,this.C7],this);},By:function(E){if(this.AM===E)return;this.AM=E;this.
An();},_Init:function(aArg){C.G7._Init.call(this,aArg);this.__proto__=C.HP;},_Mark:
function(D){var B;C.G7._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B.
_Mark(B._cycle=D);},_className:"Application::InputNumber2_32"};C.Lq={AM:0,Q:null
,Aj:function(Ae){C.G7.Aj.call(this,Ae);this.AmP();},AdO:function(G){var B;var F;
var IK=A.jV;var B9=this.G4;while(!!B9){if(B9.EB>0)IK=IK+B9.EB.toFixed();else IK=
IK+String.fromCharCode(0x30);B9=(C.DH.isPrototypeOf(B=this.Ua(B9,0x11))?B:null);
}var BR=this.AM;this.By(A.ab0(IK,0,10));if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[
2].call(F[0],this.AM));A.abo(this.Q,0);}},L4:function(G){},AmP:function(){var B;
var F;if(!!this.Q){var DW=this.Gd;var AdW=this.UR;var A8=(F=this.Q,F[1].call(F[0
]));while(!!DW){if(A8>0){DW.Me((A8%10)|0);A8=Math.trunc(A8/10);}else if(AdW>0)DW.
Me(0);else DW.Me(-1);DW=(C.DH.isPrototypeOf(B=this.Arq(DW,0x11))?B:null);AdW=AdW-
1;}}},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},Au:
function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);
this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},By:function(
E){if(this.AM===E)return;this.AM=E;this.An();},_Init:function(aArg){C.G7._Init.call(
this,aArg);this.__proto__=C.Lq;},_Mark:function(D){var B;C.G7._Mark.call(this,D);
if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::InputNumber2_64"
};C.EartagNrAssignmentMode={EartagNrAssignmentModeToString:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.EartagNrAssignmentModeToString.
BU(aIndex);},D0:function(A8){return A8;},H_:function(){return 1;},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.EartagNrAssignmentModeToString._Init.call(
this.EartagNrAssignmentModeToString={I:this},0);this.__proto__=C.EartagNrAssignmentMode;
},_Done:function(){this.__proto__=C.AC;this.EartagNrAssignmentModeToString._Done(
);C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.EartagNrAssignmentModeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.EartagNrAssignmentModeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EartagNrAssignmentMode"
};C.Awm={Et:null,DB:null,CZ:null,Cw:null,FT:function(E){if(this.Nm===E)return;C.
HP.FT.call(this,E);this.Cw.CX(E);this.CZ.CX(E);this.DB.CX(E);this.Et.CX(E);},YI:
function(HD){var B9=null;switch(HD){case-1:case 0:B9=this.Gd;break;case 1:B9=this.
Cw;break;case 2:B9=this.CZ;break;case 3:B9=this.DB;break;case 4:B9=this.Et;break;
case 5:B9=this.G4;break;default:A.ab5("%s",Aio);}return B9;},_Init:function(aArg
){C.HP._Init.call(this,aArg);C.DH._Init.call(this.Et={I:this},0);C.DH._Init.call(
this.DB={I:this},0);C.DH._Init.call(this.CZ={I:this},0);C.DH._Init.call(this.Cw={
I:this},0);this.__proto__=C.Awm;this.H(AyN);this.G4.H(AIn);this.Et.H(AIo);this.DB.
H(AIp);this.CZ.H(AIq);this.Cw.H(AIr);this.Gd.H(AIs);this.ER.H(Bbs);this.J(this.Et
,-2);this.J(this.DB,-2);this.J(this.CZ,-2);this.J(this.Cw,-2);this.Et.Dl=[this,this.
G0];this.DB.Dl=[this,this.G0];this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0
];},_Done:function(){this.__proto__=C.HP;this.Et._Done();this.DB._Done();this.CZ.
_Done();this.Cw._Done();C.HP._Done.call(this);},_ReInit:function(){C.HP._ReInit.
call(this);this.Et._ReInit();this.DB._ReInit();this.CZ._ReInit();this.Cw._ReInit(
);},_Mark:function(D){var B;C.HP._Mark.call(this,D);if((B=this.Et)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputNumber6"};C.AVz={AttributeSet:null,Init:function(aArg){this.AttributeSet.
Bqf(0);this.AttributeSet.Bqg(1);this.AttributeSet.Bqh(4);},Aj:function(Ae){var B;
C.BW.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);var IM=((
Ae&0x40)===0x40);var GH=this.Bo.Bw;var FX=A.jb.CM;var G1=A.jb.Text;if(this.Hn){FX=
A.jb.Bm;G1=A.jb.Text;}if(!Hg){this.Background.L(A.jb.CW);this.V.L(A.jb.CM);this.
AttributeSet.AhM(A.jb.CM);}else if(GH){this.Background.L(A.jb.AW);this.V.L(A.jb.
Bm);this.AttributeSet.AhM(A.jb.Bm);}else if(IM){this.Background.L(A.jb.AW);this.
V.L(A.jb.Bm);this.AttributeSet.AhM(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.
Anu);this.V.L(A.jb.Bm);this.AttributeSet.AhM(A.jb.Bm);}else{this.Background.L(FX
);this.V.L(G1);this.AttributeSet.AhM(G1);}this.LX=Hg;this.KU=Fz;this.QO=GH;this.
ApU=IM;},Ho:function(G){var B;var Gk=this.DC.G8;var CB=(A.acg.Avq.isPrototypeOf(
B=this.DC.Ck)?B:null);CB.A_I(this.AttributeSet);CB.A6(0x12);if(!CB)return;if(!!this.
AC)CB.R(this.BAI(this.AC.Ge(Gk)));else CB.R(Xz);CB.H(A.abK(CB.M,[this.DC.Ww,(B=this.
DC.M)[3]-B[1]]));},BAI:function(By4){var ABg=By4;ABg=A._GetAutoObject(A.Device.Helper
).MY(ABg,Bsv,Bsw);ABg=A._GetAutoObject(A.Device.Helper).MY(ABg,Bsx,Bsy);return Bsz+
ABg;},_Init:function(aArg){C.BW._Init.call(this,aArg);A.Graphics.AttrSet._Init.call(
this.AttributeSet={I:this},0);this.__proto__=C.AVz;this.DC.H(BsA);this.DC.JH(2);
this.DC.Oh(A.acg.Avq);this.AttributeSet.AhM(this.V.AR);this.AttributeSet.BnU(A.aaL(
A.fl.APg));this.AttributeSet.A$a(A.aaL(A.fl.Ak));this.AttributeSet.AhP(A.aaL(A.fl.
Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.BW;this.AttributeSet._Done(
);C.BW._Done.call(this);},_ReInit:function(){C.BW._ReInit.call(this);this.AttributeSet.
_ReInit();this.AttributeSet.A$a(A.aaL(A.fl.Ak));this.AttributeSet.AhP(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.BW._Mark.call(this,D);if((B=this.AttributeSet).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroupSpecialChars"
};C.NewAnimalsSetTransponderScreen={_Init:function(aArg){C.Atc._Init.call(this,aArg
);this.__proto__=C.NewAnimalsSetTransponderScreen;this.Du(C.ADS);},_className:"Application::NewAnimalsSetTransponderScreen"
};C.ReasonOfLeaving={ReasonOfLeavingToString:null,Dx:function(){return 14;},C9:function(
aIndex){if((aIndex<0)||(aIndex>=14))return-1;return aIndex;},Ge:function(aIndex){
if((aIndex<0)||(aIndex>=14))return A.jV;return this.ReasonOfLeavingToString.BU(aIndex
);},D0:function(A8){return A8;},H_:function(){return 13;},_Init:function(aArg){C.
AC._Init.call(this,aArg);A.Device.ReasonOfLeavingToString._Init.call(this.ReasonOfLeavingToString={
I:this},0);this.__proto__=C.ReasonOfLeaving;},_Done:function(){this.__proto__=C.
AC;this.ReasonOfLeavingToString._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.ReasonOfLeavingToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.ReasonOfLeavingToString)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::ReasonOfLeaving"};C.Pb={FQ:null,EnumToCodeset:
null,JF:null,A_:0,Number:0,Aj:function(Ae){C.BW.Aj.call(this,Ae);if(this.A_===1){
if(this.Hn){this.Background.L(A.jb.CW);this.V.L(A.jb.Text);}else{this.Background.
L(A.jb.CM);this.V.L(A.jb.Text);}}},By:function(E){C.BW.By.call(this,E);var BBI=this.
EnumToCodeset.Am7(this.Number);var BfB=this.AC.C9(this.AM);if(BBI!==BfB){this.AF9(
this.EnumToCodeset.AeE(BfB));A.abo([this,this.ATr,this.AF9],0);}},DL:function(G){
var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.
aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[
this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(
A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=
this.N,F[1].call(F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;default:
this.FQ.Alc((F=this.N,F[1].call(F[0])));}},F0:function(G){this.Ez(1);},Hf:function(
G){this.Ez(0);},Ez:function(ES){var F;if(!this.A_)this.FQ.AjY((F=this.N,F[1].call(
F[0])));this.A_=ES;if((this.A_<0)||(this.A_>1))this.A_=0;this.DL(this);if(!this.
A_)this.Bb(null);else this.A3a();this.An();},AF9:function(E){var F;if(this.Number===
E)return;if(!!this.EnumToCodeset){if(this.EnumToCodeset.Ary()>E)E=this.EnumToCodeset.
Ary();if(this.EnumToCodeset.H_()<E)E=this.EnumToCodeset.H_();}this.Number=E;var BR=
this.AM;if(!!this.EnumToCodeset){var BAw=this.EnumToCodeset.Am7(E);this.By(this.
AC.D0(BAw));if(this.AM!==BR){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[0],this.
AC.C9(this.AM)));A.abo(this.Q,0);}}},An0:function(E){if(this.EnumToCodeset===E)return;
this.EnumToCodeset=E;},Vw:function(G){this.Ez(this.A_+1);},A3a:function(){A.ab5(
"%s",BsB);},ATr:function(){return this.Number;},_Init:function(aArg){C.BW._Init.
call(this,aArg);A.Core.BH._Init.call(this.JF={I:this},0);this.__proto__=C.Pb;this.
JF.Filter=1;this.FQ=A._NewObject(C.AeO,0);this.JF.BI=[this,this.Vw];},_Done:function(
){this.__proto__=C.BW;this.JF._Done();C.BW._Done.call(this);},_ReInit:function(){
C.BW._ReInit.call(this);this.JF._ReInit();},_Mark:function(D){var B;C.BW._Mark.call(
this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.EnumToCodeset
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.JF)._cycle!=D)B._Mark(B._cycle=D
);},_className:"Application::SettingsItemGroupNumbered"};C.Afd={Text:null,Aj:function(
Ae){C.Ep.Aj.call(this,Ae);this.Text.L(this.ADs);},By:function(E){if(this.AM===E)
return;this.AM=E;this.Text.R(A._GetAutoObject(A.Device.Converter).Ach(this.AM));
this.An();},Aa5:function(G){A.pe([this,this.Agz],this);},Aa3:function(G){A.pe([this
,this.Agz],this);},Ams:function(G){A.pe([this,this.Agz],this);},Agz:function(G){
if((!this.Ir||!this.A3)||!this.AF)return;},_Init:function(aArg){C.Ep._Init.call(
this,aArg);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.Afd;this.
Text.A1(0x3F);this.Text.H(AtE);this.Text.R(A.aaR(A.acf.Unknown));this.J(this.Text
,0);this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Ep;this.Text.
_Done();C.Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.
Text._ReInit();this.Text.R(A.aaR(A.acf.Unknown));this.Text.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.Ep._Mark.call(this,D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::NaisIDReadonly"};C.ASG={GL:0,BK:null,AX:null,Fd:null
,Jh:null,CountryToString:null,Ll:0,Mq:false,Init:function(aArg){A.zX([this,this.
M3],[this,this.S0,this.LA],0);},Aj:function(Ae){C.Ep.Aj.call(this,Ae);this.Jh.Y(
this.AfK);this.AX.FT(this.L7);this.Fd.CX(this.L7);this.Jh.CX(this.L7);},DL:function(
G){var F;if(!this.N)return;switch(this.A_){case 0:break;case 2:{(F=this.N,F[1].call(
F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(
F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(
F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(
null);(F=this.N,F[1].call(F[0])).CT(this.CountryToString.BU(this.Ll));(F=this.N,
F[1].call(F[0])).Ce=null;}break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.
E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.
Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}}},Ez:function(ES){var TI=this.
A_;this.A_=ES;if(this.A_<0)this.A_=0;else if(this.A_>this.R4)this.A_=this.R4;if((
this.A_===1)&&!this.AfK)this.A_=2;switch(this.A_){case 0:{this.Bb(null);if(!this.
GL)this.LA(0);}break;case 1:this.Bb(this.Jh);break;case 2:this.Bb(this.Fd);break;
case 3:{this.Bb(this.AX);if(!this.GL||(TI>0))this.AX.Ta(2);else this.AX.Ta(7);}break;
default:throw new Error(AtT+this.A_.toFixed());}C.Ep.Ez.call(this,this.A_);},Ap2:
function(G){this.Jh.UL(this.ED);},Aa5:function(G){var F;this.AX.A_L((F=this.AF,F[
1].call(F[0])));},Aa3:function(G){var F;this.AX.A_M((F=this.A3,F[1].call(F[0])));
},By:function(E){if(this.AM===E)return;this.AM=E;this.Mq=true;this.S3(A._GetAutoObject(
A.Device.Helper).Q0(E,0,12));this.LA(A._GetAutoObject(A.Device.Converter).Tn(E));
this.Mq=false;if(!!E)this.AX.KG(12);else this.AX.KG(0);this.An();},Ams:function(
G){A.pe([this,this.Agz],this);},F0:function(G){var F;if(!this.AM){var BR=this.AM;
this.By(A._GetAutoObject(A.Device.Helper).ADH());if(this.AM!==BR){if(!!this.Q)(F=
this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}this.Ez(3);},Aj_:function(){return this.
GL;},Aka:function(){return 999999999999;},LA:function(E){if(this.Ll===E)return;this.
Ll=E;if(this.Mq===false)A.pe([this,this.VJ],this);A.abo([this,this.S0,this.LA],0
);},S3:function(E){if(this.GL===E)return;this.GL=E;if(this.Mq===false)A.pe([this
,this.VJ],this);A.abo([this,this.Acl,this.S3],0);},VJ:function(G){var F;var aString=
A.abl(A._GetAutoObject(A.Device.Converter).Ag_(this.Ll),3,10)+A.abm(this.GL,12,10
);var BR=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},Agz:function(G){var F;if((!this.Ir||
!this.A3)||!this.AF)return;if(!(F=this.Ir,F[1].call(F[0])))this.AX.AFz(true);else
this.AX.AFz(false);},S0:function(){return this.Ll;},Acl:function(){return this.GL;
},_Init:function(aArg){C.Ep._Init.call(this,aArg);C.BK._Init.call(this.BK={I:this
},0);C.AEq._Init.call(this.AX={I:this},0);C.Atm._Init.call(this.Fd={I:this},0);C.
Jh._Init.call(this.Jh={I:this},0);A.Device.CountryToString._Init.call(this.CountryToString={
I:this},0);this.__proto__=C.ASG;var B;this.R4=3;this.AX.H(BsC);this.Fd.H(Bbt);this.
Jh.H(Bbu);this.J(this.AX,0);this.J(this.Fd,0);this.J(this.Jh,0);this.BK.Aw_([this
,this.S0,this.LA]);this.AX.Au([this,this.Acl,this.S3]);this.Fd.CI(this.BK);this.
Fd.Au([B=this.BK,B.Cb,B.Cd]);this.Jh.A_5([B=A._GetAutoObject(A.Device.Device),B.
AwL,B.Azb]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ep;this.BK._Done(
);this.AX._Done();this.Fd._Done();this.Jh._Done();this.CountryToString._Done();C.
Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BK._ReInit(
);this.AX._ReInit();this.Fd._ReInit();this.Jh._ReInit();this.CountryToString._ReInit(
);},_Mark:function(D){var B;C.Ep._Mark.call(this,D);if((B=this.BK)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Jh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NaisIDInternational"};
C.ASF={GL:0,BK:null,AX:null,YW:null,KB:null,Fd:null,Jh:null,GermanStateToString:
null,CountryToString:null,AnimalType:0,PW:0,Ll:0,Mq:false,Init:function(aArg){A.
zX([this,this.M3],[this,this.Qc,this.EF],0);A.zX([this,this.M3],[this,this.S0,this.
LA],0);A.zX([this,this.M3],[this,this.AnS,this.AhQ],0);},Aj:function(Ae){C.Ep.Aj.
call(this,Ae);this.Jh.Y(this.AfK);this.AX.FT(this.L7);this.YW.FT(this.L7);this.KB.
FT(this.L7);this.Fd.CX(this.L7);this.Jh.CX(this.L7);},DL:function(G){var F;if(!this.
N)return;switch(this.A_){case 0:break;case 2:{(F=this.N,F[1].call(F[0])).C5(A.aaL(
A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this
,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV
);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.
N,F[1].call(F[0])).CT(this.CountryToString.BU(this.Ll));(F=this.N,F[1].call(F[0]
)).Ce=null;}break;case 3:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.
N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);switch(this.AnimalType){case 0:(
F=this.N,F[1].call(F[0])).CT(((A.aaR(A.acf.AHm)+A.aaR(A.acf.Colon))+Adc)+A.aaR(A.
acf.BiL));break;case 1:(F=this.N,F[1].call(F[0])).CT(((A.aaR(A.acf.AHm)+A.aaR(A.
acf.Colon))+Adc)+A.aaR(A.acf.Bqk));break;case 2:(F=this.N,F[1].call(F[0])).CT(((
A.aaR(A.acf.AHm)+A.aaR(A.acf.Colon))+Adc)+A.aaR(A.acf.BjO));break;default:(F=this.
N,F[1].call(F[0])).CT(((A.aaR(A.acf.AHm)+A.aaR(A.acf.Colon))+Adc)+A.aaR(A.acf.Unknown
));}(F=this.N,F[1].call(F[0])).Ce=null;}break;case 4:{(F=this.N,F[1].call(F[0])).
C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0]
)).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0
])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null
);(F=this.N,F[1].call(F[0])).CT((A.aaR(A.acf.EH)+AoV)+this.GermanStateToString.LJ(
A._GetAutoObject(A.Device.Converter).ADv(this.PW)));(F=this.N,F[1].call(F[0])).Ce=
null;}break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[
1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[
1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(
A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}}},Ez:function(ES){var TI=this.A_;if(ES<
0)ES=0;else if(ES>this.R4)ES=this.R4;if((ES===1)&&!this.AfK)ES=2;switch(ES){case
0:{this.Bb(null);if((!this.GL&&!this.AnimalType)&&!this.PW)this.LA(0);}break;case
1:this.Bb(this.Jh);break;case 2:this.Bb(this.Fd);break;case 3:if(!TI)A.pe([this,
this.BCY],this);else this.Bb(this.YW);break;case 4:this.Bb(this.KB);break;case 5:
if(((TI===4)&&!this.PW)&&!this.GL)return;else{this.Bb(this.AX);if(!this.GL||(TI>
0))this.AX.Ta(2);else this.AX.Ta(7);}break;default:throw new Error(AtT+ES.toFixed(
));}this.A_=ES;C.Ep.Ez.call(this,this.A_);},By:function(E){if(this.AM===E)return;
this.AM=E;this.Mq=true;this.S3(A._GetAutoObject(A.Device.Helper).Q0(E,0,8));this.
AhQ(A._GetAutoObject(A.Device.Converter).BaW(E));this.EF(A._GetAutoObject(A.Device.
Converter).BaV(E));this.LA(A._GetAutoObject(A.Device.Converter).Tn(E));this.Mq=false;
if(!!this.AM){this.YW.KG(2);this.KB.KG(2);this.AX.KG(8);}else{this.YW.KG(0);this.
KB.KG(0);this.AX.KG(0);}this.An();},Ap2:function(G){this.Jh.UL(this.ED);},Aa5:function(
G){var F;this.AX.A_L((F=this.AF,F[1].call(F[0])));},Aa3:function(G){var F;this.AX.
A_M((F=this.A3,F[1].call(F[0])));},Ams:function(G){A.pe([this,this.Agz],this);},
F0:function(G){var F;if(!this.AM){var BR=this.AM;this.By(A._GetAutoObject(A.Device.
Helper).ADH());if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.
abo(this.Q,0);}this.Ez(3);}else this.Ez(this.R4);},Aj_:function(){return this.GL;
},Aka:function(){return 99999999;},LA:function(E){if(this.Ll===E)return;this.Ll=
E;if(this.Mq===false)A.pe([this,this.VJ],this);A.abo([this,this.S0,this.LA],0);}
,S3:function(E){if(this.GL===E)return;this.GL=E;if(this.Mq===false)A.pe([this,this.
VJ],this);A.abo([this,this.Acl,this.S3],0);},VJ:function(G){var F;var aString=((
A.abl(A._GetAutoObject(A.Device.Converter).Ag_(this.Ll),3,10)+A.abl(this.AnimalType
,2,10))+A.abl(this.PW,2,10))+A.abm(this.GL,8,10);var BR=this.AM;this.By(A.ab0(aString
,0,10));if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.
Q,0);}},Agz:function(G){var F;if((!this.Ir||!this.A3)||!this.AF)return;if(!(F=this.
Ir,F[1].call(F[0])))this.AX.AFz(true);else this.AX.AFz(false);},EF:function(E){if(
this.AnimalType===E)return;this.AnimalType=E;if(this.Mq===false)A.pe([this,this.
VJ],this);A.abo([this,this.Qc,this.EF],0);},AhQ:function(E){if(this.PW===E)return;
this.PW=E;if(this.Mq===false)A.pe([this,this.VJ],this);A.abo([this,this.AnS,this.
AhQ],0);},BCY:function(G){var F;if(!!this.JX){var Ij=(F=this.JX,F[1].call(F[0]));
var A2m=0;switch(Ij){case 0:case 1:A2m=0;break;case 2:A2m=1;break;default:A.ab5(
"%s%e",AlF,Ij);}this.EF(A2m);}if(!this.PW)this.Ez(4);else this.Ez(5);},S0:function(
){return this.Ll;},Acl:function(){return this.GL;},Qc:function(){return this.AnimalType;
},AnS:function(){return this.PW;},_Init:function(aArg){C.Ep._Init.call(this,aArg
);C.BK._Init.call(this.BK={I:this},0);C.ARU._Init.call(this.AX={I:this},0);C.Awl.
_Init.call(this.YW={I:this},0);C.Awl._Init.call(this.KB={I:this},0);C.Atm._Init.
call(this.Fd={I:this},0);C.Jh._Init.call(this.Jh={I:this},0);A.Device.GermanStateToString.
_Init.call(this.GermanStateToString={I:this},0);A.Device.CountryToString._Init.call(
this.CountryToString={I:this},0);this.__proto__=C.ASF;var B;this.R4=5;this.AX.H(
BsD);this.YW.H(BsE);this.YW.EZ(2);this.KB.H(BsF);this.KB.EZ(16);this.Fd.H(Bbt);this.
Jh.H(Bbu);this.J(this.AX,0);this.J(this.YW,0);this.J(this.KB,0);this.J(this.Fd,0
);this.J(this.Jh,0);this.BK.Aw_([this,this.S0,this.LA]);this.AX.Au([this,this.Acl
,this.S3]);this.YW.Au([this,this.Qc,this.EF]);this.KB.Au([this,this.AnS,this.AhQ
]);this.Fd.CI(this.BK);this.Fd.Au([B=this.BK,B.Cb,B.Cd]);this.Jh.A_5([B=A._GetAutoObject(
A.Device.Device),B.AwL,B.Azb]);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ep;this.BK._Done();this.AX._Done();this.YW._Done();this.KB._Done();this.Fd._Done(
);this.Jh._Done();this.GermanStateToString._Done();this.CountryToString._Done();
C.Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BK._ReInit(
);this.AX._ReInit();this.YW._ReInit();this.KB._ReInit();this.Fd._ReInit();this.Jh.
_ReInit();this.GermanStateToString._ReInit();this.CountryToString._ReInit();},_Mark:
function(D){var B;C.Ep._Mark.call(this,D);if((B=this.BK)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YW)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.KB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Jh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GermanStateToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::NaisIDGerman"};C.Ep={AM:0,AwX:null,O0:null,
Q:null,ED:null,A3:null,AF:null,Ir:null,N:null,JX:null,Fq:null,Fe:null,ADs:0,L7:0
,A_:0,R4:0,AfK:true,Init:function(aArg){A.pe([this,this.L4],this);},Aj:function(
Ae){A.Core.P.Aj.call(this,Ae);if(!this.A_)this.Bb(null);},BnW:function(E){if(this.
ADs===E)return;this.ADs=E;this.An();},WZ:function(E){if(this.L7===E)return;this.
L7=E;this.An();},DL:function(G){A.ab5("%s",AlG);},M3:function(s){this.DL(s);},Ez:
function(ES){A.pe([this,this.M3],this);A.pe(this.AwX,this);if(!ES)A.pe(this.O0,this
);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.
Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);}
,C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},By:function(
E){A.ab5("%s",Ao_);},OG:function(G){if(this.A_>1)this.Ez(this.A_-1);},Nc:function(
G){if((this.A_>0)&&(this.A_<this.R4))this.Ez(this.A_+1);},UL:function(E){if(A.aaZ(
this.ED,E))return;if(!!this.ED)A.z$([this,this.A1A],this.ED,0);this.ED=E;if(!!E)
A.zX([this,this.A1A],this.ED,0);A.pe([this,this.A1A],this);},Ap2:function(G){},A1A:
function(s){this.Ap2(s);},O6:function(E){if(A.aaZ(this.A3,E))return;if(!!this.A3
)A.z$([this,this.A1E],this.A3,0);this.A3=E;if(!!E)A.zX([this,this.A1E],E,0);if(!
!E)A.pe([this,this.A1E],this);},Qd:function(E){if(A.aaZ(this.AF,E))return;if(!!this.
AF)A.z$([this,this.A1G],this.AF,0);this.AF=E;if(!!E)A.zX([this,this.A1G],E,0);if(
!!E)A.pe([this,this.A1G],this);},Aa5:function(G){},A1G:function(s){this.Aa5(s);}
,Aa3:function(G){},A1E:function(s){this.Aa3(s);},UJ:function(E){if(A.aaZ(this.Ir
,E))return;if(!!this.Ir)A.z$([this,this.A1D],this.Ir,0);this.Ir=E;if(!!E)A.zX([this
,this.A1D],E,0);if(!!E)A.pe([this,this.A1D],this);},Ams:function(G){},A1D:function(
s){this.Ams(s);},F0:function(G){A.ab5("%s",Bbv);},BH$:function(s){this.F0(s);},Hf:
function(G){this.Ez(0);},Aj_:function(){A.ab5("%s",Ao_);return 0;},Aka:function(
){A.ab5("%s",Ao_);return 0;},L4:function(G){},AnX:function(E){if(A.aaZ(this.JX,E
))return;if(!!this.JX)A.z$([this,this.ApB],this.JX,0);this.JX=E;if(!!E)A.zX([this
,this.ApB],this.JX,0);A.pe([this,this.ApB],this);},ApB:function(G){},AFQ:function(
E){if(A.aa0(this.O0,E))return;this.O0=E;},AGj:function(E){if(this.AfK===E)return;
this.AfK=E;this.An();},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Core.
BH._Init.call(this.Fq={I:this},0);A.Core.BH._Init.call(this.Fe={I:this},0);this.
__proto__=C.Ep;this.H(AtE);this.ADs=A.jb.Text;this.L7=A.jb.CW;this.Fq.Filter=6;this.
Fe.Filter=7;this.Fq.BI=[this,this.OG];this.Fe.BI=[this,this.Nc];this.Init(aArg);
},_Done:function(){this.__proto__=A.Core.P;this.Fq._Done();this.Fe._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Fq._ReInit(
);this.Fe._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AwX)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.O0)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.ED)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Ir)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.N)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.JX)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NaisID"};C.Rt={AM:0,Dt:null,FQ:
null,O0:null,ED:null,A3:null,AF:null,Ir:null,Q:null,JX:null,AEX:-1,AfK:true,AOM:
false,AUT:false,As0:true,Init:function(aArg){A.pe([this,this.AB2],this);},Aj:function(
Ae){C.Ej.Aj.call(this,Ae);if(!this.Dt)return;if(this.Dt.A_>0){if(this.Hn){this.Dt.
WZ(A.jb.CM);this.Background.L(A.jb.CW);this.V.L(A.jb.Text);}else{this.Dt.WZ(A.jb.
CW);this.Background.L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Hn)this.Dt.WZ(
A.jb.CM);else this.Dt.WZ(A.jb.CW);this.Dt.BnW(this.V.AR);}},H3:function(G){C.Ej.
H3.call(this,G);if(!this.Dt)return;if(!this.Dt.A_)this.F0(this);else this.Hf(this
);},FU:function(E){C.Ej.FU.call(this,E);if(!!this.Dt)this.Dt.N=E;},UL:function(E
){if(A.aaZ(this.ED,E))return;if(!!this.ED)A.z$([this,this.Ap2],this.ED,0);this.ED=
E;if(!!E)A.zX([this,this.Ap2],this.ED,0);A.pe([this,this.Ap2],this);},Ap2:function(
G){if(!!this.Dt)this.Dt.UL(this.ED);},O6:function(E){if(A.aaZ(this.A3,E))return;
this.A3=E;if(!!this.Dt)this.Dt.O6(E);},Qd:function(E){if(A.aaZ(this.AF,E))return;
this.AF=E;if(!!this.Dt)this.Dt.Qd(E);},UJ:function(E){if(A.aaZ(this.Ir,E))return;
this.Ir=E;if(!!this.Dt)this.Dt.UJ(E);},BDr:function(G){var AAY=0;if(!!this.Dt){AAY=
this.Dt.A_;this.Dt.N=null;this.HT(this.Dt);}switch(this.AEX){case 0:this.Dt=A._NewObject(
C.Afd,0);break;case 1:this.Dt=A._NewObject(C.ASG,0);break;case 2:this.Dt=A._NewObject(
C.ASF,0);break;case 3:this.Dt=A._NewObject(C.AUV,0);break;case 4:this.Dt=A._NewObject(
C.AUU,0);break;case 5:this.Dt=A._NewObject(C.ASH,0);break;default:throw new Error(
BsG+this.AEX.toFixed());}this.J(this.Dt,0);this.Dt.AnX(this.JX);this.Dt.H(BsH);this.
Dt.N=this.N;this.Dt.UL(this.ED);this.Dt.AwX=[this,this.AwX];this.Dt.Au([this,this.
UF,this.By]);this.Dt.UJ(this.Ir);this.Dt.O6(this.A3);this.Dt.Qd(this.AF);this.Dt.
AFQ(this.O0);this.Dt.AGj(this.AfK);if(AAY>0)this.Dt.Ez(AAY);this.Bb(this.Dt);this.
An();},F0:function(G){var B;var F;if(!!this.Dt){if(!!this.N)this.FQ.AjY((F=this.
N,F[1].call(F[0])));else this.FQ=A._NewObject(C.AeO,0);this.Dt.F0(this);}},Hf:function(
G){var B;if(!!this.Dt)this.Dt.Hf(this);},Aj_:function(){if(!this.Dt)return 0;return this.
Dt.Aj_();},Aka:function(){if(!this.Dt)return 0;return this.Dt.Aka();},C7:function(
G){var F;if(!!this.Q){this.By((F=this.Q,F[1].call(F[0])));A.abo([this,this.UF,this.
By],0);}},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7
],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],
this);},By:function(E){var F;if(this.AM===E)return;this.AM=E;if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);A.pe([this,this.AB2],this);},Boy:function(
E){if(this.AEX===E)return;this.AEX=E;A.pe([this,this.BDr],this);},AsF:function(E
){if(this.As0===E)return;this.As0=E;A.pe([this,this.AB2],this);},AB2:function(G){
var Aqb;if(this.As0){if(this.AOM)Aqb=5;else Aqb=0;}else if(this.AUT){if(A._GetAutoObject(
A.Device.Converter).Tn(this.AM)===10)Aqb=4;else Aqb=3;}else if(A._GetAutoObject(
A.Device.Converter).Tn(this.AM)===10)Aqb=2;else Aqb=1;this.Boy(Aqb);},AwX:function(
G){var F;if((!!this.N&&!!this.Dt)&&!this.Dt.A_)this.FQ.Alc((F=this.N,F[1].call(F[
0])));this.An();},AnX:function(E){if(A.aaZ(this.JX,E))return;if(!!this.JX)A.z$([
this,this.ApB],this.JX,0);this.JX=E;if(!!E)A.zX([this,this.ApB],this.JX,0);A.pe([
this,this.ApB],this);},ApB:function(G){if(!!this.Dt)this.Dt.AnX(this.JX);},A$w:function(
E){if(this.AUT===E)return;this.AUT=E;A.pe([this,this.AB2],this);},Bns:function(E
){if(this.AOM===E)return;this.AOM=E;A.pe([this,this.AB2],this);},AFQ:function(E){
if(A.aa0(this.O0,E))return;this.O0=E;if(!!this.Dt)this.Dt.AFQ(E);},AGj:function(
E){if(this.AfK===E)return;this.AfK=E;if(!!this.Dt)this.Dt.AGj(E);},UF:function(){
return this.AM;},_Init:function(aArg){C.Ej._Init.call(this,aArg);this.__proto__=
C.Rt;this.H(Tv);this.V.R(AtJ);this.V.L(A.jb.Bm);this.FQ=A._NewObject(C.AeO,0);this.
Init(aArg);},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.Dt)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.O0)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ED)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ir
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);if((B=this.JX)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:
"Application::SettingsItemNaisID"};C.ARU={EX:null,Gc:null,Et:null,DB:null,CZ:null
,Cw:null,FT:function(E){if(this.Nm===E)return;C.Lq.FT.call(this,E);this.Cw.CX(E);
this.CZ.CX(E);this.DB.CX(E);this.Et.CX(E);this.Gc.CX(E);this.EX.CX(E);},YI:function(
HD){var B9=null;switch(HD){case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;
case 2:B9=this.CZ;break;case 3:B9=this.DB;break;case 4:B9=this.Et;break;case 5:B9=
this.Gc;break;case 6:B9=this.EX;break;case 7:B9=this.G4;break;default:A.ab5("%s"
,Aio);}return B9;},_Init:function(aArg){C.Lq._Init.call(this,aArg);C.DH._Init.call(
this.EX={I:this},0);C.DH._Init.call(this.Gc={I:this},0);C.DH._Init.call(this.Et={
I:this},0);C.DH._Init.call(this.DB={I:this},0);C.DH._Init.call(this.CZ={I:this},
0);C.DH._Init.call(this.Cw={I:this},0);this.__proto__=C.ARU;this.H(BsI);this.G4.
H(AJl);this.EX.H(Ay5);this.Gc.H(A0V);this.Et.H(A0W);this.DB.H(A0X);this.CZ.H(A0Y
);this.Cw.H(A0Z);this.Gd.H(A00);this.ER.H(Bbs);this.J(this.EX,-2);this.J(this.Gc
,-2);this.J(this.Et,-2);this.J(this.DB,-2);this.J(this.CZ,-2);this.J(this.Cw,-2);
this.EX.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0];this.Et.Dl=[this,this.G0];this.
DB.Dl=[this,this.G0];this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:
function(){this.__proto__=C.Lq;this.EX._Done();this.Gc._Done();this.Et._Done();this.
DB._Done();this.CZ._Done();this.Cw._Done();C.Lq._Done.call(this);},_ReInit:function(
){C.Lq._ReInit.call(this);this.EX._ReInit();this.Gc._ReInit();this.Et._ReInit();
this.DB._ReInit();this.CZ._ReInit();this.Cw._ReInit();},_Mark:function(D){var B;
C.Lq._Mark.call(this,D);if((B=this.EX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Gc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Et)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber8"
};C.Awl={Q:null,G4:null,Gd:null,ER:null,Ix:null,Iw:null,Nm:0,UR:0,AM:0,Gg:99,Init:
function(aArg){A.pe([this,this.L4],this);},Aj:function(Ae){var B;A.Core.P.Aj.call(
this,Ae);this.ER.Y(false);this.ER.H(A.wC(this.YI(0).M,this.YI(-1).M));var IM=((Ae&
0x40)===0x40);if(IM){this.Bhn(A.jb.AW);this.Bho(A.jb.Bm);}else{this.Bhn(this.Nm);
this.Bho(A.jb.Text);}this.AmP();},FT:function(E){if(this.Nm===E)return;this.Nm=E;
this.An();},L4:function(G){},YI:function(HD){var B9=null;switch(HD){case-1:case 0:
B9=this.Gd;break;case 1:B9=this.G4;break;default:A.ab5("%s",Aio);}return B9;},KG:
function(E){if(this.UR===E)return;this.UR=E;this.AmP();},AmP:function(){var B;var
F;if(!!this.Q){var DW=this.Gd;var AdW=this.UR;var A8=(F=this.Q,F[1].call(F[0]));
while(!!DW){if(A8>0){DW.Me(A8%10);A8=(A8/10)|0;}else if(AdW>0)DW.Me(0);else DW.Me(-
1);DW=(C.EB.isPrototypeOf(B=this.Arq(DW,0x11))?B:null);AdW=AdW-1;}}},AgC:function(
G){var F;var BR=this.AM;this.By(this.AM+1);if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},AgB:function(G){var F;var BR=this.
AM;this.By(this.AM-1);if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.
AM));A.abo(this.Q,0);}},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].
call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.
C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7
],this);},By:function(E){if(E<0)E=0;if(E>this.Gg)E=this.Gg;if(this.AM===E)return;
this.AM=E;this.An();},EZ:function(E){if(this.Gg===E)return;this.Gg=E;this.An();}
,Bhn:function(aColor){this.Gd.CX(aColor);this.G4.CX(aColor);},Bho:function(aColor
){this.Gd.ZK(aColor);this.G4.ZK(aColor);},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);C.EB._Init.call(this.G4={I:this},0);C.EB._Init.call(this.Gd={I:this},
0);A.acg.BY._Init.call(this.ER={I:this},0);A.Core.BH._Init.call(this.Ix={I:this}
,0);A.Core.BH._Init.call(this.Iw={I:this},0);this.__proto__=C.Awl;this.H(BsJ);this.
Nm=A.jb.CM;this.G4.H(AJl);this.Gd.H(Ay5);this.ER.H(Ay5);this.ER.NC(2);this.ER.L(
A.jb.E5);this.Ix.Filter=4;this.Iw.Filter=5;this.J(this.G4,0);this.J(this.Gd,0);this.
J(this.ER,0);this.Ix.BI=[this,this.AgC];this.Ix.D3=[this,this.AgC];this.Iw.BI=[this
,this.AgB];this.Iw.D3=[this,this.AgB];this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.G4._Done();this.Gd._Done();this.ER._Done();this.Ix._Done();this.Iw.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.G4._ReInit();this.Gd._ReInit();this.ER._ReInit();this.Ix._ReInit();this.Iw.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Q)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.G4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ER)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ix)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Iw)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::InputGroupedNumber"};C.EB={Ag6:
null,Background:null,Text:null,EB:-1,Nh:0,Ang:0,Aq7:false,Aj:function(Ae){A.Core.
P.Aj.call(this,Ae);if(this.EB<0)this.Text.R(RJ);else this.Text.R(this.EB.toFixed(
));this.Background.L(this.Nh);this.Text.L(this.Ang);},Me:function(E){if(this.EB===
E)return;var B9=E;if((B9<0)||(B9>9))B9=-1;this.EB=B9;this.An();},CX:function(E){
if(this.Nh===E)return;this.Nh=E;this.An();},Afh:function(E){if(this.Aq7===E)return;
this.Aq7=E;this.Ag6.Aq(E);if(E===false)this.Text.Y(true);},ZK:function(E){if(this.
Ang===E)return;this.Ang=E;this.An();},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acl.T6._Init.call(this.Ag6={I:this},0);A.acg.AL._Init.call(this.Background={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.EB;var B;
this.H(AlL);this.Nh=A.jb.CM;this.Ag6.Fu(750);this.Ag6.UM(750);this.Ag6.AkY(750);
this.Ang=A.jb.Text;this.Background.A1(0x3);this.Background.H(AlL);this.Text.A1(0x3
);this.Text.H(AlL);this.Text.R(RJ);this.J(this.Background,0);this.J(this.Text,0);
this.Ag6.Q=[B=this.Text,B.Ft,B.Y];this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=A.Core.P;this.Ag6._Done();this.Background._Done();this.Text._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
Ag6._ReInit();this.Background._ReInit();this.Text._ReInit();this.Text.S(A.aaL(A.
fl.Ag));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ag6)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Digit"};C.
FE={Z:null,Je:null,AOU:A.jV,ASV:A.jV,TB:0,AKs:0,A22:false,A2y:false,Init:function(
aArg){},CD:function(G){var B;C.AB.CD.call(this,G);A.zX([this,this.ABX],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);A.zX([this,this.M3],[B=A._GetAutoObject(A.Device.
Device).Am,B.Ff,B.Fj],0);A.pe([this,this.ABX],this);A.pe([this,this.M3],this);},
E7:function(G){var B;C.AB.E7.call(this,G);A.z$([this,this.ABX],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);},Bzp:function(Mm){A._GetAutoObject(A.Device.Helper
).GW(Mm);this.AqH(A._GetAutoObject(A.Device.Device).Bt,A._GetAutoObject(A.Device.
Helper).W.Id);},AqH:function(Mg,Adh){A.ab5("%s",AlG);},VE:function(G){var At=(A.
Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===9))A.aaS([
this,this.BAo],this);else if(!!At&&(At.PopupState===5)){this.A2y=true;this.Ey(this
);}},BAo:function(G){if(this.TB>0){this.A2y=false;this.AdJ(this);this.A$W(0);}},
AiU:function(G){if((this.AKs+1)<this.TB)this.A$W(this.AKs+1);else A.aaS([this,this.
BxZ],this);},Bx0:function(s){this.AiU(s);},A$W:function(E){this.AKs=E;if(this.A2y===
false){this.Bzp(E);A.aaS([this,this.Bx0],this);var X1=(this.AKs/this.TB)*100;A._GetAutoObject(
A.Device.Device).AV(49,true,A.abk(X1,0,0),0,[this,this.VE]);}},AaN:function(G){A.
_GetAutoObject(A.Device.Device).AV(49,false,BsK,0,[this,this.VE]);this.A22=true;
A.pe([this,this.AL3],this);},BxZ:function(s){this.AaN(s);},AdJ:function(G){this.
Je.Y(true);this.A22=false;this.AL3(this);},BH5:function(s){this.AdJ(s);},ABc:function(
G){var Be=A._GetAutoObject(A.Device.Helper).A7O();A._GetAutoObject(A.Device.Device
).Am.Bk(Be);},Ey:function(G){A._GetAutoObject(C.A7).FD();},A4E:function(G){A._GetAutoObject(
C.A7).Cc(84);},DL:function(G){this.N.Y(true);this.N.C5(A.aaL(A.ach.E6));this.N.CF=[
this,this.Ey];this.N.Cu(A.aaL(A.ach.AEf));if(!A._GetAutoObject(A.Device.Device).
Am.Filter||A._GetAutoObject(A.Device.Helper).ArV(A._GetAutoObject(A.Device.Device
).Am.Filter)){this.N.Cf=null;this.N.IY.C1(100);}else{this.N.Cf=[this,this.ABc];this.
N.IY.C1(255);}this.N.C6(A.aaL(A.ach.AeW));this.N.Ce=[this,this.A4E];},M3:function(
s){this.DL(s);},ABX:function(G){this.TB=A._GetAutoObject(A.Device.Device).Am.B8(
);if(this.TB>0)A._GetAutoObject(A.Device.Device).AV(49,true,Vj,0,[this,this.VE]);
else{this.AdJ(this);this.AaN(this);}},AkW:function(E){if(this.AOU===E)return;this.
AOU=E;A.pe([this,this.AL3],this);},AL3:function(G){var B;if(this.A22===false){this.
Je.R(A.jV);return;}var ApO;if(!A._GetAutoObject(A.Device.Device).Am.B8()){var AdD=
A._GetAutoObject(A.Device.Device).Am.Filter;A.z$([this,this.ABX],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);this.ABc(this);if(!A._GetAutoObject(A.Device.Device
).Am.Q2()||!AdD)ApO=A.aaR(A.acf.WarningNoAnimalsRegistered);else if(A._GetAutoObject(
A.Device.Helper).ADC(A._GetAutoObject(A.Device.Device).Am.Filter)===1)ApO=A.aaR(
A.acf.AOO);else ApO=A.aaR(A.acf.AON);A._GetAutoObject(A.Device.Device).Am.Bk(AdD
);A.zX([this,this.ABX],[B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj],0);}else
ApO=this.ASV;ApO=ApO+(A02+this.AOU);this.Je.R(ApO);},Afr:function(E){if(this.ASV===
E)return;this.ASV=E;A.pe([this,this.AL3],this);},_Init:function(aArg){C.AB._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Ale._Init.call(this.Je={
I:this},0);this.__proto__=C.FE;this.Du(C.AbT);this.Z.H(Fi);this.Z.J6(1);this.Je.
H(Fi);this.J(this.Z,0);this.J(this.Je,0);this.Init(aArg);},_Done:function(){this.
__proto__=C.AB;this.Z._Done();this.Je._Done();C.AB._Done.call(this);},_ReInit:function(
){C.AB._ReInit.call(this);this.Z._ReInit();this.Je._ReInit();},_Mark:function(D){
var B;C.AB._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Je)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationScreen"
};C.A8n={Ai:null,A4:0,_Init:function(aArg){this.__proto__=C.A8n;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::Int32Record"
};C.Awn={La:null,Na:null,A0:0,Yz:function(){this.La=null;this.Na=null;this.A0=0;
},OM:function(A8){var Hj;Hj=A._NewObject(C.A8n,0);Hj.A4=A8;if(!this.La){this.La=
Hj;this.Na=Hj;this.A0=1;}else{this.Na.Ai=Hj;this.Na=Hj;this.A0=this.A0+1;}},Ano:
function(){var B;var R7=0;var OA=this.La;while(!!OA){R7+=OA.A4;OA=OA.Ai;}return R7;
},Aj$:function(){if(!this.A0)return 0;return this.Ano()/this.A0;},ArA:function(){
var B;if(!this.A0)return 0;var A2s=this.Aj$();var AdA=0;var OA=this.La;while(!!OA
){AdA+=Math.pow(OA.A4-A2s,2);OA=OA.Ai;}AdA/=this.A0;AdA=Math.sqrt(AdA);return AdA;
},_Init:function(aArg){this.__proto__=C.Awn;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.La)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Na)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::Int32RecordList"};C.AOV={Gj:null,AeS:null,YG:null,C_:null,Je:null,
CS:function(){this.A5F(this);},Init:function(aArg){A.zV([this,this.A5F],A._GetAutoObject(
A.Device.Device).PN,0);A.pe([this,this.A5F],this);},Ey:function(G){A._GetAutoObject(
C.A7).FD();},A5F:function(G){this.YG.Ci(-1);this.Je.Y(!this.Gj.AY.B8());},_Init:
function(aArg){C.AB._Init.call(this,aArg);C.Gj._Init.call(this.Gj={I:this},0);C.
AeS._Init.call(this.AeS={I:this},0);C.YG._Init.call(this.YG={I:this},0);A.acg.C_.
_Init.call(this.C_={I:this},0);C.Ale._Init.call(this.Je={I:this},0);this.__proto__=
C.AOV;this.N.Y(true);this.Du(C.APQ);this.Gj.H(AtL);this.Gj.Oh(C.Ane);this.AeS.H(
HC);this.YG.H(Ao0);this.C_.DE(BsL);this.C_.DO(BsM);this.C_.NC(3);this.C_.L(A.jb.
Text);this.Je.H(AfZ);this.Je.R((A.aaR(A.acf.A89)+A02)+A.aaR(A.acf.A7q));this.J(this.
Gj,0);this.J(this.AeS,0);this.J(this.YG,0);this.J(this.C_,0);this.J(this.Je,0);this.
N.CF=[this,this.Ey];this.N.C5(A.aaL(A.ach.E6));this.Gj.ZJ(A._GetAutoObject(A.Device.
Device).PN);this.YG.ZJ(A._GetAutoObject(A.Device.Device).PN);this.Init(aArg);},_Done:
function(){this.__proto__=C.AB;this.Gj._Done();this.AeS._Done();this.YG._Done();
this.C_._Done();this.Je._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.Gj._ReInit();this.AeS._ReInit();this.YG._ReInit();this.C_.
_ReInit();this.Je._ReInit();this.Je.R((A.aaR(A.acf.A89)+A02)+A.aaR(A.acf.A7q));this.
CS();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Gj)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.AeS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YG).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Je)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationLossesScreen"
};C.AOY={AuN:null,AuM:null,AuP:null,AuO:null,AuR:null,AuQ:null,AuT:null,AuS:null
,Aa7:null,YN:null,AbK:null,AbJ:null,RatedAttribute:0,Init:function(aArg){this.S5(
2);},DG:function(G){var D8=(A.Core.BH.isPrototypeOf(G)?G:null);switch(D8.CR){case
6:switch(this.RatedAttribute){case 2:this.S5(3);break;case 1:this.S5(2);break;case
4:this.S5(1);break;case 3:this.S5(4);break;default:this.S5(0);}break;case 7:switch(
this.RatedAttribute){case 2:this.S5(1);break;case 1:this.S5(4);break;case 4:this.
S5(3);break;case 3:this.S5(2);break;default:this.S5(0);}break;default:D8.MG=true;
}},AqH:function(Mg,Adh){if(!Mg)return;var FB=A._NewObject(A.Device.Filter,0);var
H1=A._NewObject(A.Device.Int32FilterCriterion,0);H1.Initialize(1,0,Adh,true);FB.
CY(H1);var ABv=A._NewObject(A.Device.AssessmentFilterCriterion,0);ABv.Initialize(
3,5,0,true);FB.CY(ABv);Mg.Bk(FB);},AiU:function(G){var AqF=0;var A4Y=A._GetAutoObject(
A.Device.Device).Bt.B8();var B3=A._NewObject(A.Device.Rating,0);while(AqF<A4Y){B3.
EP(AqF,A._GetAutoObject(A.Device.Device).Bt);this.BeG(B3,0);var BDN=A._GetAutoObject(
A.Device.Helper).Z_(2);this.BeG(B3,BDN);AqF++;}C.FE.AiU.call(this,G);},AaN:function(
G){A.pe([this,this.Beg],this);C.FE.AaN.call(this,G);},AdJ:function(G){this.AuN=A.
_NewObject(A.Device.Int32ArrayWrapper,0);this.AuM=A._NewObject(A.Device.Int32ArrayWrapper
,0);this.AuO=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuP=A._NewObject(A.
Device.Int32ArrayWrapper,0);this.AuQ=A._NewObject(A.Device.Int32ArrayWrapper,0);
this.AuR=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuS=A._NewObject(A.Device.
Int32ArrayWrapper,0);this.AuT=A._NewObject(A.Device.Int32ArrayWrapper,0);C.FE.AdJ.
call(this,G);},DL:function(G){C.FE.DL.call(this,G);this.N.O8(true);this.N.O9(true
);},BeG:function(D6,Bdb){if(!D6||(D6.Timestamp<Bdb))return;if(!Bdb){this.AuN.Set(
D6.Appearance,this.AuN.Get(D6.Appearance)+1);this.AuP.Set(D6.Faeces,this.AuP.Get(
D6.Faeces)+1);this.AuR.Set(D6.Feed,this.AuR.Get(D6.Feed)+1);this.AuT.Set(D6.Respiratory
,this.AuT.Get(D6.Respiratory)+1);}else{this.AuM.Set(D6.Appearance,this.AuM.Get(D6.
Appearance)+1);this.AuO.Set(D6.Faeces,this.AuO.Get(D6.Faeces)+1);this.AuQ.Set(D6.
Feed,this.AuQ.Get(D6.Feed)+1);this.AuS.Set(D6.Respiratory,this.AuS.Get(D6.Respiratory
)+1);}},S5:function(E){if(this.RatedAttribute===E)return;this.RatedAttribute=E;this.
YN.KI(this.Aa7.LJ(E));A.pe([this,this.Beg],this);},Beg:function(G){var Aa8=null;
var Aa9=null;switch(this.RatedAttribute){case 2:{Aa8=this.AuM;Aa9=this.AuN;}break;
case 4:{Aa8=this.AuO;Aa9=this.AuP;}break;case 1:{Aa8=this.AuQ;Aa9=this.AuR;}break;
case 0:{Aa8=A._NewObject(A.Device.Int32ArrayWrapper,0);Aa9=A._NewObject(A.Device.
Int32ArrayWrapper,0);}break;case 3:{Aa8=this.AuS;Aa9=this.AuT;}break;default:throw new
Error(BsN+this.RatedAttribute.toFixed());}var AGY=A._NewObject(A.acv.AVc,0);AGY.
OM(Aa8.Get(3),A.jb.E5);AGY.OM(Aa8.Get(2),A.jb.Ie);AGY.OM(Aa8.Get(1),A.jb.Gn);var
AGZ=A._NewObject(A.acv.AVc,0);AGZ.OM(Aa9.Get(3),A.jb.E5);AGZ.OM(Aa9.Get(2),A.jb.
Ie);AGZ.OM(Aa9.Get(1),A.jb.Gn);this.AbJ.Acu(AGY);this.AbK.Acu(AGZ);var A5q=Aa8.Ano(
)-Aa8.Get(5);var BgV=0;var BgT=0;if(A5q>0){BgV=(Aa8.Get(2)/A5q)*100;BgT=(Aa8.Get(
1)/A5q)*100;}var ALR=Aa9.Ano()-Aa9.Get(5);this.Je.Y(!ALR);var BgW=0;var BgU=0;if(
ALR>0){BgW=(Aa9.Get(2)/ALR)*100;BgU=(Aa9.Get(1)/ALR)*100;}this.AbJ.A$U(A.abk(BgV
,0,0)+Af5);this.AbJ.A$y(A.abk(BgT,0,0)+Af5);this.AbK.A$U(A.abk(BgW,0,0)+Af5);this.
AbK.A$y(A.abk(BgU,0,0)+Af5);},_Init:function(aArg){C.FE._Init.call(this,aArg);A.
Device.RatedAttributeToString._Init.call(this.Aa7={I:this},0);C.N1._Init.call(this.
YN={I:this},0);C.ADi._Init.call(this.AbK={I:this},0);C.ADi._Init.call(this.AbJ={
I:this},0);this.__proto__=C.AOY;this.Du(C.APR);this.AkW(A.aaR(A.acf.A7r));this.Afr(
A.aaR(A.acf.AnO));this.YN.H(HC);this.YN.Af(true);this.YN.T(A.aaR(A.acf.Ax3)+A.aaR(
A.acf.Colon));this.YN.Bh(false);this.YN.Bow(false);this.AbK.H(BsO);this.AbK.T(A.
aaR(A.acf.AGI));this.AbJ.H(BsP);this.AbJ.T(A.aaR(A.acf.A8w));this.Je.H(AfZ);this.
J(this.YN,-1);this.J(this.AbK,-1);this.J(this.AbJ,-1);this.AuN=A._NewObject(A.Device.
Int32ArrayWrapper,0);this.AuM=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuP=
A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuO=A._NewObject(A.Device.Int32ArrayWrapper
,0);this.AuR=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuQ=A._NewObject(A.
Device.Int32ArrayWrapper,0);this.AuT=A._NewObject(A.Device.Int32ArrayWrapper,0);
this.AuS=A._NewObject(A.Device.Int32ArrayWrapper,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.FE;this.Aa7._Done();this.YN._Done();this.AbK._Done();this.AbJ.
_Done();C.FE._Done.call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.
Aa7._ReInit();this.YN._ReInit();this.AbK._ReInit();this.AbJ._ReInit();this.AkW(A.
aaR(A.acf.A7r));this.Afr(A.aaR(A.acf.AnO));this.YN.T(A.aaR(A.acf.Ax3)+A.aaR(A.acf.
Colon));this.AbK.T(A.aaR(A.acf.AGI));this.AbJ.T(A.aaR(A.acf.A8w));},_Mark:function(
D){var B;C.FE._Mark.call(this,D);if((B=this.AuN)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AuM)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AuP)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AuO)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.AuR)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AuQ)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.AuT)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AuS)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aa7)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.YN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbK)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AbJ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationRatingsScreen"
};C.AOZ={AeR:null,U9:null,U_:null,AeQ:null,U6:null,U7:null,AKu:0,AKt:0,AJ9:0,AJ8:
0,AdC:false,CS:function(){this.AaN(this);},AqH:function(Mg,Adh){if(!Mg)return;var
FB=A._NewObject(A.Device.Filter,0);var H1=A._NewObject(A.Device.Int32FilterCriterion
,0);H1.Initialize(1,0,Adh,true);FB.CY(H1);var ABO=A._NewObject(A.Device.Int32FilterCriterion
,0);ABO.Initialize(7,2,0,true);FB.CY(ABO);Mg.Bk(FB);},AiU:function(G){if(A._GetAutoObject(
A.Device.Helper).W.LastRatingTemperature===2)this.AKu++;else if(A._GetAutoObject(
A.Device.Helper).W.LastRatingTemperature===1)this.AKt++;var AqF=0;var A4Y=A._GetAutoObject(
A.Device.Device).Bt.B8();var AuL;var AB9=0;while(AqF<A4Y){this.AdC=true;AuL=A._GetAutoObject(
A.Device.Device).Bt.Jf(AqF,9);if(AuL===1)AB9=1;else if((AuL===2)&&(AB9!==1))AB9=
2;AqF++;}if(AB9===1)this.AJ8++;else if(AB9===2)this.AJ9++;C.FE.AiU.call(this,G);
},AaN:function(G){var BgR=0;var BgS=0;if(this.TB>0){BgR=(this.AKu/this.TB)*100;BgS=(
this.AKt/this.TB)*100;}this.U9.KI(((((((A.abk(BgR,0,0)+AJm)+this.AKu.toFixed())+
CK)+A.aaR(A.acf.AE4))+CK)+this.TB.toFixed())+Ps);this.U_.KI(((((((A.abk(BgS,0,0)+
AJm)+this.AKt.toFixed())+CK)+A.aaR(A.acf.AE4))+CK)+this.TB.toFixed())+Ps);var BgP=
0;var BgQ=0;if(this.TB>0){BgP=(this.AJ9/this.TB)*100;BgQ=(this.AJ8/this.TB)*100;
}this.U6.KI(((((((A.abk(BgP,0,0)+AJm)+this.AJ9.toFixed())+CK)+A.aaR(A.acf.AE4))+
CK)+this.TB.toFixed())+Ps);this.U7.KI(((((((A.abk(BgQ,0,0)+AJm)+this.AJ8.toFixed(
))+CK)+A.aaR(A.acf.AE4))+CK)+this.TB.toFixed())+Ps);this.Je.Y(!this.AdC);C.FE.AaN.
call(this,G);},AdJ:function(G){this.AJ8=0;this.AJ9=0;this.AKt=0;this.AKu=0;this.
AdC=false;C.FE.AdJ.call(this,G);},_Init:function(aArg){C.FE._Init.call(this,aArg
);C.AgW._Init.call(this.AeR={I:this},0);C.AjP._Init.call(this.U9={I:this},0);C.AjP.
_Init.call(this.U_={I:this},0);C.AgW._Init.call(this.AeQ={I:this},0);C.AjP._Init.
call(this.U6={I:this},0);C.AjP._Init.call(this.U7={I:this},0);this.__proto__=C.AOZ;
this.Du(C.APS);this.AkW(A.aaR(A.acf.A7s));this.Afr(A.aaR(A.acf.Asa));this.AeR.H(
HC);this.AeR.Af(true);this.AeR.T(A.aaR(A.acf.A7w));this.AeR.Bh(false);this.U9.H(
Pr);this.U9.Af(true);this.U9.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.U9.
Bh(true);this.U9.Ak0(2);this.U_.H(AaB);this.U_.Af(true);this.U_.T(A.aaR(A.acf.Av7
)+A.aaR(A.acf.Colon));this.U_.Bh(true);this.U_.Ak0(1);this.AeQ.H(AlI);this.AeQ.Af(
true);this.AeQ.T(A.aaR(A.acf.A7x));this.AeQ.Bh(false);this.U6.H(AoZ);this.U6.Af(
true);this.U6.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.U6.Bh(true);this.
U6.Ak0(2);this.U7.H(Ao0);this.U7.Af(true);this.U7.T(A.aaR(A.acf.Av7)+A.aaR(A.acf.
Colon));this.U7.Bh(true);this.U7.Ak0(1);this.J(this.AeR,0);this.J(this.U9,0);this.
J(this.U_,0);this.J(this.AeQ,0);this.J(this.U6,0);this.J(this.U7,0);this.U9.S(A.
aaL(A.fl.Ak));this.U_.S(A.aaL(A.fl.Ak));this.U6.S(A.aaL(A.fl.Ak));this.U7.S(A.aaL(
A.fl.Ak));},_Done:function(){this.__proto__=C.FE;this.AeR._Done();this.U9._Done(
);this.U_._Done();this.AeQ._Done();this.U6._Done();this.U7._Done();C.FE._Done.call(
this);},_ReInit:function(){C.FE._ReInit.call(this);this.AeR._ReInit();this.U9._ReInit(
);this.U_._ReInit();this.AeQ._ReInit();this.U6._ReInit();this.U7._ReInit();this.
AkW(A.aaR(A.acf.A7s));this.Afr(A.aaR(A.acf.Asa));this.AeR.T(A.aaR(A.acf.A7w));this.
U9.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.U_.T(A.aaR(A.acf.Av7)+A.aaR(
A.acf.Colon));this.AeQ.T(A.aaR(A.acf.A7x));this.U6.T(A.aaR(A.acf.Moderate)+A.aaR(
A.acf.Colon));this.U7.T(A.aaR(A.acf.Av7)+A.aaR(A.acf.Colon));this.U9.S(A.aaL(A.fl.
Ak));this.U_.S(A.aaL(A.fl.Ak));this.U6.S(A.aaL(A.fl.Ak));this.U7.S(A.aaL(A.fl.Ak
));this.CS();},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((B=this.AeR)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.U9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
U_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeQ)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.U6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U7)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::EvaluationTemperaturesScreen"};C.Arp={Li:null
,AjD:null,AjE:null,AmQ:null,AbX:null,Xn:null,AbU:null,Tp:null,AbV:null,Tq:null,AbY:
null,Xo:null,Ay:null,Adx:0,AAZ:0,Ap8:0,A3G:0,Bfc:0,CS:function(){this.AaN(this);
},DG:function(G){switch(this.Cs.CR){case 4:{if(this.Je.Ft())return;var QT=this.Z.
Bs[1]+80;this.Z.Gi([this.Z.Bs[0],QT]);this.Z.VU(null,null);}break;case 5:{if(this.
Je.Ft())return;var QT=this.Z.Bs[1]-80;this.Z.Gi([this.Z.Bs[0],QT]);this.Z.VU(null
,null);}break;default:C.FE.DG.call(this,G);}},AqH:function(Mg,Adh){if(!Mg)return;
var FB=A._NewObject(A.Device.Filter,0);var H1=A._NewObject(A.Device.Int32FilterCriterion
,0);H1.Initialize(1,0,Adh,true);FB.CY(H1);var Adt=A._NewObject(A.Device.Int32FilterCriterion
,0);Adt.Initialize(8,2,0,true);FB.CY(Adt);Mg.Bk(FB);},AiU:function(G){if(this.Be4(
)){this.Li.OM(A._GetAutoObject(A.Device.Helper).W.LastBodyWeight);if(A._GetAutoObject(
A.Device.Helper).W.ArW()){var QF=A._GetAutoObject(A.Device.Helper).Mo(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing
);if(QF>0){var A3e=A._GetAutoObject(A.acj.DV).Al2(QF,A._GetAutoObject(A.Device.Helper
).W.FirstBodyWeight,A._GetAutoObject(A.Device.Helper).W.LastBodyWeight);this.AjD.
OM(A3e);}}var A32=A._GetAutoObject(A.Device.Device).Bt.B8()-2;if(A32>=0){var BBE=
A._GetAutoObject(A.Device.Device).Bt.ADE(A32,8);var BBD=A._GetAutoObject(A.Device.
Device).Bt.Hx(A32,6);var QF=A._GetAutoObject(A.Device.Helper).Mo(BBD,A._GetAutoObject(
A.Device.Helper).W.TimestampLastWeighing);if(QF>0){var A3e=((A._GetAutoObject(A.
Device.Helper).W.LastBodyWeight-BBE)/QF)|0;this.AjE.OM(A3e);}}if((A._GetAutoObject(
A.Device.Helper).W.ArW()&&((A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight*
2)<A._GetAutoObject(A.Device.Helper).W.LastBodyWeight))&&(A._GetAutoObject(A.Device.
Helper).W.R_()<=180)){var AMc=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight-
A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight;var TK=A._GetAutoObject(A.Device.
Helper).Mo(A._GetAutoObject(A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(
A.Device.Helper).W.TimestampLastWeighing);var BCU=A._GetAutoObject(A.Device.Helper
).W.FirstBodyWeight/(AMc/TK);this.AmQ.OM(BCU);}if(A._GetAutoObject(A.Device.Helper
).W.AnimalType===1){this.Adx++;this.Ap8=A._GetAutoObject(A.Device.Helper).W.VisualId;
}if(A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing<A._GetAutoObject(A.
Device.Helper).Z_(7)){this.AAZ++;this.A3G=A._GetAutoObject(A.Device.Helper).W.VisualId;
this.Bfc=A._GetAutoObject(A.Device.Helper).Mo(A._GetAutoObject(A.Device.Helper).
W.TimestampLastWeighing,A._GetAutoObject(A.Device.Helper).Dq());}}C.FE.AiU.call(
this,G);},AaN:function(G){var A5O=this.AjD.Aj$()|0;var A5Q=this.AjE.Aj$()|0;if(this.
Adx>1)A._GetAutoObject(A.Device.Device).AV(56,true,this.Adx.toFixed(),0,null);if(
this.Adx===1)A._GetAutoObject(A.Device.Device).AV(53,true,this.Ap8.toFixed(),0,null
);if(this.AAZ>1)A._GetAutoObject(A.Device.Device).AV(52,true,this.AAZ.toFixed(),
0,null);if(this.AAZ===1)A._GetAutoObject(A.Device.Device).AV(57,true,(this.A3G.toFixed(
)+AtI)+this.Bfc.toFixed(),0,null);if(this.Li.A0>0)this.Xn.T(((((((A._GetAutoObject(
A.Device.Converter).AyD(this.Li.Aj$()|0,1)+Ay6)+A._GetAutoObject(A.Device.Converter
).AyD(this.Li.ArA()|0,1))+CK)+A._GetAutoObject(A.acj.DV).Agr())+Ay7)+this.Li.A0.
toFixed())+Ps);else this.Xn.T(A.aaR(A.acf.Unknown));if(this.AjD.A0>0)this.Tp.T(((((((
A._GetAutoObject(A.Device.Converter).Tr(A5O,2,true)+Ay6)+A._GetAutoObject(A.Device.
Converter).Tr(this.AjD.ArA()|0,2,true))+CK)+A._GetAutoObject(A.acj.DV).AaS())+Ay7
)+this.AjD.A0.toFixed())+Ps);else this.Tp.T(A.aaR(A.acf.Unknown));if(this.AjE.A0>
0)this.Tq.T(((((((A._GetAutoObject(A.Device.Converter).Tr(A5Q,2,true)+Ay6)+A._GetAutoObject(
A.Device.Converter).Tr(this.AjE.ArA()|0,2,true))+CK)+A._GetAutoObject(A.acj.DV).
AaS())+Ay7)+this.AjE.A0.toFixed())+Ps);else this.Tq.T(A.aaR(A.acf.Unknown));if(this.
AmQ.A0>0)this.Xo.T(((((((A.abk(this.AmQ.Aj$(),0,1)+Ay6)+A.abk(this.AmQ.ArA(),0,1
))+CK)+A.aaR(A.acf.Bi$))+Ay7)+this.AmQ.A0.toFixed())+Ps);else this.Xo.T(A.aaR(A.
acf.Unknown));var A5P=0;var A5R=0;var AdC=false;if(this.Li.A0>0)AdC=true;var Ij=
0;if(!!A._GetAutoObject(A.Device.Device).Am.Filter){var AKM=A._GetAutoObject(A.Device.
Device).Am.Filter.DN(14,0);if(!!(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(
AKM)?AKM:null))Ij=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(AKM)?AKM:null
).A4;}if(this.AjD.A0>0){AdC=true;A5P=A._GetAutoObject(A.Device.Converter).Bbf(A5O
,Ij);}if(this.AjE.A0>0){AdC=true;A5R=A._GetAutoObject(A.Device.Converter).Bbf(A5Q
,Ij);}this.Tp.Ak0(A5P);this.Tq.Ak0(A5R);this.Je.Y(!AdC);C.FE.AaN.call(this,G);},
AdJ:function(G){this.Li.Yz();this.AjD.Yz();this.AjE.Yz();this.AmQ.Yz();this.Adx=
0;this.AAZ=0;this.Ap8=0;this.A3G=0;C.FE.AdJ.call(this,G);},Fo:function(G){var B;
this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.
MR(-this.Z.Bs[1]);},Be4:function(){return A._GetAutoObject(A.Device.Helper).W.LastBodyWeight>
0;},_Init:function(aArg){C.FE._Init.call(this,aArg);C.AgW._Init.call(this.AbX={I:
this},0);C.IQ._Init.call(this.Xn={I:this},0);C.AgW._Init.call(this.AbU={I:this},
0);C.AjP._Init.call(this.Tp={I:this},0);C.AgW._Init.call(this.AbV={I:this},0);C.
AjP._Init.call(this.Tq={I:this},0);C.AgW._Init.call(this.AbY={I:this},0);C.IQ._Init.
call(this.Xo={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.Arp;
this.Du(C.Av6);this.AkW(A.aaR(A.acf.A7t));this.Afr(A.aaR(A.acf.AkI));this.AbX.H(
Ao9);this.AbX.Af(true);this.AbX.T(A.aaR(A.acf.A6o));this.AbX.Bh(false);this.AbX.
KG(5);this.Xn.H(A03);this.Xn.Af(true);this.Xn.T(A.jV);this.Xn.Bh(true);this.AbU.
H(AtM);this.AbU.Af(true);this.AbU.T(A.aaR(A.acf.AMB));this.AbU.Bh(false);this.AbU.
KG(5);this.Tp.H(AtN);this.Tp.Af(true);this.Tp.T(A.jV);this.Tp.Bh(true);this.Tp.KI(
A.jV);this.AbV.H(AtO);this.AbV.Af(true);this.AbV.T(A.aaR(A.acf.Au$));this.AbV.Bh(
false);this.AbV.KG(5);this.Tq.H(BsQ);this.Tq.Af(true);this.Tq.T(A.jV);this.Tq.Bh(
true);this.Tq.KI(A.jV);this.AbY.H(A04);this.AbY.Af(true);this.AbY.T(A.aaR(A.acf.
A6w));this.AbY.Bh(false);this.AbY.KG(5);this.Xo.H(Ao8);this.Xo.Af(true);this.Xo.
T(A.jV);this.Xo.Bh(true);this.Ay.H(IC);this.J(this.AbX,-1);this.J(this.Xn,-1);this.
J(this.AbU,-1);this.J(this.Tp,-1);this.J(this.AbV,-1);this.J(this.Tq,-1);this.J(
this.AbY,-1);this.J(this.Xo,-1);this.J(this.Ay,-1);this.Z.Eq=[this,this.Fo];this.
Li=A._NewObject(C.Awn,0);this.AjD=A._NewObject(C.Awn,0);this.AjE=A._NewObject(C.
Awn,0);this.Xn.S(A.aaL(A.fl.Ag));this.Tp.S(A.aaL(A.fl.Ak));this.Tq.S(A.aaL(A.fl.
Ak));this.Xo.S(A.aaL(A.fl.Ak));this.AmQ=A._NewObject(C.A7D,0);},_Done:function(){
this.__proto__=C.FE;this.AbX._Done();this.Xn._Done();this.AbU._Done();this.Tp._Done(
);this.AbV._Done();this.Tq._Done();this.AbY._Done();this.Xo._Done();this.Ay._Done(
);C.FE._Done.call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.AbX._ReInit(
);this.Xn._ReInit();this.AbU._ReInit();this.Tp._ReInit();this.AbV._ReInit();this.
Tq._ReInit();this.AbY._ReInit();this.Xo._ReInit();this.Ay._ReInit();this.AkW(A.aaR(
A.acf.A7t));this.Afr(A.aaR(A.acf.AkI));this.AbX.T(A.aaR(A.acf.A6o));this.AbU.T(A.
aaR(A.acf.AMB));this.AbV.T(A.aaR(A.acf.Au$));this.AbY.T(A.aaR(A.acf.A6w));this.Xn.
S(A.aaL(A.fl.Ag));this.Tp.S(A.aaL(A.fl.Ak));this.Tq.S(A.aaL(A.fl.Ak));this.Xo.S(
A.aaL(A.fl.Ak));this.CS();},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((
B=this.Li)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AjD)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AjE)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AmQ)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AbX)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Xn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbU)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Tp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbV)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Tq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbY)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Xo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationWeightsScreen"
};C.AbT={_Init:function(aArg){C.Akc._Init.call(this,aArg);this.__proto__=C.AbT;this.
Dg.Ax(A.aaL(A.ach.AEb));},_className:"Application::HeaderEvaluationFilter"};C.KA={
CS:function(){this.Text.R(A.aaR(A.acf.None));},DY:function(G){C.Akc.DY.call(this
,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aeh(A._GetAutoObject(A.Device.
Device).Kt));},_Init:function(aArg){C.Akc._Init.call(this,aArg);this.__proto__=C.
KA;},_ReInit:function(){C.Akc._ReInit.call(this);this.CS();},_className:"Application::HeaderListFilter"
};C.Av6={Init:function(aArg){this.Dg.Ax(A._GetAutoObject(A.acj.DV).Bez());},_Init:
function(aArg){C.AbT._Init.call(this,aArg);this.__proto__=C.Av6;this.Init(aArg);
},_className:"Application::HeaderEvaluationWeightsFilter"};C.APS={Init:function(
aArg){this.Dg.Ax(A.aaL(A.ach.Ahr));},_Init:function(aArg){C.AbT._Init.call(this,
aArg);this.__proto__=C.APS;this.Init(aArg);},_className:"Application::HeaderEvaluationTemperaturesFilter"
};C.APR={Init:function(aArg){this.Dg.Ax(A.aaL(A.ach.ArR));},_Init:function(aArg){
C.AbT._Init.call(this,aArg);this.__proto__=C.APR;this.Init(aArg);},_className:"Application::HeaderEvaluationRatingsFilter"
};C.APQ={SJ:null,Dg:null,AP:null,CS:function(){this.SJ.R(A.aaR(A.acf.ANT));},Dh:
function(E){C.BT.Dh.call(this,E);this.SJ.L(E);this.Dg.L(E);},_Init:function(aArg
){C.BT._Init.call(this,aArg);C.CG._Init.call(this.SJ={I:this},0);A.acg.Ap._Init.
call(this.Dg={I:this},0);A.acg.C_._Init.call(this.AP={I:this},0);this.__proto__=
C.APQ;this.SJ.H(BsR);this.SJ.R(A.aaR(A.acf.ANT));this.SJ.A6(0x11);this.Dg.H(BsS);
this.AP.DE(BsT);this.AP.DO(BsU);this.AP.L(A.jb.Bc);this.J(this.SJ,0);this.J(this.
Dg,0);this.J(this.AP,0);this.SJ.S(A.aaL(A.fl.Ag));this.SJ.AZ(A.aaL(A.fl.Ak));this.
Dg.Ax(A.aaL(A.ach.AQ4));},_Done:function(){this.__proto__=C.BT;this.SJ._Done();this.
Dg._Done();this.AP._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.
call(this);this.SJ._ReInit();this.Dg._ReInit();this.AP._ReInit();this.SJ.R(A.aaR(
A.acf.ANT));this.SJ.S(A.aaL(A.fl.Ag));this.SJ.AZ(A.aaL(A.fl.Ak));this.CS();},_Mark:
function(D){var B;C.BT._Mark.call(this,D);if((B=this.SJ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderEvaluationLosses"};C.AeS={Ug:null,Akm:
null,Akj:null,Akk:null,_Init:function(aArg){C.EE._Init.call(this,aArg);C.CG._Init.
call(this.Ug={I:this},0);A.acg.Ap._Init.call(this.Akm={I:this},0);A.acg.Ap._Init.
call(this.Akj={I:this},0);A.acg.Ap._Init.call(this.Akk={I:this},0);this.__proto__=
C.AeS;this.Ug.H(BsV);this.Ug.R(A.aaR(A.acf.Year));this.Ug.A6(0x11);this.Ug.L(A.jb.
Text);this.Akm.H(Bbw);this.Akm.L(A.jb.Text);this.Akj.H(BsW);this.Akj.L(A.jb.Text
);this.Akk.H(BsX);this.Akk.L(A.jb.Text);this.J(this.Ug,0);this.J(this.Akm,0);this.
J(this.Akj,0);this.J(this.Akk,0);this.Ug.S(A.aaL(A.fl.Ky));this.Ug.AZ(A.aaL(A.fl.
HN));this.Akm.Ax(A.aaL(A.ach.ARg));this.Akj.Ax(A.aaL(A.ach.ARf));this.Akk.Ax(A.aaL(
A.ach.ARn));},_Done:function(){this.__proto__=C.EE;this.Ug._Done();this.Akm._Done(
);this.Akj._Done();this.Akk._Done();C.EE._Done.call(this);},_ReInit:function(){C.
EE._ReInit.call(this);this.Ug._ReInit();this.Akm._ReInit();this.Akj._ReInit();this.
Akk._ReInit();this.Ug.R(A.aaR(A.acf.Year));this.Ug.S(A.aaL(A.fl.Ky));this.Ug.AZ(
A.aaL(A.fl.HN));},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.Ug).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Akm)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Akj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Akk)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeadlineEvaluationLosses"};C.Ane={AjV:null,AP:null
,A$:null,Ec:null,U3:null,Tg:null,Gx:null,X1:0,Aui:0,Al6:0,AB_:0,Init:function(aArg
){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(A.abN(this.V.M,((aSize[
0]*25)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Tg.H([this.
V.M[2],0,((aSize[0]*50)/100)|0,aSize[1]]);this.A$.H([this.Tg.M[2]-1,0,this.Tg.M[
2]+1,aSize[1]]);this.U3.H([this.Tg.M[2],0,((aSize[0]*75)/100)|0,aSize[1]]);this.
Ec.H([this.U3.M[2]-1,0,this.U3.M[2]+1,aSize[1]]);this.Gx.H([this.U3.M[2],0,aSize[
0],aSize[1]]);this.AjV.H(this.Gx.M);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.
T(this.AB_.toFixed());this.Tg.L(this.V.AR);this.Tg.R(this.Al6.toFixed());this.U3.
L(this.V.AR);this.U3.R(this.Aui.toFixed());var B3=this.BCT(this.X1);this.Gx.L(A.
_GetAutoObject(A.acj.Assessment).XQ(B3));this.AjV.L(A._GetAutoObject(A.acj.Assessment
).QK(B3));this.Gx.R(A.abk(this.X1,0,0)+Af5);},Ci:function(Ad){if(!this.AY)return;
this.Hu=Ad;Ad=(this.AY.B8()-Ad)-1;if(!!this.AY){this.Al6=this.AY.CH(Ad,1);this.Aui=
this.AY.CH(Ad,2);this.AB_=this.AY.CH(Ad,0);if(this.Al6>0)this.X1=(this.Aui/this.
Al6)*100;else this.X1=0;this.An();}},BCT:function(X1){if(X1>=8)return 1;else if(
X1>=4)return 2;else return 3;},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.
acg.AL._Init.call(this.AjV={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.
acg.AL._Init.call(this.A$={I:this},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.
acg.Text._Init.call(this.U3={I:this},0);A.acg.Text._Init.call(this.Tg={I:this},0
);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.Ane;this.AjV.H(AoX);
this.AP.L(A.jb.Bc);this.A$.L(A.jb.Bc);this.Ec.H(AoX);this.Ec.L(A.jb.Bc);this.U3.
L(A.jb.Text);this.Tg.H(AoX);this.Tg.L(A.jb.Text);this.Gx.L(A.jb.Text);this.J(this.
AjV,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.U3,0);this.
J(this.Tg,0);this.J(this.Gx,0);this.U3.S(A.aaL(A.fl.Ag));this.Tg.S(A.aaL(A.fl.Ag
));this.Gx.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.
Ba;this.AjV._Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.U3._Done(
);this.Tg._Done();this.Gx._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba.
_ReInit.call(this);this.AjV._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ec.
_ReInit();this.U3._ReInit();this.Tg._ReInit();this.Gx._ReInit();this.U3.S(A.aaL(
A.fl.Ag));this.Tg.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.Ba._Mark.call(this,D);if((B=this.AjV)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U3)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Tg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gx)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::EvaluationLossesListItem"};C.AjP={
BX:null,Ayy:A.jV,Rating:0,Aj:function(Ae){C.IQ.Aj.call(this,Ae);if(!!this.Rating
){this.Background.L(A._GetAutoObject(A.acj.Assessment).QK(this.Rating));this.V.L(
A._GetAutoObject(A.acj.Assessment).XQ(this.Rating));}this.BX.L(this.V.AR);},S:function(
E){C.IQ.S.call(this,E);if((E===A.aaL(A.fl.Ky))||(E===A.aaL(A.fl.Ag)))this.BX.S(A.
aaL(A.fl.Ag));else if((E===A.aaL(A.fl.HN))||(E===A.aaL(A.fl.Ak)))this.BX.S(A.aaL(
A.fl.Ak));else this.BX.S(E);},KI:function(E){if(this.Ayy===E)return;this.Ayy=E;this.
BX.R(E);},Ak0:function(E){if(this.Rating===E)return;this.Rating=E;this.An();},_Init:
function(aArg){C.IQ._Init.call(this,aArg);A.acg.Text._Init.call(this.BX={I:this}
,0);this.__proto__=C.AjP;this.BX.A1(0x34);this.BX.H(AaD);this.BX.Jk(true);this.BX.
A6(0x11);this.BX.L(A.jb.Text);this.BX.Af(true);this.J(this.BX,0);this.BX.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.IQ;this.BX._Done();C.IQ._Done.call(
this);},_ReInit:function(){C.IQ._ReInit.call(this);this.BX._ReInit();this.BX.S(A.
aaL(A.fl.Ag));},_Mark:function(D){var B;C.IQ._Mark.call(this,D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalRatedInfoItem"};C.ADi={
Om:null,S8:null,V:null,Aof:null,Aoe:null,AcF:null,AcE:null,DM:LM,Bbl:A.jV,Bae:A.
jV,Acu:function(E){if(this.Om===E)return;this.Om=E;this.S8.Acu(this.Om);},T:function(
E){if(this.DM===E)return;this.DM=E;this.V.R(E);},A$U:function(E){if(this.Bbl===E
)return;this.Bbl=E;this.AcF.R(E);},A$y:function(E){if(this.Bae===E)return;this.Bae=
E;this.AcE.R(E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acv.S8._Init.
call(this.S8={I:this},0);A.acg.Text._Init.call(this.V={I:this},0);A.acg.AL._Init.
call(this.Aof={I:this},0);A.acg.AL._Init.call(this.Aoe={I:this},0);A.acg.Text._Init.
call(this.AcF={I:this},0);A.acg.Text._Init.call(this.AcE={I:this},0);this.__proto__=
C.ADi;this.H(BsY);this.S8.H(BsZ);this.S8.Aq(false);this.S8.BoF(360);this.S8.BoP(
0.5);this.V.A1(0x1D);this.V.H(Vg);this.V.LC(true);this.V.R(LM);this.V.L(A.jb.Text
);this.Aof.H(Bbx);this.Aof.L(A.jb.Ie);this.Aoe.H(Bby);this.Aoe.L(A.jb.Gn);this.AcF.
A1(0x1D);this.AcF.H(Bbx);this.AcF.L(A.jb.Text);this.AcE.A1(0x1D);this.AcE.H(Bby);
this.AcE.L(A.jb.CW);this.J(this.S8,0);this.J(this.V,0);this.J(this.Aof,0);this.J(
this.Aoe,0);this.J(this.AcF,0);this.J(this.AcE,0);this.S8.BoR(A.aaL(A.acv.AUM));
this.V.S(A.aaL(A.fl.Ak));this.AcF.S(A.aaL(A.fl.Ak));this.AcE.S(A.aaL(A.fl.Ak));}
,_Done:function(){this.__proto__=A.Core.P;this.S8._Done();this.V._Done();this.Aof.
_Done();this.Aoe._Done();this.AcF._Done();this.AcE._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.S8._ReInit();this.V._ReInit(
);this.Aof._ReInit();this.Aoe._ReInit();this.AcF._ReInit();this.AcE._ReInit();this.
V.S(A.aaL(A.fl.Ak));this.AcF.S(A.aaL(A.fl.Ak));this.AcE.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Om)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.S8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Aof)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aoe
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcF)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AcE)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationRatingsElement"
};C.Ale={Background:null,Text:null,String:A.jV,R:function(E){if(this.String===E)
return;this.String=E;this.Text.R(E);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.CG._Init.call(this.Text={
I:this},0);this.__proto__=C.Ale;this.H(RH);this.Background.A1(0x3F);this.Background.
H(RH);this.Background.L(A.jb.Blf);this.Text.A1(0x3F);this.Text.H(RH);this.Text.A6(
0x12);this.Text.L(A.jb.Text);this.J(this.Background,0);this.J(this.Text,0);this.
Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Text._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.Text._ReInit(
);this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SemiTransparentTextOverlay"
};C.Rw={Alp:null,Oa:null,C$:null,Ac2:null,J0:null,TemperatureUnit:null,MZ:null,Qf:
null,SE:null,UT:null,LD:null,Jq:null,Aal:null,Aak:null,SG:null,HJ:null,Aj4:null,
Init:function(aArg){this.TemperatureUnit.R(A._GetAutoObject(A.acj.Temperature).Amc(
));this.UT.R(A._GetAutoObject(A.acj.Temperature).Amc());this.SG.Y(!A._GetAutoObject(
A.Device.Device).Anh);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.Aoz();this.Ayv(
);this.Aaj();this.Ayw();},H3:function(G){this.Xc(this);},CD:function(G){var B;C.
AB.CD.call(this,G);A.zX([this,this.ALh],[B=A._GetAutoObject(A.Device.Device),B.AFe
,B.AJx],0);A.zX([this,this.ABd],[B=A._GetAutoObject(A.Device.Device),B.AFi,B.AJz
],0);A.zX([this,this.ABd],[B=A._GetAutoObject(A.Device.Device),B.ATt,B.A1j],0);A.
zX([this,this.A4j],[B=A._GetAutoObject(A.Device.Device),B.Asd,B.AtU],0);A.zX([this
,this.A4d],[B=A._GetAutoObject(A.Device.Device),B.AFb,B.AJu],0);A._GetAutoObject(
A.Device.Device).Ah9();if(A._GetAutoObject(A.Device.Device).Anh)A._GetAutoObject(
A.Device.Device).Afk(true);A._GetAutoObject(A.Device.Device).Ayh();A.pe([this,this.
A4d],this);A.pe([this,this.ABd],this);A.pe([this,this.A4j],this);},E7:function(G
){var B;A._GetAutoObject(A.Device.Device).Ah9();A._GetAutoObject(A.Device.Device
).UP(false);A._GetAutoObject(A.Device.Device).Afv(false);A._GetAutoObject(A.Device.
Device).Afk(false);A.z$([this,this.ALh],[B=A._GetAutoObject(A.Device.Device),B.AFe
,B.AJx],0);A.z$([this,this.ABd],[B=A._GetAutoObject(A.Device.Device),B.AFi,B.AJz
],0);A.z$([this,this.ABd],[B=A._GetAutoObject(A.Device.Device),B.ATt,B.A1j],0);A.
z$([this,this.A4j],[B=A._GetAutoObject(A.Device.Device),B.Asd,B.AtU],0);A.z$([this
,this.A4d],[B=A._GetAutoObject(A.Device.Device),B.AFb,B.AJu],0);},ABd:function(G
){this.An();},Aoz:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 4:{this.Background.L(A.jb.CM);this.C$.L(A.jb.Gn);this.J0.L(this.C$.AR);this.
MZ.L(this.C$.AR);this.TemperatureUnit.L(this.C$.AR);}break;default:{this.Background.
L(A.jb.CM);this.C$.L(A.jb.AW);this.J0.L(A.jb.Text);this.MZ.L(this.J0.AR);this.TemperatureUnit.
L(this.J0.AR);this.HJ.L(A.jb.Gn);}}},Ayv:function(){this.Alp.Aq(A._GetAutoObject(
A.Device.Device).MeasureState===1);switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:{this.J0.R(A.aaR(A.acf.AEs));this.C$.Ax(A.aaL(A.ach.Awg));this.C$.Cx(0);
this.Oa.Cx(0);}break;case 1:{this.AWu(A._GetAutoObject(A.Device.Device).LI,false
);this.C$.Ax(A.aaL(A.ach.Awg));this.Oa.Cx(0);}break;case 2:{this.SE.R(A._GetAutoObject(
A.Device.Converter).Alo(A._GetAutoObject(A.Device.Device).AGM));this.AWu(A._GetAutoObject(
A.Device.Device).LI,false);this.C$.Ax(null);this.Oa.Cx(1);this.Ac2.Y(true);this.
Qf.Y(true);this.SE.Y(true);this.UT.Y(true);}break;case 3:{this.AVx();this.AWu(A.
_GetAutoObject(A.Device.Device).LI,true);this.Ac2.Y(false);this.Qf.Y(false);this.
SE.Y(false);this.UT.Y(false);}break;case 4:{this.J0.R(A.aaR(A.acf.Blt));this.MZ.
R(A.aaR(A.acu.AkH));this.C$.Ax(A.aaL(A.ach.Awi));this.C$.Cx(2);this.Oa.Cx(0);}break;
default:A.ab5("%s%e",AIC,A._GetAutoObject(A.Device.Device).MeasureState);}},Aaj:
function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:case 1:{
if((A._GetAutoObject(A.Device.Device).LI<=3240)||(A._GetAutoObject(A.Device.Device
).LI>=5460))this.N.C6(null);else this.N.C6(A.aaL(A.ach.AeV));this.N.Cu(null);}break;
default:;}},Ati:function(G){A._GetAutoObject(C.A7).FD();},Xc:function(G){},A1y:function(
s){this.Xc(s);},Alj:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:case 1:this.BCG(this);break;default:;}},A1x:function(s){this.Alj(s);},AWu:
function(Apo,BBs){if(BBs)this.LD.L(A.jb.Bm);else this.LD.L(A.jb.Gn);if(Apo<=3240
){this.MZ.Y(false);this.TemperatureUnit.Y(false);this.LD.Y(true);this.LD.R(A.aaR(
A.acu.AWd));}else if(Apo>=5460){this.MZ.Y(false);this.TemperatureUnit.Y(false);this.
LD.Y(true);this.LD.R(A.aaR(A.acu.Brk));}else{this.MZ.Y(true);this.TemperatureUnit.
Y(true);this.LD.Y(false);this.MZ.R(A._GetAutoObject(A.Device.Converter).Alo(Apo)
);}},Ayw:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
case 1:if((A._GetAutoObject(A.Device.Device).LI<=3240)||(A._GetAutoObject(A.Device.
Device).LI>=5460))this.J0.R(A.aaR(A.acf.AEs));else this.J0.R(A.aaR(A.acf.BrV));break;
default:;}},Ayx:function(){},BrE:function(){switch(A._GetAutoObject(A.Device.Device
).MeasureState){case 3:this.Aal.Aq(true);break;case 4:this.Aak.Aq(true);break;default:{
this.Aal.Aq(false);this.Aak.Aq(false);A._GetAutoObject(A.Device.Device).Afv(false
);}}},ALh:function(G){this.An();this.Ayx();this.BrE();this.BrC();},A4j:function(
G){if(A._GetAutoObject(A.Device.Device).Ani){this.SG.L(A.jb.Ie);this.SG.Cx(1);}else{
this.SG.L(A.jb.Bm);this.SG.Cx(0);}},BCG:function(G){if(!A._GetAutoObject(A.Device.
Device).Anh)A._GetAutoObject(A.Device.Device).Afk(!A._GetAutoObject(A.Device.Device
).Ani);},BrC:function(){if(A._GetAutoObject(A.Device.Device).Anh){this.SG.Y(false
);if(A._GetAutoObject(A.Device.Device).MeasureState===1)A._GetAutoObject(A.Device.
Device).Afk(true);else A._GetAutoObject(A.Device.Device).Afk(false);}else if(A._GetAutoObject(
A.Device.Device).MeasureState===1)this.SG.Y(true);else this.SG.Y(false);},ALj:function(
G){this.CD(this);},AVx:function(){A.ab5("%s",Bbv);},A4d:function(G){if(A._GetAutoObject(
A.Device.Device).HJ){this.J0.H(Bs0);this.MZ.H(Bs1);this.TemperatureUnit.H(Bs2);}
else{this.J0.H(Bs3);this.MZ.H(Bs4);this.TemperatureUnit.H(Bs5);}},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.acl.Gp._Init.call(this.Alp={I:this},0);A.acg.
Ap._Init.call(this.Oa={I:this},0);A.acg.Ap._Init.call(this.C$={I:this},0);A.acg.
Ap._Init.call(this.Ac2={I:this},0);A.acg.Text._Init.call(this.J0={I:this},0);A.acg.
Text._Init.call(this.TemperatureUnit={I:this},0);A.acg.Text._Init.call(this.MZ={
I:this},0);A.acg.Text._Init.call(this.Qf={I:this},0);A.acg.Text._Init.call(this.
SE={I:this},0);A.acg.Text._Init.call(this.UT={I:this},0);C.CG._Init.call(this.LD={
I:this},0);A.Device.T6._Init.call(this.Jq={I:this},0);A.Device.T6._Init.call(this.
Aal={I:this},0);A.Device.T6._Init.call(this.Aak={I:this},0);A.acg.Ap._Init.call(
this.SG={I:this},0);C.CG._Init.call(this.HJ={I:this},0);A.acl.T6._Init.call(this.
Aj4={I:this},0);this.__proto__=C.Rw;var B;this.N.Y(true);this.Alp.Fu(1000);this.
Alp.B5=2;this.Oa.H(Bs6);this.Oa.L(A.jb.CW);this.C$.H(Bs7);this.C$.L(A.jb.AW);this.
C$.Cx(0);this.C$.Y(true);this.Ac2.H(Bs8);this.Ac2.L(A.jb.Text);this.Ac2.Y(false);
this.J0.LC(true);this.J0.R(A.aaR(A.acf.AEs));this.J0.L(A.jb.Text);this.TemperatureUnit.
A6(0x9);this.TemperatureUnit.L(A.jb.Text);this.MZ.A6(0x14);this.MZ.R(A.aaR(A.acu.
AkH));this.MZ.L(A.jb.Text);this.Qf.H(Bs9);this.Qf.R(A.aaR(A.acf.Qf));this.Qf.L(A.
jb.Text);this.Qf.Y(false);this.SE.H(Bs_);this.SE.A6(0x14);this.SE.R(Bs$);this.SE.
L(A.jb.Text);this.SE.Y(false);this.UT.H(Bta);this.UT.R(Btb);this.UT.L(A.jb.Text);
this.UT.Y(false);this.LD.H(Btc);this.LD.R(A.aaR(A.acu.AWd));this.LD.A6(0x12);this.
LD.L(A.jb.Gn);this.Jq.B5=false;this.Jq.Cy=true;this.Jq.HS(1);this.Jq.Fu(4000);this.
Jq.UM(0);this.Aal.B5=false;this.Aal.Cy=true;this.Aal.HS(2);this.Aal.Fu(400);this.
Aal.UM(200);this.Aak.B5=false;this.Aak.Cy=true;this.Aak.HS(3);this.Aak.Fu(500);this.
Aak.UM(250);this.SG.H(Btd);this.HJ.H(Bte);this.HJ.Y(A._GetAutoObject(A.Device.Device
).HJ);this.HJ.R(A.aaR(A.acf.HJ));this.HJ.A6(0x12);this.HJ.L(A.jb.Gn);this.Aj4.Aq(
A._GetAutoObject(A.Device.Device).HJ);this.Aj4.Fu(500);this.Aj4.UM(1000);this.J(
this.Oa,0);this.J(this.C$,0);this.J(this.Ac2,0);this.J(this.J0,0);this.J(this.TemperatureUnit
,0);this.J(this.MZ,0);this.J(this.Qf,0);this.J(this.SE,0);this.J(this.UT,0);this.
J(this.LD,0);this.J(this.SG,0);this.J(this.HJ,0);this.N.CF=[this,this.Ati];this.
N.Cf=[this,this.A1x];this.N.Ce=[this,this.A1y];this.N.C5(A.aaL(A.ach.AeU));this.
Alp.Q=[B=this.C$,B.ATk,B.Cx];this.Oa.Ax(A.aaL(A.ach.Oa));this.C$.Ax(A.aaL(A.ach.
Awg));this.Ac2.Ax(A.aaL(A.ach.ARC));this.J0.S(A.aaL(A.fl.Ag));this.TemperatureUnit.
S(A.aaL(A.fl.Ag));this.MZ.S(A.aaL(A.fl.AeN));this.Qf.S(A.aaL(A.fl.Ag));this.SE.S(
A.aaL(A.fl.EN));this.UT.S(A.aaL(A.fl.EN));this.LD.S(A.aaL(A.fl.AeN));this.LD.AZ(
A.aaL(A.fl.EN));this.LD.Co(A.aaL(A.fl.Ag));this.Jq.Q=[B=A._GetAutoObject(A.Device.
Device),B.ATC,B.A1q];this.Aal.Q=[B=A._GetAutoObject(A.Device.Device),B.AFj,B.AJA
];this.Aak.Q=[B=A._GetAutoObject(A.Device.Device),B.AFj,B.AJA];this.SG.Ax(A.aaL(
A.ach.Ars));this.HJ.S(A.aaL(A.fl.EN));this.HJ.AZ(A.aaL(A.fl.Ky));this.HJ.Co(A.aaL(
A.fl.HN));this.Aj4.Q=[B=this.HJ,B.Ft,B.Y];this.Init(aArg);},_Done:function(){this.
__proto__=C.AB;this.Alp._Done();this.Oa._Done();this.C$._Done();this.Ac2._Done();
this.J0._Done();this.TemperatureUnit._Done();this.MZ._Done();this.Qf._Done();this.
SE._Done();this.UT._Done();this.LD._Done();this.Jq._Done();this.Aal._Done();this.
Aak._Done();this.SG._Done();this.HJ._Done();this.Aj4._Done();C.AB._Done.call(this
);},_ReInit:function(){C.AB._ReInit.call(this);this.Alp._ReInit();this.Oa._ReInit(
);this.C$._ReInit();this.Ac2._ReInit();this.J0._ReInit();this.TemperatureUnit._ReInit(
);this.MZ._ReInit();this.Qf._ReInit();this.SE._ReInit();this.UT._ReInit();this.LD.
_ReInit();this.Jq._ReInit();this.Aal._ReInit();this.Aak._ReInit();this.SG._ReInit(
);this.HJ._ReInit();this.Aj4._ReInit();this.J0.R(A.aaR(A.acf.AEs));this.MZ.R(A.aaR(
A.acu.AkH));this.Qf.R(A.aaR(A.acf.Qf));this.LD.R(A.aaR(A.acu.AWd));this.HJ.R(A.aaR(
A.acf.HJ));this.J0.S(A.aaL(A.fl.Ag));this.TemperatureUnit.S(A.aaL(A.fl.Ag));this.
MZ.S(A.aaL(A.fl.AeN));this.Qf.S(A.aaL(A.fl.Ag));this.SE.S(A.aaL(A.fl.EN));this.UT.
S(A.aaL(A.fl.EN));this.LD.S(A.aaL(A.fl.AeN));this.LD.AZ(A.aaL(A.fl.EN));this.LD.
Co(A.aaL(A.fl.Ag));this.HJ.S(A.aaL(A.fl.EN));this.HJ.AZ(A.aaL(A.fl.Ky));this.HJ.
Co(A.aaL(A.fl.HN));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Alp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Oa)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.C$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac2)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.J0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TemperatureUnit
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.MZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Qf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SE)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.UT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LD)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Jq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aal)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Aak)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SG
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HJ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aj4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureScreen"
};C.AV4={Aaj:function(){C.Rw.Aaj.call(this);switch(A._GetAutoObject(A.Device.Device
).MeasureState){case 3:case 4:{this.N.Cu(null);this.N.C6(A.aaL(A.ach.Awj));}break;
default:;}},Xc:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:case 1:if((A._GetAutoObject(A.Device.Device).LI>3240)&&(A._GetAutoObject(
A.Device.Device).LI<5460)){A._GetAutoObject(A.Device.Device).Ah9();A._GetAutoObject(
A.Device.Device).UpdateMeasureState(3);}break;case 3:case 4:this.ALj(this);break;
default:;}},Ayw:function(){C.Rw.Ayw.call(this);switch(A._GetAutoObject(A.Device.
Device).MeasureState){case 3:this.J0.R(A.aaR(A.acf.Blu));break;default:;}},Ayx:function(
){C.Rw.Ayx.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
4:{A._GetAutoObject(A.Device.Device).W1(16711680);this.Jq.Aq(true);}break;default:
this.Jq.Aq(false);}},AVx:function(){this.C$.Ax(A.aaL(A.ach.Awi));this.C$.Cx(0);this.
Oa.Cx(0);},_Init:function(aArg){C.Rw._Init.call(this,aArg);this.__proto__=C.AV4;
this.Du(C.APO);},_className:"Application::TemperatureMeasurementScreen"};C.APT={
Dg:null,IX:null,Oc:null,AP:null,Aht:null,A$:null,Dh:function(E){C.BT.Dh.call(this
,E);this.Dg.L(E);this.IX.L(E);this.Oc.L(E);this.Aht.L(E);},_Init:function(aArg){
C.BT._Init.call(this,aArg);A.acg.Ap._Init.call(this.Dg={I:this},0);A.acg.Ap._Init.
call(this.IX={I:this},0);A.acg.Ap._Init.call(this.Oc={I:this},0);A.acg.C_._Init.
call(this.AP={I:this},0);A.acg.Ap._Init.call(this.Aht={I:this},0);A.acg.C_._Init.
call(this.A$={I:this},0);this.__proto__=C.APT;this.Dg.H(Ay0);this.IX.H(AH_);this.
Oc.H(AIc);this.AP.DE(Bbz);this.AP.DO(BbA);this.AP.L(A.jb.Bc);this.Aht.H(Btf);this.
Aht.L(A.jb.CW);this.A$.DE(Btg);this.A$.DO(Bth);this.A$.L(A.jb.Bc);this.J(this.Dg
,0);this.J(this.IX,0);this.J(this.Oc,0);this.J(this.AP,0);this.J(this.Aht,0);this.
J(this.A$,0);this.Dg.Ax(A.aaL(A.ach.AEb));this.IX.Ax(A.aaL(A.ach.AeW));this.Oc.Ax(
A.aaL(A.ach.Awb));this.Aht.Ax(A.aaL(A.ach.AQ3));},_Done:function(){this.__proto__=
C.BT;this.Dg._Done();this.IX._Done();this.Oc._Done();this.AP._Done();this.Aht._Done(
);this.A$._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.call(this
);this.Dg._ReInit();this.IX._ReInit();this.Oc._ReInit();this.AP._ReInit();this.Aht.
_ReInit();this.A$._ReInit();},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((
B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IX)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Oc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Aht)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::HeaderFilterCalfLosses"};C.Df={
Eu:null,DT:null,AG7:0,AOq:0,Init:function(aArg){A.zV([this,this.AL0],A._GetAutoObject(
A.Device.Device).Am,0);A.pe([this,this.AL0],this);},AL0:function(G){var Ad=this.
AG7;if(Ad<0){this.DT.E9();this.DT.EF(this.AOq);return;}this.DT.EF(A._GetAutoObject(
A.Device.Device).Am.Anm(Ad,14));this.DT.AFF(A._GetAutoObject(A.Device.Device).Am.
Jf(Ad,13));this.DT.Afl(A._GetAutoObject(A.Device.Device).Am.H9(Ad,8));this.DT.UN(
A._GetAutoObject(A.Device.Device).Am.H9(Ad,11));this.DT.Afo(A._GetAutoObject(A.Device.
Device).Am.H9(Ad,12));this.DT.Afq(A._GetAutoObject(A.Device.Device).Am.CH(Ad,5));
},A$B:function(E){if(this.AG7===E)return;this.AG7=E;A.pe([this,this.AL0],this);}
,A_3:function(E){if(this.AOq===E)return;this.AOq=E;A.pe([this,this.AL0],this);},
A_c:function(){return this.AG7;},_Init:function(aArg){C.EE._Init.call(this,aArg);
C.CG._Init.call(this.Eu={I:this},0);C.DT._Init.call(this.DT={I:this},0);this.__proto__=
C.Df;this.Eu.H(Bti);this.Eu.R(A.aaR(A.acf.GS));this.Eu.A6(0x11);this.Eu.L(A.jb.Text
);this.DT.H(A05);this.J(this.Eu,0);this.J(this.DT,0);this.Eu.S(A.aaL(A.fl.Ag));this.
Eu.AZ(A.aaL(A.fl.Ak));this.Eu.Co(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(
){this.__proto__=C.EE;this.Eu._Done();this.DT._Done();C.EE._Done.call(this);},_ReInit:
function(){C.EE._ReInit.call(this);this.Eu._ReInit();this.DT._ReInit();this.Eu.R(
A.aaR(A.acf.GS));this.Eu.S(A.aaL(A.fl.Ag));this.Eu.AZ(A.aaL(A.fl.Ak));this.Eu.Co(
A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.EE._Mark.call(this,D);if((B=this.Eu).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineAnimalId"};C.Kz={Aha:null,Text:null,AfG:null,Dh:function(E
){C.BT.Dh.call(this,E);this.Aha.L(E);this.Text.L(E);this.AfG.L(E);},_Init:function(
aArg){C.BT._Init.call(this,aArg);A.acg.Ap._Init.call(this.Aha={I:this},0);C.CG._Init.
call(this.Text={I:this},0);A.acg.Ap._Init.call(this.AfG={I:this},0);this.__proto__=
C.Kz;this.Aha.H(Btj);this.Aha.L(A.jb.Text);this.Text.H(Btk);this.Text.Aq(false);
this.Text.R(A.jV);this.Text.L(A.jb.Text);this.AfG.H(Btl);this.AfG.L(A.jb.Text);this.
J(this.Aha,0);this.J(this.Text,0);this.J(this.AfG,0);this.Aha.Ax(A.aaL(A.ach.APV
));this.Text.S(A.aaL(A.fl.Ky));this.Text.AZ(A.aaL(A.fl.HN));},_Done:function(){this.
__proto__=C.BT;this.Aha._Done();this.Text._Done();this.AfG._Done();C.BT._Done.call(
this);},_ReInit:function(){C.BT._ReInit.call(this);this.Aha._ReInit();this.Text.
_ReInit();this.AfG._ReInit();this.Text.S(A.aaL(A.fl.Ky));this.Text.AZ(A.aaL(A.fl.
HN));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.Aha)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfG
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderDevice"};C.APM={
_Init:function(aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APM;this.Text.R(
A.aaR(A.acf.Device));},_ReInit:function(){C.Kz._ReInit.call(this);this.Text.R(A.
aaR(A.acf.Device));},_className:"Application::HeaderDeviceMenu"};C.APO={_Init:function(
aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APO;this.Iz(this.AfG,-2);this.
AfG.Ax(A.aaL(A.ach.Ahr));},_className:"Application::HeaderDeviceTemperature"};C.
YG={Aj:function(Ae){C.Ane.Aj.call(this,Ae);this.T(A.aaR(A.acf.Brl)+A.aaR(A.acf.Colon
));},Ci:function(Ad){var B;if(!this.AY)return;this.Al6=0;this.Aui=0;this.X1=0;if(
!!this.AY){var O;for(O=0;O<this.AY.B8();O++){this.Al6+=this.AY.CH(O,1);this.Aui+=
this.AY.CH(O,2);}if(this.Al6>0)this.X1=(this.Aui/this.Al6)*100;this.An();}},_Init:
function(aArg){C.Ane._Init.call(this,aArg);this.__proto__=C.YG;this.AP.Y(false);
this.A$.Y(false);this.Ec.Y(false);this.V.S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.
HN));},_ReInit:function(){C.Ane._ReInit.call(this);this.V.S(A.aaL(A.fl.Ky));this.
V.AZ(A.aaL(A.fl.HN));},_className:"Application::EvaluationLossesSumItem"};C.A7C={
Ai:null,A4:0,_Init:function(aArg){this.__proto__=C.A7C;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::FloatRecord"
};C.A7D={La:null,Na:null,A0:0,Yz:function(){this.La=null;this.Na=null;this.A0=0;
},OM:function(A8){var Hj;Hj=A._NewObject(C.A7C,0);Hj.A4=A8;if(!this.La){this.La=
Hj;this.Na=Hj;this.A0=1;}else{this.Na.Ai=Hj;this.Na=Hj;this.A0=this.A0+1;}},Ano:
function(){var B;var R7=0;var OA=this.La;while(!!OA){R7+=OA.A4;OA=OA.Ai;}return R7;
},Aj$:function(){if(!this.A0)return 0;return this.Ano()/this.A0;},ArA:function(){
var B;if(!this.A0)return 0;var A2s=this.Aj$();var AdA=0;var OA=this.La;while(!!OA
){AdA+=Math.pow(OA.A4-A2s,2);OA=OA.Ai;}AdA/=this.A0;AdA=Math.sqrt(AdA);return AdA;
},_Init:function(aArg){this.__proto__=C.A7D;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.La)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Na)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::FloatRecordList"};C.AgW={Background:null,V:null,K6:0,UR:5,Hn:false
,Aj:function(Ae){C.Hk.Aj.call(this,Ae);if(this.Hn)this.Background.L(A.jb.Bm);else
this.Background.L(A.jb.CM);},T:function(E){C.Hk.T.call(this,E);this.V.R(E);},Bh:
function(E){if(this.Hn===E)return;this.Hn=E;this.An();},KG:function(E){if(this.UR===
E)return;this.UR=E;this.V.H([].concat(E,this.V.M.slice(1,4)));},_Init:function(aArg
){C.Hk._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.CG.
_Init.call(this.V={I:this},0);this.__proto__=C.AgW;this.H(BC);this.Background.A1(
0x3F);this.Background.H(BC);this.V.A1(0x3F);this.V.H(AI8);this.V.A6(0x11);this.V.
L(A.jb.Text);this.K6=A.jb.Text;this.J(this.Background,0);this.J(this.V,0);this.V.
S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.HN));this.V.Co(A.aaL(A.fl.Bi));},_Done:function(
){this.__proto__=C.Hk;this.Background._Done();this.V._Done();C.Hk._Done.call(this
);},_ReInit:function(){C.Hk._ReInit.call(this);this.Background._ReInit();this.V.
_ReInit();this.V.S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.HN));this.V.Co(A.aaL(A.fl.
Bi));},_Mark:function(D){var B;C.Hk._Mark.call(this,D);if((B=this.Background)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalHeadingItem"};C.AOI={WX:function(G){this.AgU();this.Jb(A.aaR(
A.acf.AWc),[this,this.AUA],5);this.Jb(A.aaR(A.acf.AWa),[this,this.AUz],7);this.Jb(
A.aaR(A.acf.Calving),[this,this.Bnd],11);this.Jb(A.aaR(A.acf.Aoq),[this,this.Axu
],2);this.Jb(A.aaR(A.acf.Aec),[this,this.AFu],1);this.Jb(A.aaR(A.acf.Avc),[this,
this.AFo],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.Ar5
)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).Dr(6);},DG:function(G){}
,AbR:function(){return C.ANO;},AbS:function(){return C.AQg;},Rq:function(G){A._GetAutoObject(
A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).ADy());},HU:function(G){
var F;C.GM.HU.call(this,G);if(this.AkE()===false){this.N.Cu(A._GetAutoObject(A.Device.
Converter).AjO((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.AaE];this.N.E8(
A.jV);}this.N.O8(false);this.N.O9(false);},AgG:function(){A._GetAutoObject(C.A7).
Cc(62);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AOI;var
B;this.Du(C.APP);this.Dm(A.aaR(A.acf.ASU));this.Axp([B=A._GetAutoObject(A.Device.
Device),B.A9H,B.Bcg]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(
A.acf.ASU));},_className:"Application::DryCowListScreen"};C.AOH={_Init:function(
aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.AOH;this.JZ.Aq(false);this.JZ.
Af(false);this.JZ.Y(false);this.Is.Aq(false);this.Is.Af(false);this.Is.Y(false);
},_className:"Application::DryCowListFilterScreen"};C.APP={DY:function(G){C.KA.DY.
call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aeh(9));},_Init:function(
aArg){C.KA._Init.call(this,aArg);this.__proto__=C.APP;},_className:"Application::HeaderDryCowListFilter"
};C.AbO={Filter:null,Mc:null,AHz:A.jV,Eg:0,AGG:1,Operator:1,Bl:function(aSize){C.
AcM.Bl.call(this,aSize);this.V.H([15,0,this.AX.M[0]-15,aSize[1]]);},Aj:function(
Ae){C.AcM.Aj.call(this,Ae);this.Mc.L(this.V.AR);},Bk:function(E){if(A.aaZ(this.Filter
,E))return;if(!!this.Filter)A.z$([this,this.Ms],this.Filter,0);this.Filter=E;if(
!!E)A.zX([this,this.Ms],E,0);A.pe([this,this.Ms],this);},Ms:function(G){var F;if(
!!this.Filter&&!!(F=this.Filter,F[1].call(F[0])))this.TO((F=this.Filter,F[1].call(
F[0])).DN(this.Eg,this.Operator));else this.TO(null);},MQ:function(E){if(this.Eg===
E)return;this.Eg=E;A.pe([this,this.Ms],this);},TO:function(AI){if(!!AI){var A26;
if(this.AGG!==1)A26=this.AGG;else A26=AI.Operator;this.T((this.AHz+CK)+A._GetAutoObject(
A.Device.Converter).A7y(A26));this.ZQ(false);}else{this.T(this.AHz);this.ZQ(true
);}},Oi:function(E){if(this.Operator===E)return;this.Operator=E;A.pe([this,this.
Ms],this);},AGr:function(E){if(this.AHz===E)return;this.AHz=E;A.pe([this,this.Ms
],this);},A$p:function(E){if(this.AGG===E)return;this.AGG=E;A.pe([this,this.Ms],
this);},_Init:function(aArg){C.AcM._Init.call(this,aArg);C.Mc._Init.call(this.Mc={
I:this},0);this.__proto__=C.AbO;this.H(AtE);this.AX.H(Btm);this.Mc.H(A06);this.Iz(
this.V,-1);this.J(this.Mc,0);},_Done:function(){this.__proto__=C.AcM;this.Mc._Done(
);C.AcM._Done.call(this);},_ReInit:function(){C.AcM._ReInit.call(this);this.Mc._ReInit(
);},_Mark:function(D){var B;C.AcM._Mark.call(this,D);if((B=this.Filter)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Mc)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::FilterItemNumeric"};C.Aj6={Mc:null,Aj:function(Ae){C.PK.
Aj.call(this,Ae);this.Mc.L(this.V.AR);},TO:function(AI){if(!!AI){this.Ib.Cx(1);this.
ZQ(true);this.Mc.A$f(false);}else{this.Ib.Cx(0);this.ZQ(false);this.Mc.A$f(true);
}},_Init:function(aArg){C.PK._Init.call(this,aArg);C.Mc._Init.call(this.Mc={I:this
},0);this.__proto__=C.Aj6;this.Jn=20;this.Mc.H(A06);this.J(this.Mc,0);},_Done:function(
){this.__proto__=C.PK;this.Mc._Done();C.PK._Done.call(this);},_ReInit:function(){
C.PK._ReInit.call(this);this.Mc._ReInit();},_Mark:function(D){var B;C.PK._Mark.call(
this,D);if((B=this.Mc)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ExistsFilterItem"
};C.ACz={Q:null,CS:function(){this.T(A._GetAutoObject(A.Device.Helper).Ann(this.
TableId,this.Eg));},TO:function(AI){var F;if(!!this.Q&&(F=this.Q,F[1].call(F[0])
))this.Ib.Cx(1);else this.Ib.Cx(0);},Hh:function(G){A.pe([this,this.Ms],this);},
Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hh],this.Q,
0);this.Q=E;if(!!E)A.zX([this,this.Hh],E,0);if(!!E)A.pe([this,this.Hh],this);},_Init:
function(aArg){C.PK._Init.call(this,aArg);this.__proto__=C.ACz;},_ReInit:function(
){C.PK._ReInit.call(this);this.CS();},_Mark:function(D){var B;C.PK._Mark.call(this
,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::BoolOutletFilterItem"
};C.AQg={Za:null,Jj:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text.
_Init.call(this.Za={I:this},0);A.acg.Text._Init.call(this.Jj={I:this},0);this.__proto__=
C.AQg;this.A_3(1);this.Za.H(Btn);this.Za.LC(true);this.Za.R(A.aaR(A.acf.AEH));this.
Za.L(A.jb.Text);this.Jj.H(Ts);this.Jj.R(((A.aaR(A.acf.R_)+BbB)+A.aaR(A.acf.Bbk))+
Ps);this.Jj.L(A.jb.Text);this.J(this.Za,0);this.J(this.Jj,0);this.Za.S(A.aaL(A.fl.
Ak));this.Jj.S(A.aaL(A.fl.Bi));},_Done:function(){this.__proto__=C.Df;this.Za._Done(
);this.Jj._Done();C.Df._Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this
);this.Za._ReInit();this.Jj._ReInit();this.Za.R(A.aaR(A.acf.AEH));this.Jj.R(((A.
aaR(A.acf.R_)+BbB)+A.aaR(A.acf.Bbk))+Ps);this.Za.S(A.aaL(A.fl.Ak));this.Jj.S(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.Za)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Jj)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdDryCow"};C.ANO={MB:null,K4:null,Aeb:null,AP:null,A$:null
,XH:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.
H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0)
);this.MB.H(this.V.M);this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.K4.
H([this.V.M[2],0,((aSize[0]*58)/100)|0,aSize[1]]);this.A$.H([this.K4.M[2]-1,0,this.
K4.M[2]+1,aSize[1]]);this.Aeb.H([this.K4.M[2],0,aSize[0],aSize[1]]);},Aj:function(
Ae){C.Ba.Aj.call(this,Ae);this.K4.L(this.V.AR);this.Aeb.L(this.V.AR);if(!!this.XH&&(
this.XH!==5)){this.MB.L(A._GetAutoObject(A.acj.Assessment).QK(this.XH));this.V.L(
A._GetAutoObject(A.acj.Assessment).XQ(this.XH));}else this.MB.L(this.Background.
AR);},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Mw=this.AY.
CH(Ad,1);var A3E=this.AY.CH(Ad,29);var Px=this.AY.Hx(Ad,4);var L6=this.AY.Jf(Ad,
13);var Al9=this.AY.Jf(Ad,17);var Amg=this.AY.H9(Ad,11);this.XH=A._GetAutoObject(
A.Device.Helper).AMZ(L6,Amg,Al9);this.T(Mw.toFixed());this.K4.R(A3E.toFixed());this.
Aeb.R(A._GetAutoObject(A.acj.K0).ADu(Px,A._GetAutoObject(A.Device.Helper).Dq(),Bto
));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.MB={I:this},0);A.acg.Text._Init.call(this.K4={I:this},0);A.acg.Text._Init.call(
this.Aeb={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(
this.A$={I:this},0);this.__proto__=C.ANO;this.MB.H(AtK);this.AP.L(A.jb.Bc);this.
A$.L(A.jb.Bc);this.J(this.MB,-1);this.J(this.K4,0);this.J(this.Aeb,0);this.J(this.
AP,0);this.J(this.A$,0);this.K4.S(A.aaL(A.fl.Ag));this.Aeb.S(A.aaL(A.fl.Ag));this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.MB._Done();this.K4._Done(
);this.Aeb._Done();this.AP._Done();this.A$._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.MB._ReInit();this.K4._ReInit();this.Aeb.
_ReInit();this.AP._ReInit();this.A$._ReInit();this.K4.S(A.aaL(A.fl.Ag));this.Aeb.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.MB
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aeb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListDryCowItem"
};C.Se={AKw:0,Be1:false,Aj:function(Ae){C.FC.Aj.call(this,Ae);if(this.Be1){this.
T(A.aaR(A.acf.AOF));this.KI(A.jV);}else{this.T(A.aaR(A.acf.Bla));if(this.AKw>0)this.
KI(this.AKw.toFixed());else this.KI(Xz);}},Ci:function(G){C.FC.Ci.call(this,G);this.
Be1=A._GetAutoObject(A.Device.Helper).W.IsDry;var Al4=A._GetAutoObject(A.Device.
Helper).W.DateOfLastCalving;if(Al4>0)this.AKw=A._GetAutoObject(A.Device.Helper).
Mo(Al4,A._GetAutoObject(A.Device.Helper).Dq());else this.AKw=0;this.An();},_Init:
function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Se;},_className:"Application::AnimalInfoItemLactationPhase"
};C.AM4={AL_:A.jV,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.R_));
this.KI(this.AL_);},Ci:function(G){C.FC.Ci.call(this,G);var Px=A._GetAutoObject(
A.Device.Helper).W.DateOfBirth;this.AL_=A._GetAutoObject(A.acj.K0).ADu(Px,A._GetAutoObject(
A.Device.Helper).Dq(),((((Btp+A.aaR(A.acf.Bih))+Btq)+A.aaR(A.acf.Big))+Btr)+A.aaR(
A.acf.AMC));this.An();},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=
C.AM4;this.AL_=A.aaR(A.acf.Unknown);},_ReInit:function(){C.FC._ReInit.call(this);
this.AL_=A.aaR(A.acf.Unknown);},_className:"Application::AnimalInfoItemAgeAdults"
};C.AOA={UB:null,WJ:null,WN:null,WO:null,SW:null,Init:function(aArg){this.Bb(this.
UB);A.pe([this,this.M3],this);},AdP:function(G){A._GetAutoObject(A.Device.Device
).Dr(1);},_Init:function(aArg){C.En._Init.call(this,aArg);C.Nx._Init.call(this.UB={
I:this},0);C.Nx._Init.call(this.WJ={I:this},0);C.Nx._Init.call(this.WN={I:this},
0);C.Acf._Init.call(this.WO={I:this},0);C.Uy._Init.call(this.SW={I:this},0);this.
__proto__=C.AOA;var B;this.Du(C.APM);this.UB.H(HC);this.UB.Af(true);this.UB.T(A.
aaR(A.acf.AC6));this.UB.Bh(false);this.UB.Nz(83);this.WJ.H(Pr);this.WJ.Af(true);
this.WJ.T(A.aaR(A.acf.Info));this.WJ.Bh(true);this.WJ.Nz(82);this.WN.H(AaB);this.
WN.Af(true);this.WN.T(A.aaR(A.acf.AG_));this.WN.Bh(false);this.WN.Nz(64);this.WO.
H(AlI);this.WO.Af(true);this.WO.T(A.aaR(A.acf.TempMeasurement));this.WO.Bh(true);
this.WO.Nz(60);this.SW.H(AoZ);this.SW.Af(true);this.SW.T(A.aaR(A.acf.ADp));this.
SW.Bh(false);this.J(this.UB,-1);this.J(this.WJ,-1);this.J(this.WN,-1);this.J(this.
WO,-1);this.J(this.SW,-1);this.N.Cf=[this,this.AdP];this.N.Cu(A.aaL(A.ach.AEg));
this.UB.AQ=[B=this.UB,B.ND];this.WJ.AQ=[B=this.WJ,B.ND];this.WN.AQ=[B=this.WN,B.
ND];this.WO.AQ=[B=this.WO,B.ND];this.SW.AQ=null;this.SW.Acn([B=this.SW,B.AlM]);this.
SW.FU([this,this.D2,this.Gv]);this.SW.ATP([B=A._GetAutoObject(A.Device.Device),B.
Asd,B.AtU]);this.Init(aArg);},_Done:function(){this.__proto__=C.En;this.UB._Done(
);this.WJ._Done();this.WN._Done();this.WO._Done();this.SW._Done();C.En._Done.call(
this);},_ReInit:function(){C.En._ReInit.call(this);this.UB._ReInit();this.WJ._ReInit(
);this.WN._ReInit();this.WO._ReInit();this.SW._ReInit();this.UB.T(A.aaR(A.acf.AC6
));this.WJ.T(A.aaR(A.acf.Info));this.WN.T(A.aaR(A.acf.AG_));this.WO.T(A.aaR(A.acf.
TempMeasurement));this.SW.T(A.aaR(A.acf.ADp));},_Mark:function(D){var B;C.En._Mark.
call(this,D);if((B=this.UB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WJ)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.WN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WO
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SW)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::DeviceMainScreen"};C.AOB={Uz:null,Acd:null,WK:null,Init:function(aArg
){this.Bb(this.Uz);},BAA:function(G){var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!!At&&(At.PopupState===7))A._GetAutoObject(A.Device.Device).UpdateFirmware(
);},BlP:function(G){if(A._GetAutoObject(A.Device.Device).Abr<=20)A._GetAutoObject(
A.Device.Device).AV(76,true,Bts,0,null);else A._GetAutoObject(A.Device.Device).AV(
39,true,A.jV,0,[this,this.BAA]);},_Init:function(aArg){C.En._Init.call(this,aArg
);C.Nx._Init.call(this.Uz={I:this},0);C.Cn._Init.call(this.Acd={I:this},0);C.Acf.
_Init.call(this.WK={I:this},0);this.__proto__=C.AOB;var B;this.Du(C.APN);this.Uz.
H(HC);this.Uz.Af(true);this.Uz.T(A.aaR(A.acf.A6I));this.Uz.Bh(false);this.Uz.Nz(
65);this.Acd.H(Pr);this.Acd.Af(true);this.Acd.T(A.aaR(A.acf.A7A));this.Acd.Bh(true
);this.WK.H(AaB);this.WK.Af(true);this.WK.T(A.aaR(A.acf.RangeTest));this.WK.Bh(false
);this.WK.Nz(15);this.J(this.Uz,-1);this.J(this.Acd,-1);this.J(this.WK,-1);this.
Uz.AQ=[B=this.Uz,B.ND];this.Acd.AQ=[this,this.BlP];this.WK.AQ=[B=this.WK,B.ND];this.
Init(aArg);},_Done:function(){this.__proto__=C.En;this.Uz._Done();this.Acd._Done(
);this.WK._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this
);this.Uz._ReInit();this.Acd._ReInit();this.WK._ReInit();this.Uz.T(A.aaR(A.acf.A6I
));this.Acd.T(A.aaR(A.acf.A7A));this.WK.T(A.aaR(A.acf.RangeTest));},_Mark:function(
D){var B;C.En._Mark.call(this,D);if((B=this.Uz)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Acd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WK)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceServiceScreen"};C.APN={_Init:function(aArg){
C.Kz._Init.call(this,aArg);this.__proto__=C.APN;this.Text.R(A.aaR(A.acf.AG_));},
_ReInit:function(){C.Kz._ReInit.call(this);this.Text.R(A.aaR(A.acf.AG_));},_className:
"Application::HeaderDeviceServiceMenu"};C.Nx={Nr:null,Aj:function(Ae){C.Acf.Aj.call(
this,Ae);this.Nr.L(this.V.AR);},_Init:function(aArg){C.Acf._Init.call(this,aArg);
A.acg.Ap._Init.call(this.Nr={I:this},0);this.__proto__=C.Nx;this.Nr.A1(0x38);this.
Nr.H(Btt);this.J(this.Nr,0);this.V.Co(A.aaL(A.fl.Bi));this.Nr.Ax(A.aaL(A.ach.AjQ
));},_Done:function(){this.__proto__=C.Acf;this.Nr._Done();C.Acf._Done.call(this
);},_ReInit:function(){C.Acf._ReInit.call(this);this.Nr._ReInit();this.V.Co(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.Acf._Mark.call(this,D);if((B=this.Nr)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemSubMenu"};C.AOw={Ahz:
null,AhF:null,AhH:null,AhD:null,Aku:null,AhC:null,AhB:null,AhA:null,Aks:null,Ahy:
null,Akt:null,AhG:null,Akv:null,AhE:null,Akw:null,Init:function(aArg){this.Bb(this.
Ahz);},_Init:function(aArg){C.En._Init.call(this,aArg);C.Qa._Init.call(this.Ahz={
I:this},0);C.Qa._Init.call(this.AhF={I:this},0);C.Qa._Init.call(this.AhH={I:this
},0);C.Qa._Init.call(this.AhD={I:this},0);C.Qa._Init.call(this.Aku={I:this},0);C.
Qa._Init.call(this.AhC={I:this},0);C.Qa._Init.call(this.AhB={I:this},0);C.Qa._Init.
call(this.AhA={I:this},0);C.Qa._Init.call(this.Aks={I:this},0);C.Qa._Init.call(this.
Ahy={I:this},0);C.Qa._Init.call(this.Akt={I:this},0);C.Qa._Init.call(this.AhG={I:
this},0);C.Qa._Init.call(this.Akv={I:this},0);C.Qa._Init.call(this.AhE={I:this},
0);C.Qa._Init.call(this.Akw={I:this},0);this.__proto__=C.AOw;this.Du(C.API);this.
Ahz.H(Ao9);this.Ahz.Af(true);this.Ahz.S4(1);this.AhF.H(A03);this.AhF.Af(true);this.
AhF.Bh(true);this.AhF.S4(2);this.AhH.H(AtM);this.AhH.Af(true);this.AhH.Bh(false);
this.AhH.S4(3);this.AhD.H(AtN);this.AhD.Af(true);this.AhD.Bh(true);this.AhD.S4(4
);this.Aku.H(AyQ);this.Aku.Af(true);this.Aku.S4(5);this.AhC.H(Btu);this.AhC.Af(true
);this.AhC.Bh(true);this.AhC.S4(6);this.AhB.H(AtO);this.AhB.Af(true);this.AhB.Bh(
false);this.AhB.S4(7);this.AhA.H(AyZ);this.AhA.Af(true);this.AhA.Bh(true);this.AhA.
S4(8);this.Aks.H(A04);this.Aks.Af(true);this.Aks.S4(9);this.Ahy.H(Ao8);this.Ahy.
Af(true);this.Ahy.Bh(true);this.Ahy.S4(10);this.Akt.H(Btv);this.Akt.Af(true);this.
Akt.S4(11);this.AhG.H(Btw);this.AhG.Af(true);this.AhG.Bh(true);this.AhG.S4(12);this.
Akv.H(Btx);this.Akv.Af(true);this.Akv.S4(13);this.AhE.H(Bty);this.AhE.Af(true);this.
AhE.Bh(true);this.AhE.S4(14);this.Akw.H(Btz);this.Akw.Af(true);this.Akw.S4(15);this.
J(this.Ahz,-1);this.J(this.AhF,-1);this.J(this.AhH,-1);this.J(this.AhD,-1);this.
J(this.Aku,-1);this.J(this.AhC,-1);this.J(this.AhB,-1);this.J(this.AhA,-1);this.
J(this.Aks,-1);this.J(this.Ahy,-1);this.J(this.Akt,-1);this.J(this.AhG,-1);this.
J(this.Akv,-1);this.J(this.AhE,-1);this.J(this.Akw,-1);this.Init(aArg);},_Done:function(
){this.__proto__=C.En;this.Ahz._Done();this.AhF._Done();this.AhH._Done();this.AhD.
_Done();this.Aku._Done();this.AhC._Done();this.AhB._Done();this.AhA._Done();this.
Aks._Done();this.Ahy._Done();this.Akt._Done();this.AhG._Done();this.Akv._Done();
this.AhE._Done();this.Akw._Done();C.En._Done.call(this);},_ReInit:function(){C.En.
_ReInit.call(this);this.Ahz._ReInit();this.AhF._ReInit();this.AhH._ReInit();this.
AhD._ReInit();this.Aku._ReInit();this.AhC._ReInit();this.AhB._ReInit();this.AhA.
_ReInit();this.Aks._ReInit();this.Ahy._ReInit();this.Akt._ReInit();this.AhG._ReInit(
);this.Akv._ReInit();this.AhE._ReInit();this.Akw._ReInit();},_Mark:function(D){var
B;C.En._Mark.call(this,D);if((B=this.Ahz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AhF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhH)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AhD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aku)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AhC)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhB)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AhA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Aks)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahy)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Akt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhG)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Akv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhE)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Akw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::DeviceCheckScreen"};C.API={_Init:function(aArg){C.Kz._Init.call(this
,aArg);this.__proto__=C.API;this.Text.R(A.aaR(A.acf.A6_));},_ReInit:function(){C.
Kz._ReInit.call(this);this.Text.R(A.aaR(A.acf.A6_));},_className:"Application::HeaderDeviceCheck"
};C.Qa={DeviceComponentToString:null,Ku:null,AvA:0,Bdx:false,CS:function(){this.
V.R(this.DeviceComponentToString.BU(this.AvA));},Bl:function(aSize){var B;C.Cn.Bl.
call(this,aSize);this.Ku.H(A.abM(this.Ku.M,aSize[0]-((B=this.Ku.M)[2]-B[0])));this.
V.H(A.abN(this.V.M,this.Ku.M[0]));},Aj:function(Ae){C.Cn.Aj.call(this,Ae);this.Ku.
AFy(this.V.AR);if(this.Bdx)this.Ku.Axh(A.jb.E5);else this.Ku.Axh(A.jb.Gn);},S4:function(
E){if(this.AvA===E)return;this.AvA=E;this.T(this.DeviceComponentToString.BU(E));
this.DY(this);},DY:function(G){this.Bdx=A._GetAutoObject(A.Device.Device).AKm(this.
AvA);this.An();},_Init:function(aArg){C.Cn._Init.call(this,aArg);A.Device.DeviceComponentToString.
_Init.call(this.DeviceComponentToString={I:this},0);C.Ku._Init.call(this.Ku={I:this
},0);this.__proto__=C.Qa;this.V.H(BtA);this.V.A6(0x11);this.Ku.H(BtB);this.J(this.
Ku,0);},_Done:function(){this.__proto__=C.Cn;this.DeviceComponentToString._Done(
);this.Ku._Done();C.Cn._Done.call(this);},_ReInit:function(){C.Cn._ReInit.call(this
);this.DeviceComponentToString._ReInit();this.Ku._ReInit();this.CS();},_Mark:function(
D){var B;C.Cn._Mark.call(this,D);if((B=this.DeviceComponentToString)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Ku)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemCheckComponent"
};C.SC={Ay:null,DZ:null,Z:null,Init:function(aArg){A.pe([this,this.ABc],this);},
Bb:function(E){C.AB.Bb.call(this,E);this.AL5(this);this.DL(this);},CD:function(G
){A.pe([this,this.M3],this);},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1))[
3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},ABc:function(
G){var Be=A._GetAutoObject(A.Device.Helper).A7O();A._GetAutoObject(A.Device.Device
).Am.Bk(Be);A.pe([this,this.M3],this);},Ey:function(G){A._GetAutoObject(C.A7).FD(
);},A4E:function(G){A._GetAutoObject(C.A7).Cc(84);},DL:function(G){this.N.C5(A.aaL(
A.ach.E6));this.N.CF=[this,this.Ey];this.N.Cu(A.aaL(A.ach.AEf));if(!A._GetAutoObject(
A.Device.Device).Am.Filter||A._GetAutoObject(A.Device.Helper).ArV(A._GetAutoObject(
A.Device.Device).Am.Filter)){this.N.Cf=null;this.N.IY.C1(100);}else{this.N.Cf=[this
,this.ABc];this.N.IY.C1(255);}this.N.C6(A.aaL(A.ach.AeW));this.N.Ce=[this,this.A4E
];},M3:function(s){this.DL(s);},AL5:function(G){A.ab5("%s",BtC);},BIb:function(s
){this.AL5(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);C.Ay._Init.call(
this.Ay={I:this},0);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(
this.Z={I:this},0);this.__proto__=C.SC;this.N.Aq(false);this.N.Y(true);this.Du(C.
AbT);this.Ay.H(IC);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(LL
);this.Z.J6(9);this.J(this.Ay,0);this.J(this.DZ,0);this.J(this.Z,0);this.Z.Eq=[this
,this.Fo];this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.Ay._Done();
this.DZ._Done();this.Z._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.Ay._ReInit();this.DZ._ReInit();this.Z._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::EvaluationMenuScreen"};C.AOW={Yx:null,Yw:null,Yj:null
,T7:null,DL:function(G){C.SC.DL.call(this,G);if(this.AW===this.T7){this.N.Cu(null
);this.N.Cf=null;this.N.C6(null);this.N.Ce=null;}},AL5:function(G){if(this.AW===
this.T7)this.Du(C.APT);else this.Du(C.AbT);},BAV:function(){switch(A._GetAutoObject(
A.Device.Device).TemperatureUnit){case 0:return A.aaL(A.ach.AQX);case 1:return A.
aaL(A.ach.AQY);default:A.ab5("%s%s",BtD,A._GetAutoObject(A.Device.Device).TemperatureUnit.
toFixed());}return null;},BAW:function(){switch(A._GetAutoObject(A.Device.Device
).MassUnit){case 0:return A.aaL(A.ach.AQZ);case 1:return A.aaL(A.ach.AQ0);default:
A.ab5("%s%s",AJn,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return null;
},Io:function(G){var CA=(C.Fs.isPrototypeOf(G)?G:null);if(!CA)return;if(CA===this.
Yx)A._GetAutoObject(C.A7).Cc(66);else if(CA===this.Yw)A._GetAutoObject(C.A7).Cc(
56);else if(CA===this.Yj)A._GetAutoObject(C.A7).Cc(58);else if(CA===this.T7)A._GetAutoObject(
C.A7).Cc(59);},_Init:function(aArg){C.SC._Init.call(this,aArg);C.Fs._Init.call(this.
Yx={I:this},0);C.Fs._Init.call(this.Yw={I:this},0);C.Fs._Init.call(this.Yj={I:this
},0);C.Fs._Init.call(this.T7={I:this},0);this.__proto__=C.AOW;this.Yx.H(Qt);this.
Yx.Af(true);this.Yx.T(A.aaR(A.acf.AfQ));this.Yw.H(Kc);this.Yw.Af(true);this.Yw.T(
A.aaR(A.acf.Temperature));this.Yj.H(BtE);this.Yj.Af(true);this.Yj.T(A.aaR(A.acf.
Rating));this.T7.H(BtF);this.T7.Af(true);this.T7.T(A.aaR(A.acf.A8U));this.J(this.
Yx,0);this.J(this.Yw,0);this.J(this.Yj,0);this.J(this.T7,0);this.Yx.AQ=[this,this.
Io];this.Yx.DD(this.BAW());this.Yw.AQ=[this,this.Io];this.Yw.DD(this.BAV());this.
Yj.AQ=[this,this.Io];this.Yj.DD(A.aaL(A.ach.AQV));this.T7.AQ=[this,this.Io];this.
T7.DD(A.aaL(A.ach.AQW));},_Done:function(){this.__proto__=C.SC;this.Yx._Done();this.
Yw._Done();this.Yj._Done();this.T7._Done();C.SC._Done.call(this);},_ReInit:function(
){C.SC._ReInit.call(this);this.Yx._ReInit();this.Yw._ReInit();this.Yj._ReInit();
this.T7._ReInit();this.Yx.T(A.aaR(A.acf.AfQ));this.Yw.T(A.aaR(A.acf.Temperature)
);this.Yj.T(A.aaR(A.acf.Rating));this.T7.T(A.aaR(A.acf.A8U));},_Mark:function(D){
var B;C.SC._Mark.call(this,D);if((B=this.Yx)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Yw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yj)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.T7)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationMenuMainScreen"
};C.AOX={V7:null,Yl:null,Yy:null,AL5:function(G){this.Du(C.Av6);},BA2:function(){
switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.ARJ
);case 1:return A.aaL(A.ach.ARK);default:A.ab5("%s%s",AJn,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},Io:function(G){var CA=(C.Fs.isPrototypeOf(
G)?G:null);if(!CA)return;if(CA===this.V7)A._GetAutoObject(C.A7).Cc(68);else if(CA===
this.Yy)A._GetAutoObject(C.A7).Cc(57);else if(CA===this.Yl)A._GetAutoObject(C.A7
).Cc(67);},BA1:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case
0:return A.aaL(A.ach.AQI);case 1:return A.aaL(A.ach.AQJ);default:A.ab5("%s%s",AJn
,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return null;},BA3:function(
){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.ARL
);case 1:return A.aaL(A.ach.ARM);default:A.ab5("%s%s",AJn,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},_Init:function(aArg){C.SC._Init.call(
this,aArg);C.Fs._Init.call(this.V7={I:this},0);C.Fs._Init.call(this.Yl={I:this},
0);C.Fs._Init.call(this.Yy={I:this},0);this.__proto__=C.AOX;this.V7.H(Qt);this.V7.
Af(true);this.V7.T(A.aaR(A.acf.Bbb));this.Yl.H(A07);this.Yl.Af(true);this.Yl.T(A.
aaR(A.acf.A6x));this.Yy.H(Ot);this.Yy.Af(true);this.Yy.T(A.aaR(A.acf.Bbe));this.
J(this.V7,0);this.J(this.Yl,0);this.J(this.Yy,0);this.V7.AQ=[this,this.Io];this.
V7.DD(this.BA2());this.V7.Acr(A.aaL(A.ach.Ob));this.Yl.AQ=[this,this.Io];this.Yl.
DD(this.BA1());this.Yy.AQ=[this,this.Io];this.Yy.DD(this.BA3());},_Done:function(
){this.__proto__=C.SC;this.V7._Done();this.Yl._Done();this.Yy._Done();C.SC._Done.
call(this);},_ReInit:function(){C.SC._ReInit.call(this);this.V7._ReInit();this.Yl.
_ReInit();this.Yy._ReInit();this.V7.T(A.aaR(A.acf.Bbb));this.Yl.T(A.aaR(A.acf.A6x
));this.Yy.T(A.aaR(A.acf.Bbe));},_Mark:function(D){var B;C.SC._Mark.call(this,D);
if((B=this.V7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yl)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Yy)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationMenuWeightsScreen"
};C.AO0={Be4:function(){return(A._GetAutoObject(A.Device.Helper).W.LastBodyWeight>
0)&&(A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing>A._GetAutoObject(
A.Device.Helper).Z_(0));},_Init:function(aArg){C.Arp._Init.call(this,aArg);this.
__proto__=C.AO0;this.Afr(A.aaR(A.acf.A9d));},_ReInit:function(){C.Arp._ReInit.call(
this);this.Afr(A.aaR(A.acf.A9d));},_className:"Application::EvaluationWeightsRecentScreen"
};C.AOT={AiG:null,AbW:null,U8:null,Abl:null,PJ:null,AjM:null,AgY:null,AjN:null,AgZ:
null,Ay:null,Abc:null,Adx:0,Ap8:0,DG:function(G){switch(this.Cs.CR){case 4:{if(this.
Je.Ft())return;var QT=this.Z.Bs[1]+80;this.Z.Gi([this.Z.Bs[0],QT]);this.Z.VU(null
,null);}break;case 5:{if(this.Je.Ft())return;var QT=this.Z.Bs[1]-80;this.Z.Gi([this.
Z.Bs[0],QT]);this.Z.VU(null,null);}break;default:C.FE.DG.call(this,G);}},AqH:function(
Mg,Adh){if(!Mg)return;var FB=A._NewObject(A.Device.Filter,0);var H1=A._NewObject(
A.Device.Int32FilterCriterion,0);H1.Initialize(1,0,Adh,true);FB.CY(H1);var Adt=A.
_NewObject(A.Device.Int32FilterCriterion,0);Adt.Initialize(8,2,0,true);FB.CY(Adt
);Mg.Bk(FB);},AiU:function(G){if(A._GetAutoObject(A.Device.Helper).W.ArW()){this.
AiG.OM(A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight);var AzK=this.BAT(A._GetAutoObject(
A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(A.Device.Device).MassUnit);this.
Abc.Set(AzK,this.Abc.Get(AzK)+1);if(A._GetAutoObject(A.Device.Helper).W.AnimalType===
1){this.Adx++;this.Ap8=A._GetAutoObject(A.Device.Helper).W.VisualId;}}C.FE.AiU.call(
this,G);},AaN:function(G){if(this.Adx>1)A._GetAutoObject(A.Device.Device).AV(56,
true,this.Adx.toFixed(),0,null);if(this.Adx===1)A._GetAutoObject(A.Device.Device
).AV(53,true,this.Ap8.toFixed(),0,null);if(this.AiG.A0>0)this.U8.T(((((((A._GetAutoObject(
A.Device.Converter).AyD(this.AiG.Aj$()|0,1)+Ay6)+A._GetAutoObject(A.Device.Converter
).AyD(this.AiG.ArA()|0,1))+CK)+A._GetAutoObject(A.acj.DV).Agr())+Ay7)+this.AiG.A0.
toFixed())+Ps);else this.U8.T(A.aaR(A.acf.Unknown));var R7=this.Abc.Ano();var O;
for(O=0;O<this.Abc.MX;O++){var Bd=this.BBh(O);if(!!Bd){var CC=this.Abc.Get(O);Bd.
Bno(CC);if(!R7)Bd.A$v(0);else Bd.A$v(Math.round((CC*100)/R7)|0);Bd.Bo5(this.BBg(
O,A._GetAutoObject(A.Device.Device).MassUnit));}}var AdC=false;if(this.AiG.A0>0)
AdC=true;this.Je.Y(!AdC);C.FE.AaN.call(this,G);},AdJ:function(G){this.AiG.Yz();this.
Abc.E9();this.Adx=0;this.Ap8=0;C.FE.AdJ.call(this,G);},BBh:function(aIndex){var Bd=
null;switch(aIndex){case 0:Bd=this.PJ;break;case 1:Bd=this.AjM;break;case 2:Bd=this.
AgY;break;case 3:Bd=this.AjN;break;case 4:Bd=this.AgZ;break;default:throw new Error(
Ay8+aIndex.toFixed());}return Bd;},BBg:function(aIndex,Apk){var B;var TP=A.jV;switch(
Apk){case 0:{switch(aIndex){case 0:TP=BtG;break;case 1:TP=BtH;break;case 2:TP=BtI;
break;case 3:TP=BtJ;break;case 4:TP=BtK;break;default:throw new Error(Ay8+aIndex.
toFixed());}TP=TP+(CK+A.aaR(A.acf.AAE));}break;case 1:{switch(aIndex){case 0:TP=
BtL;break;case 1:TP=BtM;break;case 2:TP=BtN;break;case 3:TP=BtO;break;case 4:TP=
BtP;break;default:throw new Error(Ay8+aIndex.toFixed());}TP=TP+(CK+A.aaR(A.acf.A8A
));}break;default:A.ab5("%s%e",BbC,Apk);}return TP;},BAU:function(AJH,Apk){var Adu=
0;switch(Apk){case 0:switch(AJH){case 0:Adu=35000;break;case 1:Adu=40000;break;case
2:Adu=45000;break;case 3:Adu=50000;break;case 4:Adu=2147483647;break;default:throw new
Error(Ay8+AJH.toFixed());}break;case 1:switch(AJH){case 0:Adu=36287;break;case 1:
Adu=40823;break;case 2:Adu=45359;break;case 3:Adu=49895;break;case 4:Adu=2147483647;
break;default:throw new Error(Ay8+AJH.toFixed());}break;default:A.ab5("%s%e",BbC
,Apk);}return Adu;},BAT:function(A8,Apk){var AzK=0;var O;for(O=0;O<this.Abc.MX;O++
)if(A8<this.BAU(O,Apk)){AzK=O;break;}return AzK;},Fo:function(G){var B;this.Ay.MP((
B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[
1]);},_Init:function(aArg){C.FE._Init.call(this,aArg);C.AgW._Init.call(this.AbW={
I:this},0);C.IQ._Init.call(this.U8={I:this},0);C.Abl._Init.call(this.Abl={I:this
},0);C.PJ._Init.call(this.PJ={I:this},0);C.PJ._Init.call(this.AjM={I:this},0);C.
PJ._Init.call(this.AgY={I:this},0);C.PJ._Init.call(this.AjN={I:this},0);C.PJ._Init.
call(this.AgZ={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);A.Device.Int32ArrayWrapper.
_Init.call(this.Abc={I:this},0);this.__proto__=C.AOT;this.Du(C.Av6);this.AkW(A.aaR(
A.acf.A7p));this.Afr(A.aaR(A.acf.A88));this.AbW.H(Ao9);this.AbW.Af(true);this.AbW.
T(A.aaR(A.acf.A6m));this.AbW.Bh(false);this.AbW.KG(5);this.U8.H(A03);this.U8.Af(
true);this.U8.T(A.jV);this.U8.Bh(true);this.U8.KG(5);this.Abl.H(AtM);this.Abl.Af(
true);this.PJ.H(AtN);this.PJ.Af(true);this.PJ.Bh(true);this.AjM.H(AtO);this.AjM.
Af(true);this.AgY.H(AyZ);this.AgY.Af(true);this.AgY.Bh(true);this.AjN.H(A04);this.
AjN.Af(true);this.AgZ.H(Ao8);this.AgZ.Af(true);this.AgZ.Bh(true);this.Ay.H(IC);this.
Abc.ZR(5);this.J(this.AbW,-1);this.J(this.U8,-1);this.J(this.Abl,-1);this.J(this.
PJ,-1);this.J(this.AjM,-1);this.J(this.AgY,-1);this.J(this.AjN,-1);this.J(this.AgZ
,-1);this.J(this.Ay,-1);this.Z.Eq=[this,this.Fo];this.AiG=A._NewObject(C.Awn,0);
this.U8.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.FE;this.AbW._Done(
);this.U8._Done();this.Abl._Done();this.PJ._Done();this.AjM._Done();this.AgY._Done(
);this.AjN._Done();this.AgZ._Done();this.Ay._Done();this.Abc._Done();C.FE._Done.
call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.AbW._ReInit();this.
U8._ReInit();this.Abl._ReInit();this.PJ._ReInit();this.AjM._ReInit();this.AgY._ReInit(
);this.AjN._ReInit();this.AgZ._ReInit();this.Ay._ReInit();this.Abc._ReInit();this.
AkW(A.aaR(A.acf.A7p));this.Afr(A.aaR(A.acf.A88));this.AbW.T(A.aaR(A.acf.A6m));this.
U8.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((B=this.
AiG)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AbW)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.U8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abl)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.PJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AjM)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AgY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AjN
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AgZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abc)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::EvaluationBirthWeightsScreen"};C.Abl={Ig:null,Gx:null
,Bl:function(aSize){C.IQ.Bl.call(this,aSize);this.Ig.H([((aSize[0]*57)/100)|0,0,((
aSize[0]*80)/100)|0,aSize[1]]);this.Gx.H([this.Ig.M[2],0,aSize[0],aSize[1]]);},Aj:
function(Ae){C.IQ.Aj.call(this,Ae);this.Ig.L(this.V.AR);this.Gx.L(this.V.AR);},_Init:
function(aArg){C.IQ._Init.call(this,aArg);A.acg.Text._Init.call(this.Ig={I:this}
,0);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.Abl;this.T(A.aaR(
A.acf.AHN));this.Ig.H(BtQ);this.Ig.LC(true);this.Ig.R(A.aaR(A.acf.Ard));this.Ig.
L(A.jb.Text);this.Gx.H(BbD);this.Gx.R(Af5);this.Gx.L(A.jb.Text);this.J(this.Ig,0
);this.J(this.Gx,0);this.V.S(A.aaL(A.fl.HN));this.Ig.S(A.aaL(A.fl.HN));this.Gx.S(
A.aaL(A.fl.Ky));},_Done:function(){this.__proto__=C.IQ;this.Ig._Done();this.Gx._Done(
);C.IQ._Done.call(this);},_ReInit:function(){C.IQ._ReInit.call(this);this.Ig._ReInit(
);this.Gx._ReInit();this.T(A.aaR(A.acf.AHN));this.Ig.R(A.aaR(A.acf.Ard));this.V.
S(A.aaL(A.fl.HN));this.Ig.S(A.aaL(A.fl.HN));this.Gx.S(A.aaL(A.fl.Ky));},_Mark:function(
D){var B;C.IQ._Mark.call(this,D);if((B=this.Ig)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Gx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoItemWeightClassHeading"
};C.PJ={AP:null,A$:null,Ql:null,Ig:null,Gx:null,Bbd:A.jV,Ard:0,A$3:0,Bl:function(
aSize){C.IQ.Bl.call(this,aSize);this.Ql.H([0,0,((aSize[0]*57)/100)|0,aSize[1]]);
this.AP.H([this.Ql.M[2]-1,0,this.Ql.M[2]+1,aSize[1]]);this.Ig.H([this.Ql.M[2],0,((
aSize[0]*75)/100)|0,aSize[1]]);this.A$.H([this.Ig.M[2]-1,0,this.Ig.M[2]+1,aSize[
1]]);this.Gx.H([this.Ig.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.IQ.Aj.call(
this,Ae);this.Ql.L(this.V.AR);this.Ig.L(this.V.AR);this.Gx.L(this.V.AR);},Bo5:function(
E){if(this.Bbd===E)return;this.Bbd=E;this.Ql.R(E);},Bno:function(E){if(this.Ard===
E)return;this.Ard=E;this.Ig.R(E.toFixed());},A$v:function(E){if(this.A$3===E)return;
this.A$3=E;this.Gx.R(E.toFixed()+AlA);},_Init:function(aArg){C.IQ._Init.call(this
,aArg);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this
},0);A.acg.Text._Init.call(this.Ql={I:this},0);A.acg.Text._Init.call(this.Ig={I:
this},0);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.PJ;this.AP.L(
A.jb.Bc);this.A$.L(A.jb.Bc);this.Ql.H(BtR);this.Ql.R(A.aaR(A.acf.AHN));this.Ql.L(
A.jb.Text);this.Ig.R(Vj);this.Ig.L(A.jb.Text);this.Gx.R(BtS);this.Gx.L(A.jb.Text
);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ql,0);this.J(this.Ig,0);this.J(
this.Gx,0);this.Ql.S(A.aaL(A.fl.Ag));this.Ig.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.
fl.Ag));},_Done:function(){this.__proto__=C.IQ;this.AP._Done();this.A$._Done();this.
Ql._Done();this.Ig._Done();this.Gx._Done();C.IQ._Done.call(this);},_ReInit:function(
){C.IQ._ReInit.call(this);this.AP._ReInit();this.A$._ReInit();this.Ql._ReInit();
this.Ig._ReInit();this.Gx._ReInit();this.Ql.R(A.aaR(A.acf.AHN));this.Ql.S(A.aaL(
A.fl.Ag));this.Ig.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.IQ._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ql)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ig)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gx)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalInfoItemWeightClassRow"};C.ANe={ALw:
function(){var Be=A._GetAutoObject(A.Device.Helper).MK();A._GetAutoObject(A.Device.
Device).Am.Bk(Be);},_Init:function(aArg){C.AmY._Init.call(this,aArg);this.__proto__=
C.ANe;},_className:"Application::AnimalSearchUnfilteredOverlay"};C.ASn={Sl:null,
Sr:null,Sk:null,So:null,PM:null,Sn:null,AL2:function(G){A.pe([this,this.BD$],this
);A.pe([this,this.BDZ],this);A.pe([this,this.BDV],this);A.pe([this,this.A5A],this
);A.pe([this,this.BD2],this);A.pe([this,this.BD0],this);},Io:function(G){var CA=(
C.Rd.isPrototypeOf(G)?G:null);if(!CA)return;if(CA===this.Sr)A._GetAutoObject(C.A7
).Cc(20);else if(CA===this.PM)A._GetAutoObject(C.A7).Cc(14);else if(CA===this.Sl
)A._GetAutoObject(C.A7).Cc(12);else if(CA===this.So)A._GetAutoObject(C.A7).Cc(43
);else if(CA===this.Sk)A._GetAutoObject(C.A7).Cc(51);else if(CA===this.Sn)A._GetAutoObject(
C.A7).Cc(61);},BDZ:function(G){var Be=A._GetAutoObject(A.Device.Helper).MK();var
AzR=A._NewObject(A.Device.BoolFilterCriterion,0);AzR.Initialize(9,0,true,true);Be.
CY(AzR);A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.PM.ZP(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},BD$:function(G){var Be=A._GetAutoObject(A.
Device.Helper).MK();var AB7=A._NewObject(A.Device.BoolFilterCriterion,0);AB7.Initialize(
12,0,true,true);Be.CY(AB7);A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sr.ZP(
A._GetAutoObject(A.Device.Device).Am.B8().toFixed());},BDV:function(G){var Be=A.
_GetAutoObject(A.Device.Helper).MK();var Azx=A._NewObject(A.Device.BoolFilterCriterion
,0);Azx.Initialize(8,0,true,true);Be.CY(Azx);A._GetAutoObject(A.Device.Device).Am.
Bk(Be);this.Sl.ZP(A._GetAutoObject(A.Device.Device).Am.B8().toFixed());},A5A:function(
G){var Be=A._GetAutoObject(A.Device.Helper).A7I(A._GetAutoObject(A.Device.Device
).ACb);A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sk.ZP(A._GetAutoObject(A.
Device.Device).Am.B8().toFixed());},BD2:function(G){var Be=A._GetAutoObject(A.Device.
Helper).A7R();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.So.ZP(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},BD0:function(G){var Be=A._GetAutoObject(A.
Device.Helper).ADy();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sn.ZP(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},_Init:function(aArg){C.Uu._Init.call(this,
aArg);C.Rd._Init.call(this.Sl={I:this},0);C.Rd._Init.call(this.Sr={I:this},0);C.
Rd._Init.call(this.Sk={I:this},0);C.Rd._Init.call(this.So={I:this},0);C.Rd._Init.
call(this.PM={I:this},0);C.Rd._Init.call(this.Sn={I:this},0);this.__proto__=C.ASn;
this.Sl.H(Qt);this.Sl.Af(true);this.Sl.T(A.aaR(A.acf.Alarm));this.Sl.Aco(true);this.
Sr.H(A07);this.Sr.Af(true);this.Sr.T(A.aaR(A.acf.AsS));this.Sr.Aco(true);this.Sk.
H(Ot);this.Sk.Af(true);this.Sk.T(A.aaR(A.acf.ActionList));this.Sk.Aco(true);this.
So.H(Qu);this.So.Af(true);this.So.T(A.aaR(A.acf.APl));this.So.Aco(true);this.PM.
H(RE);this.PM.Aq(false);this.PM.Af(false);this.PM.Y(false);this.PM.T(A.aaR(A.acf.
ACS));this.PM.Aco(true);this.Sn.H(Vc);this.Sn.Af(true);this.Sn.T(A.aaR(A.acf.A7l
));this.Sn.Aco(true);this.J(this.Sl,-1);this.J(this.Sr,-1);this.J(this.Sk,-1);this.
J(this.So,-1);this.J(this.PM,-1);this.J(this.Sn,-1);this.Sl.AQ=[this,this.Ade];this.
Sl.DD(A.aaL(A.ach.AD8));this.Sl.Acr(A.aaL(A.ach.Ob));this.Sr.AQ=[this,this.Ade];
this.Sr.DD(A.aaL(A.ach.ARG));this.Sr.Acr(A.aaL(A.ach.Ob));this.Sk.AQ=[this,this.
Ade];this.Sk.DD(A.aaL(A.ach.AQs));this.Sk.Acr(A.aaL(A.ach.Ob));this.So.AQ=[this,
this.Ade];this.So.DD(A.aaL(A.ach.AQ2));this.So.Acr(A.aaL(A.ach.Ob));this.PM.AQ=[
this,this.Ade];this.PM.DD(A.aaL(A.ach.AD8));this.PM.Acr(A.aaL(A.ach.Ob));this.Sn.
AQ=[this,this.Ade];this.Sn.DD(A.aaL(A.ach.AQS));this.Sn.Acr(A.aaL(A.ach.Ob));},_Done:
function(){this.__proto__=C.Uu;this.Sl._Done();this.Sr._Done();this.Sk._Done();this.
So._Done();this.PM._Done();this.Sn._Done();C.Uu._Done.call(this);},_ReInit:function(
){C.Uu._ReInit.call(this);this.Sl._ReInit();this.Sr._ReInit();this.Sk._ReInit();
this.So._ReInit();this.PM._ReInit();this.Sn._ReInit();this.Sl.T(A.aaR(A.acf.Alarm
));this.Sr.T(A.aaR(A.acf.AsS));this.Sk.T(A.aaR(A.acf.ActionList));this.So.T(A.aaR(
A.acf.APl));this.PM.T(A.aaR(A.acf.ACS));this.Sn.T(A.aaR(A.acf.A7l));},_Mark:function(
D){var B;C.Uu._Mark.call(this,D);if((B=this.Sl)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Sr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sk)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.So)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PM)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Sn)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ListsMainScreen"
};C.ASm={Ss:null,V6:null,Sp:null,Sm:null,Sq:null,AL2:function(G){A.pe([this,this.
BDW],this);A.pe([this,this.BD6],this);A.pe([this,this.BD7],this);A.pe([this,this.
BEa],this);A.pe([this,this.BD8],this);},Io:function(G){var CA=(C.Rd.isPrototypeOf(
G)?G:null);if(!CA)return;if(CA===this.V6)A._GetAutoObject(C.A7).Cc(90);if(CA===this.
Sm)A._GetAutoObject(C.A7).Cc(74);if(CA===this.Sp)A._GetAutoObject(C.A7).Cc(71);if(
CA===this.Sq)A._GetAutoObject(C.A7).Cc(46);if(CA===this.Ss)A._GetAutoObject(C.A7
).Cc(85);},BD7:function(G){var Be=A._GetAutoObject(A.Device.Helper).ADB();A._GetAutoObject(
A.Device.Device).Am.Bk(Be);this.Sq.ZP(A._GetAutoObject(A.Device.Device).Am.B8().
toFixed());},BEa:function(G){var Be=A._GetAutoObject(A.Device.Helper).A72(Math.max(
A._GetAutoObject(A.Device.Device).Awv,A._GetAutoObject(A.Device.Helper).A7U(A._GetAutoObject(
A.Device.Device).Am)));A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Ss.ZP(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BD6:function(G){var Be=A._GetAutoObject(
A.Device.Helper).A7X();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sp.ZP(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BDW:function(G){var Be=A._GetAutoObject(
A.Device.Helper).APm();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.Sm.ZP(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BD8:function(G){var Be=A._GetAutoObject(
A.Device.Helper).Av2();A._GetAutoObject(A.Device.Device).Am.Bk(Be);this.V6.ZP(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},_Init:function(aArg){C.Uu._Init.
call(this,aArg);C.Rd._Init.call(this.Ss={I:this},0);C.Rd._Init.call(this.V6={I:this
},0);C.Rd._Init.call(this.Sp={I:this},0);C.Rd._Init.call(this.Sm={I:this},0);C.Rd.
_Init.call(this.Sq={I:this},0);this.__proto__=C.ASm;this.Ss.H(BtT);this.Ss.Af(true
);this.Ss.T(A.aaR(A.acf.A80));this.Ss.Aco(true);this.V6.H(BtU);this.V6.Af(true);
this.V6.T(A.aaR(A.acf.AGQ));this.Sp.H(BtV);this.Sp.Af(true);this.Sp.T(A.aaR(A.acf.
A82));this.Sp.Aco(true);this.Sm.H(BtW);this.Sm.Af(true);this.Sm.T(A.aaR(A.acf.ACx
));this.Sm.Aco(true);this.Sq.H(BtX);this.Sq.Af(true);this.Sq.T(A.aaR(A.acf.AS0));
this.Sq.Aco(true);this.J(this.Ss,-1);this.J(this.V6,-1);this.J(this.Sp,-1);this.
J(this.Sm,-1);this.J(this.Sq,-1);this.Ss.AQ=[this,this.Ade];this.Ss.DD(A.aaL(A.ach.
ARi));this.Ss.Acr(A.aaL(A.ach.Ob));this.V6.AQ=[this,this.Ade];this.V6.DD(A.aaL(A.
ach.AEm));this.Sp.AQ=[this,this.Ade];this.Sp.DD(A.aaL(A.ach.ARk));this.Sp.Acr(A.
aaL(A.ach.Ob));this.Sm.AQ=[this,this.Ade];this.Sm.DD(A.aaL(A.ach.AQN));this.Sm.Acr(
A.aaL(A.ach.Ob));this.Sq.AQ=[this,this.Ade];this.Sq.DD(A.aaL(A.ach.ARm));this.Sq.
Acr(A.aaL(A.ach.Ob));},_Done:function(){this.__proto__=C.Uu;this.Ss._Done();this.
V6._Done();this.Sp._Done();this.Sm._Done();this.Sq._Done();C.Uu._Done.call(this);
},_ReInit:function(){C.Uu._ReInit.call(this);this.Ss._ReInit();this.V6._ReInit();
this.Sp._ReInit();this.Sm._ReInit();this.Sq._ReInit();this.Ss.T(A.aaR(A.acf.A80)
);this.V6.T(A.aaR(A.acf.AGQ));this.Sp.T(A.aaR(A.acf.A82));this.Sm.T(A.aaR(A.acf.
ACx));this.Sq.T(A.aaR(A.acf.AS0));},_Mark:function(D){var B;C.Uu._Mark.call(this
,D);if((B=this.Ss)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V6)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Sp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sm)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Sq)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::ListsIdManagementScreen"};C.ASY={WX:function(G){this.AgU();this.AMO(
);this.A50(A.aaR(A.acf.A8D),[this,this.BoK],131072);this.A50(A.aaR(A.acf.A8C),[this
,this.BoJ],16384);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NZ(A.aaR(A.
acf.ASg)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).Dr(6);},DG:function(
G){},AbR:function(){return C.Aq_;},AbS:function(){return C.ArF;},Rq:function(G){
A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).A7X());
},HU:function(G){C.Mx.HU.call(this,G);if(this.AkE()===false){this.N.Cu(A._GetAutoObject(
A.Device.Converter).AjO(A._GetAutoObject(A.Device.Converter).AMJ(this.Mb.ADD()))
);this.N.Cf=[this,this.AaE];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false);}
,AgG:function(){A._GetAutoObject(C.A7).Cc(72);},BoJ:function(G){this.AHa(16384);
},BoK:function(G){this.AHa(131072);},_Init:function(aArg){C.Mx._Init.call(this,aArg
);this.__proto__=C.ASY;this.Du(C.AP7);this.Dm(A.aaR(A.acf.A86));this.AT8(A._GetAutoObject(
C.AwB));},_ReInit:function(){C.Mx._ReInit.call(this);this.Dm(A.aaR(A.acf.A86));}
,_className:"Application::NoNaisIdListScreen"};C.ASX={_Init:function(aArg){C.Jd.
_Init.call(this,aArg);this.__proto__=C.ASX;this.KE.Aq(false);this.KE.Af(false);this.
KE.Y(false);},_className:"Application::NoNaisIdListFilterScreen"};C.AP7={DY:function(
G){C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aeh(10));
},_Init:function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.AP7;},_className:
"Application::HeaderNoNaisIdListFilter"};C.Ala={MH:null,Bg0:false,CS:function(){
A.pe([this,this.Apb],this);},DG:function(G){},CD:function(G){C.GM.CD.call(this,G
);if(this.Bg0){A._GetAutoObject(A.Device.Device).EI.BK=A._GetAutoObject(A.Device.
Device).BK;A.pe([this,this.AJp],this);}},AgD:function(G){this.A7i(this);},AgG:function(
){A._GetAutoObject(C.A7).Cc(73);},AS6:function(G){throw new Error(Ao_);},BbX:function(
s){this.AS6(s);},AS7:function(G){throw new Error(Ao_);},BbY:function(s){this.AS7(
s);},AS$:function(G){throw new Error(Ao_);},AJp:function(s){this.AS$(s);},A4r:function(
G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===
7)){this.Bg0=true;A._GetAutoObject(C.A7).Cc(76);}},AgF:function(G){var B;var At=(
A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===5))A.z$([
this,this.XW],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vo],0);},XW:function(G
){var B;if(A._GetAutoObject(A.Device.Device).Qm.Aai===3){A._GetAutoObject(A.Device.
Device).AV(74,false,A.jV,0,[this,this.AgF]);A.z$([this,this.XW],[B=A._GetAutoObject(
A.Device.Device),B.UI,B.Vo],0);A.pe([this,this.AJp],this);}},AKl:function(){throw new
Error(Ao_);},A9k:function(G){A._GetAutoObject(A.Device.Device).Dr(0);this.A7h(this
);},Bpi:function(G){A._GetAutoObject(A.Device.Device).Dr(0);this.Bjx(this);},Hh:
function(G){},A_4:function(E){if(A.aaZ(this.MH,E))return;if(!!this.MH)A.z$([this
,this.Hh],this.MH,0);this.MH=E;if(!!E)A.zX([this,this.Hh],E,0);if(!!E)A.pe([this
,this.Hh],this);},BhN:function(G){var F,Cv;if(!this.MH)return;(Cv=this.MH,Cv[2].
call(Cv[0],!(F=this.MH,F[1].call(F[0]))));},_Init:function(aArg){C.GM._Init.call(
this,aArg);this.__proto__=C.Ala;this.Dm(A.aaR(A.acf.A9b));},_ReInit:function(){C.
GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A9b));this.CS();},_Mark:function(D){var
B;C.GM._Mark.call(this,D);if((B=this.MH)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Application::RegistrationsListScreen"};C.AVh={_Init:function(aArg
){C.Jd._Init.call(this,aArg);this.__proto__=C.AVh;this.NG.Aq(false);this.NG.Af(false
);this.NG.Y(false);this.Pj.Aq(false);this.Pj.Af(false);this.Pj.Y(false);this.Mf.
Aq(false);this.Mf.Af(false);this.Mf.Y(false);this.Pk.Aq(false);this.Pk.Af(false);
this.Pk.Y(false);this.LK.Aq(false);this.LK.Af(false);this.LK.Y(false);this.JZ.Aq(
false);this.JZ.Af(false);this.JZ.Y(false);this.Is.Aq(false);this.Is.Af(false);this.
Is.Y(false);this.JK.Aq(false);this.JK.Af(false);this.JK.Y(false);this.KE.H(Ao0);
this.KE.Aq(true);this.KE.Af(true);this.KE.Y(true);this.SF.Aq(false);this.SF.Af(false
);this.SF.Y(false);this.Pl.Aq(false);this.Pl.Af(false);this.Pl.Y(false);this.OP.
Aq(false);this.OP.Af(false);this.OP.Y(false);this.Qg.Aq(true);this.Qg.Af(true);this.
Qg.Y(true);},_className:"Application::RegistrationsListFilterScreen"};C.AeP={_Init:
function(aArg){C.YK._Init.call(this,aArg);this.__proto__=C.AeP;this.Text.H(BtY);
this.Text.R(A.jV);this.Text.A6(0x12);},_className:"Application::HeaderRegistrationsList"
};C.ACE={Kn:0,AP:null,A$:null,Ec:null,IW:null,Tj:null,GC:null,Mw:0,Lj:0,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.
Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([
this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.IW.H([this.V.M[2],0,this.V.M[2]+(((
aSize[0]*15)/100)|0),aSize[1]]);this.A$.H([this.IW.M[2]-1,0,this.IW.M[2]+1,aSize[
1]]);this.Tj.H([this.IW.M[2],0,this.IW.M[2]+(((aSize[0]*30)/100)|0),aSize[1]]);this.
Ec.H([this.Tj.M[2]-1,0,this.Tj.M[2]+1,aSize[1]]);this.GC.H([this.Tj.M[2],0,aSize[
0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.IW.L(this.V.AR);this.
GC.L(this.V.AR);this.Tj.L(this.V.AR);if(A._GetAutoObject(A.Device.Helper).Akr(this.
Lj)){this.V.S(A.aaL(A.fl.H8));this.T(BbE);this.Tj.R(RJ);}else{this.V.S(A.aaL(A.fl.
Ag));this.T(this.Mw.toFixed());this.Tj.R(A._GetAutoObject(A.Device.Helper).Q0(this.
Kn,0,5).toFixed());}},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.AY
){this.Mw=this.AY.CH(Ad,1);this.Lj=this.AY.APA(Ad,34);var Aus=this.AY.APs(Ad,7);
this.Kn=this.AY.K2(Ad,26);var AzE=this.AY.Hx(Ad,4);var Age=A._GetAutoObject(A.Device.
Helper).Mo(AzE,A._GetAutoObject(A.Device.Helper).Dq());this.IW.Ax(A._GetAutoObject(
A.Device.Converter).Anl(Aus));if(Age<100)this.GC.R((Age.toFixed()+CK)+A.aaR(A.acf.
AMC));else this.GC.R(A._GetAutoObject(A.acj.K0).ADu(AzE,A._GetAutoObject(A.Device.
Helper).Dq(),AI0));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);
A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.Ap._Init.call(this.IW={I:this},0);
A.acg.Text._Init.call(this.Tj={I:this},0);C.CG._Init.call(this.GC={I:this},0);this.
__proto__=C.ACE;this.AP.H(Ao3);this.AP.L(A.jb.Bc);this.A$.H(Ao4);this.A$.L(A.jb.
Bc);this.Ec.H(A08);this.Ec.L(A.jb.Bc);this.IW.H(BbF);this.IW.L(A.jb.Text);this.Tj.
H(AyW);this.GC.H(A09);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.
J(this.IW,0);this.J(this.Tj,0);this.J(this.GC,0);this.Tj.S(A.aaL(A.fl.Ag));this.
GC.S(A.aaL(A.fl.Ag));this.GC.AZ(A.aaL(A.fl.Ak));this.GC.Co(A.aaL(A.fl.Bi));this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.A$._Done(
);this.Ec._Done();this.IW._Done();this.Tj._Done();this.GC._Done();C.Ba._Done.call(
this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.A$._ReInit(
);this.Ec._ReInit();this.IW._ReInit();this.Tj._ReInit();this.GC._ReInit();this.Tj.
S(A.aaL(A.fl.Ag));this.GC.S(A.aaL(A.fl.Ag));this.GC.AZ(A.aaL(A.fl.Ak));this.GC.Co(
A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AP).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IW)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Tj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GC)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListBirthRegistrationItem"};C.ADY={Ako:
null,PZ:null,Jg:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Ako={I:this},0);A.acg.Ap._Init.call(this.PZ={I:this},0);A.acg.Ap._Init.
call(this.Jg={I:this},0);this.__proto__=C.ADY;this.Ako.H(BtZ);this.Ako.L(A.jb.Text
);this.PZ.H(Bt0);this.PZ.L(A.jb.Text);this.Jg.H(Bbw);this.Jg.L(A.jb.Text);this.J(
this.Ako,0);this.J(this.PZ,0);this.J(this.Jg,0);this.Ako.Ax(A.aaL(A.ach.AEi));this.
PZ.Ax(A.aaL(A.ach.Awd));this.Jg.Ax(A.aaL(A.ach.Av_));},_Done:function(){this.__proto__=
C.Df;this.Ako._Done();this.PZ._Done();this.Jg._Done();C.Df._Done.call(this);},_ReInit:
function(){C.Df._ReInit.call(this);this.Ako._ReInit();this.PZ._ReInit();this.Jg.
_ReInit();},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.Ako)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.PZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdBirth"};C.
AP9={I4:null,Ahm:null,HV:null,Bc:null,MU:A.jV,AnimalId:-1,WhereAbouts:0,Gender:2
,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper
).W,B.A9$,B.A$z],0);A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,B.
WW,B.J7],0);A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,B.Ash,B.S6
],0);A.zV([this,this.DY],A._GetAutoObject(A.Device.Helper).W,0);A.pe([this,this.
DY],this);},Dh:function(E){C.BT.Dh.call(this,E);this.I4.L(E);this.Ahm.L(E);this.
HV.L(E);},OnSetAnimalId:function(E){if(this.AnimalId===E)return;this.AnimalId=E;
if(E<0)this.HV.R(A.aaR(A.acf.Afy));else this.HV.R(((A.aaR(A.acf.GS)+A.aaR(A.acf.
Colon))+CK)+E.toFixed());},DY:function(G){if(A._GetAutoObject(A.Device.Helper).W.
ArC()){this.AxB(((A._GetAutoObject(A.Device.Helper).W.CN+1).toFixed()+AJh)+A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());this.J7(A._GetAutoObject(A.Device.Helper).W.
Gender);this.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.VisualId);this.NB(
A._GetAutoObject(A.Device.Helper).W.WhereAbouts);}else{this.AxB(AJi);this.J7(2);
this.OnSetAnimalId(-1);this.NB(0);}},J7:function(E){if(this.Gender===E)return;this.
Gender=E;this.Ahm.Ax(A._GetAutoObject(A.Device.Converter).Anl(E));},AxB:function(
E){if(this.MU===E)return;this.MU=E;this.I4.R(E);},NB:function(E){if(this.WhereAbouts===
E)return;this.WhereAbouts=E;if(A._GetAutoObject(A.Device.Helper).Akr(E))this.HV.
Y(false);else this.HV.Y(true);},_Init:function(aArg){C.BT._Init.call(this,aArg);
A.acg.Text._Init.call(this.I4={I:this},0);A.acg.Ap._Init.call(this.Ahm={I:this},
0);A.acg.Text._Init.call(this.HV={I:this},0);A.acg.C_._Init.call(this.Bc={I:this
},0);this.__proto__=C.AP9;this.I4.H(AJj);this.I4.Hp(2);this.I4.LC(true);this.I4.
A6(0x12);this.I4.R(AJk);this.Ahm.H(Bt1);this.HV.H(Bt2);this.HV.A6(0x11);this.HV.
R(A.aaR(A.acf.Afy));this.Bc.DE(Ay1);this.Bc.DO(Ay2);this.Bc.L(A.jb.Bc);this.J(this.
I4,0);this.J(this.Ahm,0);this.J(this.HV,0);this.J(this.Bc,0);this.I4.S(A.aaL(A.fl.
Ak));this.Ahm.Ax(A._GetAutoObject(A.Device.Converter).Anl(2));this.HV.S(A.aaL(A.
fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.BT;this.I4._Done();this.
Ahm._Done();this.HV._Done();this.Bc._Done();C.BT._Done.call(this);},_ReInit:function(
){C.BT._ReInit.call(this);this.I4._ReInit();this.Ahm._ReInit();this.HV._ReInit();
this.Bc._ReInit();this.HV.R(A.aaR(A.acf.Afy));this.I4.S(A.aaL(A.fl.Ak));this.HV.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.I4
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahm)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeaderRegistrationInfo"};C.Abo={EaseOfDeliveryToString:
null,Ahe:null,Ci:function(G){C.N1.Ci.call(this,G);var AKF=A._GetAutoObject(A.Device.
Helper).W.EaseOfDelivery;this.KI(this.EaseOfDeliveryToString.LJ(AKF));this.G5.R(
this.Ahe.AeE(AKF).toFixed());},Dh:function(E){C.N1.Dh.call(this,E);this.G5.L(E);
},_Init:function(aArg){C.N1._Init.call(this,aArg);A.Device.EaseOfDeliveryToString.
_Init.call(this.EaseOfDeliveryToString={I:this},0);A.Device.Ahe._Init.call(this.
Ahe={I:this},0);this.__proto__=C.Abo;this.T(A.aaR(A.acf.Ag7));},_Done:function(){
this.__proto__=C.N1;this.EaseOfDeliveryToString._Done();this.Ahe._Done();C.N1._Done.
call(this);},_ReInit:function(){C.N1._ReInit.call(this);this.EaseOfDeliveryToString.
_ReInit();this.Ahe._ReInit();this.T(A.aaR(A.acf.Ag7));},_Mark:function(D){var B;
C.N1._Mark.call(this,D);if((B=this.EaseOfDeliveryToString)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ahe)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfoItemCalvingEase"
};C.X$={WhereAboutsToString:null,K_:null,Ci:function(G){C.N1.Ci.call(this,G);var
Lj=A._GetAutoObject(A.Device.Helper).W.WhereAbouts;this.KI(this.WhereAboutsToString.
LJ(Lj));this.G5.R(this.K_.AeE(Lj).toFixed());},Dh:function(E){C.N1.Dh.call(this,
E);this.G5.L(E);},_Init:function(aArg){C.N1._Init.call(this,aArg);A.Device.WhereAboutsToString.
_Init.call(this.WhereAboutsToString={I:this},0);A.Device.K_._Init.call(this.K_={
I:this},0);this.__proto__=C.X$;this.T(A.aaR(A.acf.Js));},_Done:function(){this.__proto__=
C.N1;this.WhereAboutsToString._Done();this.K_._Done();C.N1._Done.call(this);},_ReInit:
function(){C.N1._ReInit.call(this);this.WhereAboutsToString._ReInit();this.K_._ReInit(
);this.T(A.aaR(A.acf.Js));},_Mark:function(D){var B;C.N1._Mark.call(this,D);if((
B=this.WhereAboutsToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K_)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfoItemWhereAbouts"
};C.Sh={Cs:null,Z:null,Ay:null,Init:function(aArg){},CD:function(G){var B;C.Ea.CD.
call(this,G);A.zX([this,this.Af6],[B=A._GetAutoObject(A.Device.Helper).W,B.Rk,B.
OnSetId],0);A.zX([this,this.Af6],[B=A._GetAutoObject(A.Device.Helper),B.Vk,B.Vn]
,0);A.pe([this,this.Af6],this);},E7:function(G){var B;C.Ea.E7.call(this,G);A.z$([
this,this.Af6],[B=A._GetAutoObject(A.Device.Helper).W,B.Rk,B.OnSetId],0);A.z$([this
,this.Af6],[B=A._GetAutoObject(A.Device.Helper),B.Vk,B.Vn],0);},Fo:function(G){var
B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.
MR(-this.Z.Bs[1]);},DG:function(G){switch(this.Cs.CR){case 6:case 7:this.Cs.MG=true;
break;case 4:this.Bhj(4);break;case 5:this.Bhj(5);break;default:;}},Bhj:function(
GD){var B;switch(GD){case 5:{var CE=this.Z.Bs[1]-40;if(CE<-(((B=this.Z.De(0x1))[
3]-B[1])-((B=this.Z.M)[3]-B[1])))CE=-(((B=this.Z.De(0x1))[3]-B[1])-((B=this.Z.M)[
3]-B[1]));if(CE>0)CE=0;this.Z.Gi([this.Z.Bs[0],CE]);}break;case 4:{var CE=this.Z.
Bs[1]+40;if(CE>0)CE=0;this.Z.Gi([this.Z.Bs[0],CE]);}break;default:throw new Error(
Bt3);}},GK:function(G){var B;var X=this.Z.Ai;var Aa;while(!!X&&!((X.U&0x200)===0x200
)){if(((X.U&0x400)===0x400)){Aa=(C.Jc.isPrototypeOf(X)?X:null);if(!!Aa)Aa.Ci(this
);}X=X.Ai;}},Af6:function(s){this.GK(s);},M9:function(G){var B;this.Z.VU(null,null
);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HM(this.AW,true,null,null);},
_Init:function(aArg){C.Ea._Init.call(this,aArg);A.Core.BH._Init.call(this.Cs={I:
this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this}
,0);this.__proto__=C.Sh;this.Cs.Filter=147;this.Z.H(RH);this.Z.J6(1);this.Ay.H(Alz
);this.J(this.Z,0);this.J(this.Ay,0);this.Cs.BI=[this,this.DG];this.Cs.D3=[this,
this.DG];this.Z.Eq=[this,this.Fo];this.Init(aArg);},_Done:function(){this.__proto__=
C.Ea;this.Cs._Done();this.Z._Done();this.Ay._Done();C.Ea._Done.call(this);},_ReInit:
function(){C.Ea._ReInit.call(this);this.Cs._ReInit();this.Z._ReInit();this.Ay._ReInit(
);},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Cs)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalRowInfos"};C.Ya={Abi:null,
X8:null,Abj:null,X9:null,Abo:null,X$:null,_Init:function(aArg){C.Sh._Init.call(this
,aArg);C.Abi._Init.call(this.Abi={I:this},0);C.X8._Init.call(this.X8={I:this},0);
C.Abj._Init.call(this.Abj={I:this},0);C.X9._Init.call(this.X9={I:this},0);C.Abo.
_Init.call(this.Abo={I:this},0);C.X$._Init.call(this.X$={I:this},0);this.__proto__=
C.Ya;this.Abi.H(BC);this.Abi.Af(true);this.X8.H(HC);this.X8.Af(true);this.X8.Bh(
true);this.Abj.H(Pr);this.Abj.Af(true);this.X9.H(AaB);this.X9.Af(true);this.X9.Bh(
true);this.Abo.H(AlI);this.Abo.Af(true);this.X$.H(AoZ);this.X$.Af(true);this.X$.
Bh(true);this.J(this.Abi,0);this.J(this.X8,0);this.J(this.Abj,0);this.J(this.X9,
0);this.J(this.Abo,0);this.J(this.X$,0);},_Done:function(){this.__proto__=C.Sh;this.
Abi._Done();this.X8._Done();this.Abj._Done();this.X9._Done();this.Abo._Done();this.
X$._Done();C.Sh._Done.call(this);},_ReInit:function(){C.Sh._ReInit.call(this);this.
Abi._ReInit();this.X8._ReInit();this.Abj._ReInit();this.X9._ReInit();this.Abo._ReInit(
);this.X$._ReInit();},_Mark:function(D){var B;C.Sh._Mark.call(this,D);if((B=this.
Abi)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X8)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Abj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X9)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Abo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X$)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfos"};C.X9={
BreedToString:null,G5:null,Ni:null,Ci:function(G){C.IP.Ci.call(this,G);var Bv=A.
_GetAutoObject(A.Device.Helper).W.Breed;this.T(this.BreedToString.BU(Bv));this.G5.
R(this.Ni.AeE(Bv).toFixed());},Dh:function(E){C.IP.Dh.call(this,E);this.G5.L(E);
},_Init:function(aArg){C.IP._Init.call(this,aArg);A.Device.BreedToString._Init.call(
this.BreedToString={I:this},0);A.acg.Text._Init.call(this.G5={I:this},0);A.Device.
Ni._Init.call(this.Ni={I:this},0);this.__proto__=C.X9;this.BX.H(Bt4);this.G5.H(Bt5
);this.G5.Hp(5);this.G5.A6(0x14);this.G5.R(Bt6);this.G5.L(A.jb.Text);this.J(this.
G5,0);this.Hy.Ax(A.aaL(A.ach.AEa));this.G5.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=C.IP;this.BreedToString._Done();this.G5._Done();this.Ni._Done();C.
IP._Done.call(this);},_ReInit:function(){C.IP._ReInit.call(this);this.BreedToString.
_ReInit();this.G5._ReInit();this.Ni._ReInit();this.G5.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.IP._Mark.call(this,D);if((B=this.BreedToString)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.G5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ni)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoIconItemBreed"};C.Abj={
Ci:function(G){C.IP.Ci.call(this,G);var AAR=A._GetAutoObject(A.Device.Helper).W.
NaisIdMother;if(AAR>0)this.T(A._GetAutoObject(A.Device.Converter).Ach(AAR));else
this.T(A.aaR(A.acf.Unknown));},_Init:function(aArg){C.IP._Init.call(this,aArg);this.
__proto__=C.Abj;this.Hy.Ax(A.aaL(A.ach.AQT));},_className:"Application::AnimalInfoIconItemNaisIdMother"
};C.X8={YP:null,Ci:function(G){C.IP.Ci.call(this,G);var Px=A._GetAutoObject(A.Device.
Helper).W.DateOfBirth;var Agj=A._GetAutoObject(A.Device.Helper).W.BirthType;if(Px>
0)this.T(A._GetAutoObject(A.acj.K0).Aj9(Px));else this.T(A.aaR(A.acf.Unknown));var
AzG=A.aaL(A.aci.T$);switch(Agj){case 0:AzG=A.aaL(A.ach.AD_);break;case 1:{AzG=A.
aaL(A.ach.Av$);this.YP.Cx(0);}break;case 2:{AzG=A.aaL(A.ach.Av$);this.YP.Cx(1);}
break;case 3:{AzG=A.aaL(A.ach.Av$);this.YP.Cx(2);}break;default:A.ab5("%s%e",Bt7
,Agj);}this.YP.Ax(AzG);},_Init:function(aArg){C.IP._Init.call(this,aArg);A.acg.Ap.
_Init.call(this.YP={I:this},0);this.__proto__=C.X8;this.BX.H(Bt8);this.YP.H(AIu);
this.YP.L(A.jb.Text);this.J(this.YP,0);this.Hy.Ax(A.aaL(A.ach.Av_));this.YP.Ax(A.
aaL(A.ach.AD_));},_Done:function(){this.__proto__=C.IP;this.YP._Done();C.IP._Done.
call(this);},_ReInit:function(){C.IP._ReInit.call(this);this.YP._ReInit();},_Mark:
function(D){var B;C.IP._Mark.call(this,D);if((B=this.YP)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoIconItemBirth"};C.Abi={Kn:0,X_:null,Lj:0
,Bl:function(aSize){C.IP.Bl.call(this,aSize);this.X_.H(this.Hy.M);},Aj:function(
Ae){C.IP.Aj.call(this,Ae);this.X_.L(this.BX.AR);if(A._GetAutoObject(A.Device.Helper
).Akr(this.Lj)){this.T(A.aaR(A.acf.AnimalLoss));this.Hy.Y(false);this.X_.Y(true);
}else if(this.Kn>0){this.T(A._GetAutoObject(A.Device.Converter).Ach(this.Kn));this.
Hy.Y(true);this.X_.Y(false);}else{this.T(A.aaR(A.acf.Unknown));this.Hy.Y(true);this.
X_.Y(false);}},Ci:function(G){C.IP.Ci.call(this,G);this.Kn=A._GetAutoObject(A.Device.
Helper).W.NaisId;this.Lj=A._GetAutoObject(A.Device.Helper).W.WhereAbouts;this.An(
);},_Init:function(aArg){C.IP._Init.call(this,aArg);A.acg.Text._Init.call(this.X_={
I:this},0);this.__proto__=C.Abi;this.X_.R(BbE);this.J(this.X_,0);this.Hy.Ax(A.aaL(
A.ach.Awd));this.X_.S(A.aaL(A.fl.H8));},_Done:function(){this.__proto__=C.IP;this.
X_._Done();C.IP._Done.call(this);},_ReInit:function(){C.IP._ReInit.call(this);this.
X_._ReInit();},_Mark:function(D){var B;C.IP._Mark.call(this,D);if((B=this.X_)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoIconItemNaisId"};C.
ANb={Ya:null,Init:function(aArg){var B;A.zX([this,this.AA_],[B=A._GetAutoObject(
A.Device.Device),B.AE$,B.AJt],0);A.pe([this,this.AA_],this);},DG:function(G){var
D8=(A.Core.BH.isPrototypeOf(G)?G:null);switch(D8.CR){case 6:this.OG(this);break;
case 7:this.Nc(this);break;default:D8.MG=true;}},CD:function(G){var B;this.Ya.CD(
this);C.AB.CD.call(this,G);},E7:function(G){var B;this.Ya.E7(this);C.AB.E7.call(
this,G);},AnP:function(G){A._GetAutoObject(C.A7).FD();},AdP:function(G){A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(16);},Nc:function(G){if(A._GetAutoObject(A.Device.
Device).Am.B8()<=1)return;var LT=A._GetAutoObject(A.Device.Helper).W.CN;LT=LT+1;
if(LT>=A._GetAutoObject(A.Device.Device).Am.B8())LT=0;A._GetAutoObject(A.Device.
Helper).GW(LT);},OG:function(G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)
return;var LT=A._GetAutoObject(A.Device.Helper).W.CN;LT=LT-1;if(LT<0)LT=A._GetAutoObject(
A.Device.Device).Am.B8()-1;A._GetAutoObject(A.Device.Helper).GW(LT);},AA_:function(
G){if(!A._GetAutoObject(A.Device.Device).Aq6)A._GetAutoObject(C.A7).Acw(74);},_Init:
function(aArg){C.AB._Init.call(this,aArg);C.Ya._Init.call(this.Ya={I:this},0);this.
__proto__=C.ANb;this.Background.H(Cg);this.N.Y(true);this.N.O8(true);this.N.O9(true
);this.Du(C.AP9);this.Ya.H(Fi);this.J(this.Ya,0);this.N.CF=[this,this.AnP];this.
N.Cf=[this,this.AdP];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.AeX));this.
Init(aArg);},_Done:function(){this.__proto__=C.AB;this.Ya._Done();C.AB._Done.call(
this);},_ReInit:function(){C.AB._ReInit.call(this);this.Ya._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Ya)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::AnimalRegistrationDetailsScreen"};C.IP={Hy:null,BX:null
,T:function(E){C.Jc.T.call(this,E);this.BX.R(this.DM);},Dh:function(E){C.Jc.Dh.call(
this,E);this.Hy.L(E);this.BX.L(E);},_Init:function(aArg){C.Jc._Init.call(this,aArg
);A.acg.Ap._Init.call(this.Hy={I:this},0);C.CG._Init.call(this.BX={I:this},0);this.
__proto__=C.IP;this.Hy.H(Bt9);this.Hy.L(A.jb.Text);this.BX.H(Bt_);this.BX.A6(0x11
);this.BX.L(A.jb.Text);this.J(this.Hy,0);this.J(this.BX,0);this.Hy.Ax(A.aaL(A.aci.
T$));this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.
__proto__=C.Jc;this.Hy._Done();this.BX._Done();C.Jc._Done.call(this);},_ReInit:function(
){C.Jc._ReInit.call(this);this.Hy._ReInit();this.BX._ReInit();this.BX.S(A.aaL(A.
fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Jc._Mark.call(this
,D);if((B=this.Hy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BX)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalInfoIconItem"};C.Jc={Background:null
,K6:0,Hn:false,CS:function(){this.Ci(this);},Init:function(aArg){var B;A.zX([this
,this.BcJ],[B=A._GetAutoObject(A.Device.Helper).W,B.Rk,B.OnSetId],0);A.pe([this,
this.BcJ],this);},Bl:function(aSize){C.Hk.Bl.call(this,aSize);this.Background.H(
A.abK(this.Background.M,aSize));},Aj:function(Ae){C.Hk.Aj.call(this,Ae);if(this.
Hn)this.Background.L(A.jb.Bm);else this.Background.L(A.jb.CM);},Ci:function(G){}
,BcJ:function(s){this.Ci(s);},Bh:function(E){if(this.Hn===E)return;this.Hn=E;this.
An();},Dh:function(E){if(this.K6===E)return;this.K6=E;},_Init:function(aArg){C.Hk.
_Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);this.__proto__=
C.Jc;this.H(BC);this.Background.H(AI2);this.K6=A.jb.Text;this.J(this.Background,
0);this.Init(aArg);},_Done:function(){this.__proto__=C.Hk;this.Background._Done(
);C.Hk._Done.call(this);},_ReInit:function(){C.Hk._ReInit.call(this);this.Background.
_ReInit();this.CS();},_Mark:function(D){var B;C.Hk._Mark.call(this,D);if((B=this.
Background)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoBaseItem"
};C.N1={G5:null,BCJ:function(G){this.BX.H(A.abN(this.BX.M,this.G5.M[0]));},_Init:
function(aArg){C.FC._Init.call(this,aArg);A.acg.Text._Init.call(this.G5={I:this}
,0);this.__proto__=C.N1;this.G5.A1(0xA);this.G5.H(Bt$);this.G5.Hp(5);this.G5.Jk(
true);this.G5.A6(0x14);this.G5.R(A.jV);this.G5.L(A.jb.Text);this.J(this.G5,0);this.
G5.Rn([this,this.BCJ]);this.G5.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=
C.FC;this.G5._Done();C.FC._Done.call(this);},_ReInit:function(){C.FC._ReInit.call(
this);this.G5._ReInit();this.G5.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FC.
_Mark.call(this,D);if((B=this.G5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMonochromeWrappingInfoItem"
};C.AxX={ARX:null,_Init:function(aArg){C.ZS._Init.call(this,aArg);this.__proto__=
C.AxX;},_Mark:function(D){var B;C.ZS._Mark.call(this,D);if((B=this.ARX)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayCheckableNode"
};C.AOj={WV:null,Xe:0,Axm:function(E){C.Am8.Axm.call(this,E);if(E)this.PO.R(Bua);
else this.PO.R(BbG);},Boz:function(E){if(A.aaZ(this.WV,E))return;if(!!this.WV)A.
z$([this,this.A4s],this.WV,0);this.WV=E;if(!!E)A.zX([this,this.A4s],E,0);if(!!E)
A.pe([this,this.A4s],this);},AGm:function(E){var F;if(this.Xe===E)return;this.Xe=
E;this.Axm(!!this.WV&&((F=this.WV,F[1].call(F[0]))===E));},A4s:function(G){var F;
this.Axm(!!this.WV&&((F=this.WV,F[1].call(F[0]))===this.Xe));},_Init:function(aArg
){C.Am8._Init.call(this,aArg);this.__proto__=C.AOj;this.PO.R(BbG);this.PO.S(A.aaL(
A.fl.H8));},_Mark:function(D){var B;C.Am8._Mark.call(this,D);if((B=this.WV)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::DarkThemeRadioMenuItem"
};C.AxZ={WV:null,Xe:0,_Init:function(aArg){C.ZS._Init.call(this,aArg);this.__proto__=
C.AxZ;},_Mark:function(D){var B;C.ZS._Mark.call(this,D);if((B=this.WV)&&((B=B[0]
)._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayRadioNode"
};C.AUW={Y1:null,Gz:null,BK:null,_Init:function(aArg){C.Ch._Init.call(this,aArg);
C.BW._Init.call(this.Y1={I:this},0);C.Rt._Init.call(this.Gz={I:this},0);C.AOf._Init.
call(this.BK={I:this},0);this.__proto__=C.AUW;var B;this.Jl(A.aaR(A.acf.ADk));this.
Y1.H(Ay9);this.Y1.Af(true);this.Y1.T(A.aaR(A.acf.BK));this.Y1.Bh(false);this.Gz.
H(A0_);this.Gz.Af(true);this.Gz.Y(true);this.Gz.T(A.aaR(A.acf.AGN));this.Gz.Bh(true
);this.Gz.AsF(false);this.Gz.A$w(true);this.J(this.Y1,0);this.J(this.Gz,0);this.
Y1.Au([B=this.BK,B.Cb,B.Cd]);this.Y1.CI(this.BK);this.Gz.Acn([B=this.Gz,B.F0]);this.
Gz.FU([this,this.D2,this.Gv]);this.Gz.AkX(A.aaL(A.ach.Edit));this.Gz.Au([B=A._GetAutoObject(
A.Device.Device),B.ATu,B.A1k]);this.BK.Aw_([B=A._GetAutoObject(A.Device.Device),
B.A9F,B.Bce]);},_Done:function(){this.__proto__=C.Ch;this.Y1._Done();this.Gz._Done(
);this.BK._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this
);this.Y1._ReInit();this.Gz._ReInit();this.BK._ReInit();this.Jl(A.aaR(A.acf.ADk)
);this.Y1.T(A.aaR(A.acf.BK));this.Gz.T(A.aaR(A.acf.AGN));},_Mark:function(D){var
B;C.Ch._Mark.call(this,D);if((B=this.Y1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Gz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BK)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::PremisesSettingsScreen"};C.AUU={GL:0,BK:null,AX:null,KB:
null,Fd:null,GermanStateToString:null,CountryToString:null,PW:0,Ll:0,Mq:false,Init:
function(aArg){A.zX([this,this.M3],[this,this.S0,this.LA],0);A.zX([this,this.M3]
,[this,this.AnS,this.AhQ],0);},Aj:function(Ae){C.Ep.Aj.call(this,Ae);this.AX.FT(
this.L7);this.KB.FT(this.L7);this.Fd.CX(this.L7);},DL:function(G){var F;if(!this.
N)return;switch(this.A_){case 0:break;case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(
A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this
,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV
);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.
N,F[1].call(F[0])).CT(this.CountryToString.BU(this.Ll));(F=this.N,F[1].call(F[0]
)).Ce=null;}break;case 2:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.
N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT((
A.aaR(A.acf.EH)+AoV)+this.GermanStateToString.LJ(A._GetAutoObject(A.Device.Converter
).ADv(this.PW)));(F=this.N,F[1].call(F[0])).Ce=null;}break;default:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N
,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.
N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(
F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=
null;}}},Ez:function(ES){var TI=this.A_;if(ES<0)ES=0;else if(ES>this.R4)ES=this.
R4;switch(ES){case 0:{this.Bb(null);if(!this.GL&&!this.PW)this.LA(0);}break;case
1:this.Bb(this.Fd);break;case 2:this.Bb(this.KB);break;case 3:if(((TI===2)&&!this.
PW)&&!this.GL)return;else{this.Bb(this.AX);if(!this.GL||(TI>0))this.AX.Ta(2);else
this.AX.Ta(7);}break;default:throw new Error(AtT+ES.toFixed());}this.A_=ES;C.Ep.
Ez.call(this,ES);},By:function(E){if(this.AM===E)return;this.AM=E;this.Mq=true;this.
S3(A._GetAutoObject(A.Device.Helper).Q0(E,0,10));this.AhQ(A._GetAutoObject(A.Device.
Helper).Q0(E,10,2)|0);this.LA(A._GetAutoObject(A.Device.Converter).Tn(E));this.Mq=
false;if(!!this.AM){this.KB.KG(2);this.AX.KG(10);}else{this.KB.KG(0);this.AX.KG(
0);}this.An();},F0:function(G){var F;if(!this.AM){var BR=this.AM;this.By(A._GetAutoObject(
A.Device.Helper).ADH());if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.
AM));A.abo(this.Q,0);}this.Ez(2);}else this.Ez(this.R4);},Aj_:function(){return this.
GL;},Aka:function(){return 9999999999;},LA:function(E){if(this.Ll===E)return;this.
Ll=E;if(this.Mq===false)A.pe([this,this.VJ],this);A.abo([this,this.S0,this.LA],0
);},S3:function(E){if(this.GL===E)return;this.GL=E;if(this.Mq===false)A.pe([this
,this.VJ],this);A.abo([this,this.Acl,this.S3],0);},VJ:function(G){var F;var aString=(
A.abl(A._GetAutoObject(A.Device.Converter).Ag_(this.Ll),3,10)+A.abl(this.PW,2,10
))+A.abm(this.GL,10,10);var BR=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==
BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},AhQ:function(
E){if(this.PW===E)return;this.PW=E;if(this.Mq===false)A.pe([this,this.VJ],this);
A.abo([this,this.AnS,this.AhQ],0);},S0:function(){return this.Ll;},Acl:function(
){return this.GL;},AnS:function(){return this.PW;},_Init:function(aArg){C.Ep._Init.
call(this,aArg);C.BK._Init.call(this.BK={I:this},0);C.ARR._Init.call(this.AX={I:
this},0);C.Awl._Init.call(this.KB={I:this},0);C.Atm._Init.call(this.Fd={I:this},
0);A.Device.GermanStateToString._Init.call(this.GermanStateToString={I:this},0);
A.Device.CountryToString._Init.call(this.CountryToString={I:this},0);this.__proto__=
C.AUU;var B;this.R4=3;this.AX.H(Bub);this.KB.H(Buc);this.KB.EZ(16);this.Fd.H(BbH
);this.J(this.AX,0);this.J(this.KB,0);this.J(this.Fd,0);this.BK.Aw_([this,this.S0
,this.LA]);this.AX.Au([this,this.Acl,this.S3]);this.KB.Au([this,this.AnS,this.AhQ
]);this.Fd.CI(this.BK);this.Fd.Au([B=this.BK,B.Cb,B.Cd]);this.Init(aArg);},_Done:
function(){this.__proto__=C.Ep;this.BK._Done();this.AX._Done();this.KB._Done();this.
Fd._Done();this.GermanStateToString._Done();this.CountryToString._Done();C.Ep._Done.
call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BK._ReInit();this.AX.
_ReInit();this.KB._ReInit();this.Fd._ReInit();this.GermanStateToString._ReInit();
this.CountryToString._ReInit();},_Mark:function(D){var B;C.Ep._Mark.call(this,D);
if((B=this.BK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.KB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.GermanStateToString)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PremisesIDGerman"
};C.ARR={N5:null,N4:null,EX:null,Gc:null,Et:null,DB:null,CZ:null,Cw:null,FT:function(
E){if(this.Nm===E)return;C.Lq.FT.call(this,E);this.Cw.CX(E);this.CZ.CX(E);this.DB.
CX(E);this.Et.CX(E);this.Gc.CX(E);this.EX.CX(E);this.N4.CX(E);this.N5.CX(E);},YI:
function(HD){var B9=null;switch(HD){case-1:case 0:B9=this.Gd;break;case 1:B9=this.
Cw;break;case 2:B9=this.CZ;break;case 3:B9=this.DB;break;case 4:B9=this.Et;break;
case 5:B9=this.Gc;break;case 6:B9=this.EX;break;case 7:B9=this.N4;break;case 8:B9=
this.N5;break;case 9:B9=this.G4;break;default:A.ab5("%s",Aio);}return B9;},_Init:
function(aArg){C.Lq._Init.call(this,aArg);C.DH._Init.call(this.N5={I:this},0);C.
DH._Init.call(this.N4={I:this},0);C.DH._Init.call(this.EX={I:this},0);C.DH._Init.
call(this.Gc={I:this},0);C.DH._Init.call(this.Et={I:this},0);C.DH._Init.call(this.
DB={I:this},0);C.DH._Init.call(this.CZ={I:this},0);C.DH._Init.call(this.Cw={I:this
},0);this.__proto__=C.ARR;this.H(Bud);this.G4.H(AJl);this.N5.H(Ay5);this.N4.H(A0V
);this.EX.H(A0W);this.Gc.H(A0X);this.Et.H(A0Y);this.DB.H(A0Z);this.CZ.H(A00);this.
Cw.H(Bbr);this.Gd.H(A01);this.ER.H(A01);this.J(this.N5,-2);this.J(this.N4,-2);this.
J(this.EX,-2);this.J(this.Gc,-2);this.J(this.Et,-2);this.J(this.DB,-2);this.J(this.
CZ,-2);this.J(this.Cw,-2);this.N5.Dl=[this,this.G0];this.N4.Dl=[this,this.G0];this.
EX.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0];this.Et.Dl=[this,this.G0];this.DB.
Dl=[this,this.G0];this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(
){this.__proto__=C.Lq;this.N5._Done();this.N4._Done();this.EX._Done();this.Gc._Done(
);this.Et._Done();this.DB._Done();this.CZ._Done();this.Cw._Done();C.Lq._Done.call(
this);},_ReInit:function(){C.Lq._ReInit.call(this);this.N5._ReInit();this.N4._ReInit(
);this.EX._ReInit();this.Gc._ReInit();this.Et._ReInit();this.DB._ReInit();this.CZ.
_ReInit();this.Cw._ReInit();},_Mark:function(D){var B;C.Lq._Mark.call(this,D);if((
B=this.N5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gc)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Et)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cw
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber10"};C.AUV={
GL:0,BK:null,AX:null,Fd:null,CountryToString:null,Ll:0,Mq:false,Init:function(aArg
){A.zX([this,this.M3],[this,this.S0,this.LA],0);},Aj:function(Ae){C.Ep.Aj.call(this
,Ae);this.AX.FT(this.L7);this.Fd.CX(this.L7);},DL:function(G){var F;if(!this.N)return;
switch(this.A_){case 0:break;case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6
));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.
Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CT(this.CountryToString.BU(this.Ll));(F=this.N,F[1].call(F[0])).Ce=null;}
break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(
F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(
F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=
null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}}},Ez:function(ES){var TI=this.A_;if(ES<0)ES=0;
else if(ES>this.R4)ES=this.R4;switch(ES){case 0:{this.Bb(null);if(!this.GL)this.
LA(0);}break;case 1:this.Bb(this.Fd);break;case 2:{this.Bb(this.AX);if(!this.GL||(
TI>0))this.AX.Ta(2);else this.AX.Ta(7);}break;default:throw new Error(AtT+ES.toFixed(
));}this.A_=ES;C.Ep.Ez.call(this,ES);},By:function(E){if(this.AM===E)return;this.
AM=E;this.Mq=true;this.S3(A._GetAutoObject(A.Device.Helper).Q0(E,0,12));this.LA(
A._GetAutoObject(A.Device.Converter).Tn(E));this.Mq=false;if(!!this.AM)this.AX.KG(
12);else this.AX.KG(0);this.An();},F0:function(G){var F;if(!this.AM){var BR=this.
AM;this.By(A._GetAutoObject(A.Device.Helper).ADH());if(this.AM!==BR){if(!!this.Q
)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}this.Ez(this.R4);},Aj_:function(
){return this.GL;},Aka:function(){return 999999999999;},LA:function(E){if(this.Ll===
E)return;this.Ll=E;if(this.Mq===false)A.pe([this,this.VJ],this);A.abo([this,this.
S0,this.LA],0);},S3:function(E){if(this.GL===E)return;this.GL=E;if(this.Mq===false
)A.pe([this,this.VJ],this);A.abo([this,this.Acl,this.S3],0);},VJ:function(G){var
F;var aString=A.abl(A._GetAutoObject(A.Device.Converter).Ag_(this.Ll),3,10)+A.abm(
this.GL,12,10);var BR=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==BR){if(!
!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},S0:function(){return this.
Ll;},Acl:function(){return this.GL;},_Init:function(aArg){C.Ep._Init.call(this,aArg
);C.BK._Init.call(this.BK={I:this},0);C.AEq._Init.call(this.AX={I:this},0);C.Atm.
_Init.call(this.Fd={I:this},0);A.Device.CountryToString._Init.call(this.CountryToString={
I:this},0);this.__proto__=C.AUV;var B;this.R4=2;this.AX.H(Bue);this.Fd.H(BbH);this.
J(this.AX,0);this.J(this.Fd,0);this.BK.Aw_([this,this.S0,this.LA]);this.AX.Au([this
,this.Acl,this.S3]);this.Fd.CI(this.BK);this.Fd.Au([B=this.BK,B.Cb,B.Cd]);this.Init(
aArg);},_Done:function(){this.__proto__=C.Ep;this.BK._Done();this.AX._Done();this.
Fd._Done();this.CountryToString._Done();C.Ep._Done.call(this);},_ReInit:function(
){C.Ep._ReInit.call(this);this.BK._ReInit();this.AX._ReInit();this.Fd._ReInit();
this.CountryToString._ReInit();},_Mark:function(D){var B;C.Ep._Mark.call(this,D);
if((B=this.BK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Fd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PremisesIDInternational"
};C.NewMenu={DZ:null,Z:null,Ay:null,Yr:null,Ys:null,Yq:null,Yo:null,Yp:null,DG:function(
G){var B;C.AB.DG.call(this,G);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HM(
this.AW,true,null,null);},CD:function(G){C.AB.CD.call(this,G);A._GetAutoObject(A.
Device.Device).Am.Bk(null);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(
A.Device.Helper).Alb();A._GetAutoObject(A.Device.Helper).As5();},Io:function(G){
var CA=(C.Fs.isPrototypeOf(G)?G:null);if(!CA)return;if(CA===this.Yr)A._GetAutoObject(
C.A7).Cc(28);else if(CA===this.Ys)A._GetAutoObject(C.A7).Cc(26);else if(CA===this.
Yq)A._GetAutoObject(C.A7).Cc(54);else if(CA===this.Yo)A._GetAutoObject(C.A7).Cc(
27);else if(CA===this.Yp)A._GetAutoObject(C.A7).Cc(78);},A4w:function(G){A._GetAutoObject(
C.A7).FD();},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.
MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},_Init:function(aArg){C.AB._Init.
call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(this.
Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.Fs._Init.call(this.Yr={I:this
},0);C.Fs._Init.call(this.Ys={I:this},0);C.Fs._Init.call(this.Yq={I:this},0);C.Fs.
_Init.call(this.Yo={I:this},0);C.Fs._Init.call(this.Yp={I:this},0);this.__proto__=
C.NewMenu;this.Background.L(A.jb.CW);this.N.Y(true);this.N.CT(A.jV);this.Eo.Aq(false
);this.Du(C.ArE);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(Fi);
this.Z.J6(9);this.Ay.H(IC);this.Yr.H(Qt);this.Yr.Af(true);this.Yr.T(A.aaR(A.acf.
A8Y));this.Ys.H(A07);this.Ys.Af(true);this.Ys.T(A.aaR(A.acf.NewAnimals));this.Yq.
H(Ot);this.Yq.Af(true);this.Yq.T(A.aaR(A.acf.Calving));this.Yo.H(Qu);this.Yo.Af(
true);this.Yo.T(A.aaR(A.acf.ACC));this.Yp.H(M1);this.Yp.Af(true);this.Yp.T(A.aaR(
A.acf.AnimalLoss));this.J(this.DZ,0);this.J(this.Z,0);this.J(this.Ay,0);this.J(this.
Yr,0);this.J(this.Ys,0);this.J(this.Yq,0);this.J(this.Yo,0);this.J(this.Yp,0);this.
N.CF=[this,this.A4w];this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo];this.Yr.
AQ=[this,this.Io];this.Yr.DD(A.aaL(A.ach.AEj));this.Ys.AQ=[this,this.Io];this.Ys.
DD(A.aaL(A.ach.Awh));this.Yq.AQ=[this,this.Io];this.Yq.DD(A.aaL(A.ach.AQM));this.
Yo.AQ=[this,this.Io];this.Yo.DD(A.aaL(A.ach.AQH));this.Yp.AQ=[this,this.Io];this.
Yp.DD(A.aaL(A.ach.AQA));},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.
Z._Done();this.Ay._Done();this.Yr._Done();this.Ys._Done();this.Yq._Done();this.Yo.
_Done();this.Yp._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.DZ._ReInit();this.Z._ReInit();this.Ay._ReInit();this.Yr._ReInit(
);this.Ys._ReInit();this.Yq._ReInit();this.Yo._ReInit();this.Yp._ReInit();this.Yr.
T(A.aaR(A.acf.A8Y));this.Ys.T(A.aaR(A.acf.NewAnimals));this.Yq.T(A.aaR(A.acf.Calving
));this.Yo.T(A.aaR(A.acf.ACC));this.Yp.T(A.aaR(A.acf.AnimalLoss));},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Yr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ys)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yo)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Yp)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::NewMenu"};C.ASO={Le:null,EaseOfDelivery:null,BirthType:null,Ac8:null
,Lu:null,Cq:null,G9:null,Ls:null,AAf:true,Init:function(aArg){this.Bb(this.Dc);A.
pe([this,this.GK],this);},Ey:function(G){var B;A._GetAutoObject(A.Device.Helper).
W.E9();A._GetAutoObject(C.A7).FD();if(!!this.Le)this.Le.Ey(this);},AgE:function(
G){var B;var F;A._GetAutoObject(A.Device.Helper).W.EF((F=this.B1.Q,F[1].call(F[0
])));A._GetAutoObject(A.Device.Helper).W.Axn(true);if(!!this.Le)this.Le.AgE(this
);if(A._GetAutoObject(A.Device.Device).Am.Lr())A._GetAutoObject(A.Device.Helper).
AK1(A._GetAutoObject(A.Device.Helper).W,5,5,0,[this,this.Aqi]);else{this.Ajm();A.
pe([this,this.AqG],this);}},AuW:function(){this.N.CT(A.jV);this.N.C6(A.aaL(A.ach.
AEn));this.N.Ce=[this,this.Azk];},CD:function(G){var B;C.H5.CD.call(this,G);if(A.
_GetAutoObject(A.Device.Device).Am.Lr()){A._GetAutoObject(A.Device.Device).AV(41
,true,A._GetAutoObject(A.Device.Device).Am.HO().toFixed(),0,null);this.Ey(this);
}else if(this.AAf){this.AAf=false;A.pe([this,this.A4L],this);}else if(!this.Le){
this.Le=A._NewObject(C.ASP,0);this.Le.A_1([this,this.ABw]);A._GetAutoObject(A.Device.
Helper).W.Gu();A._GetAutoObject(A.Device.Helper).AqW(A._GetAutoObject(A.Device.Helper
).W);A._GetAutoObject(A.Device.Helper).W.NB(this.Aty.AeE(6));this.Le.L4(this);if(
!A._GetAutoObject(A.Device.Helper).W.NaisIdMother)this.Ey(this);}},Ajm:function(
){A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var
Mm=A._GetAutoObject(A.Device.Device).Am.L9(0,A._GetAutoObject(A.Device.Helper).W.
Id);A._GetAutoObject(A.Device.Device).Tb(Mm);if(A._GetAutoObject(A.Device.Helper
).Anv()){if(A._GetAutoObject(A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.
Device).AV(50,true,A._GetAutoObject(A.Device.Device).Bt.HO().toFixed(),0,null);else{
var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.Id);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(A._GetAutoObject(
A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}A.
_GetAutoObject(A.Device.Helper).A73(A._GetAutoObject(A.Device.Helper).W.DateOfBirth
,true);},AqG:function(G){var B;if(!!this.Le)this.Le.AqG(this);},GK:function(G){if(
A._GetAutoObject(A.Device.Helper).Anv())this.Da.Y(true);else this.Da.Y(false);},
Aqi:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!At)return;
switch(At.Id){case 41:break;default:A.ab5("%s%e",AtH,At.Id);}},ABw:function(G){this.
L4(this);this.Afg(A._GetAutoObject(A.Device.Helper).AbP(A._GetAutoObject(A.Device.
Helper).W.AnimalType));this.JT(this.Dc);},Aqj:function(G){var F;C.H5.Aqj.call(this
,G);(F=this.Da.Q,F[2].call(F[0],this.Da.Aon));},A4L:function(G){A._GetAutoObject(
C.A7).Cc(79);},_Init:function(aArg){C.H5._Init.call(this,aArg);C.EaseOfDelivery.
_Init.call(this.EaseOfDelivery={I:this},0);C.BirthType._Init.call(this.BirthType={
I:this},0);C.Ac8._Init.call(this.Ac8={I:this},0);C.Rt._Init.call(this.Lu={I:this
},0);C.Tc._Init.call(this.Cq={I:this},0);C.BW._Init.call(this.G9={I:this},0);C.BW.
_Init.call(this.Ls={I:this},0);this.__proto__=C.ASO;var B;this.Du(C.AP6);this.Lu.
H(AlH);this.Lu.Af(true);this.Lu.T(A.aaR(A.acf.AC3));this.CJ.H(Adb);this.Cq.H(Adb
);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.Aez));this.Cq.AGe(true);this.G9.H(Adb);
this.G9.Af(true);this.G9.T(A.aaR(A.acf.Ar9));this.Ls.H(Adb);this.Ls.Af(true);this.
Ls.T(A.aaR(A.acf.Ag7));this.J(this.Lu,-4);this.J(this.Cq,-2);this.Iz(this.Ay,-1);
this.J(this.G9,-1);this.J(this.Ls,-1);this.EaseOfDelivery.Md(A._GetAutoObject(A.
Device.Helper).W);this.BirthType.Md(A._GetAutoObject(A.Device.Helper).W);this.Ac8.
Md(A._GetAutoObject(A.Device.Helper).W);this.Lu.FU([this,this.D2,this.Gv]);this.
Lu.Au([B=A._GetAutoObject(A.Device.Helper).W,B.ATq,B.An7]);this.Gq.Au([B=this.Ac8
,B.Cb,B.Cd]);this.Gq.CI(this.Ac8);this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Lz([
B=this.Cq,B.F0]);this.Cq.KF(A.aaL(A.ach.Edit));this.Cq.Act([B=A._GetAutoObject(A.
Device.Helper).W,B.AwJ,B.Rm]);this.G9.Au([B=this.BirthType,B.Cb,B.Cd]);this.G9.CI(
this.BirthType);this.Ls.Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.Ls.CI(this.EaseOfDelivery
);this.Init(aArg);},_Done:function(){this.__proto__=C.H5;this.EaseOfDelivery._Done(
);this.BirthType._Done();this.Ac8._Done();this.Lu._Done();this.Cq._Done();this.G9.
_Done();this.Ls._Done();C.H5._Done.call(this);},_ReInit:function(){C.H5._ReInit.
call(this);this.EaseOfDelivery._ReInit();this.BirthType._ReInit();this.Ac8._ReInit(
);this.Lu._ReInit();this.Cq._ReInit();this.G9._ReInit();this.Ls._ReInit();this.Lu.
T(A.aaR(A.acf.AC3));this.Cq.T(A.aaR(A.acf.Aez));this.G9.T(A.aaR(A.acf.Ar9));this.
Ls.T(A.aaR(A.acf.Ag7));},_Mark:function(D){var B;C.H5._Mark.call(this,D);if((B=this.
Le)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.EaseOfDelivery)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.BirthType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac8).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Lu)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Cq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.G9)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ls)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalLossDataScreen"
};C.ANd={Init:function(aArg){var B;A.zX([this,this.AL4],[B=A._GetAutoObject(A.Device.
Device),B.AFg,B.AJy],0);A.pe([this,this.AL4],this);},ALw:function(){var Be=null;
switch(A._GetAutoObject(A.Device.Device).Acg){case 0:Be=A._GetAutoObject(A.Device.
Helper).ADy();break;case 1:Be=A._GetAutoObject(A.Device.Helper).APo();break;case
2:Be=A._GetAutoObject(A.Device.Helper).MK();break;default:throw new Error(A0$+A.
_GetAutoObject(A.Device.Device).Acg.toFixed());}A._GetAutoObject(A.Device.Device
).Am.Bk(Be);},AL4:function(G){switch(A._GetAutoObject(A.Device.Device).Acg){case
0:this.Dm(A.aaR(A.acf.ASU));break;case 1:this.Dm(A.aaR(A.acf.BlE));break;case 2:
this.Dm(A.aaR(A.acf.AwA));break;default:A.ab5("%s",A0$+A._GetAutoObject(A.Device.
Device).Acg.toFixed());}},_Init:function(aArg){C.AmY._Init.call(this,aArg);this.
__proto__=C.ANd;this.Bor(C.AQk);this.Eo.Acp(A._NewObject(C.AP$,0));this.Init(aArg
);},_className:"Application::AnimalSearchDriedOffOverlay"};C.ASP={AAR:0,AdD:null
,Avy:null,Bfp:0,A4Z:0,A3T:0,Init:function(aArg){this.Bfp=A._GetAutoObject(A.Device.
Helper).W.Id;this.AdD=A._GetAutoObject(A.Device.Device).Am.Filter;this.AAR=A._GetAutoObject(
A.Device.Helper).W.NaisId;this.A3T=A._GetAutoObject(A.Device.Helper).W.AnimalType;
},L4:function(G){A._GetAutoObject(A.Device.Helper).W.An7(this.AAR);A._GetAutoObject(
A.Device.Helper).W.O7(true);switch(this.A3T){case 0:case 1:A._GetAutoObject(A.Device.
Helper).W.EF(0);break;case 2:A._GetAutoObject(A.Device.Helper).W.EF(2);break;default:
A.ab5("%s%e",Ay3,this.A3T);}},Ey:function(G){A._GetAutoObject(A.Device.Device).Am.
Bk(this.AdD);if(!!this.A4Z)this.Bh1();},AgE:function(G){A._GetAutoObject(A.Device.
Device).Am.Bk(null);},Bh1:function(){var Auz=A._NewObject(A.Device.Animal,0);var
Ad=A._GetAutoObject(A.Device.Device).Am.L9(0,this.Bfp);Auz.EP(Ad,A._GetAutoObject(
A.Device.Device).Am);Auz.Aw$(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);Auz.
Asy(false);Auz.Axo(Auz.LactationNumber+1);Auz.Cj(A._GetAutoObject(A.Device.Device
).Am);},AqG:function(G){this.A4Z++;var BzJ=A._GetAutoObject(A.Device.Converter).
BiI(A._GetAutoObject(A.Device.Helper).W.BirthType);if((this.A4Z<BzJ)&&(A._GetAutoObject(
A.Device.Helper).Akr(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)===false))A.
_GetAutoObject(A.Device.Device).AV(59,true,A.jV,0,[this,this.VE]);else this.Bei(
this);},VE:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(
!!At&&(At.PopupState===8))this.Bei(this);else if(!!At&&(At.PopupState===7))this.
ABw(this);},ABw:function(G){var B;var Ij=A._GetAutoObject(A.Device.Helper).W.AnimalType;
var Agj=A._GetAutoObject(A.Device.Helper).W.BirthType;var Bv=A._GetAutoObject(A.
Device.Helper).W.Breed;var Px=A._GetAutoObject(A.Device.Helper).W.DateOfBirth;var
AKF=A._GetAutoObject(A.Device.Helper).W.EaseOfDelivery;if(!!this.Avy)(B=this.Avy
)?B[1].call(B[0],this):null;A._GetAutoObject(A.Device.Helper).W.EF(Ij);A._GetAutoObject(
A.Device.Helper).W.AkR(Agj);A._GetAutoObject(A.Device.Helper).W.Og(Bv);A._GetAutoObject(
A.Device.Helper).W.Rm(Px);A._GetAutoObject(A.Device.Helper).W.AkT(AKF);},Bei:function(
G){this.Bh1();A._GetAutoObject(C.A7).FD();A._GetAutoObject(A.Device.Device).Am.Bk(
this.AdD);},A_1:function(E){if(A.aa0(this.Avy,E))return;this.Avy=E;},_Init:function(
aArg){this.__proto__=C.ASP;this.Init(aArg);A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.AdD)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Avy)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::NewAnimalMotherHelper"};C.ANt={Init:function(aArg){
var B;A.zX([this,this.BfN],[B=A._GetAutoObject(A.Device.Device),B.ATa,B.A1a],0);
this.BfN(this);},Cj:function(){A.ab5("%s",Buf);},EP:function(Adg){C.VT.EP.call(this
,Adg);var O;for(O=16;O>0;O--)this.Ii.Set(O,this.Ii.Get(O-1));this.Ii.Set(0,0);if(
this.CC<17)this.CC++;else A.ab5("%s",Bug);},AEu:function(Ek){switch(Ek){case 2048:
case 8192:case 1024:case 16384:case 131072:return false;default:return true;}},BfN:
function(G){this.EP(A._GetAutoObject(A.Device.Device).Avd);A.we(this,0);},_Init:
function(aArg){C.VT._Init.call(this,aArg);this.__proto__=C.ANt;this.Init(aArg);}
,_className:"Application::AutoActionsSelectableClass"};C.Avr={_Init:function(){C.
ANt._Init.call(this,0);},_ReInit:function(){},_variants:function(){return this;}
,_this:null};C.JW={C_:null,V:null,A8R:true,T:function(E){C.Jc.T.call(this,E);this.
V.R(E);},Dh:function(E){C.Jc.Dh.call(this,E);this.V.L(E);},Bow:function(E){if(this.
A8R===E)return;this.A8R=E;this.C_.Y(E);},_Init:function(aArg){C.Jc._Init.call(this
,aArg);A.acg.C_._Init.call(this.C_={I:this},0);C.CG._Init.call(this.V={I:this},0
);this.__proto__=C.JW;this.C_.DE(Buh);this.C_.DO(Bui);this.C_.L(A.jb.Bc);this.V.
A1(0x3F);this.V.H(Buj);this.V.A6(0x11);this.V.L(A.jb.Text);this.J(this.C_,0);this.
J(this.V,0);this.V.S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.HN));this.V.Co(A.aaL(A.
fl.Bi));},_Done:function(){this.__proto__=C.Jc;this.C_._Done();this.V._Done();C.
Jc._Done.call(this);},_ReInit:function(){C.Jc._ReInit.call(this);this.C_._ReInit(
);this.V._ReInit();this.V.S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.HN));this.V.Co(
A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Jc._Mark.call(this,D);if((B=this.C_).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoTableItem"};C.AP$={Ahj:null,Dg:null,AbN:null,Fq:null,Fe:
null,Init:function(aArg){var B;A.zX([this,this.A5C],[B=A._GetAutoObject(A.Device.
Device),B.AFg,B.AJy],0);A.pe([this,this.A5C],this);},Dh:function(E){C.YL.Dh.call(
this,E);this.Dg.L(E);},AFm:function(G){A.pe([this,this.A5C],this);},ABy:function(
G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q){Filter=(F=this.Q,F[1].
call(F[0])).Fc();FilterCriterion=(A.Device.Int32FilterCriterion.isPrototypeOf(B=
Filter.DN(1,4))?B:null);if(!!FilterCriterion)Filter.NE(FilterCriterion);A._GetAutoObject(
A.Device.Device).Am.Bk(Filter);}},C7:function(G){var B;var F;C.YL.C7.call(this,G
);if(!(F=this.Q,F[1].call(F[0]))){this.Dg.Ax(A.aaL(A.ach.Akg));return;}var BAq=(
A.Device.BoolFilterCriterion.isPrototypeOf(B=(F=this.Q,F[1].call(F[0])).DN(38,0)
)?B:null);var BcU=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(B=(F=this.Q,
F[1].call(F[0])).DN(14,0))?B:null);if(!!BAq)this.Dg.Ax(A.aaL(A.ach.ADN));else if(
!!BcU&&(BcU.A4===1))this.Dg.Ax(A.aaL(A.ach.AQO));else this.Dg.Ax(A.aaL(A.ach.Akg
));},A5C:function(G){var F;var Filter=null;var APc;switch(A._GetAutoObject(A.Device.
Device).Acg){case 0:Filter=A._GetAutoObject(A.Device.Helper).ADy();break;case 1:
Filter=A._GetAutoObject(A.Device.Helper).APo();break;case 2:Filter=A._GetAutoObject(
A.Device.Helper).MK();break;default:throw new Error(A0$+A._GetAutoObject(A.Device.
Device).Acg.toFixed());}var Ajq=this.AkL();if(Ajq>0){APc=A._NewObject(A.Device.Int32FilterCriterion
,0);APc.Initialize(1,4,Ajq,false);Filter.CY(APc);}if(!!this.Q)(F=this.Q,F[2].call(
F[0],Filter));this.AX.Afh(false);},OG:function(G){if(!this.AkL())this.AX.Afh(true
);this.Bb(this.AX);this.An();},Nc:function(G){this.AX.Afh(false);this.Bb(this.Ahj
);this.An();},_Init:function(aArg){C.YL._Init.call(this,aArg);C.ArS._Init.call(this.
Ahj={I:this},0);A.acg.Ap._Init.call(this.Dg={I:this},0);C.AbN._Init.call(this.AbN={
I:this},0);A.Core.BH._Init.call(this.Fq={I:this},0);A.Core.BH._Init.call(this.Fe={
I:this},0);this.__proto__=C.AP$;var B;this.H(Buk);this.AX.H(Bul);this.Uq.H(Bum);
this.Gy.Y(false);this.Ahj.H(Bun);this.Dg.H(Buo);this.AbN.Au(A._GetAutoObject(A.Device.
Device).Acg);this.Fq.Filter=6;this.Fe.Filter=7;this.Iz(this.A$,-1);this.J(this.Ahj
,-1);this.J(this.Dg,-1);this.Ahj.CI(this.AbN);this.Ahj.Au([B=this.AbN,B.Cb,B.Cd]
);this.Dg.Ax(A.aaL(A.ach.Akg));this.Fq.BI=[this,this.OG];this.Fe.BI=[this,this.Nc
];this.Init(aArg);},_Done:function(){this.__proto__=C.YL;this.Ahj._Done();this.Dg.
_Done();this.AbN._Done();this.Fq._Done();this.Fe._Done();C.YL._Done.call(this);}
,_ReInit:function(){C.YL._ReInit.call(this);this.Ahj._ReInit();this.Dg._ReInit();
this.AbN._ReInit();this.Fq._ReInit();this.Fe._ReInit();},_Mark:function(D){var B;
C.YL._Mark.call(this,D);if((B=this.Ahj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbN)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::HeaderSearchAnimalDriedOff"};C.AbN={Afc:null
,Init:function(aArg){var B;A.zX([this,this.Bfr],[B=A._GetAutoObject(A.Device.Device
),B.AFg,B.AJy],0);A.pe([this,this.Bfr],this);},Dx:function(){return 3;},Au:function(
E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axv(E);},ADx:function(
aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return null;return this.Afc.Atn(aIndex
);},ADz:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return-1;return this.
Afc.Ato(aIndex);},Bfr:function(G){this.Q=A._GetAutoObject(A.Device.Device).Acg;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.Afc._Init.call(this.Afc={I:this},0);this.__proto__=C.AbN;this.BL.Set(0,
0);this.BL.Set(1,1);this.BL.Set(2,2);this.Init(aArg);},_Done:function(){this.__proto__=
C.Cp;this.Afc._Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(
this);this.Afc._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=
this.Afc)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::FilterDriedOffSelection"
};C.AQk={Eu:null,I0:null,_Init:function(aArg){C.EE._Init.call(this,aArg);C.CG._Init.
call(this.Eu={I:this},0);A.acg.Text._Init.call(this.I0={I:this},0);this.__proto__=
C.AQk;this.H(Ou);this.Background.H(Ou);this.Eu.H(AI3);this.Eu.R(A.aaR(A.acf.A79)
);this.Eu.A6(0x12);this.Eu.L(A.jb.Text);this.I0.A1(0x3F);this.I0.H(AI4);this.I0.
Hp(5);this.I0.A6(0x14);this.I0.R(A.aaR(A.acf.AHo));this.I0.L(A.jb.Text);this.J(this.
Eu,0);this.J(this.I0,0);this.Eu.S(A.aaL(A.fl.Ag));this.Eu.AZ(A.aaL(A.fl.HN));this.
Eu.Co(A.aaL(A.fl.Bi));this.I0.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=
C.EE;this.Eu._Done();this.I0._Done();C.EE._Done.call(this);},_ReInit:function(){
C.EE._ReInit.call(this);this.Eu._ReInit();this.I0._ReInit();this.Eu.R(A.aaR(A.acf.
A79));this.I0.R(A.aaR(A.acf.AHo));this.Eu.S(A.aaL(A.fl.Ag));this.Eu.AZ(A.aaL(A.fl.
HN));this.Eu.Co(A.aaL(A.fl.Bi));this.I0.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;C.EE._Mark.call(this,D);if((B=this.Eu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
I0)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineMotherSelectSmall"
};C.MotherScanScreen={Kb:null,Bhx:function(){if(A._GetAutoObject(A.Device.Helper
).W.NaisId>0)this.Bgb(this);else A._GetAutoObject(A.Device.Device).AV(63,true,A.
jV,0,[this,this.VE]);},Bgb:function(G){A._GetAutoObject(C.A7).FD();},VE:function(
G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if((!!At&&(At.Id===63)
)&&(At.PopupState===7))this.Bgb(this);},_Init:function(aArg){C.My._Init.call(this
,aArg);A.acg.Text._Init.call(this.Kb={I:this},0);this.__proto__=C.MotherScanScreen;
this.Du(C.AP_);this.Jr.H(Bup);this.Jr.Ak2(2);this.AcW.Y(false);this.ASu=12;this.
Number.H(Buq);this.Number.R(A.aaR(A.acf.Bat));this.A59=false;this.Kb.H(Bur);this.
Kb.Hp(5);this.Kb.LC(true);this.Kb.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.
aaR(A.acf.ACh));this.Kb.L(A.jb.Text);this.Iz(this.Jr,-1);this.Iz(this.I5,-1);this.
Iz(this.AcW,-1);this.J(this.Kb,0);this.Kb.S(A.aaL(A.fl.Ag));},_Done:function(){this.
__proto__=C.My;this.Kb._Done();C.My._Done.call(this);},_ReInit:function(){C.My._ReInit.
call(this);this.Kb._ReInit();this.Number.R(A.aaR(A.acf.Bat));this.Kb.R(((A.aaR(A.
acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.ACh));this.Kb.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.My._Mark.call(this,D);if((B=this.Kb)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::MotherScanScreen"};C.AP_={_Init:function(aArg){C.ArD.
_Init.call(this,aArg);this.__proto__=C.AP_;this.DT.EF(1);},_className:"Application::HeaderScannedCowId"
};C.Jr={Ab9:null,Ab8:null,Ab7:null,QZ:null,CountryToString:null,Atq:0,CS:function(
){this.An();},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.QZ.R(this.CountryToString.
LJ(A._GetAutoObject(A.Device.Converter).A8v(A._GetAutoObject(A.Device.Device).Language
))+Bus);},Ak2:function(E){if(this.Atq===E)return;this.Atq=E;var bitmap=null;var A2W=
But;var A2V=null;var A2X=false;switch(E){case 0:bitmap=A.aaL(A.ach.ArQ);break;case
1:{bitmap=A.aaL(A.ach.ARr);A2W=Buu;A2V=A.aaL(A.fl.Ak);A2X=true;}break;case 2:{bitmap=
A.aaL(A.ach.ARs);A2W=Buv;A2V=A.aaL(A.fl.Bi);A2X=true;}break;default:throw new Error(
Buw+E.toFixed());}this.Ab7.Ax(bitmap);this.Ab8.Ax(bitmap);this.Ab9.Ax(bitmap);this.
QZ.H(A.abJ(this.QZ.M,A2W));this.QZ.S(A2V);this.QZ.Y(A2X);this.H(A.abK(this.M,bitmap.
FrameSize));},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Ab9={I:this},0);A.acg.Ap._Init.call(this.Ab8={I:this},0);A.acg.Ap._Init.
call(this.Ab7={I:this},0);A.acg.Text._Init.call(this.QZ={I:this},0);A.Device.CountryToString.
_Init.call(this.CountryToString={I:this},0);this.__proto__=C.Jr;this.H(AJo);this.
Ab9.A1(0x3);this.Ab9.H(AJo);this.Ab9.L(A.jb.Ie);this.Ab9.Cx(2);this.Ab8.A1(0x3);
this.Ab8.H(AJo);this.Ab8.L(A.jb.Aeu);this.Ab8.Cx(1);this.Ab7.A1(0x3);this.Ab7.H(
AJo);this.Ab7.L(A.jb.Text);this.Ab7.Cx(0);this.QZ.A1(0x14);this.QZ.H(Bux);this.QZ.
L(0xFF020202);this.QZ.Y(false);this.J(this.Ab9,0);this.J(this.Ab8,0);this.J(this.
Ab7,0);this.J(this.QZ,0);this.Ab9.Ax(A.aaL(A.ach.ArQ));this.Ab8.Ax(A.aaL(A.ach.ArQ
));this.Ab7.Ax(A.aaL(A.ach.ArQ));this.QZ.S(A.aaL(A.fl.Ak));},_Done:function(){this.
__proto__=A.Core.P;this.Ab9._Done();this.Ab8._Done();this.Ab7._Done();this.QZ._Done(
);this.CountryToString._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Ab9._ReInit();this.Ab8._ReInit();this.Ab7._ReInit(
);this.QZ._ReInit();this.CountryToString._ReInit();this.QZ.S(A.aaL(A.fl.Ak));this.
CS();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ab9)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ab8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ab7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.QZ)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderImage"
};C.Atq={Transponder:0,BHF:1,BHG:2};C.AP6={Ap:null,Dh:function(E){C.BT.Dh.call(this
,E);this.Ap.L(E);},_Init:function(aArg){C.BT._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Ap={I:this},0);this.__proto__=C.AP6;this.Ap.H(AtR);this.J(this.Ap,0);this.
Ap.Ax(A.aaL(A.ach.APX));},_Done:function(){this.__proto__=C.BT;this.Ap._Done();C.
BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.call(this);this.Ap._ReInit(
);},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderNewAnimalLoss"};C.SetSaveNaisIdScreen={
Ip:0,Aa1:4,Amw:function(G){C.Rs.Amw.call(this,G);if(A._GetAutoObject(A.Device.Helper
).BeY()){this.Ip=A._GetAutoObject(A.Device.Helper).W8.Id;var AiW=A._GetAutoObject(
A.Device.Helper).A8t(this.Ip,A._GetAutoObject(A.Device.Helper).W);if(AiW){A._GetAutoObject(
A.Device.Device).AV(21,true,A._GetAutoObject(A.Device.Converter).Ach(this.Ip),0,[
this,this.VE]);return;}AiW=A._GetAutoObject(A.Device.Helper).Bk5(this.Ip,A._GetAutoObject(
A.Device.Helper).W);if(AiW&&(A._GetAutoObject(A.Device.Helper).W.TransponderId!==
this.Ip)){A._GetAutoObject(A.Device.Device).AV(25,true,A._GetAutoObject(A.Device.
Converter).Ayt(this.Ip),0,[this,this.VE]);return;}this.Aa1=A._GetAutoObject(A.Device.
Helper).AR5(this.Ip);switch(this.Aa1){case 0:A._GetAutoObject(A.Device.Device).AV(
45,true,this.Ip.toFixed().length.toFixed(),0,[this,this.VE]);break;case 1:case 2:{
var BG=A._GetAutoObject(A.Device.Converter).Aov(this.Ip);A._GetAutoObject(A.Device.
Device).AV(46,true,BG.toFixed(),0,[this,this.VE]);}break;case 3:this.Bhp();break;
default:throw new Error(AIR+this.Aa1.toFixed());}}},Ey:function(G){A._GetAutoObject(
C.A7).FD();},VE:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null
);if(!!At)switch(At.PopupState){case 4:if(this.Aa1===2)this.Bhp();else A._GetAutoObject(
A.Device.Device).Ah6();break;case 5:this.Ey(this);break;default:;}},Bhp:function(
){A._GetAutoObject(A.Device.Helper).W.Ny(this.Ip);if(!A._GetAutoObject(A.Device.
Helper).W.TransponderId)A._GetAutoObject(A.Device.Helper).W.NA(this.Ip);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(A.Device.
Device).AV(68,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),0,null
);this.Ey(this);},_Init:function(aArg){C.Rs._Init.call(this,aArg);this.__proto__=
C.SetSaveNaisIdScreen;this.N.Y(true);this.Du(C.IV);this.Number.R(A.aaR(A.acf.Ban
));this.Jr.H(Buy);this.I5.H(Buz);this.Ak2(1);this.N.CF=[this,this.Ey];this.N.C5(
A.aaL(A.ach.E6));},_ReInit:function(){C.Rs._ReInit.call(this);this.Number.R(A.aaR(
A.acf.Ban));},_className:"Application::SetSaveNaisIdScreen"};C.AOJ={L4:function(
G){C.Arm.L4.call(this,G);A.pe([this,this.BDk],this);},BDk:function(G){this.JT(this.
Ei);},_Init:function(aArg){C.Arm._Init.call(this,aArg);this.__proto__=C.AOJ;},_className:
"Application::EditAnimalDataNaisIdScreen"};C.U$={Animal:null,WhereAboutsToString:
null,Ge:function(aIndex){return this.WhereAboutsToString.BU(this.C9(aIndex));},Au:
function(E){C.Cp.Au.call(this,E);if(!!this.Animal)this.Animal.NB(E);},A5K:function(
G){if(!!this.Animal)this.Q=this.Animal.WhereAbouts;else this.Q=0;A.abo([this,this.
Cb,this.Cd],0);},Md:function(E){var B;if(this.Animal===E)return;if(!!this.Animal
)A.z$([this,this.A5K],[B=this.Animal,B.AwW,B.NB],0);this.Animal=E;if(!!this.Animal
)A.zX([this,this.A5K],[B=this.Animal,B.AwW,B.NB],0);A.pe([this,this.A5K],this);}
,_Init:function(aArg){C.Cp._Init.call(this,aArg);A.Device.WhereAboutsToString._Init.
call(this.WhereAboutsToString={I:this},0);this.__proto__=C.U$;this.BL.Set(0,1);this.
BL.Set(1,2);this.BL.Set(2,3);this.BL.Set(3,4);this.BL.Set(4,5);},_Done:function(
){this.__proto__=C.Cp;this.WhereAboutsToString._Done();C.Cp._Done.call(this);},_ReInit:
function(){C.Cp._ReInit.call(this);this.WhereAboutsToString._ReInit();},_Mark:function(
D){var B;C.Cp._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.WhereAboutsToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WhereaboutsArray"
};C.Va={Dx:function(){return 6;},_Init:function(aArg){C.U$._Init.call(this,aArg);
this.__proto__=C.Va;this.BL.Set(0,0);this.BL.Set(1,1);this.BL.Set(2,2);this.BL.Set(
3,3);this.BL.Set(4,4);this.BL.Set(5,5);},_className:"Application::WhereaboutsLiving"
};C.Ac8={Dx:function(){return 5;},_Init:function(aArg){C.U$._Init.call(this,aArg
);this.__proto__=C.Ac8;this.BL.Set(0,6);this.BL.Set(1,7);this.BL.Set(2,8);this.BL.
Set(3,9);this.BL.Set(4,10);},_className:"Application::WhereaboutsLoss"};C.Aed={AnimalIdAutoGenerationMethodToString:
null,Init:function(aArg){var B;A.zX([this,this.BdD],[B=A._GetAutoObject(A.Device.
Device),B.ATb,B.A1b],0);A.pe([this,this.BdD],this);},Dx:function(){return 2;},C9:
function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.AnimalIdAutoGenerationMethodToString.
BU(aIndex);},D0:function(A8){return A8;},H_:function(){return 1;},Au:function(E){
C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).AwZ(E);},BdD:function(G){
this.Q=A._GetAutoObject(A.Device.Device).AgX;A.abo([this,this.Cb,this.Cd],0);},_Init:
function(aArg){C.AC._Init.call(this,aArg);A.Device.AnimalIdAutoGenerationMethodToString.
_Init.call(this.AnimalIdAutoGenerationMethodToString={I:this},0);this.__proto__=
C.Aed;this.Init(aArg);},_Done:function(){this.__proto__=C.AC;this.AnimalIdAutoGenerationMethodToString.
_Done();C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.
AnimalIdAutoGenerationMethodToString._ReInit();},_Mark:function(D){var B;C.AC._Mark.
call(this,D);if((B=this.AnimalIdAutoGenerationMethodToString)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalIDAutoAssigmentMode"};C.AHc={FQ:null
,ED:null,EartagNrAssignmentMode:null,Fq:null,Fe:null,HL:null,AX:null,Kw:null,Ns:
null,A_:0,AM:0,Init:function(aArg){},Aj:function(Ae){C.Ej.Aj.call(this,Ae);if(this.
A_===1){if(this.Hn){this.AX.FT(A.jb.CM);this.HL.CX(A.jb.CM);this.Background.L(A.
jb.CW);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CW);this.HL.CX(A.jb.CW);this.Background.
L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Hn){this.AX.FT(A.jb.CM);this.HL.CX(
A.jb.CM);}else{this.AX.FT(A.jb.CW);this.HL.CX(A.jb.CW);}this.Bb(null);}this.Ns.L(
this.V.AR);},H3:function(G){C.Ej.H3.call(this,G);if(!this.A_)this.F0(this);else this.
Hf(this);},DL:function(G){var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.
N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.
N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(
F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=
null;}break;default:this.FQ.Alc((F=this.N,F[1].call(F[0])));}},F0:function(G){this.
Ez(1);},Hf:function(G){this.Ez(0);},Ez:function(ES){var F;if(!this.A_&&!!this.N)
this.FQ.AjY((F=this.N,F[1].call(F[0])));this.A_=ES;if(this.A_<0)this.A_=0;else if(
this.A_>1)this.A_=1;switch(this.A_){case 0:this.Bb(null);break;case 1:{this.Bb(this.
AX);if(!this.AM)this.AX.Ta(2);else this.AX.Ta(7);}break;default:throw new Error(
AtT+this.A_.toFixed());}this.DL(this);this.An();},By:function(E){if(this.AM===E)
return;this.AM=E;},OG:function(G){this.ABH(2);},Nc:function(G){this.ABH(7);},ABH:
function(GD){var B;var AzZ=(A.Core.P.isPrototypeOf(B=this.AW)?B:null);if(!!AzZ){
var AAT=(A.Core.P.isPrototypeOf(B=this.Q1(AzZ,GD,0x15))?B:null);if(!!AAT){this.Bb(
AAT);return true;}}return false;},Agq:function(G){var F;if(!this.ED||!this.EartagNrAssignmentMode
)return;switch((F=this.EartagNrAssignmentMode,F[1].call(F[0]))){case 0:this.Ns.Ax(
A._GetAutoObject(A.Device.Converter).Anl(2));break;case 1:this.Ns.Ax(A._GetAutoObject(
A.Device.Converter).Anl((F=this.ED,F[1].call(F[0]))));break;default:throw new Error(
BbI+(F=this.EartagNrAssignmentMode,F[1].call(F[0])).toFixed());}A.pe([this,this.
A5g],this);},A5g:function(G){var B;var F;if(!this.ED||!this.EartagNrAssignmentMode
){this.Kw.Afj(null);return;}switch((F=this.EartagNrAssignmentMode,F[1].call(F[0]
))){case 0:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.AnT,B.Apa]);this.Kw.
Afj([B=A._GetAutoObject(A.Device.Device),B.AFc,B.AJv]);}break;case 1:switch((F=this.
ED,F[1].call(F[0]))){case 1:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.AwM
,B.Azc]);this.Kw.Afj([B=A._GetAutoObject(A.Device.Device),B.ATg,B.A1c]);}break;case
0:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.AwN,B.Azd]);this.Kw.Afj([B=
A._GetAutoObject(A.Device.Device),B.ATh,B.A1d]);}break;case 2:{this.AX.Au([B=A._GetAutoObject(
A.Device.Device),B.AnT,B.Apa]);this.Kw.Afj([B=A._GetAutoObject(A.Device.Device),
B.AFc,B.AJv]);}break;default:throw new Error(BuA+(F=this.ED,F[1].call(F[0])).toFixed(
));}break;default:throw new Error(BbI+(F=this.EartagNrAssignmentMode,F[1].call(F[
0])).toFixed());}},UL:function(E){if(A.aaZ(this.ED,E))return;if(!!this.ED)A.z$([
this,this.Agq],this.ED,0);this.ED=E;if(!!E)A.zX([this,this.Agq],this.ED,0);if(!!
E)A.pe([this,this.Agq],this);},AkS:function(E){if(A.aaZ(this.EartagNrAssignmentMode
,E))return;if(!!this.EartagNrAssignmentMode)A.z$([this,this.Agq],this.EartagNrAssignmentMode
,0);this.EartagNrAssignmentMode=E;if(!!E)A.zX([this,this.Agq],this.EartagNrAssignmentMode
,0);if(!!E)A.pe([this,this.Agq],this);},UF:function(){return this.AM;},_Init:function(
aArg){C.Ej._Init.call(this,aArg);A.Core.BH._Init.call(this.Fq={I:this},0);A.Core.
BH._Init.call(this.Fe={I:this},0);C.ArS._Init.call(this.HL={I:this},0);C.Awm._Init.
call(this.AX={I:this},0);C.AvC._Init.call(this.Kw={I:this},0);A.acg.Ap._Init.call(
this.Ns={I:this},0);this.__proto__=C.AHc;var B;this.H(Tv);this.V.Aq(false);this.
V.R(AtJ);this.V.L(A.jb.Bm);this.Fq.Filter=6;this.Fe.Filter=7;this.HL.H(BuB);this.
AX.H(BuC);this.Ns.H(BuD);this.J(this.HL,0);this.J(this.AX,0);this.J(this.Ns,0);this.
FQ=A._NewObject(C.AeO,0);this.Fq.BI=[this,this.OG];this.Fe.BI=[this,this.Nc];this.
HL.CI(this.Kw);this.HL.Au([B=this.Kw,B.Cb,B.Cd]);this.AX.Au([this,this.UF,this.By
]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.Fq._Done();this.Fe.
_Done();this.HL._Done();this.AX._Done();this.Kw._Done();this.Ns._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.Fq._ReInit();this.Fe.
_ReInit();this.HL._ReInit();this.AX._ReInit();this.Kw._ReInit();this.Ns._ReInit(
);},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.ED)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.EartagNrAssignmentMode)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Kw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ns)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemIDAutoGeneration"};C.AOz={WM:
null,Zv:null,Zs:null,Ux:null,Init:function(aArg){this.Bb(this.WM);},AE6:function(
G){var Bfn=(C.AnJ.isPrototypeOf(G)?G:null);if(!!Bfn)A._GetAutoObject(A.Device.Device
).AV(Bfn.AdX,true,A.jV,0,null);},DG:function(G){if((this.Cs.CR===7)&&(this.AW===
this.Ux))A._GetAutoObject(A.Device.Device).AV(10,true,A.jV,0,null);else if((this.
Cs.CR===6)&&(this.AW===this.Ux))A._GetAutoObject(C.A7).Cc(91);C.En.DG.call(this,
G);},_Init:function(aArg){C.En._Init.call(this,aArg);C.AnJ._Init.call(this.WM={I:
this},0);C.AnJ._Init.call(this.Zv={I:this},0);C.AnJ._Init.call(this.Zs={I:this},
0);C.AnJ._Init.call(this.Ux={I:this},0);this.__proto__=C.AOz;this.Du(C.APL);this.
WM.H(HC);this.WM.Af(true);this.WM.T(A.aaR(A.acf.Ah5));this.WM.Bh(false);this.WM.
AdX=79;this.Zv.H(Pr);this.Zv.Af(true);this.Zv.T(A.aaR(A.acf.BaG));this.Zv.Bh(true
);this.Zv.AdX=77;this.Zs.H(AaB);this.Zs.Af(true);this.Zs.T(A.aaR(A.acf.A74));this.
Zs.Bh(false);this.Zs.AdX=78;this.Ux.H(AlI);this.Ux.Af(true);this.Ux.T(A.aaR(A.acf.
About));this.Ux.Bh(true);this.Ux.AdX=3;this.J(this.WM,-1);this.J(this.Zv,-1);this.
J(this.Zs,-1);this.J(this.Ux,-1);this.WM.AQ=[this,this.AE6];this.Zv.AQ=[this,this.
AE6];this.Zs.AQ=[this,this.AE6];this.Ux.AQ=[this,this.AE6];this.Init(aArg);},_Done:
function(){this.__proto__=C.En;this.WM._Done();this.Zv._Done();this.Zs._Done();this.
Ux._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this);this.
WM._ReInit();this.Zv._ReInit();this.Zs._ReInit();this.Ux._ReInit();this.WM.T(A.aaR(
A.acf.Ah5));this.Zv.T(A.aaR(A.acf.BaG));this.Zs.T(A.aaR(A.acf.A74));this.Ux.T(A.
aaR(A.acf.About));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=this.WM
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zv)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Zs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ux)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceInfoScreen"};C.APL={_Init:function(aArg){C.Kz.
_Init.call(this,aArg);this.__proto__=C.APL;this.Text.R(A.aaR(A.acf.Info));},_ReInit:
function(){C.Kz._ReInit.call(this);this.Text.R(A.aaR(A.acf.Info));},_className:"Application::HeaderDeviceInfoMenu"
};C.AOx={FactoryResetScope:null,UA:null,WI:null,UC:null,Init:function(aArg){this.
Bb(this.UA);A.pe([this,this.M3],this);},BlO:function(G){switch(this.FactoryResetScope.
C9(this.FactoryResetScope.Q)){case 1:A._GetAutoObject(A.Device.Device).AV(33,true
,A.jV,0,[this,this.A41]);break;case 0:A._GetAutoObject(A.Device.Device).AV(7,true
,A.jV,0,[this,this.A41]);break;case 2:A._GetAutoObject(A.Device.Device).AV(115,true
,A.jV,0,[this,this.A41]);break;default:A.ab5("%s%i",BuE,this.FactoryResetScope.Q
);}},A41:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!
!At&&(At.PopupState===7))switch(At.Id){case 7:{A._GetAutoObject(A.Device.Device).
BpU();A._GetAutoObject(A.Device.Device).AV(8,true,A.jV,0,null);A._GetAutoObject(
C.A7).Cc(37);}break;case 33:{A._GetAutoObject(A.Device.Helper).BpT();A._GetAutoObject(
A.Device.Device).Asv(0);A._GetAutoObject(A.Device.Device).Asw(0);A._GetAutoObject(
A.Device.Device).Asx(0);A._GetAutoObject(A.Device.Device).AsB(0);A._GetAutoObject(
A.Device.Device).AsC(0);A._GetAutoObject(A.Device.Device).AsD(0);A._GetAutoObject(
A.Device.Device).UJ(5);A._GetAutoObject(A.Device.Device).Axc(0);A._GetAutoObject(
A.Device.Device).Axd(0);A._GetAutoObject(A.Device.Device).Axe(0);A._GetAutoObject(
A.Device.Device).Axw(1);A._GetAutoObject(A.Device.Device).Axx(1);A._GetAutoObject(
A.Device.Device).Axy(1);A._GetAutoObject(A.Device.Device).AV(34,true,A.jV,0,null
);}break;case 115:{A._GetAutoObject(A.Device.Device).BpS();A._GetAutoObject(A.Device.
Device).AV(116,true,A.jV,0,null);A._GetAutoObject(C.A7).Cc(37);}break;default:A.
ab5("%s%e",AIS,At.Id);}},_Init:function(aArg){C.En._Init.call(this,aArg);C.FactoryResetScope.
_Init.call(this.FactoryResetScope={I:this},0);C.Nx._Init.call(this.UA={I:this},0
);C.Nx._Init.call(this.WI={I:this},0);C.BW._Init.call(this.UC={I:this},0);this.__proto__=
C.AOx;var B;this.Du(C.APJ);this.UA.H(HC);this.UA.Af(true);this.UA.T(A.aaR(A.acf.
AC5));this.UA.Bh(false);this.UA.Nz(93);this.WI.H(Pr);this.WI.Af(true);this.WI.T(
A.aaR(A.acf.Aec));this.WI.Bh(true);this.WI.Nz(92);this.UC.H(A0_);this.UC.Af(true
);this.UC.Bm_(true);this.UC.T(A.aaR(A.acf.A7v));this.UC.Bh(false);this.J(this.UA
,-1);this.J(this.WI,-1);this.J(this.UC,-1);this.UA.AQ=[B=this.UA,B.ND];this.WI.AQ=[
B=this.WI,B.ND];this.UC.AQ=[this,this.BlO];this.UC.Au([B=this.FactoryResetScope,
B.Cb,B.Cd]);this.UC.CI(this.FactoryResetScope);this.Init(aArg);},_Done:function(
){this.__proto__=C.En;this.FactoryResetScope._Done();this.UA._Done();this.WI._Done(
);this.UC._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this
);this.FactoryResetScope._ReInit();this.UA._ReInit();this.WI._ReInit();this.UC._ReInit(
);this.UA.T(A.aaR(A.acf.AC5));this.WI.T(A.aaR(A.acf.Aec));this.UC.T(A.aaR(A.acf.
A7v));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=this.FactoryResetScope
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UA)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.WI)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UC)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceDataManagementScreen"};C.APJ={_Init:function(
aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APJ;this.Text.R(A.aaR(A.acf.AC6
));},_ReInit:function(){C.Kz._ReInit.call(this);this.Text.R(A.aaR(A.acf.AC6));},
_className:"Application::HeaderDeviceDatamanagementMenu"};C.ArF={Rb:null,Wx:null
,_Init:function(aArg){C.Uh._Init.call(this,aArg);C.CG._Init.call(this.Rb={I:this
},0);C.CG._Init.call(this.Wx={I:this},0);this.__proto__=C.ArF;this.Rb.H(BuF);this.
Rb.R(A.aaR(A.acf.Bay));this.Rb.A6(0x12);this.Rb.L(A.jb.Text);this.Wx.H(BbD);this.
Wx.R(A.aaR(A.acf.Aoy));this.Wx.L(A.jb.Text);this.J(this.Rb,0);this.J(this.Wx,0);
this.Rb.S(A.aaL(A.fl.Ag));this.Rb.AZ(A.aaL(A.fl.Ak));this.Rb.Co(A.aaL(A.fl.Bi));
this.Wx.S(A.aaL(A.fl.Ag));this.Wx.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=
C.Uh;this.Rb._Done();this.Wx._Done();C.Uh._Done.call(this);},_ReInit:function(){
C.Uh._ReInit.call(this);this.Rb._ReInit();this.Wx._ReInit();this.Rb.R(A.aaR(A.acf.
Bay));this.Wx.R(A.aaR(A.acf.Aoy));this.Rb.S(A.aaL(A.fl.Ag));this.Rb.AZ(A.aaL(A.fl.
Ak));this.Rb.Co(A.aaL(A.fl.Bi));this.Wx.S(A.aaL(A.fl.Ag));this.Wx.AZ(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.Uh._Mark.call(this,D);if((B=this.Rb)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Wx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdAnimalInfosGenderType"
};C.AQf={Rc:null,_Init:function(aArg){C.Uh._Init.call(this,aArg);C.CG._Init.call(
this.Rc={I:this},0);this.__proto__=C.AQf;this.Rc.H(BuG);this.Rc.R(A.aaR(A.acf.UE
));this.Rc.A6(0x12);this.Rc.L(A.jb.Text);this.J(this.Rc,0);this.Rc.S(A.aaL(A.fl.
Ag));this.Rc.AZ(A.aaL(A.fl.Ak));this.Rc.Co(A.aaL(A.fl.Bi));},_Done:function(){this.
__proto__=C.Uh;this.Rc._Done();C.Uh._Done.call(this);},_ReInit:function(){C.Uh._ReInit.
call(this);this.Rc._ReInit();this.Rc.R(A.aaR(A.acf.UE));this.Rc.S(A.aaL(A.fl.Ag)
);this.Rc.AZ(A.aaL(A.fl.Ak));this.Rc.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;
C.Uh._Mark.call(this,D);if((B=this.Rc)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdAnimalInfosShortNaisId"};C.Aq_={IW:null,Ab0:null,Ec:null
,Bl:function(aSize){C.Nj.Bl.call(this,aSize);this.IW.H([this.GC.M[2],0,this.GC.M[
2]+(((aSize[0]*20)/100)|0),aSize[1]]);this.Ec.H([this.IW.M[2]-1,0,this.IW.M[2]+1
,aSize[1]]);this.Ab0.H([this.IW.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Nj.
Aj.call(this,Ae);this.Ab0.L(this.GC.AR);this.IW.L(this.GC.AR);},Ci:function(Ad){
C.Nj.Ci.call(this,Ad);if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Ij=this.AY.
Anm(Ad,14);var Aus=this.AY.APs(Ad,7);this.IW.Ax(A._GetAutoObject(A.Device.Converter
).Anl(Aus));this.Ab0.Ax(A._GetAutoObject(A.Device.Converter).A6c(Ij));this.An();
}},_Init:function(aArg){C.Nj._Init.call(this,aArg);A.acg.Ap._Init.call(this.IW={
I:this},0);A.acg.Ap._Init.call(this.Ab0={I:this},0);A.acg.AL._Init.call(this.Ec={
I:this},0);this.__proto__=C.Aq_;this.IW.H(BbF);this.IW.L(A.jb.Text);this.Ab0.H(BuH
);this.Ab0.L(A.jb.Text);this.Ec.H(BuI);this.Ec.L(A.jb.Bc);this.J(this.IW,0);this.
J(this.Ab0,0);this.J(this.Ec,0);this.IW.Ax(A.aaL(A.aci.T$));this.Ab0.Ax(A.aaL(A.
aci.T$));},_Done:function(){this.__proto__=C.Nj;this.IW._Done();this.Ab0._Done();
this.Ec._Done();C.Nj._Done.call(this);},_ReInit:function(){C.Nj._ReInit.call(this
);this.IW._ReInit();this.Ab0._ReInit();this.Ec._ReInit();},_Mark:function(D){var
B;C.Nj._Mark.call(this,D);if((B=this.IW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ab0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::CalfListAnimalInfosGenderTypeItem"};C.ANN={Z9:null,Bl:
function(aSize){C.Nj.Bl.call(this,aSize);this.Z9.H([this.GC.M[2],0,aSize[0],aSize[
1]]);},Aj:function(Ae){C.Nj.Aj.call(this,Ae);this.Z9.L(this.GC.AR);},Ci:function(
Ad){C.Nj.Ci.call(this,Ad);if(!this.AY)return;this.Hu=Ad;if(!!this.AY){var Kn=this.
AY.K2(Ad,26);if(Kn>0)this.Z9.R(A.ab2(Kn.toFixed(),5));else this.Z9.R(RJ);this.An(
);}},_Init:function(aArg){C.Nj._Init.call(this,aArg);A.acg.Text._Init.call(this.
Z9={I:this},0);this.__proto__=C.ANN;this.Z9.H(BuJ);this.J(this.Z9,0);this.Z9.S(A.
aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Nj;this.Z9._Done();C.Nj._Done.
call(this);},_ReInit:function(){C.Nj._ReInit.call(this);this.Z9._ReInit();this.Z9.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Nj._Mark.call(this,D);if((B=this.Z9
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListAnimalInfosShortNaisIdItem"
};C.ASH={Ap:null,Aj:function(Ae){C.Afd.Aj.call(this,Ae);this.Ap.L(this.Text.AR);
},_Init:function(aArg){C.Afd._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={
I:this},0);this.__proto__=C.ASH;this.Text.H(BuK);this.Ap.H(A05);this.J(this.Ap,0
);this.Ap.Ax(A.aaL(A.ach.AcA));},_Done:function(){this.__proto__=C.Afd;this.Ap._Done(
);C.Afd._Done.call(this);},_ReInit:function(){C.Afd._ReInit.call(this);this.Ap._ReInit(
);},_Mark:function(D){var B;C.Afd._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::NaisIDReadonlyElectronic"};C.YK={Text:
null,Dg:null,AP:null,Gy:null,D4:null,A$:null,Init:function(aArg){var B;A.zX([this
,this.NK],[B=A._GetAutoObject(A.Device.Device),B.AE_,B.AJs],0);A.zV([this,this.NK
],A._GetAutoObject(A.Device.Device).Am,0);A.pe([this,this.NK],this);},Dh:function(
E){C.BT.Dh.call(this,E);this.Dg.L(E);this.Text.L(E);this.Gy.L(E);this.D4.ZK(E);}
,WZ:function(E){C.BT.WZ.call(this,E);this.D4.CX(E);},DY:function(G){this.D4.T(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},NK:function(s){this.DY(s);}
,_Init:function(aArg){C.BT._Init.call(this,aArg);C.CG._Init.call(this.Text={I:this
},0);A.acg.Ap._Init.call(this.Dg={I:this},0);A.acg.C_._Init.call(this.AP={I:this
},0);A.acg.Ap._Init.call(this.Gy={I:this},0);C.D4._Init.call(this.D4={I:this},0);
A.acg.C_._Init.call(this.A$={I:this},0);this.__proto__=C.YK;this.Text.H(BuL);this.
Text.A6(0x11);this.Dg.H(Ay0);this.AP.DE(Bbz);this.AP.DO(BbA);this.AP.L(A.jb.Bc);
this.Gy.H(BuM);this.Gy.L(A.jb.CW);this.D4.A1(0x14);this.D4.H(BuN);this.D4.ZK(A.jb.
Bm);this.D4.CX(A.jb.RA);this.D4.Hp(2);this.A$.DE(BuO);this.A$.DO(BuP);this.A$.L(
A.jb.Bc);this.J(this.Text,0);this.J(this.Dg,0);this.J(this.AP,0);this.J(this.Gy,
0);this.J(this.D4,0);this.J(this.A$,0);this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(
A.aaL(A.fl.Ak));this.Dg.Ax(A.aaL(A.ach.Akg));this.Gy.Ax(A.aaL(A.ach.Gy));this.D4.
S(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(){this.__proto__=C.BT;this.Text.
_Done();this.Dg._Done();this.AP._Done();this.Gy._Done();this.D4._Done();this.A$.
_Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.call(this);this.
Text._ReInit();this.Dg._ReInit();this.AP._ReInit();this.Gy._ReInit();this.D4._ReInit(
);this.A$._ReInit();this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));this.
D4.S(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.
Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::HeaderAnimalList"};C.AcN={FQ:null
,J_:null,J9:null,Ak_:null,Ak$:null,Ro:null,QY:null,AbZ:null,Wk:null,P8:null,P9:null
,SV:null,GA:null,GB:null,JF:null,Ame:0,Amj:0,D_:0,DX:0,A_:0,Bl:function(aSize){var
B;this.DC.H([this.Hz.M[2]-10,this.Hz.M[1],this.H$.M[0]+10,this.Hz.M[3]]);this.DC.
AFV((B=this.DC.M)[2]-B[0]);this.DC.HM(this.DC.Gw,true,null,null);},Aj:function(Ae
){var B;C.BW.Aj.call(this,Ae);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;if(!!this.
Q)this.GK(this);if((this.A_===1)||(this.A_===2)){var A2i=this.A3h(this.A_);if(!!
A2i){this.AbZ.Y(true);this.AbZ.H(A2i.M);this.AbZ.L(this.V.AR);this.Wk.Y(true);this.
Wk.H(A2i.M);}else{this.AbZ.Y(false);this.Wk.Y(false);}this.Hz.Y(false);this.H$.Y(
false);}else{this.AbZ.Y(false);this.Wk.Y(false);this.Hz.Y(Fz||GH);this.H$.Y(Fz||
GH);}},QN:function(G){if(!!this.Q){if(this.FM===1)A.pe([this,this.Vw],this);else
if(this.FM===4)A.pe([this,this.A1B],this);else if(this.FM===5)A.pe([this,this.A1z
],this);}C.BW.QN.call(this,G);},Km:function(G){switch(this.A_){case 0:C.BW.Km.call(
this,G);break;case 2:break;default:this.AdR(this);}},Kh:function(G){switch(this.
A_){case 0:C.BW.Kh.call(this,G);break;default:this.AiO(this);}},A2N:function(G){
var F;if(this.A_===1){var BR=this.D_;this.D_=this.D_-10;if(this.D_<this.Amj)this.
D_=this.Amj;if(this.D_<A._GetAutoObject(A.Device.Device).Ac4)this.D_=A._GetAutoObject(
A.Device.Device).Ac4;if(this.DX!==BR){if(!!this.J_)(F=this.J_,F[2].call(F[0],this.
D_));A.abo(this.J_,0);}}if(this.A_===2){var BR=this.DX;this.DX=this.DX-10;if(this.
DX<this.D_)this.DX=this.D_;if(this.DX!==BR){if(!!this.J9)(F=this.J9,F[2].call(F[
0],this.DX));A.abo(this.J9,0);}}this.DL(this);this.An();},A1z:function(s){this.A2N(
s);},Amu:function(G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.A1z],this
);this.Bo.Aq(false);}this.Bo.Aq(true);},A3o:function(G){var F;if(this.A_===1){var
BR=this.D_;this.D_=this.D_+10;if(this.D_>this.DX)this.D_=this.DX;if(this.D_!==BR
){if(!!this.J_)(F=this.J_,F[2].call(F[0],this.D_));A.abo(this.J_,0);}}if(this.A_===
2){var BR=this.DX;this.DX=this.DX+10;if(this.DX>this.Ame)this.DX=this.Ame;if(this.
DX!==BR){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.DX));A.abo(this.J9,0);}}this.
DL(this);this.An();},A1B:function(s){this.A3o(s);},Amv:function(G){this.FM=4;this.
An();if(this.Bo.Bw){A.pe([this,this.A1B],this);this.Bo.Aq(false);}this.Bo.Aq(true
);return;},Vw:function(G){this.Ez(this.A_+1);},AdR:function(G){this.FM=1;this.An(
);if(this.Bo.Bw){A.pe([this,this.Vw],this);this.Bo.Aq(false);}this.Bo.Aq(true);}
,GK:function(G){},Af6:function(s){this.GK(s);},DL:function(G){var F;if(!this.N)return;
switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N
,F[1].call(F[0])).HA(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeV));(F=this.N,F[1].call(
F[0])).CT(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vw];}break;case 2:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HA(A.jV);(F=this.
N,F[1].call(F[0])).CF=[this,this.Hf];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Ans
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiO];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CT(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Alc((F=this.N,F[1].call(F[
0])));}},A$s:function(E){if(A.aaZ(this.J_,E))return;if(!!this.J_)A.z$([this,this.
A4N],this.J_,0);this.J_=E;if(!!this.J_)A.zX([this,this.A4N],this.J_,0);A.pe([this
,this.A4N],this);},A4N:function(G){var F;this.D_=(F=this.J_,F[1].call(F[0]));this.
An();},A$r:function(E){if(A.aaZ(this.J9,E))return;if(!!this.J9)A.z$([this,this.A4M
],this.J9,0);this.J9=E;if(!!this.J9)A.zX([this,this.A4M],this.J9,0);A.pe([this,this.
A4M],this);},A4M:function(G){var F;this.DX=(F=this.J9,F[1].call(F[0]));this.An();
},F0:function(G){this.Ez(1);},Hf:function(G){this.Ez(0);},Ez:function(ES){var F;
if(!this.A_)this.FQ.AjY((F=this.N,F[1].call(F[0])));this.A_=ES;if((this.A_<0)||(
this.A_>2))this.A_=0;this.DL(this);this.GB.Bw=!!this.A_;this.GA.Bw=!!this.A_;this.
An();},AiO:function(G){if(this.A_>1)this.Ez(this.A_-1);},A40:function(G){},Azl:function(
s){this.A40(s);},A4z:function(G){},BcP:function(s){this.A4z(s);},A3h:function(At1
){return null;},_Init:function(aArg){C.BW._Init.call(this,aArg);A.acg.AL._Init.call(
this.Ak_={I:this},0);A.acg.AL._Init.call(this.Ak$={I:this},0);A.acg.AL._Init.call(
this.Ro={I:this},0);A.acg.Ap._Init.call(this.QY={I:this},0);A.acg.AL._Init.call(
this.AbZ={I:this},0);A.acg.BY._Init.call(this.Wk={I:this},0);A.acg.Text._Init.call(
this.P8={I:this},0);A.acg.Text._Init.call(this.P9={I:this},0);A.acg.Text._Init.call(
this.SV={I:this},0);A.Core.BH._Init.call(this.GA={I:this},0);A.Core.BH._Init.call(
this.GB={I:this},0);A.Core.BH._Init.call(this.JF={I:this},0);this.__proto__=C.AcN;
this.H(Af3);this.T(A.aaR(A.acf.Ar7));this.Background.H(Af3);this.V.H(BC);this.V.
R(A.aaR(A.acf.AHx));this.V.A6(0x12);this.Ak_.H(BuQ);this.Ak_.L(A.jb.Gn);this.Ak$.
H(BuR);this.Ak$.L(A.jb.Ie);this.Ro.H(BuS);this.Ro.L(A.jb.E5);this.QY.H(BuT);this.
AbZ.H(BuU);this.Wk.H(BuV);this.Wk.NC(3);this.Wk.L(A.jb.AW);this.Wk.Y(false);this.
P8.H(BuW);this.P8.Hp(8);this.P8.Jk(true);this.P8.A6(0x11);this.P8.L(0xFF000000);
this.P9.H(BuX);this.P9.Hp(8);this.P9.Jk(true);this.P9.A6(0x11);this.P9.L(0xFF000000
);this.SV.H(BuY);this.SV.Jk(false);this.SV.A6(0x12);this.SV.L(0xFF000000);this.GA.
Filter=5;this.GA.Bw=false;this.GB.Filter=4;this.GB.Bw=false;this.JF.Filter=1;this.
Iz(this.V,-1);this.Iz(this.DC,-2);this.J(this.Ak_,-1);this.J(this.Ak$,-1);this.J(
this.Ro,-1);this.J(this.QY,-1);this.J(this.AbZ,-1);this.J(this.Wk,-1);this.J(this.
P8,-1);this.J(this.P9,0);this.J(this.SV,0);this.QY.Ax(A.aaL(A.ach.AD$));this.P8.
S(A.aaL(A.fl.Ag));this.P9.S(A.aaL(A.fl.Ag));this.SV.S(A.aaL(A.fl.Ak));this.GA.BI=[
this,this.Amu];this.GA.D3=[this,this.A1z];this.GB.BI=[this,this.Amv];this.GB.D3=[
this,this.A1B];this.JF.BI=[this,this.AdR];this.FQ=A._NewObject(C.AeO,0);},_Done:
function(){this.__proto__=C.BW;this.Ak_._Done();this.Ak$._Done();this.Ro._Done();
this.QY._Done();this.AbZ._Done();this.Wk._Done();this.P8._Done();this.P9._Done();
this.SV._Done();this.GA._Done();this.GB._Done();this.JF._Done();C.BW._Done.call(
this);},_ReInit:function(){C.BW._ReInit.call(this);this.Ak_._ReInit();this.Ak$._ReInit(
);this.Ro._ReInit();this.QY._ReInit();this.AbZ._ReInit();this.Wk._ReInit();this.
P8._ReInit();this.P9._ReInit();this.SV._ReInit();this.GA._ReInit();this.GB._ReInit(
);this.JF._ReInit();this.T(A.aaR(A.acf.Ar7));this.V.R(A.aaR(A.acf.AHx));this.P8.
S(A.aaL(A.fl.Ag));this.P9.S(A.aaL(A.fl.Ag));this.SV.S(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;C.BW._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.J_)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.J9)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ak_)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ak$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ro)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.QY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbZ)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Wk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P8
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P9)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.SV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.GB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JF)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemThresholds"};C.FP={Yb:null,AcO:
null,AoC:0,AoD:0,Dx:function(){if(!this.Yb)return 0;return this.Yb.MX;},C9:function(
aIndex){if(!this.Yb||(aIndex>=this.Yb.MX))return-1;return this.Yb.Get(aIndex);},
Ge:function(aIndex){return this.A7N().BU(this.C9(aIndex));},D0:function(A8){if(!
this.Yb)return-1;return this.Yb.Av1(A8);},H_:function(){if(!this.Yb)return-1;return this.
Yb.H_();},An$:function(E){if(this.AoC===E)return;this.AoC=E;A.pe([this,this.AWw]
,this);},A1u:function(Ar){this.An$(Ar);},Aoa:function(E){if(this.AoD===E)return;
this.AoD=E;A.pe([this,this.AWx],this);},A1v:function(Ar){this.Aoa(Ar);},AWx:function(
G){A.abo([this,this.ATH,this.A1v],0);},AWw:function(G){A.abo([this,this.ATG,this.
A1u],0);},A7N:function(){return this.AcO;},ATG:function(){return this.AoC;},ATH:
function(){return this.AoD;},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
AnimalTypeToString._Init.call(this.AcO={I:this},0);this.__proto__=C.FP;},_Done:function(
){this.__proto__=C.AC;this.AcO._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.AcO._ReInit();},_Mark:function(D){var B;C.AC._Mark.
call(this,D);if((B=this.Yb)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AcO)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalThresholds"};C.ANh={Init:
function(aArg){A.zV([this,this.Bgo],A._GetAutoObject(A.Device.Helper).U2,0);A.zV([
this,this.Bgm],A._GetAutoObject(A.Device.Helper).U1,0);this.Bgo(this);this.Bgm(this
);},Au:function(E){C.FP.Au.call(this,E);this.Aoa(A._GetAutoObject(A.Device.Helper
).U2.Get(this.D0(E)));this.An$(A._GetAutoObject(A.Device.Helper).U1.Get(this.D0(
E)));},An$:function(E){if(this.AoC===E)return;C.FP.An$.call(this,E);A._GetAutoObject(
A.Device.Helper).U1.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).U1.
Cj();},Aoa:function(E){if(this.AoD===E)return;C.FP.Aoa.call(this,E);A._GetAutoObject(
A.Device.Helper).U2.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).U2.
Cj();},Bgo:function(G){this.AoD=A._GetAutoObject(A.Device.Helper).U2.Get(this.D0(
this.Q));A.pe([this,this.AWx],this);},Bgm:function(G){this.AoC=A._GetAutoObject(
A.Device.Helper).U1.Get(this.D0(this.Q));A.pe([this,this.AWw],this);},_Init:function(
aArg){C.FP._Init.call(this,aArg);this.__proto__=C.ANh;this.Yb=A._GetAutoObject(A.
Device.Helper).Aei;this.Init(aArg);},_className:"Application::AnimalThresholdsTemperatures"
};C.ANi={Ag2:null,ACw:0,ACu:0,Init:function(aArg){A.zV([this,this.BgB],A._GetAutoObject(
A.Device.Helper).AfT,0);A.zV([this,this.Bgz],A._GetAutoObject(A.Device.Helper).AfS
,0);A.zV([this,this.Bgx],A._GetAutoObject(A.Device.Helper).AfR,0);A.zV([this,this.
BgD],A._GetAutoObject(A.Device.Helper).AfU,0);this.BgB(this);this.Bgz(this);this.
Bgx(this);this.BgD(this);},Au:function(E){C.FP.Au.call(this,E);this.Aoa(A._GetAutoObject(
A.Device.Helper).AfT.Get(this.D0(E)));this.An$(A._GetAutoObject(A.Device.Helper).
AfS.Get(this.D0(E)));this.ATM(A._GetAutoObject(A.Device.Helper).AfR.Get(this.D0(
E)));this.ATO(A._GetAutoObject(A.Device.Helper).AfU.Get(this.D0(E)));},An$:function(
E){if(this.AoC===E)return;C.FP.An$.call(this,E);A._GetAutoObject(A.Device.Helper
).AfS.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfS.Cj();},Aoa:function(
E){if(this.AoD===E)return;C.FP.Aoa.call(this,E);A._GetAutoObject(A.Device.Helper
).AfT.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfT.Cj();},A7N:function(
){return this.Ag2;},BgB:function(G){this.AoD=A._GetAutoObject(A.Device.Helper).AfT.
Get(this.D0(this.Q));A.pe([this,this.AWx],this);},Bgz:function(G){this.AoC=A._GetAutoObject(
A.Device.Helper).AfS.Get(this.D0(this.Q));A.pe([this,this.AWw],this);},ATO:function(
E){if(this.ACw===E)return;this.ACw=E;A._GetAutoObject(A.Device.Helper).AfU.Set(this.
D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfU.Cj();A.pe([this,this.Ba8],this
);},ATM:function(E){if(this.ACu===E)return;this.ACu=E;A._GetAutoObject(A.Device.
Helper).AfR.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfR.Cj();A.
pe([this,this.Ba7],this);},Ba7:function(G){A.abo([this,this.A9A,this.ATM],0);},Ba8:
function(G){A.abo([this,this.A9C,this.ATO],0);},Bgx:function(G){this.ACu=A._GetAutoObject(
A.Device.Helper).AfR.Get(this.D0(this.Q));A.pe([this,this.Ba7],this);},BgD:function(
G){this.ACw=A._GetAutoObject(A.Device.Helper).AfU.Get(this.D0(this.Q));A.pe([this
,this.Ba8],this);},A9C:function(){return this.ACw;},A9A:function(){return this.ACu;
},_Init:function(aArg){C.FP._Init.call(this,aArg);A.Device.Ag2._Init.call(this.Ag2={
I:this},0);this.__proto__=C.ANi;this.Yb=A._GetAutoObject(A.Device.Helper).Ag3;this.
Init(aArg);},_Done:function(){this.__proto__=C.FP;this.Ag2._Done();C.FP._Done.call(
this);},_ReInit:function(){C.FP._ReInit.call(this);this.Ag2._ReInit();},_Mark:function(
D){var B;C.FP._Mark.call(this,D);if((B=this.Ag2)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::AnimalThresholdsWeightGain"};C.AM0={R9:null,Init:function(
aArg){var B;A.zX([this,this.Ai$],[B=this.AnimalType,B.Cb,B.Cd],0);A.pe([this,this.
Ai$],this);this.Bb(this.R9);},Bk:function(E){C.Jd.Bk.call(this,E);this.R9.By(this.
Is.AM);},Ai$:function(G){A._GetAutoObject(A.Device.Device).Axf(this.AnimalType.Q
);},_Init:function(aArg){C.Jd._Init.call(this,aArg);C.T5._Init.call(this.R9={I:this
},0);this.__proto__=C.AM0;var B;this.Is.Aq(false);this.Is.Af(false);this.Is.Y(false
);this.R9.H(Ay9);this.R9.Af(true);this.R9.MQ(14);this.R9.Afu(0);this.R9.Oi(0);this.
J(this.R9,-4);this.R9.AQ=[this,this.AA1];this.R9.Au([B=this.AnimalType,B.Cb,B.Cd
]);this.R9.CI(this.AnimalType);this.Init(aArg);},_Done:function(){this.__proto__=
C.Jd;this.R9._Done();C.Jd._Done.call(this);},_ReInit:function(){C.Jd._ReInit.call(
this);this.R9._ReInit();},_Mark:function(D){var B;C.Jd._Mark.call(this,D);if((B=
this.R9)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalEvaluationFilterScreen"
};C.T5={Filter:null,Eg:0,TableId:0,Operator:1,CS:function(){var F;this.TO((F=this.
Filter,F[1].call(F[0])).DN(this.Eg,this.Operator));},Bl:function(aSize){var B;C.
BW.Bl.call(this,aSize);this.V.H([10,0,((B=this.M)[2]-B[0])-10,40]);this.Hz.H(Aig
);this.H$.H([aSize[0]-40,40,aSize[0],80]);this.DC.H([this.Hz.M[2]-5,this.Hz.M[1]
,this.H$.M[0]+5,this.Hz.M[3]]);this.DC.AFV((B=this.DC.M)[2]-B[0]);this.DC.HM(this.
DC.Gw,true,null,null);},Bk:function(E){if(A.aaZ(this.Filter,E))return;if(!!this.
Filter)A.z$([this,this.Ms],this.Filter,0);this.Filter=E;if(!!E)A.zX([this,this.Ms
],E,0);A.pe([this,this.Ms],this);},Ms:function(G){var F;if(!!this.Filter&&!!(F=this.
Filter,F[1].call(F[0])))this.TO((F=this.Filter,F[1].call(F[0])).DN(this.Eg,this.
Operator));else this.TO(null);},Afu:function(E){if(this.TableId===E)return;this.
TableId=E;A.pe([this,this.Ms],this);},MQ:function(E){if(this.Eg===E)return;this.
Eg=E;A.pe([this,this.Ms],this);},TO:function(AI){this.T(A._GetAutoObject(A.Device.
Helper).Ann(this.TableId,this.Eg));this.An();},Oi:function(E){if(this.Operator===
E)return;this.Operator=E;A.pe([this,this.Ms],this);},_Init:function(aArg){C.BW._Init.
call(this,aArg);this.__proto__=C.T5;this.H(KN);this.V.A6(0x11);this.V.Co(A.aaL(A.
fl.Bi));},_ReInit:function(){C.BW._ReInit.call(this);this.V.Co(A.aaL(A.fl.Bi));this.
CS();},_Mark:function(D){var B;C.BW._Mark.call(this,D);if((B=this.Filter)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::BaseGroupFilterItem"
};C.ASQ={FI:null,L0:null,DZ:null,Z:null,Ei:null,Cq:null,CJ:null,Dc:null,Gq:null,
Eh:null,Da:null,B1:null,Bx:null,Ay:null,Breed:null,Js:null,AnimalType:null,Gender:
null,PL:null,K_:null,Jq:null,K3:null,AmL:null,KX:0,Nk:0,A49:false,Init:function(
aArg){var B;A.zX([this,this.BCc],[B=A._GetAutoObject(A.Device.Device),B.AFd,B.AJw
],0);A.zV([this,this.AuE],this.L0,0);A.zX([this,this.AuE],[B=A._GetAutoObject(A.
Device.Device),B.AwV,B.Azh],0);A.zX([this,this.GK],[B=A._GetAutoObject(A.Device.
Device),B.AFd,B.AJw],0);A.zV([this,this.GK],this.L0,0);A.zX([this,this.Ai$],this.
B1.Q,0);A.pe([this,this.Ai$],this);A.pe([this,this.Bf3],this);A.pe([this,this.AuE
],this);A.pe([this,this.GK],this);A.pe([this,this.A4A],this);},Bb:function(E){C.
AB.Bb.call(this,E);A.pe([this,this.AqK],this);A.pe([this,this.DL],this);},Aj:function(
Ae){var F;C.AB.Aj.call(this,Ae);if(!!(F=this.Ei.Q,F[1].call(F[0])))this.Ei.AnZ(A.
jb.E5);else this.Ei.AnZ(A.jb.Gn);if(A._GetAutoObject(A.Device.Device).Ae9){if(!!(
F=this.Cq.Dn,F[1].call(F[0])))this.Cq.AnZ(A.jb.E5);else this.Cq.AnZ(A.jb.Gn);}else
this.Cq.AnZ(A.jb.RA);A.pe([this,this.DL],this);},DG:function(G){var B;C.AB.DG.call(
this,G);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HM(this.AW,true,null,null
);},L4:function(G){if(A._GetAutoObject(A.Device.Device).Am.Lr())A._GetAutoObject(
A.Device.Device).AV(41,true,A._GetAutoObject(A.Device.Device).Am.HO().toFixed(),
0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(A.Device.Helper
).AqW(A._GetAutoObject(A.Device.Helper).W);this.Aqc();},CD:function(G){C.AB.CD.call(
this,G);A._GetAutoObject(A.Device.Device).AF2(0);},E7:function(G){C.AB.E7.call(this
,G);this.Jq.Aq(false);A._GetAutoObject(A.Device.Device).UP(false);},Ey:function(
G){A._GetAutoObject(A.Device.Helper).W.E9();A._GetAutoObject(C.A7).FD();},Fo:function(
G){var B;this.Ay.MP((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);
this.Ay.MR(-this.Z.Bs[1]);},AuE:function(G){var F,Cv;if(!!A._GetAutoObject(A.Device.
Device).OverlayMenu)return;this.AqK(this);this.An();if((this.AW===this.Ei)&&!!(F=
this.Ei.Q,F[1].call(F[0]))){if(A._GetAutoObject(A.Device.Device).Am.AeF(26,(F=this.
Ei.Q,F[1].call(F[0])))){A._GetAutoObject(A.Device.Device).AV(21,true,A._GetAutoObject(
A.Device.Converter).Ach((F=this.Ei.Q,F[1].call(F[0]))),0,[this,this.A4o]);(F=this.
Ei.Q,F[2].call(F[0],0));A.pe([this,this.A4n],this);return;}else if(A._GetAutoObject(
A.Device.Device).Ae9)this.JT(this.Cq);}var Bfg=!!(F=this.Ei.Q,F[1].call(F[0]))&&(
!A._GetAutoObject(A.Device.Device).Ae9||!!(Cv=this.Cq.Dn,Cv[1].call(Cv[0])));if(
this.L0.APn()>0){if((this.AW===this.Cq)&&Bfg)this.Bb(this.Z.Ua(this.Cq,0x415));return;
}if((A._GetAutoObject(A.Device.Device).Ae9&&(this.AW===this.Cq))&&!!(F=this.Cq.Dn
,F[1].call(F[0])))this.JT(this.Ei);if(Bfg)this.Bd0(this);},AdP:function(G){A._GetAutoObject(
A.Device.Device).Dr(13);},Ajm:function(){var F;this.FI.Cj(A._GetAutoObject(A.Device.
Device).Am);if(this.L0.MM(23)){if(A._GetAutoObject(A.Device.Device).Bt.Lr())A._GetAutoObject(
A.Device.Device).AV(50,true,A._GetAutoObject(A.Device.Device).Bt.HO().toFixed(),
0,null);else{var Mm=A._GetAutoObject(A.Device.Device).Am.L9(0,this.FI.Id);A._GetAutoObject(
A.Device.Device).Tb(Mm);var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(
this.FI.Id);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(this.FI.DateOfBirth);B3.
Cj(A._GetAutoObject(A.Device.Device).Bt);}}if(this.L0.MM(18)){if(A._GetAutoObject(
A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HO().toFixed(),0,null);else{var Mm=A._GetAutoObject(A.Device.
Device).Am.L9(0,this.FI.Id);A._GetAutoObject(A.Device.Device).Tb(Mm);var B3=A._NewObject(
A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(this.FI.Id);B3.OnSetBodyWeight(this.
Nk);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).Dq());B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}A._GetAutoObject(A.Device.Device).W1(65280);this.Jq.Aq(true
);(F=A._GetAutoObject(A.Device.Device),F.AF2(F.Awt+1));this.A49=true;A.pe([this,
this.AqK],this);this.Aqc();},GK:function(G){this.Cq.AUo(A._GetAutoObject(A.Device.
Device).Ae9);A._GetAutoObject(A.Device.Helper).JI(this.B1,this.L0.MM(14));A._GetAutoObject(
A.Device.Helper).JI(this.Da,this.L0.MM(23));A._GetAutoObject(A.Device.Helper).JI(
this.CJ,this.L0.MM(32));A._GetAutoObject(A.Device.Helper).JI(this.Eh,this.L0.MM(
18));A._GetAutoObject(A.Device.Helper).JI(this.Dc,this.L0.MM(7));A._GetAutoObject(
A.Device.Helper).JI(this.Gq,this.L0.MM(34));A._GetAutoObject(A.Device.Helper).JI(
this.Bx,this.L0.MM(22));this.K3.Y(!this.L0.APn());var O;var Aa=null;var ApU=this.
AW;for(O=0;O<this.L0.Agd.Np();O++){Aa=this.BA4(this.L0.Agd.OY(O));if(!!Aa)this.ZW(
Aa);}this.JT(ApU);A._GetAutoObject(A.Device.Helper).AN_(this.Z);A.pe([this,this.
A4A],this);this.An();},Afg:function(E){if(this.KX===E)return;this.KX=E;A.abo([this
,this.AwG,this.Afg],0);},AhO:function(E){if(this.Nk===E)return;this.Nk=E;A.abo([
this,this.AnR,this.AhO],0);},Bd0:function(G){this.FI.Gu();A._GetAutoObject(A.Device.
Helper).AqW(this.FI);this.FI.Rm(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);
this.FI.Ny(A._GetAutoObject(A.Device.Helper).W.NaisId);this.FI.S6(A._GetAutoObject(
A.Device.Helper).AM1(0,this.FI));this.FI.O7(true);if(this.L0.MM(14))this.FI.EF(A.
_GetAutoObject(A.Device.Helper).W.AnimalType);if(this.L0.MM(32))this.FI.Og(A._GetAutoObject(
A.Device.Helper).W.Breed);if(this.L0.MM(7))this.FI.J7(A._GetAutoObject(A.Device.
Helper).W.Gender);if(this.L0.MM(34))this.FI.NB(A._GetAutoObject(A.Device.Helper).
W.WhereAbouts);if(this.L0.MM(22))this.FI.NA(A._GetAutoObject(A.Device.Helper).W.
TransponderId);var AlV=A._GetAutoObject(A.Device.Helper).A2B(this.FI,0,A._GetAutoObject(
A.Device.Device).Am);if(!AlV)this.Ajm();else A._GetAutoObject(A.Device.Helper).AK1(
this.FI,AlV,0,0,[this,this.Aqi]);},Aqc:function(){A._GetAutoObject(A.Device.Helper
).W.Ny(0);A._GetAutoObject(A.Device.Helper).W.NA(0);if(A._GetAutoObject(A.Device.
Device).Ae9)A._GetAutoObject(A.Device.Helper).W.Rm(0);this.Afg(0);this.AhO(0);this.
JT(this.Ei);this.An();},Aqi:function(G){var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!At)return;switch(At.Id){case 22:case 21:case 48:this.Aqc();break;
case 43:this.JT(this.Ei);break;case 41:break;default:A.ab5("%s%e",AtH,At.Id);}},
JT:function(Ah){this.Bb(Ah);this.Z.HM(Ah,true,null,null);this.Z.VU(null,null);},
Bf3:function(G){this.Eh.AhR(A._GetAutoObject(A.Device.Helper).W.Aie(1));this.AuE(
this);},Ai$:function(G){this.Da.AhR(A._GetAutoObject(A.Device.Helper).AbP(this.AnimalType.
Q));},A4A:function(G){var B;var BDi=this.Ay.Background.Ft();var width=(BDi?((B=this.
M)[2]-B[0])-((B=this.Ay.M)[2]-B[0]):(B=this.M)[2]-B[0]);var Aa;var XL=this.Z.Ua(
null,0x401);while(!!XL&&(((B=XL)?B.__proto__:null)!==A.Core.Z)){Aa=(C.Pe.isPrototypeOf(
XL)?XL:null);if(!!Aa)Aa.H(A.abL(Aa.M,width));XL=this.Z.Ua(XL,0x1);}},BA4:function(
AaF){var Aa=null;switch(AaF){case 14:Aa=this.B1;break;case 32:Aa=this.CJ;break;case
23:Aa=this.Da;break;case 7:Aa=this.Dc;break;case 18:Aa=this.Eh;break;case 34:Aa=
this.Gq;break;case 22:Aa=this.Bx;break;default:A.ab5("%s%e",BuZ,AaF);}return Aa;
},BCc:function(G){var F;if(A._GetAutoObject(A.Device.Device).Ae9)A._GetAutoObject(
A.Device.Helper).W.Rm(0);else if(!(F=this.Cq.Dn,F[1].call(F[0])))A._GetAutoObject(
A.Device.Helper).W.Rm(A._GetAutoObject(A.Device.Helper).Dq()-A._GetAutoObject(A.
Device.Helper).Am_(A._GetAutoObject(A.Device.Device).Aea));this.AuE(this);},AqK:
function(G){var B;var AK4=A.jV;var AzD=A.jb.CM;var Bef=A.jb.AW;this.AmL.Ayj(this
);if(this.A49){this.A49=false;AK4=A._GetAutoObject(A.Device.Helper).MY(A.aaR(A.acf.
BqP),NJ,A._GetAutoObject(A.Device.Converter).Ach(this.FI.NaisId));A.pe([B=this.AmL
,B.StartTimer],this);AzD=A.jb.E5;Bef=A.jb.Text;}else if((this.AW===this.Ei)&&!A.
_GetAutoObject(A.Device.Helper).W.NaisId)AK4=A.aaR(A.acf.AVo);else if((this.AW===
this.Cq)&&!A._GetAutoObject(A.Device.Helper).W.DateOfBirth)AK4=A.aaR(A.acf.Bp5);
this.K3.T(AK4);this.K3.Bnk(AzD);this.K3.A_R(Bef);},A4o:function(G){var At=(A.Device.
PopupContext.isPrototypeOf(G)?G:null);if(!!At){if(At.PopupState===4)A._GetAutoObject(
A.Device.Device).Yg();else if(At.Id===105){if(At.PopupState===8)A._GetAutoObject(
A.Device.Device).Yg();else if(At.PopupState===7){A._GetAutoObject(C.A7).Cc(76);A.
_GetAutoObject(A.Device.Device).Yg();}}}else A._GetAutoObject(A.Device.Device).Yg(
);},A4n:function(G){A._GetAutoObject(A.Device.Device).Aq4();},DL:function(G){var
B;if(!this.L0.APn()){this.N.Lo.C1(255);if(this.AW===this.Ei){this.N.C6(A.aaL(A.ach.
Edit));this.N.Ce=[B=this.Ei,B.F0];}else if(this.AW===this.Cq){this.N.C6(A.aaL(A.
ach.Edit));this.N.Ce=[B=this.Cq,B.F0];}else{this.N.C6(null);this.N.Ce=null;}}else{
this.N.C6(A.aaL(A.ach.Ant));if((this.Ei.Aq$===A.jb.Gn)||(this.Cq.Aq$===A.jb.Gn)){
this.N.Lo.C1(100);this.N.Ce=null;}else{this.N.Lo.C1(255);this.N.Ce=[this,this.Bd0
];}}},Amr:function(G){A._GetAutoObject(C.A7).Cc(32);},AwG:function(){return this.
KX;},AnR:function(){return this.Nk;},_Init:function(aArg){C.AB._Init.call(this,aArg
);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);
C.AVC._Init.call(this.Ei={I:this},0);C.AVy._Init.call(this.Cq={I:this},0);C.Ax_.
_Init.call(this.CJ={I:this},0);C.BW._Init.call(this.Dc={I:this},0);C.Atd._Init.call(
this.Gq={I:this},0);C.Alh._Init.call(this.Eh={I:this},0);C.Alh._Init.call(this.Da={
I:this},0);C.BW._Init.call(this.B1={I:this},0);C.Ar8._Init.call(this.Bx={I:this}
,0);C.Ay._Init.call(this.Ay={I:this},0);C.Breed._Init.call(this.Breed={I:this},0
);C.Va._Init.call(this.Js={I:this},0);C.AnimalType._Init.call(this.AnimalType={I:
this},0);C.Gender._Init.call(this.Gender={I:this},0);A.Device.Ni._Init.call(this.
PL={I:this},0);A.Device.K_._Init.call(this.K_={I:this},0);A.Device.T6._Init.call(
this.Jq={I:this},0);C.AHw._Init.call(this.K3={I:this},0);A.Core.Timer._Init.call(
this.AmL={I:this},0);this.__proto__=C.ASQ;var B;this.Background.L(A.jb.CW);this.
N.Y(true);this.Eo.Aq(false);this.Du(C.AP5);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.
L(A.jb.CM);this.Z.H(Fi);this.Z.J6(9);this.Ei.H(Ay9);this.Ei.Af(true);this.Ei.T(A.
aaR(A.acf.ADe));this.Ei.AUo(true);this.Ei.AGj(false);this.Cq.H(A0_);this.Cq.Af(true
);this.Cq.T(A.aaR(A.acf.Aez));this.Cq.AUo(true);this.Cq.AGe(true);this.CJ.H(AtF);
this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.Dc.H(AtF);this.Dc.Af(true);this.
Dc.T(A.aaR(A.acf.AfJ));this.Gq.H(BbJ);this.Gq.Af(true);this.Gq.T(A.aaR(A.acf.Js)
);this.Eh.H(Bu0);this.Eh.Af(true);this.Eh.T(A.aaR(A.acf.Nk));this.Eh.Gh(1000);this.
Eh.EZ(999000);this.Eh.AhR(A._GetAutoObject(A.Device.Helper).AbP(this.AnimalType.
Q));this.Da.H(BbJ);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KX));this.Da.Gh(1000);
this.Da.EZ(99000);this.Da.AhR(A._GetAutoObject(A.Device.Helper).AbP(this.AnimalType.
Q));this.B1.H(Ao2);this.B1.Af(true);this.B1.T(A.aaR(A.acf.AfO));this.Bx.H(Bu1);this.
Bx.Af(true);this.Bx.T(A.aaR(A.acf.Ac0));this.Bx.AkU(((A.aaR(A.acf.Ok)+A.aaR(A.acf.
Colon))+CK)+A.aaR(A.acf.Ald));this.Bx.AkV(A.aaR(A.acf.Afe));this.Ay.H(IC);this.Jq.
B5=false;this.Jq.Cy=true;this.Jq.HS(1);this.Jq.Fu(1000);this.Jq.UM(0);this.K3.H(
AaC);this.K3.Af(true);this.K3.AnZ(A.jb.Text);this.AmL.Qe(3000);this.J(this.DZ,0);
this.J(this.Z,0);this.J(this.Ei,0);this.J(this.Cq,0);this.J(this.CJ,0);this.J(this.
Dc,0);this.J(this.Gq,0);this.J(this.Eh,0);this.J(this.Da,0);this.J(this.B1,0);this.
J(this.Bx,0);this.J(this.Ay,0);this.J(this.K3,0);this.N.CF=[this,this.Ey];this.N.
Cf=[this,this.AdP];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.AeX));this.Z.
Eq=[this,this.Fo];this.Ei.FU([this,this.D2,this.Gv]);this.Ei.Au([B=A._GetAutoObject(
A.Device.Helper).W,B.AnU,B.Ny]);this.Ei.AFQ([this,this.AuE]);this.Ei.AUa([this,this.
A4n]);this.Ei.AUb([this,this.A4o]);this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Act([
B=A._GetAutoObject(A.Device.Helper).W,B.AwJ,B.Rm]);this.Cq.O0=[this,this.Bf3];this.
Cq.AUa([this,this.A4n]);this.Cq.AUb([this,this.A4o]);this.CJ.FU([this,this.D2,this.
Gv]);this.CJ.Lz([B=this.CJ,B.F0]);this.CJ.KF(A.aaL(A.ach.Edit));this.CJ.Au([B=this.
Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed);this.CJ.An0(this.PL);this.Dc.Au([B=this.
Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.Gq.FU([this,this.D2,this.Gv]);this.
Gq.Lz([B=this.Gq,B.F0]);this.Gq.KF(A.aaL(A.ach.Edit));this.Gq.Au([B=this.Js,B.Cb
,B.Cd]);this.Gq.CI(this.Js);this.Gq.An0(this.K_);this.Eh.Au([this,this.AnR,this.
AhO]);this.Da.Au([this,this.AwG,this.Afg]);this.B1.Au([B=this.AnimalType,B.Cb,B.
Cd]);this.B1.CI(this.AnimalType);this.Bx.AQ=[this,this.Amr];this.Bx.Lz([this,this.
Amr]);this.Bx.KF(A.aaL(A.ach.AcA));this.Bx.Au([B=A._GetAutoObject(A.Device.Helper
).W,B.AnW,B.NA]);this.Ay.BoD([this,this.A4A]);this.Breed.Md(A._GetAutoObject(A.Device.
Helper).W);this.Js.Md(A._GetAutoObject(A.Device.Helper).W);this.AnimalType.Md(A.
_GetAutoObject(A.Device.Helper).W);this.Gender.Md(A._GetAutoObject(A.Device.Helper
).W);this.FI=A._NewObject(A.Device.Animal,0);this.L0=A._GetAutoObject(C.AmT);this.
Jq.Q=[B=A._GetAutoObject(A.Device.Device),B.ATC,B.A1q];this.AmL.MT=[this,this.AqK
];this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.Z.
_Done();this.Ei._Done();this.Cq._Done();this.CJ._Done();this.Dc._Done();this.Gq.
_Done();this.Eh._Done();this.Da._Done();this.B1._Done();this.Bx._Done();this.Ay.
_Done();this.Breed._Done();this.Js._Done();this.AnimalType._Done();this.Gender._Done(
);this.PL._Done();this.K_._Done();this.Jq._Done();this.K3._Done();this.AmL._Done(
);C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.DZ._ReInit(
);this.Z._ReInit();this.Ei._ReInit();this.Cq._ReInit();this.CJ._ReInit();this.Dc.
_ReInit();this.Gq._ReInit();this.Eh._ReInit();this.Da._ReInit();this.B1._ReInit(
);this.Bx._ReInit();this.Ay._ReInit();this.Breed._ReInit();this.Js._ReInit();this.
AnimalType._ReInit();this.Gender._ReInit();this.PL._ReInit();this.K_._ReInit();this.
Jq._ReInit();this.K3._ReInit();this.AmL._ReInit();this.Ei.T(A.aaR(A.acf.ADe));this.
Cq.T(A.aaR(A.acf.Aez));this.CJ.T(A.aaR(A.acf.Breed));this.Dc.T(A.aaR(A.acf.AfJ));
this.Gq.T(A.aaR(A.acf.Js));this.Eh.T(A.aaR(A.acf.Nk));this.Da.T(A.aaR(A.acf.KX));
this.B1.T(A.aaR(A.acf.AfO));this.Bx.T(A.aaR(A.acf.Ac0));this.Bx.AkU(((A.aaR(A.acf.
Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ald));this.Bx.AkV(A.aaR(A.acf.Afe));},_Mark:
function(D){var B;C.AB._Mark.call(this,D);if((B=this.FI)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.L0)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DZ)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ei
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.CJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Da)._cycle!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Js)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnimalType)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Gender)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PL
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K_)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Jq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K3)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AmL)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalsMassRecording"
};C.Atc={SY:null,_Init:function(aArg){C.SetTransponderScreen._Init.call(this,aArg
);C.CG._Init.call(this.SY={I:this},0);this.__proto__=C.Atc;this.N.CT(A.aaR(A.acf.
A7m));this.Number.H(Bu2);this.Jr.H(Bu3);this.I5.H(Bu4);this.Ak2(2);this.BdX=false;
this.Be7=true;this.Be8=false;this.SY.H(Bu5);this.SY.R(A.aaR(A.acf.BaF));this.SY.
L(A.jb.Text);this.J(this.SY,0);this.N.CF=null;this.N.Ce=[this,this.AJC];this.N.C5(
null);this.SY.S(A.aaL(A.fl.Ag));this.SY.AZ(A.aaL(A.fl.Ak));this.SY.Co(A.aaL(A.fl.
Bi));},_Done:function(){this.__proto__=C.SetTransponderScreen;this.SY._Done();C.
SetTransponderScreen._Done.call(this);},_ReInit:function(){C.SetTransponderScreen.
_ReInit.call(this);this.SY._ReInit();this.N.CT(A.aaR(A.acf.A7m));this.SY.R(A.aaR(
A.acf.BaF));this.SY.S(A.aaL(A.fl.Ag));this.SY.AZ(A.aaL(A.fl.Ak));this.SY.Co(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.SetTransponderScreen._Mark.call(this,D);if((
B=this.SY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SetTransponderCancellableScreen"
};C.AEr={Cw:null,FT:function(E){if(this.Nm===E)return;C.HP.FT.call(this,E);this.
Cw.CX(E);},YI:function(HD){var B9=null;switch(HD){case-1:case 0:B9=this.Gd;break;
case 1:B9=this.Cw;break;case 2:B9=this.G4;break;default:A.ab5("%s",Aio);}return B9;
},_Init:function(aArg){C.HP._Init.call(this,aArg);C.DH._Init.call(this.Cw={I:this
},0);this.__proto__=C.AEr;this.H(Bu6);this.Cw.H(Bbm);this.Gd.H(Bu7);this.J(this.
Cw,-2);this.Cw.Dl=[this,this.G0];},_Done:function(){this.__proto__=C.HP;this.Cw.
_Done();C.HP._Done.call(this);},_ReInit:function(){C.HP._ReInit.call(this);this.
Cw._ReInit();},_Mark:function(D){var B;C.HP._Mark.call(this,D);if((B=this.Cw)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber3"};C.Atd={G7:null
,Bl:function(aSize){C.Pb.Bl.call(this,aSize);this.V.H(A.abN(this.V.M,this.G7.M[0
]));},Aj:function(Ae){C.Pb.Aj.call(this,Ae);if(this.Hn)this.G7.FT(A.jb.CM);else this.
G7.FT(A.jb.CW);},A3a:function(){this.Bb(this.G7);},_Init:function(aArg){C.Pb._Init.
call(this,aArg);C.HP._Init.call(this.G7={I:this},0);this.__proto__=C.Atd;this.G7.
H(Bu8);this.J(this.G7,0);this.G7.Au([this,this.ATr,this.AF9]);},_Done:function(){
this.__proto__=C.Pb;this.G7._Done();C.Pb._Done.call(this);},_ReInit:function(){C.
Pb._ReInit.call(this);this.G7._ReInit();},_Mark:function(D){var B;C.Pb._Mark.call(
this,D);if((B=this.G7)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroupNumbered2"
};C.Ax_={G7:null,Bl:function(aSize){C.Pb.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,this.G7.M[0]));},Aj:function(Ae){C.Pb.Aj.call(this,Ae);if(this.Hn)this.G7.FT(
A.jb.CM);else this.G7.FT(A.jb.CW);},A3a:function(){this.Bb(this.G7);},_Init:function(
aArg){C.Pb._Init.call(this,aArg);C.AEr._Init.call(this.G7={I:this},0);this.__proto__=
C.Ax_;this.G7.A1(0x18);this.G7.H(Bu9);this.J(this.G7,0);this.G7.Au([this,this.ATr
,this.AF9]);},_Done:function(){this.__proto__=C.Pb;this.G7._Done();C.Pb._Done.call(
this);},_ReInit:function(){C.Pb._ReInit.call(this);this.G7._ReInit();},_Mark:function(
D){var B;C.Pb._Mark.call(this,D);if((B=this.G7)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::SettingsItemGroupNumbered3"};C.AcP={ScreenTypeToString:
null,Dx:function(){return 4;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=96))return A.
jV;return this.ScreenTypeToString.BU(this.C9(aIndex));},_Init:function(aArg){C.Cp.
_Init.call(this,aArg);A.Device.ScreenTypeToString._Init.call(this.ScreenTypeToString={
I:this},0);this.__proto__=C.AcP;this.BL.Set(0,3);this.BL.Set(1,35);this.BL.Set(2
,34);this.BL.Set(3,43);},_Done:function(){this.__proto__=C.Cp;this.ScreenTypeToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
ScreenTypeToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((
B=this.ScreenTypeToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::StartScreenType"
};C.AWS={K3:null,HK:null,L8:null,IT:null,KT:A.jV,Aq1:false,ALY:false,A3u:false,Init:
function(aArg){var B;A.zX([this,this.Bgw],[B=A._GetAutoObject(A.Device.Device),B.
UI,B.Vo],0);A.pe([this,this.Bgw],this);A.pe([this,this.AqK],this);},WX:function(
G){this.AgU();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.Settings),[this,this.A4F]);A.
_GetAutoObject(C.B4).F$();this.AMO();A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.LinkTransponder
));A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.ASg)+A.aaR(
A.acf.Colon));A._GetAutoObject(A.Device.Device).Dr(6);},DG:function(G){},H3:function(
G){if((this.Aq1===false)||!this.KT.length){C.Mx.H3.call(this,G);return;}if(!this.
KT.length)this.L8.MG=true;var FO=A._GetAutoObject(A.Device.Ak6).BgN(this.KT);this.
KT=A.jV;if(!FO){if((this.KT.length<13)&&!A._GetAutoObject(A.Device.Device).O$)A.
_GetAutoObject(A.Device.Device).AV(105,true,A.jV,0,[this,this.S2]);else A._GetAutoObject(
A.Device.Device).AV(103,true,A.jV,0,[this,this.S2]);A.pe([this,this.WY],this);return;
}if(A._GetAutoObject(A.Device.Helper).Blj(FO)){A.pe([this,this.Baw],this);A.pe([
this,this.AaE],this);}else{A._GetAutoObject(A.Device.Device).AV(117,true,A.jV,0,[
this,this.S2]);A.pe([this,this.WY],this);}},CD:function(G){C.Mx.CD.call(this,G);
if(this.A3u){this.A3u=false;A.pe([this,this.A1w],this);}},AgD:function(G){if(this.
Aq1&&(this.KT.length>0)){A.pe([this,this.AlM],this);return;}C.Mx.AgD.call(this,G
);this.A$Y(true);},AbR:function(){return C.ACH;},AbS:function(){return C.AD2;},Rq:
function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper
).A72(Math.max(A._GetAutoObject(A.Device.Device).Awv,A._GetAutoObject(A.Device.Helper
).A7U(A._GetAutoObject(A.Device.Device).Am))));},HU:function(G){C.Mx.HU.call(this
,G);if((((A._GetAutoObject(A.Device.Converter).Tn(A._GetAutoObject(A.Device.Device
).O$)===10)&&this.ALY)&&!!this.Bg.AY)&&!this.Bg.AY.B8()){this.N.Cu(null);this.N.
E8(A.aaR(A.acf.No));this.N.Cf=[this,this.BCq];this.N.C6(null);this.N.CT(A.aaR(A.
acf.Yes));this.N.Ce=[this,this.BCr];}else if(A._GetAutoObject(A.Device.Helper).AR3(
)){this.N.Cu(A.aaL(A.ach.ArK));this.N.Cf=null;this.N.E8(A.jV);this.N.IY.C1(100);
}else if(this.AkE()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjO(
A._GetAutoObject(A.Device.Converter).AMJ(this.Mb.ADD())));this.N.Cf=[this,this.AaE
];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false);},Aa2:function(G){C.Mx.Aa2.
call(this,G);this.BhX(this);},AgG:function(){A._GetAutoObject(C.A7).Cc(86);},ABz:
function(G){var aFilter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();var Azr=
aFilter.DN(26,4);if(!!Azr){aFilter.NE(Azr);A._GetAutoObject(A.Device.Device).Am.
Bk(aFilter);if(!!this.Bg)this.Bg.GX(0);}},A7S:function(){return C.AQa;},Bha:function(
){var B;var Filter;var FilterCriterion;if(!!A._GetAutoObject(A.Device.Device).Am.
Filter){Filter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();FilterCriterion=(
A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.DN(26,4))?B:null);if(
!!FilterCriterion)Filter.NE(FilterCriterion);A._GetAutoObject(A.Device.Device).Am.
Bk(Filter);}},A4F:function(G){A._GetAutoObject(A.Device.Device).Dr(0);this.A3u=true;
A._GetAutoObject(C.A7).Cc(89);},AL4:function(G){if(A._GetAutoObject(A.Device.Converter
).Tn(A._GetAutoObject(A.Device.Device).O$)===10){if(this.ALY){this.Dm(A.aaR(A.acf.
BpJ));this.Bg.N6.S(A.aaL(A.fl.Bi));}else{this.Dm(A.aaR(A.acf.AE0));this.Bg.N6.S(
A.aaL(A.fl.Ag));}}else this.Dm(A.aaR(A.acf.AE0));},A$Y:function(E){if(this.ALY===
E)return;this.ALY=E;A.pe([this,this.Apb],this);A.pe([this,this.AL4],this);},BCr:
function(G){A._GetAutoObject(C.A7).Acw(90);},BCq:function(G){this.A$Y(false);},Bgw:
function(G){this.BhX(this);},Bnc:function(E){if(this.Aq1===E)return;this.Aq1=E;A.
pe([this,this.Aaj],this);A.pe([this,this.AqK],this);},AqK:function(G){this.K3.Y(
this.Aq1);if(this.Aq1)this.A$j(BbK);else this.A$j(AfZ);},AA6:function(G){if(this.
KT.length<17)this.KT=this.KT+String.fromCharCode(this.HK.Dz);},AwD:function(G){if((
this.IT.Dz===0x0D)||(this.IT.Dz===0x0A))this.H3(this);else this.IT.MG=true;},WY:
function(G){A._GetAutoObject(A.Device.Device).Aq4();A.ab5("%s",Bu_);},S2:function(
G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At){if(At.PopupState===
4)A._GetAutoObject(A.Device.Device).Yg();else if(At.Id===105){if(At.PopupState===
8)A._GetAutoObject(A.Device.Device).Yg();else if(At.PopupState===7){A._GetAutoObject(
C.A7).Cc(76);A._GetAutoObject(A.Device.Device).Yg();}}}else A._GetAutoObject(A.Device.
Device).Yg();},BhX:function(G){this.Bnc(A._GetAutoObject(A.Device.Helper).AR3()&&(
A._GetAutoObject(A.Device.Device).Am.B8()>0));},_Init:function(aArg){C.Mx._Init.
call(this,aArg);C.AHw._Init.call(this.K3={I:this},0);A.Core.BH._Init.call(this.HK={
I:this},0);A.Core.BH._Init.call(this.L8={I:this},0);A.Core.BH._Init.call(this.IT={
I:this},0);this.__proto__=C.AWS;this.Du(C.ADT);this.Dm(A.aaR(A.acf.AE0));this.K3.
H(Ao2);this.K3.T(A.aaR(A.acf.AVo));this.K3.AnZ(A.jb.Text);this.K3.A_R(A.jb.AW);this.
HK.Filter=143;this.L8.Filter=149;this.IT.Filter=145;this.J(this.K3,0);this.AT8(A.
_GetAutoObject(C.AyE));this.HK.BI=[this,this.AA6];this.L8.BI=[this,this.AlM];this.
IT.BI=[this,this.AwD];this.Init(aArg);},_Done:function(){this.__proto__=C.Mx;this.
K3._Done();this.HK._Done();this.L8._Done();this.IT._Done();C.Mx._Done.call(this);
},_ReInit:function(){C.Mx._ReInit.call(this);this.K3._ReInit();this.HK._ReInit();
this.L8._ReInit();this.IT._ReInit();this.Dm(A.aaR(A.acf.AE0));this.K3.T(A.aaR(A.
acf.AVo));},_Mark:function(D){var B;C.Mx._Mark.call(this,D);if((B=this.K3)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.HK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
L8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IT)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::YoungNoTransponderListScreen"};C.AWR={_Init:function(aArg
){C.Jd._Init.call(this,aArg);this.__proto__=C.AWR;this.JK.Aq(false);this.JK.Af(false
);this.JK.Y(false);},_className:"Application::YoungNoTransponderListFilterScreen"
};C.ARV={SP:null,Q:null,A9a:0,Nm:0,Init:function(aArg){this.AT$(6);},Au:function(
E){if(A.aaZ(this.Q,E))return;this.Q=E;if(!!this.SP)this.SP.Au(E);},AT$:function(
E){if(this.A9a===E)return;this.A9a=E;var X;switch(E){case 2:X=A._NewObject(C.HP,
0);break;case 3:X=A._NewObject(C.AEr,0);break;case 4:X=A._NewObject(C.ARS,0);break;
case 5:X=A._NewObject(C.ART,0);break;case 6:X=A._NewObject(C.Awm,0);break;default:{
X=null;A.ab5("%s%i",Bu$,E);}}this.Bod(X);},Bod:function(E){if(this.SP===E)return;
if(!!this.SP){this.SP.Au(null);this.HT(this.SP);}this.SP=E;if(!!this.SP){this.SP.
Au(this.Q);this.J(this.SP,0);}},FT:function(E){if(this.Nm===E)return;this.Nm=E;if(
!!this.SP)this.SP.FT(E);},Ta:function(GD){if(!!this.SP)this.SP.Ta(GD);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);this.__proto__=C.ARV;this.H(AyN);this.Init(
aArg);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.SP)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
},_className:"Application::InputNumberVariable_32"};C.ARS={CZ:null,Cw:null,FT:function(
E){if(this.Nm===E)return;C.HP.FT.call(this,E);this.Cw.CX(E);this.CZ.CX(E);},YI:function(
HD){var B9=null;switch(HD){case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;
case 2:B9=this.CZ;break;case 3:B9=this.G4;break;default:A.ab5("%s",Aio);}return B9;
},_Init:function(aArg){C.HP._Init.call(this,aArg);C.DH._Init.call(this.CZ={I:this
},0);C.DH._Init.call(this.Cw={I:this},0);this.__proto__=C.ARS;this.H(Bva);this.G4.
H(AlL);this.CZ.H(Bbn);this.Cw.H(Bbo);this.Gd.H(Bbp);this.J(this.CZ,-2);this.J(this.
Cw,-2);this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(){this.
__proto__=C.HP;this.CZ._Done();this.Cw._Done();C.HP._Done.call(this);},_ReInit:function(
){C.HP._ReInit.call(this);this.CZ._ReInit();this.Cw._ReInit();},_Mark:function(D
){var B;C.HP._Mark.call(this,D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber4"
};C.ADn={To:null,Aj:function(Ae){C.AbO.Aj.call(this,Ae);this.To.L(this.V.AR);},_Init:
function(aArg){C.AbO._Init.call(this,aArg);C.CG._Init.call(this.To={I:this},0);this.
__proto__=C.ADn;this.V.Y(false);this.AX.H(Bvb);this.AX.AT$(4);this.To.H(Bvc);this.
To.R(A.aaR(A.acf.Kv));this.To.L(A.jb.Bm);this.J(this.To,0);this.To.S(A.aaL(A.fl.
Ag));this.To.AZ(A.aaL(A.fl.Ak));this.To.Co(null);},_Done:function(){this.__proto__=
C.AbO;this.To._Done();C.AbO._Done.call(this);},_ReInit:function(){C.AbO._ReInit.
call(this);this.To._ReInit();this.To.R(A.aaR(A.acf.Kv));this.To.S(A.aaL(A.fl.Ag)
);this.To.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.AbO._Mark.call(this,D);
if((B=this.To)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::FilterItemNumericAge"
};C.Mc={Zh:null,Ut:null,AR:0,A8r:false,L:function(E){if(this.AR===E)return;this.
AR=E;this.Zh.L(this.AR);this.Ut.L(this.AR);},A$f:function(E){var B;if(this.A8r===
E)return;this.A8r=E;if(E){this.Zh.Y(true);this.Ut.DE([this.Ut.EG[0],(((B=this.M)[
3]-B[1])/2)|0]);}else{this.Zh.Y(false);this.Ut.DE([this.Ut.EG[0],(B=this.M)[3]-B[
1]]);}},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.C_._Init.call(
this.Zh={I:this},0);A.acg.C_._Init.call(this.Ut={I:this},0);this.__proto__=C.Mc;
this.H(A06);this.Zh.A1(0x2D);this.Zh.DE(Ail);this.Zh.DO(BbL);this.Zh.L(A.jb.Text
);this.Ut.A1(0x36);this.Ut.DE(BbL);this.Ut.DO(Bvd);this.Ut.L(A.jb.Text);this.AR=
A.jb.Text;this.J(this.Zh,0);this.J(this.Ut,0);},_Done:function(){this.__proto__=
A.Core.P;this.Zh._Done();this.Ut._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Zh._ReInit();this.Ut._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Zh)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Ut)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuTreeElement"
};C.AVf={SU:null,P1:null,Dc:null,B1:null,CJ:null,GU:null,AnimalType:null,WeightRecordingScope:
null,Gender:null,Breed:null,PL:null,Va:null,K_:null,Ji:null,D5:null,Init:function(
aArg){A.zX([this,this.Avm],this.B1.Q,0);A.zX([this,this.ANG],this.CJ.Q,0);A.zX([
this,this.Bsc],this.SU.Q,0);A.zX([this,this.AvZ],this.Dc.Q,0);A.zX([this,this.AWO
],this.GU.Q,0);},Avm:function(G){var F;A._GetAutoObject(A.Device.Device).EF((F=this.
B1.Q,F[1].call(F[0])));},Bsc:function(G){var F;A._GetAutoObject(A.Device.Device).
AxR((F=this.SU.Q,F[1].call(F[0])));},AvZ:function(G){var F;A._GetAutoObject(A.Device.
Device).J7((F=this.Dc.Q,F[1].call(F[0])));},AWO:function(G){var F;A._GetAutoObject(
A.Device.Device).NB((F=this.GU.Q,F[1].call(F[0])));},ANG:function(G){var F;A._GetAutoObject(
A.Device.Device).Og((F=this.CJ.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch._Init.
call(this,aArg);C.BW._Init.call(this.SU={I:this},0);C.IA._Init.call(this.P1={I:this
},0);C.BW._Init.call(this.Dc={I:this},0);C.BW._Init.call(this.B1={I:this},0);C.Ax_.
_Init.call(this.CJ={I:this},0);C.Atd._Init.call(this.GU={I:this},0);C.AnimalType.
_Init.call(this.AnimalType={I:this},0);C.WeightRecordingScope._Init.call(this.WeightRecordingScope={
I:this},0);C.Gender._Init.call(this.Gender={I:this},0);C.Breed._Init.call(this.Breed={
I:this},0);A.Device.Ni._Init.call(this.PL={I:this},0);C.Va._Init.call(this.Va={I:
this},0);A.Device.K_._Init.call(this.K_={I:this},0);C.Z4._Init.call(this.Ji={I:this
},0);C.D5._Init.call(this.D5={I:this},0);this.__proto__=C.AVf;var B;this.Jl((A.aaR(
A.acf.As2)+AyX)+A.aaR(A.acf.Aj3));this.SU.H(Ain);this.SU.Af(true);this.SU.T(A.aaR(
A.acf.Bbg));this.SU.Bh(true);this.SU.By(0);this.P1.H(AyL);this.P1.Af(true);this.
P1.Y(true);this.P1.T(A.aaR(A.acf.Aea));this.P1.Gh(0);this.P1.EZ(99);this.P1.I2(A.
aaR(A.acf.Kv));this.P1.Jm(A.aaR(A.acf.GO));this.Dc.H(AaC);this.Dc.Af(true);this.
Dc.T(A.aaR(A.acf.AfJ));this.Dc.Bh(true);this.Dc.By(0);this.B1.H(AlJ);this.B1.Af(
true);this.B1.T(A.aaR(A.acf.AfO));this.B1.Bh(true);this.B1.By(0);this.CJ.H(Ada);
this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.CJ.Bh(false);this.GU.H(Ada);
this.GU.Af(true);this.GU.T(A.aaR(A.acf.Js));this.GU.Bh(true);this.AnimalType.Au(
A._GetAutoObject(A.Device.Device).AnimalType);this.WeightRecordingScope.Au(A._GetAutoObject(
A.Device.Device).WeightRecordingScope);this.Gender.Au(A._GetAutoObject(A.Device.
Device).Gender);this.Breed.Au(A._GetAutoObject(A.Device.Device).Breed);this.Va.Au(
A._GetAutoObject(A.Device.Device).WhereAbouts);this.Ji.H(Bve);this.Ji.Af(true);this.
Ji.T(A.aaR(A.acf.AGP));this.Ji.Bh(false);this.J(this.SU,0);this.J(this.P1,0);this.
J(this.Dc,0);this.J(this.B1,0);this.J(this.CJ,0);this.J(this.GU,0);this.J(this.Ji
,0);this.SU.Au([B=this.WeightRecordingScope,B.Cb,B.Cd]);this.SU.CI(this.WeightRecordingScope
);this.P1.Au([B=A._GetAutoObject(A.Device.Device),B.A9t,B.Bb8]);this.Dc.Au([B=this.
Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.B1.Au([B=this.AnimalType,B.Cb,B.
Cd]);this.B1.CI(this.AnimalType);this.CJ.FU([this,this.D2,this.Gv]);this.CJ.Lz([
B=this.CJ,B.F0]);this.CJ.KF(A.aaL(A.ach.Edit));this.CJ.Au([B=this.Breed,B.Cb,B.Cd
]);this.CJ.CI(this.Breed);this.CJ.An0(this.PL);this.GU.FU([this,this.D2,this.Gv]
);this.GU.Lz([B=this.GU,B.F0]);this.GU.KF(A.aaL(A.ach.Edit));this.GU.Au([B=this.
Va,B.Cb,B.Cd]);this.GU.CI(this.Va);this.GU.An0(this.K_);this.Ji.FU([this,this.D2
,this.Gv]);this.Ji.KF(A.aaL(A.ach.Edit));this.Ji.CI(this.D5);this.Ji.Afs([B=A._GetAutoObject(
A.Device.Device),B.AwQ,B.Bcm]);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ch;this.SU._Done();this.P1._Done();this.Dc._Done();this.B1._Done();this.CJ._Done(
);this.GU._Done();this.AnimalType._Done();this.WeightRecordingScope._Done();this.
Gender._Done();this.Breed._Done();this.PL._Done();this.Va._Done();this.K_._Done(
);this.Ji._Done();this.D5._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch.
_ReInit.call(this);this.SU._ReInit();this.P1._ReInit();this.Dc._ReInit();this.B1.
_ReInit();this.CJ._ReInit();this.GU._ReInit();this.AnimalType._ReInit();this.WeightRecordingScope.
_ReInit();this.Gender._ReInit();this.Breed._ReInit();this.PL._ReInit();this.Va._ReInit(
);this.K_._ReInit();this.Ji._ReInit();this.D5._ReInit();this.Jl((A.aaR(A.acf.As2
)+AyX)+A.aaR(A.acf.Aj3));this.SU.T(A.aaR(A.acf.Bbg));this.P1.T(A.aaR(A.acf.Aea));
this.P1.I2(A.aaR(A.acf.Kv));this.P1.Jm(A.aaR(A.acf.GO));this.Dc.T(A.aaR(A.acf.AfJ
));this.B1.T(A.aaR(A.acf.AfO));this.CJ.T(A.aaR(A.acf.Breed));this.GU.T(A.aaR(A.acf.
Js));this.Ji.T(A.aaR(A.acf.AGP));},_Mark:function(D){var B;C.Ch._Mark.call(this,
D);if((B=this.SU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GU
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.WeightRecordingScope)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.PL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Va)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.K_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ji)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RegistrationPresettingsSettingsScreen"
};C.AVe={Q8:null,FF:null,Iv:null,Db:null,Do:null,EO:null,AutoRegistrationMode:null
,Aed:null,Init:function(aArg){var B;A.zX([this,this.Biy],this.Q8.Q,0);A.zX([this
,this.BfO],[B=A._GetAutoObject(A.Device.Device),B.ATb,B.A1b],0);A.zX([this,this.
AdQ],[B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl],0);A.zX([this,this.AdQ],[B=
A._GetAutoObject(A.Device.Device),B.UH,B.Vm],0);A.pe([this,this.BfO],this);A.pe([
this,this.AdQ],this);},Biy:function(G){var F;A._GetAutoObject(A.Device.Device).Aw2((
F=this.Q8.Q,F[1].call(F[0])));},BfO:function(G){switch(A._GetAutoObject(A.Device.
Device).AgX){case 0:A._GetAutoObject(A.Device.Helper).JI(this.Iv,true);break;case
1:A._GetAutoObject(A.Device.Helper).JI(this.Iv,false);break;default:throw new Error(
Bvf+A._GetAutoObject(A.Device.Device).AgX.toFixed());}},AdQ:function(G){var F,Cv;
if(((F=this.Db.Q,F[1].call(F[0]))+(Cv=this.Do.Q,Cv[1].call(Cv[0])))>12)(Cv=this.
Do.Q,Cv[2].call(Cv[0],12-(F=this.Db.Q,F[1].call(F[0]))));},_Init:function(aArg){
C.Ch._Init.call(this,aArg);C.BW._Init.call(this.Q8={I:this},0);C.BW._Init.call(this.
FF={I:this},0);C.AHc._Init.call(this.Iv={I:this},0);C.IA._Init.call(this.Db={I:this
},0);C.IA._Init.call(this.Do={I:this},0);C.Aww._Init.call(this.EO={I:this},0);C.
AutoRegistrationMode._Init.call(this.AutoRegistrationMode={I:this},0);C.Aed._Init.
call(this.Aed={I:this},0);this.__proto__=C.AVe;var B;this.Jl(A.aaR(A.acf.Aq0));this.
Q8.H(Ay9);this.Q8.Af(true);this.Q8.T(A.aaR(A.acf.Aq0));this.Q8.Bh(false);this.Q8.
Gh(-1);this.Q8.EZ(1);this.FF.H(Vi);this.FF.Af(true);this.FF.Y(true);this.FF.T(A.
aaR(A.acf.AqX));this.FF.Bh(true);this.Iv.H(AaC);this.Iv.Af(true);this.Iv.Y(true);
this.Iv.T(A.aaR(A.acf.AEY));this.Iv.Bh(true);this.Db.H(AlJ);this.Db.Af(true);this.
Db.Y(true);this.Db.T(A.aaR(A.acf.Ari));this.Db.Bh(false);this.Db.Gh(2);this.Db.EZ(
6);this.Db.I2(A.aaR(A.acf.OW));this.Db.Jm(A.aaR(A.acf.EB));this.Do.H(Ada);this.Do.
Af(true);this.Do.T(A.aaR(A.acf.ZD));this.Do.Bh(true);this.Do.Gh(0);this.Do.EZ(12
);this.Do.I2(A.aaR(A.acf.OW));this.Do.Jm(A.aaR(A.acf.EB));this.EO.H(Bvg);this.EO.
Aq(true);this.EO.Af(true);this.EO.Bh(false);this.EO.AsE(A.aaR(A.acf.AqZ));this.AutoRegistrationMode.
Au(A._GetAutoObject(A.Device.Device).AutoRegistrationMode);this.J(this.Q8,0);this.
J(this.FF,0);this.J(this.Iv,0);this.J(this.Db,0);this.J(this.Do,0);this.J(this.EO
,0);this.Q8.Au([B=this.AutoRegistrationMode,B.Cb,B.Cd]);this.Q8.CI(this.AutoRegistrationMode
);this.FF.Au([B=this.Aed,B.Cb,B.Cd]);this.FF.CI(this.Aed);this.Iv.UL([B=A._GetAutoObject(
A.Device.Device),B.WW,B.A1e]);this.Iv.AkS([B=A._GetAutoObject(A.Device.Device),B.
AwL,B.Azb]);this.Db.Au([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl]);this.Do.
Au([B=A._GetAutoObject(A.Device.Device),B.UH,B.Vm]);this.EO.DD(A.aaL(A.ach.Aki));
this.EO.O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl]);this.EO.Qd([B=A._GetAutoObject(
A.Device.Device),B.UH,B.Vm]);this.Init(aArg);},_Done:function(){this.__proto__=C.
Ch;this.Q8._Done();this.FF._Done();this.Iv._Done();this.Db._Done();this.Do._Done(
);this.EO._Done();this.AutoRegistrationMode._Done();this.Aed._Done();C.Ch._Done.
call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.Q8._ReInit();this.FF.
_ReInit();this.Iv._ReInit();this.Db._ReInit();this.Do._ReInit();this.EO._ReInit(
);this.AutoRegistrationMode._ReInit();this.Aed._ReInit();this.Jl(A.aaR(A.acf.Aq0
));this.Q8.T(A.aaR(A.acf.Aq0));this.FF.T(A.aaR(A.acf.AqX));this.Iv.T(A.aaR(A.acf.
AEY));this.Db.T(A.aaR(A.acf.Ari));this.Db.I2(A.aaR(A.acf.OW));this.Db.Jm(A.aaR(A.
acf.EB));this.Do.T(A.aaR(A.acf.ZD));this.Do.I2(A.aaR(A.acf.OW));this.Do.Jm(A.aaR(
A.acf.EB));this.EO.AsE(A.aaR(A.acf.AqZ));},_Mark:function(D){var B;C.Ch._Mark.call(
this,D);if((B=this.Q8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FF)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Iv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Db)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Do)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
EO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AutoRegistrationMode)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Aed)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RegistrationAutomaticSettingsScreen"
};C.AWj={O1:null,FF:null,Iv:null,Db:null,Do:null,EO:null,AfN:null,Init:function(
aArg){var B;A.zX([this,this.Bgq],[B=A._GetAutoObject(A.Device.Device),B.ATE,B.A1s
],0);A.zX([this,this.AdQ],[B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl],0);A.zX([
this,this.AdQ],[B=A._GetAutoObject(A.Device.Device),B.UH,B.Vm],0);A.pe([this,this.
Bgq],this);A.pe([this,this.AdQ],this);},Bgq:function(G){var ALK=false;var Aa$=false;
switch(A._GetAutoObject(A.Device.Device).Alr){case 0:{ALK=false;Aa$=false;}break;
case 1:{ALK=true;Aa$=false;}break;case 2:{ALK=false;Aa$=true;}break;default:throw new
Error(Bvh+A._GetAutoObject(A.Device.Device).Alr.toFixed());}A._GetAutoObject(A.Device.
Helper).JI(this.Iv,ALK);A._GetAutoObject(A.Device.Helper).JI(this.Db,Aa$);A._GetAutoObject(
A.Device.Helper).JI(this.Do,Aa$);A._GetAutoObject(A.Device.Helper).JI(this.EO,Aa$
);},AdQ:function(G){var F,Cv;if(((F=this.Db.Q,F[1].call(F[0]))+(Cv=this.Do.Q,Cv[
1].call(Cv[0])))>12)(Cv=this.Do.Q,Cv[2].call(Cv[0],12-(F=this.Db.Q,F[1].call(F[0
]))));},_Init:function(aArg){C.Ch._Init.call(this,aArg);C.IA._Init.call(this.O1={
I:this},0);C.BW._Init.call(this.FF={I:this},0);C.AHc._Init.call(this.Iv={I:this}
,0);C.IA._Init.call(this.Db={I:this},0);C.IA._Init.call(this.Do={I:this},0);C.Aww.
_Init.call(this.EO={I:this},0);C.AfN._Init.call(this.AfN={I:this},0);this.__proto__=
C.AWj;var B;this.Jl(A.aaR(A.acf.LinkTransponder));this.O1.H(Ay9);this.O1.Af(true
);this.O1.Y(true);this.O1.T(A.aaR(A.acf.A8L));this.O1.Bh(false);this.O1.Gh(1);this.
O1.EZ(365);this.O1.I2(A.aaR(A.acf.Kv));this.O1.Jm(A.aaR(A.acf.GO));this.FF.H(Vi);
this.FF.Af(true);this.FF.Y(true);this.FF.T(A.aaR(A.acf.AqX));this.FF.Bh(true);this.
Iv.H(AaC);this.Iv.Af(true);this.Iv.Y(true);this.Iv.T(A.aaR(A.acf.AEY));this.Iv.Bh(
false);this.Db.H(AlJ);this.Db.Af(true);this.Db.Y(true);this.Db.T(A.aaR(A.acf.Ari
));this.Db.Bh(false);this.Db.Gh(2);this.Db.EZ(6);this.Db.I2(A.aaR(A.acf.OW));this.
Db.Jm(A.aaR(A.acf.EB));this.Do.H(Ada);this.Do.Af(true);this.Do.T(A.aaR(A.acf.ZD)
);this.Do.Bh(true);this.Do.Gh(0);this.Do.EZ(12);this.Do.I2(A.aaR(A.acf.OW));this.
Do.Jm(A.aaR(A.acf.EB));this.EO.H(Ao1);this.EO.Aq(true);this.EO.Af(true);this.EO.
Bh(false);this.EO.AsE(A.aaR(A.acf.AqZ));this.J(this.O1,0);this.J(this.FF,0);this.
J(this.Iv,0);this.J(this.Db,0);this.J(this.Do,0);this.J(this.EO,0);this.O1.Au([B=
A._GetAutoObject(A.Device.Device),B.A91,B.Bcp]);this.FF.Au([B=this.AfN,B.Cb,B.Cd
]);this.FF.CI(this.AfN);this.Iv.UL([B=A._GetAutoObject(A.Device.Device),B.WW,B.A1e
]);this.Iv.AkS([B=A._GetAutoObject(A.Device.Device),B.AwL,B.Azb]);this.Db.Au([B=
A._GetAutoObject(A.Device.Device),B.UG,B.Vl]);this.Do.Au([B=A._GetAutoObject(A.Device.
Device),B.UH,B.Vm]);this.EO.DD(A.aaL(A.ach.Aki));this.EO.O6([B=A._GetAutoObject(
A.Device.Device),B.UG,B.Vl]);this.EO.Qd([B=A._GetAutoObject(A.Device.Device),B.UH
,B.Vm]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.O1._Done();this.
FF._Done();this.Iv._Done();this.Db._Done();this.Do._Done();this.EO._Done();this.
AfN._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.
O1._ReInit();this.FF._ReInit();this.Iv._ReInit();this.Db._ReInit();this.Do._ReInit(
);this.EO._ReInit();this.AfN._ReInit();this.Jl(A.aaR(A.acf.LinkTransponder));this.
O1.T(A.aaR(A.acf.A8L));this.O1.I2(A.aaR(A.acf.Kv));this.O1.Jm(A.aaR(A.acf.GO));this.
FF.T(A.aaR(A.acf.AqX));this.Iv.T(A.aaR(A.acf.AEY));this.Db.T(A.aaR(A.acf.Ari));this.
Db.I2(A.aaR(A.acf.OW));this.Db.Jm(A.aaR(A.acf.EB));this.Do.T(A.aaR(A.acf.ZD));this.
Do.I2(A.aaR(A.acf.OW));this.Do.Jm(A.aaR(A.acf.EB));this.EO.AsE(A.aaR(A.acf.AqZ));
},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.O1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.FF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Iv)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Db)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Do
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EO)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AfN)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderAssignmentSettingsScreen"
};C.AfN={TransponderLinkageIdChangeMethodToString:null,Init:function(aArg){var B;
A.zX([this,this.BhQ],[B=A._GetAutoObject(A.Device.Device),B.ATE,B.A1s],0);A.pe([
this,this.BhQ],this);},Dx:function(){return 3;},Ge:function(aIndex){if((aIndex<0
)||(aIndex>=4))return A.jV;return this.TransponderLinkageIdChangeMethodToString.
BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).AxM(E);},BhQ:function(G){this.Q=A._GetAutoObject(A.Device.Device).Alr;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.TransponderLinkageIdChangeMethodToString._Init.call(this.TransponderLinkageIdChangeMethodToString={
I:this},0);this.__proto__=C.AfN;this.BL.Set(0,0);this.BL.Set(1,1);this.BL.Set(2,
2);this.Init(aArg);},_Done:function(){this.__proto__=C.Cp;this.TransponderLinkageIdChangeMethodToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
TransponderLinkageIdChangeMethodToString._ReInit();},_Mark:function(D){var B;C.Cp.
_Mark.call(this,D);if((B=this.TransponderLinkageIdChangeMethodToString)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::TransponderAssignmentIdChangeMode"
};C.Jo={B_:null,I7:null,Cs:null,Am1:null,SA:null,AnL:null,Aj0:null,Text:null,C0:
null,D9:0,LQ:false,Aj:function(Ae){var B;A.acn.Jo.Aj.call(this,Ae);if(((Ae&0x40)===
0x40))this.I7.Aq(true);else{this.I7.Aq(false);this.C0.Y(false);}},A5E:function(G
){var B;var Bf=this.Text.M;var NR=0;var NS=0;if(this.C0.Ev[0]<Bf[0])NR=Bf[0]-this.
C0.Ev[0];if(this.C0.Ev[0]>Bf[2])NR=Bf[2]-this.C0.Ev[0];if(this.C0.Ev[1]<Bf[1])NS=
Bf[1]-this.C0.Ev[1];if(this.C0.EG[1]>Bf[3])NS=Bf[3]-this.C0.EG[1];if(!!NR||!!NS)
this.Text.Gi(A.abf(this.Text.Bs,[NR,NS]));NR=this.Text.Bs[0];NS=this.Text.Bs[1];
var C8=[(B=this.Text.De())[2]-B[0],B[3]-B[1]];if(C8[0]<=((B=this.Text.M)[2]-B[0]
))NR=0;if(C8[1]<=((B=this.Text.M)[3]-B[1]))NS=0;this.Text.Gi([NR,NS]);},AmO:function(
G){if(!this.B_)return;var A45=this.Text.AHp(this.D9);var pos=this.Text.AfB(A45);
this.C0.DO(A.abe(pos,[0,this.B_.Ascent]));this.C0.DE(A.abf(pos,[0,this.B_.Descent
]));if(this.I7.Bw){this.I7.Aq(false);this.I7.Aq(true);}if(this.LQ){A.pe([this,this.
A5E],this);this.LQ=false;}},AA4:function(G){if(!this.B_)return;var EL=this.Text.
AHp(this.D9);if(this.Cs.CR===6){EL=[EL[0]-1,EL[1]];if(this.Text.Aoh(EL)===this.D9
){EL=[EL[0],EL[1]-1];EL=[this.Text.ADF(EL[1]).length,EL[1]];}}if(this.Cs.CR===7){
EL=[EL[0]+1,EL[1]];if(this.Text.Aoh(EL)===this.D9){EL=[EL[0],EL[1]+1];EL=[0,EL[1
]];}}if(this.Cs.CR===4){var pos=this.Text.AfB(EL);var Aa_=(this.B_.Ascent+this.B_.
Descent)+this.B_.Leading;EL=this.Text.AUR(A.abe(pos,[0,Aa_]));}if(this.Cs.CR===5
){var pos=this.Text.AfB(EL);var Aa_=(this.B_.Ascent+this.B_.Descent)+this.B_.Leading;
EL=this.Text.AUR(A.abf(pos,[0,Aa_]));}var VC=this.Text.Aoh(EL);var IH=this.Text.
String.charCodeAt(VC)||0;if(((IH===0x5E)||(IH===0x7E))||(IH===0x25))VC=VC-1;if(VC
!==this.D9){this.D9=VC;A.pe([this,this.AmO],this);this.LQ=true;}},BfX:function(G
){if(!this.D9)return;var IH=this.Text.String.charCodeAt(this.D9-1)||0;var CC=1;if(((
IH===0x5E)||(IH===0x7E))||(IH===0x25))CC=2;this.Text.R(A.ab1(this.Text.String,this.
D9-CC,CC));this.D9=this.D9-CC;this.LQ=true;},AA5:function(G){if(this.D9>=(this.Text.
String.length-1))return;var IH=this.Text.String.charCodeAt(this.D9)||0;var CC=1;
if(IH===0x25)CC=2;this.Text.R(A.ab1(this.Text.String,this.D9,CC));this.LQ=true;}
,Bf$:function(G){this.Text.R(A.abU(this.Text.String,Bvi,this.D9));this.D9=this.D9+
1;this.LQ=true;},BfZ:function(G){var IH=this.Aj0.Dz;var AuZ=String.fromCharCode(
IH);A.ab5("%c",IH);if((((IH===0x5E)||(IH===0x7E))||(IH===0xAD))||(IH===0x25))AuZ=
Bvj+String.fromCharCode(IH);this.Text.R(A.abU(this.Text.String,AuZ,this.D9));this.
D9=this.D9+AuZ.length;this.LQ=true;},_Init:function(aArg){A.acn.Jo._Init.call(this
,aArg);A.acl.T6._Init.call(this.I7={I:this},0);A.Core.BH._Init.call(this.Cs={I:this
},0);A.Core.BH._Init.call(this.Am1={I:this},0);A.Core.BH._Init.call(this.SA={I:this
},0);A.Core.BH._Init.call(this.AnL={I:this},0);A.Core.BH._Init.call(this.Aj0={I:
this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.C_._Init.call(this.C0={
I:this},0);this.__proto__=C.Jo;var B;this.H(Bvk);this.I7.B5=false;this.I7.Cy=true;
this.I7.Fu(500);this.I7.UM(500);this.Cs.Filter=147;this.Cs.Bw=false;this.Am1.Filter=
151;this.SA.Filter=44;this.AnL.Filter=149;this.Aj0.Filter=145;this.Text.A1(0x3F);
this.Text.H(Bvl);this.Text.LC(true);this.Text.A6(0x11);this.Text.R(A.jV);this.Text.
L(0xFF000000);this.C0.DE(Bvm);this.C0.DO(Bvn);this.C0.A$T(2);this.C0.A$S(2);this.
C0.L(0xFF000000);this.C0.Y(false);this.J(this.Text,0);this.J(this.C0,0);this.I7.
Q=[B=this.C0,B.Ft,B.Y];this.Cs.BI=[this,this.AA4];this.Cs.D3=[this,this.AA4];this.
Am1.BI=[this,this.BfX];this.Am1.D3=[this,this.BfX];this.SA.BI=[this,this.AA5];this.
SA.D3=[this,this.AA5];this.AnL.BI=[this,this.Bf$];this.AnL.D3=[this,this.Bf$];this.
Aj0.BI=[this,this.BfZ];this.Aj0.D3=[this,this.BfZ];this.Text.Rn([this,this.AmO]);
this.Text.S(A.aaL(A.aci.ADr));this.B_=A.aaL(A.aci.ADr);},_Done:function(){this.__proto__=
A.acn.Jo;this.I7._Done();this.Cs._Done();this.Am1._Done();this.SA._Done();this.AnL.
_Done();this.Aj0._Done();this.Text._Done();this.C0._Done();A.acn.Jo._Done.call(this
);},_ReInit:function(){A.acn.Jo._ReInit.call(this);this.I7._ReInit();this.Cs._ReInit(
);this.Am1._ReInit();this.SA._ReInit();this.AnL._ReInit();this.Aj0._ReInit();this.
Text._ReInit();this.C0._ReInit();},_Mark:function(D){var B;A.acn.Jo._Mark.call(this
,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I7)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Am1)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.SA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AnL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aj0)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.C0)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::TextEditor"};C.AV9={Jo:null,DG:function(G
){switch(this.Cs.CR){case 6:A._GetAutoObject(A.Device.Device).Aq4();break;case 7:
A._GetAutoObject(A.Device.Device).Aq2();break;case 4:A._GetAutoObject(A.Device.Device
).Yg();break;case 5:A._GetAutoObject(A.Device.Device).Aq3();break;default:;}},Ey:
function(G){A._GetAutoObject(C.A7).FD();},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.Jo._Init.call(this.Jo={I:this},0);this.__proto__=C.AV9;this.H(Cg);this.
N.Y(true);this.Du(C.ArE);this.Jo.H(Fi);this.J(this.Jo,0);this.Bb(this.Jo);this.N.
CF=[this,this.Ey];this.N.C5(A.aaL(A.ach.E6));},_Done:function(){this.__proto__=C.
AB;this.Jo._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(
this);this.Jo._ReInit();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=
this.Jo)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TextInputScreen"
};C.AUZ={WX:function(G){this.A5Y();if((!!this.Bg&&!!this.Bg.AY)&&(this.Bg.AY.B8(
)>0)){A._GetAutoObject(C.B4).TU(A.aaR(A.acf.ACM),[this,this.BbY]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.AHJ),[this,this.A9k]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.A6M),[this,this.BbX]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.UnlinkTransponder),[this,this.Bpi
]);}else{A._GetAutoObject(C.B4).Abg(A.aaR(A.acf.ACM));A._GetAutoObject(C.B4).F$(
);A._GetAutoObject(C.B4).Abg(A.aaR(A.acf.AHJ));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).Abg(A.aaR(A.acf.A6M));A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).Abg(
A.aaR(A.acf.UnlinkTransponder));}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.
B4).NZ(A.aaR(A.acf.A7a)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();this.Ave(
A.aaR(A.acf.A64),[this,this.BhN],this.MH);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NZ(A.aaR(A.acf.Options)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device
).Dr(6);},AbR:function(){return C.ACI;},AbS:function(){return C.AD0;},Rq:function(
G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).Av2(
));},HU:function(G){C.Ala.HU.call(this,G);this.N.Cu(null);this.N.E8(A.aaR(A.acf.
Bj0));if(this.AKl()){this.N.Cf=[this,this.AJp];this.N.JJ.C1(255);}else{this.N.Cf=
null;this.N.JJ.C1(100);}this.N.C6(A.aaL(A.ach.Options));this.N.CT(A.jV);this.N.O8(
false);this.N.O9(false);this.N.IY.C1(255);},AS6:function(G){A._GetAutoObject(A.Device.
Device).Dr(0);var Ajj=A._GetAutoObject(A.Device.Device).BatchResetPurchasedNoticePending(
);A._GetAutoObject(A.Device.Device).AV(96,true,Ajj.toFixed(),0,null);},AS7:function(
G){A._GetAutoObject(A.Device.Device).Dr(0);this.A7g(this);},AS$:function(G){var B;
if(!A._GetAutoObject(A.Device.Device).EI.EH){A.zX([this,this.Aja],[B=A._GetAutoObject(
A.Device.Device).EI,B.S1,B.EQ],0);A._GetAutoObject(A.Device.Device).Dr(17);}else
if(A._GetAutoObject(A.Device.Device).EI.EH===1)A.pe([this,this.Aja],this);},AKl:
function(){if(!this.Bg)return false;var Aug=this.Bg.AY;if(!Aug)return false;if(!
Aug.B8())return false;return true;},Aja:function(G){var B;var F;switch(A._GetAutoObject(
A.Device.Device).EI.EH){case 0:A.z$([this,this.Aja],[B=A._GetAutoObject(A.Device.
Device).EI,B.S1,B.EQ],0);break;case 1:{if(!A._GetAutoObject(A.Device.Device).BK){
A._GetAutoObject(A.Device.Device).AV(118,true,A.jV,0,[this,this.A4r]);return;}if((
A._GetAutoObject(A.Device.Device).BK!==1)&&!A._GetAutoObject(A.Device.Device).O$
){A._GetAutoObject(A.Device.Device).AV(73,true,A.jV,0,[this,this.A4r]);return;}if(
A._GetAutoObject(A.Device.Device).ArX()===false){A.zX([this,this.XW],[B=A._GetAutoObject(
A.Device.Device),B.UI,B.Vo],0);A._GetAutoObject(A.Device.Device).AV(74,true,A.jV
,0,[this,this.AgF]);return;}A._GetAutoObject(A.Device.Device).As_();}break;case 3:{
if(!!this.MH&&(F=this.MH,F[1].call(F[0])))A._GetAutoObject(A.Device.Device).BatchResetPurchasedNoticePending(
);if(A._GetAutoObject(A.Device.Converter).Tn(A._GetAutoObject(A.Device.Device).O$
)===10){this.Dm(A.aaR(A.acf.BkJ));this.Bg.N6.S(A.aaL(A.fl.Bi));}else this.Dm(A.aaR(
A.acf.A$9));A._GetAutoObject(A.Device.Device).Arg();}break;case 4:{switch(A._GetAutoObject(
A.Device.Device).EI.AbB){case 3:A._GetAutoObject(A.Device.Device).AV(97,true,A.jV
,0,null);break;case 4:A._GetAutoObject(A.Device.Device).AV(121,true,A.jV,0,null);
break;case 5:A._GetAutoObject(A.Device.Device).AV(124,true,A.jV,0,null);break;default:
A.ab5("%s",Bvo+A._GetAutoObject(A.Device.Device).EI.AbB.toFixed());}A._GetAutoObject(
A.Device.Device).EI.E9();}break;default:;}},_Init:function(aArg){C.Ala._Init.call(
this,aArg);this.__proto__=C.AUZ;var B;this.Du(C.AP8);this.A_4([B=A._GetAutoObject(
A.Device.Device),B.ATv,B.A1l]);},_className:"Application::PurchasedAnimalsListScreen"
};C.AD0={PZ:null,Jg:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap.
_Init.call(this.PZ={I:this},0);A.acg.Ap._Init.call(this.Jg={I:this},0);this.__proto__=
C.AD0;this.Eu.Y(false);this.DT.Y(false);this.PZ.H(Bvp);this.PZ.L(A.jb.Text);this.
Jg.H(Bvq);this.Jg.L(A.jb.Text);this.J(this.PZ,0);this.J(this.Jg,0);this.PZ.Ax(A.
aaL(A.ach.Awd));this.Jg.Ax(A.aaL(A.ach.Av_));},_Done:function(){this.__proto__=C.
Df;this.PZ._Done();this.Jg._Done();C.Df._Done.call(this);},_ReInit:function(){C.
Df._ReInit.call(this);this.PZ._ReInit();this.Jg._ReInit();},_Mark:function(D){var
B;C.Df._Mark.call(this,D);if((B=this.PZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdPurchasedAnimal"
};C.ANB={Init:function(aArg){var B;A.zX([this,this.AA_],[B=A._GetAutoObject(A.Device.
Device),B.AE$,B.AJt],0);A.pe([this,this.AA_],this);},WX:function(G){if((!!this.Bg&&
!!this.Bg.AY)&&(this.Bg.AY.B8()>0)){if(this.AKl())A._GetAutoObject(C.B4).TU(A.aaR(
A.acf.AO2),[this,this.AJp]);else A._GetAutoObject(C.B4).Abg(A.aaR(A.acf.AO2));A.
_GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.ACK),[this,this.
BbY]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.AHJ),[this
,this.A9k]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.A6L
),[this,this.BbX]);}else{A._GetAutoObject(C.B4).Abg(A.aaR(A.acf.AO2));A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).Abg(A.aaR(A.acf.ACK));A._GetAutoObject(C.B4).F$(
);A._GetAutoObject(C.B4).Abg(A.aaR(A.acf.AHJ));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).Abg(A.aaR(A.acf.A6L));}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).
NZ(A.aaR(A.acf.A7a)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();this.Ave(A.aaR(
A.acf.A64),[this,this.BhN],this.MH);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NZ(A.aaR(A.acf.Options)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();A.
_GetAutoObject(C.B4).NZ(A.aaR(A.acf.BjK));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).NZ(A.aaR(A.acf.Ar5)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dr(6);},AbR:function(){return C.ACE;},AbS:function(){return C.ADY;},Rq:function(
G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).APm(
));},HU:function(G){C.Ala.HU.call(this,G);this.N.Cu(A.aaL(A.ach.AeX));this.N.Cf=[
this,this.AdP];this.N.E8(A.jV);this.N.C6(null);this.N.CT((A.aaR(A.acf.BiN)+String.
fromCharCode(0x0A))+A.aaR(A.acf.BiG));this.N.O8(false);this.N.O9(false);this.N.IY.
C1(255);},AS6:function(G){A._GetAutoObject(A.Device.Device).Dr(0);var Ajj=A._GetAutoObject(
A.Device.Device).BatchResetBirthNoticePending();A._GetAutoObject(A.Device.Device
).AV(96,true,Ajj.toFixed(),0,null);},AS7:function(G){A._GetAutoObject(A.Device.Device
).Dr(0);this.A7f(this);},AS$:function(G){var B;var F;A._GetAutoObject(A.Device.Device
).Dr(0);A.zX([this,this.Aja],[B=A._GetAutoObject(A.Device.Device).EI,B.S1,B.EQ],
0);var A5k=!!this.MH&&!(F=this.MH,F[1].call(F[0]));A._GetAutoObject(A.Device.Device
).Arc(A._GetAutoObject(A.Device.Device).BK,1,A5k);},AKl:function(){var Aug=this.
Bg.AY;if(!Aug)return false;var O;for(O=0;O<Aug.B8();O++)if(A._GetAutoObject(A.Device.
Helper).Akr(Aug.APA(O,34))===false)return true;return false;},AdP:function(G){A.
_GetAutoObject(A.Device.Device).UpdateOverlayMenu(16);},AA_:function(G){if(A._GetAutoObject(
A.Device.Device).Aq6===1)A.pe([this,this.A7j],this);},Aja:function(G){var B;var F;
switch(A._GetAutoObject(A.Device.Device).EI.EH){case 0:A.z$([this,this.Aja],[B=A.
_GetAutoObject(A.Device.Device).EI,B.S1,B.EQ],0);break;case 1:{if(!A._GetAutoObject(
A.Device.Device).O$){A._GetAutoObject(A.Device.Device).AV(73,true,A.jV,0,[this,this.
A4r]);return;}if(A._GetAutoObject(A.Device.Device).ArX()===false){A.zX([this,this.
XW],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vo],0);A._GetAutoObject(A.Device.
Device).AV(74,true,A.jV,0,[this,this.AgF]);return;}A._GetAutoObject(A.Device.Device
).As_();}break;case 3:{if(!!this.MH&&(F=this.MH,F[1].call(F[0])))A._GetAutoObject(
A.Device.Device).BatchResetBirthNoticePending();this.Dm(A.aaR(A.acf.BiH));A._GetAutoObject(
A.Device.Device).Arg();}break;case 4:{A._GetAutoObject(A.Device.Device).AV(70,true
,A.jV,0,null);A._GetAutoObject(A.Device.Device).EI.E9();}break;default:;}},_Init:
function(aArg){C.Ala._Init.call(this,aArg);this.__proto__=C.ANB;var B;this.Du(C.
APF);this.A_4([B=A._GetAutoObject(A.Device.Device),B.A9B,B.Bcb]);this.Init(aArg);
},_className:"Application::BirthRegistrationsListScreen"};C.APF={DY:function(G){
C.AeP.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aeh(11));}
,_Init:function(aArg){C.AeP._Init.call(this,aArg);this.__proto__=C.APF;this.Text.
R(A.aaR(A.acf.ACx));},_ReInit:function(){C.AeP._ReInit.call(this);this.Text.R(A.
aaR(A.acf.ACx));},_className:"Application::HeaderBirthRegistrationsList"};C.AP8={
DY:function(G){C.AeP.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aeh(12));},_Init:function(aArg){C.AeP._Init.call(this,aArg);this.__proto__=C.AP8;
this.Text.R(A.aaR(A.acf.AGQ));},_ReInit:function(){C.AeP._ReInit.call(this);this.
Text.R(A.aaR(A.acf.AGQ));},_className:"Application::HeaderPurchasedAnimalsList"};
C.ACI={Kn:0,AP:null,Tf:null,Px:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(
this.V.M,((aSize[0]*70)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[
1]]);this.Tf.H([this.V.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(
this,Ae);this.Tf.L(this.V.AR);this.T(A._GetAutoObject(A.Device.Converter).Ach(this.
Kn));this.Tf.R(A._GetAutoObject(A.acj.K0).ADt(this.Px));},Ci:function(Ad){if(!this.
AY)return;this.Hu=Ad;if(!!this.AY){this.Kn=this.AY.K2(Ad,26);this.Px=this.AY.Hx(
Ad,4);this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.
call(this.AP={I:this},0);C.CG._Init.call(this.Tf={I:this},0);this.__proto__=C.ACI;
this.AP.H(A08);this.AP.L(A.jb.Bc);this.Tf.H(A09);this.J(this.AP,0);this.J(this.Tf
,0);this.V.S(A.aaL(A.fl.Ak));this.V.AZ(A.aaL(A.fl.Bi));this.Tf.S(A.aaL(A.fl.Ak));
this.Tf.AZ(A.aaL(A.fl.Bi));this.Tf.Co(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.AP._Done();this.Tf._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.Tf._ReInit();this.V.S(
A.aaL(A.fl.Ak));this.V.AZ(A.aaL(A.fl.Bi));this.Tf.S(A.aaL(A.fl.Ak));this.Tf.AZ(A.
aaL(A.fl.Bi));this.Tf.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Ba._Mark.call(
this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Tf)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::CalfListPurchasedAnimalItem"};C.AVy={
WY:null,S2:null,Ub:null,HK:null,L8:null,IT:null,KT:A.jV,Aj:function(Ae){var F;C.
Tc.Aj.call(this,Ae);this.Ub.L(this.V.AR);var Ap7=false;if((!this.Dn||!(F=this.Dn
,F[1].call(F[0])))&&!this.A_)Ap7=true;this.Ub.Y(Ap7);this.PR.Y(!Ap7);this.Wc.Y(!
Ap7);this.Ri.Y(!Ap7);this.YD.Y(!Ap7);this.Qq.Y(!Ap7);},AdR:function(G){var B;var
F;if(!this.KT.length){C.Tc.AdR.call(this,G);return;}var BR=this.Gb;var FO=A._GetAutoObject(
A.Device.Ak6).BgM(this.KT);this.KT=A.jV;if(!FO){A._GetAutoObject(A.Device.Device
).AV(101,true,A.jV,0,this.S2);A.pe(this.WY,this);return;}if(this.As1&&(FO>A._GetAutoObject(
A.Device.Helper).Dq())){A._GetAutoObject(A.Device.Device).AV(102,true,A.jV,0,this.
S2);A.pe(this.WY,this);return;}this.UK(((B=(FO|0))<0)?B+0x100000000:B);if(this.Gb
!==BR){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}if(!!this.
O0)A.pe(this.O0,this);},AA6:function(G){if(this.KT.length<10)this.KT=this.KT+String.
fromCharCode(this.HK.Dz);},AwD:function(G){if((this.IT.Dz===0x0D)||(this.IT.Dz===
0x0A))this.AdR(this);else this.IT.MG=true;},AUa:function(E){if(A.aa0(this.WY,E))
return;this.WY=E;},AUb:function(E){if(A.aa0(this.S2,E))return;this.S2=E;},_Init:
function(aArg){C.Tc._Init.call(this,aArg);A.acg.Text._Init.call(this.Ub={I:this}
,0);A.Core.BH._Init.call(this.HK={I:this},0);A.Core.BH._Init.call(this.L8={I:this
},0);A.Core.BH._Init.call(this.IT={I:this},0);this.__proto__=C.AVy;this.Ub.H(Bvr
);this.Ub.Jk(true);this.Ub.A6(0x12);this.Ub.R(A.aaR(A.acf.A6Z));this.HK.Filter=143;
this.L8.Filter=149;this.IT.Filter=145;this.J(this.Ub,0);this.Ub.S(A.aaL(A.fl.EN)
);this.HK.BI=[this,this.AA6];this.L8.BI=[this,this.BcO];this.IT.BI=[this,this.AwD
];},_Done:function(){this.__proto__=C.Tc;this.Ub._Done();this.HK._Done();this.L8.
_Done();this.IT._Done();C.Tc._Done.call(this);},_ReInit:function(){C.Tc._ReInit.
call(this);this.Ub._ReInit();this.HK._ReInit();this.L8._ReInit();this.IT._ReInit(
);this.Ub.R(A.aaR(A.acf.A6Z));this.Ub.S(A.aaL(A.fl.EN));},_Mark:function(D){var B;
C.Tc._Mark.call(this,D);if((B=this.WY)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.S2)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ub)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.HK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.L8
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IT)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemDateHid"};C.AVC={WY:null,S2:null,HK:null,L8:null,IT:null
,KT:A.jV,H3:function(G){var F;if(!this.KT.length){C.Rt.H3.call(this,G);return;}if(
this.As0)return;if(!this.KT.length)this.L8.MG=true;var BR=this.AM;var FO=A._GetAutoObject(
A.Device.Ak6).BgN(this.KT);this.KT=A.jV;if(!FO){if((this.KT.length<13)&&!A._GetAutoObject(
A.Device.Device).O$)A._GetAutoObject(A.Device.Device).AV(105,true,A.jV,0,this.S2
);else A._GetAutoObject(A.Device.Device).AV(103,true,A.jV,0,this.S2);A.pe(this.WY
,this);return;}this.By(FO);if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0]
,this.AM));A.abo(this.Q,0);}if(!!this.O0)A.pe(this.O0,this);},AA6:function(G){if(
this.As0)return;if(this.KT.length<17)this.KT=this.KT+String.fromCharCode(this.HK.
Dz);},AwD:function(G){if((this.IT.Dz===0x0D)||(this.IT.Dz===0x0A))this.H3(this);
else this.IT.MG=true;},AUa:function(E){if(A.aa0(this.WY,E))return;this.WY=E;},AUb:
function(E){if(A.aa0(this.S2,E))return;this.S2=E;},_Init:function(aArg){C.Rt._Init.
call(this,aArg);A.Core.BH._Init.call(this.HK={I:this},0);A.Core.BH._Init.call(this.
L8={I:this},0);A.Core.BH._Init.call(this.IT={I:this},0);this.__proto__=C.AVC;this.
AsF(false);this.HK.Filter=142;this.L8.Filter=149;this.IT.Filter=145;this.HK.BI=[
this,this.AA6];this.L8.BI=[this,this.AlM];this.IT.BI=[this,this.AwD];},_Done:function(
){this.__proto__=C.Rt;this.HK._Done();this.L8._Done();this.IT._Done();C.Rt._Done.
call(this);},_ReInit:function(){C.Rt._ReInit.call(this);this.HK._ReInit();this.L8.
_ReInit();this.IT._ReInit();},_Mark:function(D){var B;C.Rt._Mark.call(this,D);if((
B=this.WY)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.S2)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.HK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
L8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IT)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::SettingsItemNaisdHid"};C.AP5={Akn:null,Akl:null,Gy:null
,Rr:null,S$:null,C_:null,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Device),B.A9Z,B.AF2],0);A.pe([this,this.DY],this);},Dh:function(E){C.BT.
Dh.call(this,E);this.Akn.L(E);this.Akl.L(E);this.Rr.ZK(E);this.Gy.L(E);this.S$.ZK(
E);},WZ:function(E){this.Rr.CX(E);this.S$.CX(E);},DY:function(G){this.Rr.T(A._GetAutoObject(
A.Device.Device).Awt.toFixed());A.pe([this,this.BD_],this);},BD_:function(G){var
XI=A._GetAutoObject(A.Device.Device).Am.Filter;A._GetAutoObject(A.Device.Device).
Am.Bk(A._GetAutoObject(A.Device.Helper).Av2());this.S$.T(A._GetAutoObject(A.Device.
Device).Am.B8().toFixed());A._GetAutoObject(A.Device.Device).Am.Bk(XI);},_Init:function(
aArg){C.BT._Init.call(this,aArg);A.acg.Ap._Init.call(this.Akn={I:this},0);A.acg.
Ap._Init.call(this.Akl={I:this},0);A.acg.Ap._Init.call(this.Gy={I:this},0);C.D4.
_Init.call(this.Rr={I:this},0);C.D4._Init.call(this.S$={I:this},0);A.acg.C_._Init.
call(this.C_={I:this},0);this.__proto__=C.AP5;this.Akn.H(Pp);this.Akl.H(Bvs);this.
Gy.H(Bvt);this.Gy.L(A.jb.CW);this.Rr.A1(0x14);this.Rr.H(Bvu);this.Rr.ZK(A.jb.Bm);
this.Rr.CX(A.jb.RA);this.Rr.Hp(2);this.Rr.Bne(0x11);this.S$.A1(0x14);this.S$.H(Bvv
);this.S$.ZK(A.jb.Bm);this.S$.CX(A.jb.RA);this.S$.Hp(2);this.C_.DE(Aif);this.C_.
DO(Bvw);this.C_.L(A.jb.Bc);this.J(this.Akn,0);this.J(this.Akl,0);this.J(this.Gy,
0);this.J(this.Rr,0);this.J(this.S$,0);this.J(this.C_,0);this.Akn.Ax(A.aaL(A.ach.
ArK));this.Akl.Ax(A.aaL(A.ach.AQD));this.Gy.Ax(A.aaL(A.ach.Gy));this.Rr.S(A.aaL(
A.fl.Bi));this.S$.S(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(){this.__proto__=
C.BT;this.Akn._Done();this.Akl._Done();this.Gy._Done();this.Rr._Done();this.S$._Done(
);this.C_._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.call(this
);this.Akn._ReInit();this.Akl._ReInit();this.Gy._ReInit();this.Rr._ReInit();this.
S$._ReInit();this.C_._ReInit();this.Rr.S(A.aaL(A.fl.Bi));this.S$.S(A.aaL(A.fl.Bi
));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.Akn)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Akl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Rr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
S$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderMassRecordings"};C.ASy={AbF:null,AeI:null,Wa:null
,Init:function(aArg){this.Bb(this.AbF);},Lx:function(){if(!this.BS){this.BS=A._NewObject(
C.N,0);this.BS.CF=[this,this.Aa4];this.BS.Cf=null;this.BS.Ce=[this,this.A4g];this.
BS.CT(A.jV);this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YQ));}return this.BS;},AA2:function(
G){var Aa=(C.AjH.isPrototypeOf(G)?G:null);if(Aa===this.AbF)A._GetAutoObject(A.Device.
Device).UpdateOverlayMenu(14);else if(Aa===this.AeI)A._GetAutoObject(A.Device.Device
).UpdateOverlayMenu(15);else throw new Error(AJf);},_Init:function(aArg){C.Fv._Init.
call(this,aArg);C.AjH._Init.call(this.AbF={I:this},0);C.AjH._Init.call(this.AeI={
I:this},0);C.ASC._Init.call(this.Wa={I:this},0);this.__proto__=C.ASy;var B;this.
H(Qw);this.Text.R(A.aaR(A.acf.ACC));this.AbF.H(HC);this.AbF.T(A.aaR(A.acf.Aj3));
this.AeI.H(Pr);this.AeI.T(A.aaR(A.acf.AGX));this.Wa.H(AaB);this.Wa.T(A.aaR(A.acf.
A6v));this.J(this.AbF,0);this.J(this.AeI,0);this.J(this.Wa,0);this.Text.S(A.aaL(
A.fl.Ak));this.AbF.AQ=[this,this.AA2];this.AeI.AQ=[this,this.AA2];this.Wa.ATP([B=
A._GetAutoObject(A.Device.Device),B.AFd,B.AJw]);this.Init(aArg);},_Done:function(
){this.__proto__=C.Fv;this.AbF._Done();this.AeI._Done();this.Wa._Done();C.Fv._Done.
call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.AbF._ReInit();this.
AeI._ReInit();this.Wa._ReInit();this.Text.R(A.aaR(A.acf.ACC));this.AbF.T(A.aaR(A.
acf.Aj3));this.AeI.T(A.aaR(A.acf.AGX));this.Wa.T(A.aaR(A.acf.A6v));this.Text.S(A.
aaL(A.fl.Ak));},_Mark:function(D){var B;C.Fv._Mark.call(this,D);if((B=this.AbF).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.AeI)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Wa)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingOverlayMenu"
};C.ASx={AnimalTableFields:null,Ay:null,Z:null,J2:null,CS:function(){this.Ai7(this
);},Init:function(aArg){A.zV([this,this.Ai7],this.AnimalTableFields,0);A.pe([this
,this.Ai7],this);},DG:function(G){C.Fv.DG.call(this,G);this.M9(this);},Lx:function(
){if(!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.Ey];this.BS.Cf=[
this,this.A4e];this.BS.Ce=[this,this.A4J];this.BS.C6(A.aaL(A.ach.ArT));this.BS.Cu(
A.aaL(A.ach.ArL));this.BS.C5(A.aaL(A.ach.YQ));}return this.BS;},Ey:function(G){this.
ABE();this.Aa4(this);},Ai7:function(G){this.ApE();var O;for(O=0;O<this.AnimalTableFields.
Np();O=O+1){var AaK=A._GetAutoObject(C.AmT).OY(O);this.A2j(AaK);}this.J(this.J2,
0);A.aaS([this,this.M9],this);},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(0x1
))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},M9:function(
G){var B;this.Z.VU(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HM(
this.AW,true,null,null);},A2j:function(Hb){var AzA=A._NewObject(A.Device.AnimalTableFieldsToString
,0);var Aa=A._NewObject(C.SB,0);Aa.T(AzA.BU(Hb));Aa.Af(true);Aa.G8=Hb;Aa.A$e(this.
AnimalTableFields.MM(Hb));this.J(Aa,0);this.ZW(Aa);},ApE:function(){var B;var X=
this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var Ad5=X;X=X.Ai;if(((Ad5.U&0x400)===
0x400))this.HT(Ad5);}},ABE:function(){var B;this.AnimalTableFields.Clear();var X=
this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.
J2)){var Aa=(C.SB.isPrototypeOf(X)?X:null);if(!!Aa){this.AnimalTableFields.J(Aa.
G8);if(Aa.ATl())this.AnimalTableFields.AVu(Aa.G8);}else A.ab5("%s",AyR);}X=X.Ai;
}this.AnimalTableFields.Cj();},A4e:function(G){var B;var Aa=(C.SB.isPrototypeOf(
B=this.AW)?B:null);if(!!Aa){var AAU=(C.SB.isPrototypeOf(B=Aa.Ai)?B:null);if(!!AAU
){this.AhZ(AAU,Aa);A.pe([this,this.M9],this);}}},A4J:function(G){var B;var Aa=(C.
SB.isPrototypeOf(B=this.AW)?B:null);if(!!Aa){var ABq=(C.SB.isPrototypeOf(B=Aa.AJ
)?B:null);if(!!ABq){this.AhZ(Aa,ABq);A.pe([this,this.M9],this);}}},Arn:function(
G){var B;A._GetAutoObject(A.Device.Device).As4(this);A.pe([this,this.Ai7],this);
},_Init:function(aArg){C.Fv._Init.call(this,aArg);C.Ay._Init.call(this.Ay={I:this
},0);A.Core.Z._Init.call(this.Z={I:this},0);C.AvG._Init.call(this.J2={I:this},0);
this.__proto__=C.ASx;this.H(Qw);this.Text.R(A.aaR(A.acf.AGX));this.Ay.H(IC);this.
Z.H(BbM);this.Z.J6(1);this.J2.H(AyS);this.J2.Af(true);this.J2.T(A.aaR(A.acf.A7b)
);this.J(this.Ay,0);this.J(this.Z,0);this.J(this.J2,0);this.Z.Eq=[this,this.Fo];
this.J2.AQ=[this,this.Arn];this.AnimalTableFields=A._GetAutoObject(C.AmT);this.Init(
aArg);},_Done:function(){this.__proto__=C.Fv;this.Ay._Done();this.Z._Done();this.
J2._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.
Ay._ReInit();this.Z._ReInit();this.J2._ReInit();this.Text.R(A.aaR(A.acf.AGX));this.
J2.T(A.aaR(A.acf.A7b));this.CS();},_Mark:function(D){var B;C.Fv._Mark.call(this,
D);if((B=this.AnimalTableFields)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.J2)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingFieldSettingsMenu"
};C.ASw={Z:null,B1:null,Dc:null,CJ:null,GU:null,Ay:null,AnimalType:null,Gender:null
,Breed:null,U$:null,Init:function(aArg){A.zX([this,this.Avm],this.B1.Q,0);A.zX([
this,this.ANG],this.CJ.Q,0);A.zX([this,this.AWO],this.GU.Q,0);A.zX([this,this.AvZ
],this.Dc.Q,0);this.Bb(this.B1);},DG:function(G){C.Fv.DG.call(this,G);this.M9(this
);},Lx:function(){if(!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.
Aa4];this.BS.Cf=null;this.BS.Ce=null;this.BS.CT(A.jV);this.BS.Cu(null);this.BS.C5(
A.aaL(A.ach.YQ));}return this.BS;},Fo:function(G){var B;this.Ay.MP((B=this.Z.De(
0x1))[3]-B[1]);this.Ay.MS((B=this.Z.M)[3]-B[1]);this.Ay.MR(-this.Z.Bs[1]);},M9:function(
G){var B;this.Z.VU(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HM(
this.AW,true,null,null);},Avm:function(G){var F;A._GetAutoObject(A.Device.Device
).EF((F=this.B1.Q,F[1].call(F[0])));},AWO:function(G){var F;A._GetAutoObject(A.Device.
Device).NB((F=this.GU.Q,F[1].call(F[0])));},AvZ:function(G){var F;A._GetAutoObject(
A.Device.Device).J7((F=this.Dc.Q,F[1].call(F[0])));},ANG:function(G){var F;A._GetAutoObject(
A.Device.Device).Og((F=this.CJ.Q,F[1].call(F[0])));},_Init:function(aArg){C.Fv._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Abf._Init.call(this.B1={
I:this},0);C.Abf._Init.call(this.Dc={I:this},0);C.Abf._Init.call(this.CJ={I:this
},0);C.Abf._Init.call(this.GU={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.
AnimalType._Init.call(this.AnimalType={I:this},0);C.Gender._Init.call(this.Gender={
I:this},0);C.Breed._Init.call(this.Breed={I:this},0);C.Va._Init.call(this.U$={I:
this},0);this.__proto__=C.ASw;var B;this.H(Qw);this.Text.R(A.aaR(A.acf.Aj3));this.
Z.H(BbM);this.Z.J6(1);this.B1.H(AlH);this.B1.Aq(true);this.B1.Af(true);this.B1.T(
A.aaR(A.acf.AfO));this.Dc.H(AyL);this.Dc.Aq(true);this.Dc.Af(true);this.Dc.T(A.aaR(
A.acf.AfJ));this.CJ.H(AoY);this.CJ.Aq(true);this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.
Breed));this.GU.H(AtF);this.GU.Aq(true);this.GU.Af(true);this.GU.T(A.aaR(A.acf.Js
));this.Ay.H(IC);this.AnimalType.Au(A._GetAutoObject(A.Device.Device).AnimalType
);this.Gender.Au(A._GetAutoObject(A.Device.Device).Gender);this.Breed.Au(A._GetAutoObject(
A.Device.Device).Breed);this.U$.Au(A._GetAutoObject(A.Device.Device).WhereAbouts
);this.J(this.Z,0);this.J(this.B1,0);this.J(this.Dc,0);this.J(this.CJ,0);this.J(
this.GU,0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.B1.ZL(A.aaL(A.fl.H8));
this.B1.ZM(A.aaL(A.fl.H8));this.B1.Au([B=this.AnimalType,B.Cb,B.Cd]);this.B1.CI(
this.AnimalType);this.Dc.ZL(A.aaL(A.fl.H8));this.Dc.ZM(A.aaL(A.fl.H8));this.Dc.Au([
B=this.Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.CJ.ZL(A.aaL(A.fl.H8));this.
CJ.ZM(A.aaL(A.fl.H8));this.CJ.Au([B=this.Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed
);this.GU.ZL(A.aaL(A.fl.H8));this.GU.ZM(A.aaL(A.fl.H8));this.GU.Au([B=this.U$,B.
Cb,B.Cd]);this.GU.CI(this.U$);this.Init(aArg);},_Done:function(){this.__proto__=
C.Fv;this.Z._Done();this.B1._Done();this.Dc._Done();this.CJ._Done();this.GU._Done(
);this.Ay._Done();this.AnimalType._Done();this.Gender._Done();this.Breed._Done();
this.U$._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this
);this.Z._ReInit();this.B1._ReInit();this.Dc._ReInit();this.CJ._ReInit();this.GU.
_ReInit();this.Ay._ReInit();this.AnimalType._ReInit();this.Gender._ReInit();this.
Breed._ReInit();this.U$._ReInit();this.Text.R(A.aaR(A.acf.Aj3));this.B1.T(A.aaR(
A.acf.AfO));this.Dc.T(A.aaR(A.acf.AfJ));this.CJ.T(A.aaR(A.acf.Breed));this.GU.T(
A.aaR(A.acf.Js));},_Mark:function(D){var B;C.Fv._Mark.call(this,D);if((B=this.Z).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Dc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.GU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.U$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingDefaultsSettingsOverlayMenu"
};C.AmX={CC:0,AlX:A.abi(17,0,null),OY:function(HD){return this.AlX.Get(HD);},Np:
function(){return this.CC;},Clear:function(){var O;for(O=0;O<17;O=O+1)this.AlX.Set(
O,0);this.CC=0;},J:function(AaF){if(this.CC>=17)A.ab5("%s",Bvx);else{this.AlX.Set(
this.CC,AaF);this.CC=this.CC+1;}},Cj:function(){},EP:function(Aip){var AKH=Aip.indexOf(
String.fromCharCode(0x2C),0);var A2I=A.jV;var O=0;this.CC=0;while(O<17)if(Aip===
A.jV)O++;else{if(AKH===-1){A2I=Aip;Aip=A.jV;}else{A2I=A.abV(Aip,AKH);Aip=A.ab1(Aip
,0,AKH+1);}var AaK=A.abZ(A2I,0,10)|0;if(this.Bk0(AaK)){this.AlX.Set(this.CC,AaK);
this.CC=this.CC+1;O++;}AKH=Aip.indexOf(String.fromCharCode(0x2C),0);}if(Aip!==A.
jV)A.ab5("%s",Bvy);},toString:function(){var B;var AAS=A.jV;var O;for(O=0;O<this.
CC;O=O+1){if(O>0)AAS=AAS+AIL;AAS=AAS+(((B=this.AlX.Get(O))<0)?B+0x100000000:B).toFixed(
);}return AAS;},Contains:function(AaF){var O;for(O=0;O<this.CC;O=O+1)if(this.AlX.
Get(O)===AaF)return true;return false;},Bk0:function(AaF){return true;},_Init:function(
aArg){(this.AlX=[]).__proto__=C.AmX.AlX;this.__proto__=C.AmX;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::AnimalDataFieldList"};C.AMN={Agd:null,Init:function(aArg){var B;A.
zX([this,this.BfS],[B=A._GetAutoObject(A.Device.Device),B.A9p,B.Bb5],0);A.zX([this
,this.BfT],[B=A._GetAutoObject(A.Device.Device),B.A9q,B.Bb6],0);A.pe([this,this.
BfS],this);A.pe([this,this.BfT],this);},Clear:function(){C.AmX.Clear.call(this);
this.Agd.Clear();},Cj:function(){A._GetAutoObject(A.Device.Device).Asm(this.Agd.
toString());A._GetAutoObject(A.Device.Device).Asn(this.toString());},BfS:function(
G){this.Agd.EP(A._GetAutoObject(A.Device.Device).ACc);A.we(this,0);},BfT:function(
G){this.EP(A._GetAutoObject(A.Device.Device).ACd);A.we(this,0);},MM:function(AaF
){return this.Agd.Contains(AaF);},AVu:function(AaF){if(!this.MM(AaF))this.Agd.J(
AaF);},APn:function(){return this.Agd.Np();},_Init:function(aArg){C.AmX._Init.call(
this,aArg);this.__proto__=C.AMN;this.Agd=A._NewObject(C.AmX,0);this.Init(aArg);}
,_Mark:function(D){var B;C.AmX._Mark.call(this,D);if((B=this.Agd)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},_className:"Application::ActiveAnimalTableFieldsClass"};C.
AmT={_Init:function(){C.AMN._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.ASC={Init:function(aArg){this.V.S(A.aaL(A.
fl.Ak));this.V.Text.A6(0x11);this.V.Text.Hp(10);},Bl:function(aSize){C.Uy.Bl.call(
this,aSize);this.V.H(A.abN(this.V.M,this.ME.M[0]));},Aj:function(Ae){var B;C.Uy.
Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);var GH=this.
Bo.Bw;var FX=A.jb.Aeu;var G1=A.jb.Bm;if(this.Hn){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hg
){this.Background.L(FX);this.V.L(A.jb.CM);}else if(GH){this.Background.L(A.jb.AW
);this.V.L(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else{
this.Background.L(FX);this.V.L(G1);}this.LX=Hg;this.KU=Fz;this.QO=GH;},_Init:function(
aArg){C.Uy._Init.call(this,aArg);this.__proto__=C.ASC;this.Init(aArg);},_className:
"Application::MenuItemCheckBoxOverlay"};C.ANz={Y_:null,Alu:null,Lx:function(){if(
!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.Aa4];this.BS.Cf=null;
this.BS.Ce=null;this.BS.CT(A.jV);this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YQ));}return this.
BS;},_Init:function(aArg){C.OverlayMenu._Init.call(this,aArg);C.Abf._Init.call(this.
Y_={I:this},0);C.AEL._Init.call(this.Alu={I:this},0);this.__proto__=C.ANz;var B;
this.H(KN);this.Y_.H(KN);this.Y_.T(A.aaR(A.acf.Display));this.Alu.Au(A._GetAutoObject(
A.Device.Device).Aq6);this.J(this.Y_,0);this.Y_.ZL(A.aaL(A.fl.H8));this.Y_.ZM(A.
aaL(A.fl.H8));this.Y_.Au([B=this.Alu,B.Cb,B.Cd]);this.Y_.CI(this.Alu);this.Alu.Bos([
B=A._GetAutoObject(A.Device.Device),B.AE$,B.AJt]);},_Done:function(){this.__proto__=
C.OverlayMenu;this.Y_._Done();this.Alu._Done();C.OverlayMenu._Done.call(this);},
_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Y_._ReInit();this.Alu._ReInit(
);this.Y_.T(A.aaR(A.acf.Display));},_Mark:function(D){var B;C.OverlayMenu._Mark.
call(this,D);if((B=this.Y_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Alu)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::BirthRegistrationsListOverlayMenu"
};C.AEL={Aca:null,ListViewScopeToString:null,Dx:function(){return 2;},C9:function(
aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(aIndex){
if((aIndex<0)||(aIndex>=2))return A.jV;return this.ListViewScopeToString.BU(aIndex
);},D0:function(A8){return A8;},H_:function(){return 1;},Au:function(E){var F;C.
AC.Au.call(this,E);if(!!this.Aca)(F=this.Aca,F[2].call(F[0],E));},Bos:function(E
){if(A.aaZ(this.Aca,E))return;if(!!this.Aca)A.z$([this,this.A4P],this.Aca,0);this.
Aca=E;if(!!this.Aca)A.zX([this,this.A4P],this.Aca,0);A.pe([this,this.A4P],this);
},A4P:function(G){var F;if(!!this.Aca)this.Q=(F=this.Aca,F[1].call(F[0]));else this.
Q=0;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.AC._Init.call(this,
aArg);A.Device.ListViewScopeToString._Init.call(this.ListViewScopeToString={I:this
},0);this.__proto__=C.AEL;},_Done:function(){this.__proto__=C.AC;this.ListViewScopeToString.
_Done();C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.
ListViewScopeToString._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D
);if((B=this.Aca)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ListViewScopeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ListViewScope"};C.AHw={
ACP:0,ACO:0,Aj:function(Ae){C.Pe.Aj.call(this,Ae);this.Background.L(this.ACO);this.
V.L(this.ACP);},A_R:function(E){if(this.ACP===E)return;this.ACP=E;this.An();},Bnk:
function(E){if(this.ACO===E)return;this.ACO=E;this.An();},_Init:function(aArg){C.
Pe._Init.call(this,aArg);this.__proto__=C.AHw;this.Aq(false);this.ACP=A.jb.Text;
this.ACO=A.jb.CM;},_className:"Application::TextCaptionItem"};C.AHU={WeightValuePrecisionToString:
null,Init:function(aArg){var B;A.zX([this,this.Bfl],[B=A._GetAutoObject(A.Device.
Device),B.A90,B.Bco],0);A.pe([this,this.Bfl],this);},Dx:function(){return 3;},Ge:
function(aIndex){return this.WeightValuePrecisionToString.BU(this.C9(aIndex));},
Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axs(E);},Bfl:
function(G){this.Q=A._GetAutoObject(A.Device.Device).O5;A.abo([this,this.Cb,this.
Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);A.Device.WeightValuePrecisionToString.
_Init.call(this.WeightValuePrecisionToString={I:this},0);this.__proto__=C.AHU;this.
BL.Set(0,0);this.BL.Set(1,1);this.BL.Set(2,2);this.Init(aArg);},_Done:function(){
this.__proto__=C.Cp;this.WeightValuePrecisionToString._Done();C.Cp._Done.call(this
);},_ReInit:function(){C.Cp._ReInit.call(this);this.WeightValuePrecisionToString.
_ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=this.WeightValuePrecisionToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightValuePrecision"
};C.AVA={UZ:null,BaK:A.jV,Init:function(aArg){},Bl:function(aSize){C.BW.Bl.call(
this,[aSize[0],80]);this.Background.H(A.abK(this.Background.M,aSize));this.UZ.H([
0,80,aSize[0],aSize[1]]);},Aj:function(Ae){C.BW.Aj.call(this,Ae);this.UZ.L(this.
V.AR);},BoX:function(E){if(this.BaK===E)return;this.BaK=E;this.UZ.R(E);},_Init:function(
aArg){C.BW._Init.call(this,aArg);C.CG._Init.call(this.UZ={I:this},0);this.__proto__=
C.AVA;this.H(AaA);this.UZ.H(Bvz);this.J(this.UZ,0);this.UZ.S(A.aaL(A.fl.Ag));this.
UZ.AZ(A.aaL(A.fl.Ak));this.UZ.Co(null);this.Init(aArg);},_Done:function(){this.__proto__=
C.BW;this.UZ._Done();C.BW._Done.call(this);},_ReInit:function(){C.BW._ReInit.call(
this);this.UZ._ReInit();this.UZ.S(A.aaL(A.fl.Ag));this.UZ.AZ(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.BW._Mark.call(this,D);if((B=this.UZ)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::SettingsItemGroupSubCaption"};C.WF={ACg:null,MassDeregistrationCriterionToString:
null,Dx:function(){return 2;},Ge:function(aIndex){var F;if((aIndex<0)||(aIndex>=
2))return A.jV;var A8=this.C9(aIndex);var Ne=this.MassDeregistrationCriterionToString.
BU(this.C9(aIndex));if(!!this.ACg&&!A8)Ne=A._GetAutoObject(A.Device.Helper).MY(Ne
,NJ,(F=this.ACg,F[1].call(F[0])).toFixed());return Ne;},_Init:function(aArg){C.Cp.
_Init.call(this,aArg);A.Device.MassDeregistrationCriterionToString._Init.call(this.
MassDeregistrationCriterionToString={I:this},0);this.__proto__=C.WF;this.BL.Set(
0,0);this.BL.Set(1,1);},_Done:function(){this.__proto__=C.Cp;this.MassDeregistrationCriterionToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
MassDeregistrationCriterionToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.
call(this,D);if((B=this.ACg)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
MassDeregistrationCriterionToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MassDeregistrationCriterion"};C.AOv={VF:null,WF:null,Zp:null,J3:null
,AuJ:0,Abh:100,Init:function(aArg){this.Bb(this.Zp);},Aj:function(Ae){C.En.Aj.call(
this,Ae);var BDH=((A.aaR(A.acf.Ard)+A.aaR(A.acf.Colon))+CK)+this.AuJ.toFixed();this.
J3.BoX(BDH);},CD:function(G){C.En.CD.call(this,G);A.zX([this,this.AB4],this.J3.Q
,0);A.pe([this,this.AB4],this);},E7:function(G){C.En.E7.call(this,G);A.z$([this,
this.AB4],this.J3.Q,0);},DL:function(G){var F;C.En.DL.call(this,G);this.N.E8(A.jV
);this.N.Cf=null;if((this.AW===this.J3)&&!!this.J3.Q){this.N.Ce=[this,this.Bf8];
switch((F=this.J3.Q,F[1].call(F[0]))){case 1:if(!this.AuJ)this.N.GZ.C1(100);else
this.N.GZ.C1(255);break;case 0:{this.N.E8(A.aaR(A.acf.Bjb));this.N.Cf=[this,this.
BAj];if(this.Abh<=1)this.N.GZ.C1(100);else this.N.GZ.C1(255);this.N.CT(A.aaR(A.acf.
Bjc));this.N.Ce=[this,this.BBn];if(this.Abh>=2147483647)this.N.GZ.C1(100);else this.
N.GZ.C1(255);this.N.W6=true;}break;default:throw new Error(BvA+(F=this.J3.Q,F[1].
call(F[0])).toFixed());}this.J3.Acn(this.N.Ce);}},Bf8:function(G){if(this.AuJ>0)
A._GetAutoObject(A.Device.Device).AV(108,true,this.AuJ.toFixed(),0,[this,this.BBV
]);},AB4:function(G){var F;this.AuJ=A._GetAutoObject(A.Device.Helper).Bkn((F=this.
J3.Q,F[1].call(F[0])),this.Abh);this.An();A.pe([this,this.M3],this);},Bf2:function(
G){var B;A.zX([this,this.Aja],[B=A._GetAutoObject(A.Device.Device).EI,B.S1,B.EQ]
,0);A._GetAutoObject(A.Device.Device).Arc(A._GetAutoObject(A.Device.Device).BK,2
,false);},AgF:function(G){var B;var At=(A.Device.PopupContext.isPrototypeOf(G)?G:
null);if(!!At&&(At.PopupState===5)){A.z$([this,this.XW],[B=A._GetAutoObject(A.Device.
Device),B.UI,B.Vo],0);this.VF=null;}},XW:function(G){var B;if(A._GetAutoObject(A.
Device.Device).Qm.Aai===3){A._GetAutoObject(A.Device.Device).AV(74,false,A.jV,0,[
this,this.AgF]);A.z$([this,this.XW],[B=A._GetAutoObject(A.Device.Device),B.UI,B.
Vo],0);if(!!this.VF)A.pe(this.VF,this);this.VF=null;}},BBV:function(G){var At=(A.
Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))A.pe([
this,this.BDC],this);},BDC:function(G){A._GetAutoObject(A.Device.Helper).BzK(this.
WF.Q,this.Abh);A._GetAutoObject(A.Device.Device).AV(109,true,this.AuJ.toFixed(),
0,null);A.pe([this,this.M3],this);A.pe([this,this.AB4],this);},Aja:function(G){var
B;switch(A._GetAutoObject(A.Device.Device).EI.EH){case 0:A.z$([this,this.Aja],[B=
A._GetAutoObject(A.Device.Device).EI,B.S1,B.EQ],0);break;case 1:{if(!A._GetAutoObject(
A.Device.Device).Am.B8()){A._GetAutoObject(A.Device.Device).AV(30,true,A.jV,0,null
);return;}if(A._GetAutoObject(A.Device.Device).ArX()===false){this.VF=[this,this.
Bf2];A.zX([this,this.XW],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vo],0);A._GetAutoObject(
A.Device.Device).AV(74,true,A.jV,0,[this,this.AgF]);return;}A._GetAutoObject(A.Device.
Device).As_();}break;case 3:A._GetAutoObject(A.Device.Device).Arg();break;case 4:{
A._GetAutoObject(A.Device.Device).AV(88,true,A.jV,0,null);A._GetAutoObject(A.Device.
Device).EI.E9();}break;default:;}},BBn:function(G){if(this.Abh<2147483647)this.ATK(
this.Abh+1);},BAj:function(G){if(this.Abh>1)this.ATK(this.Abh-1);},ATK:function(
E){if(this.Abh===E)return;this.Abh=E;A.pe([this,this.AB4],this);this.J3.An();},BlW:
function(){return this.Abh;},_Init:function(aArg){C.En._Init.call(this,aArg);C.WF.
_Init.call(this.WF={I:this},0);C.Cn._Init.call(this.Zp={I:this},0);C.AVA._Init.call(
this.J3={I:this},0);this.__proto__=C.AOv;var B;this.Du(C.APH);this.Zp.H(HC);this.
Zp.Af(true);this.Zp.T(A.aaR(A.acf.A7u));this.Zp.Bh(false);this.J3.H(BbK);this.J3.
Af(true);this.J3.T(A.aaR(A.acf.Ba4));this.J3.Bh(true);this.J3.A$I(A.aaR(A.acf.Ok
));this.J(this.Zp,0);this.J(this.J3,0);this.WF.ACg=[this,this.BlW,this.ATK];this.
Zp.AQ=[this,this.Bf2];this.J3.AQ=[this,this.Bf8];this.J3.Acn(this.N.Ce);this.J3.
Au([B=this.WF,B.Cb,B.Cd]);this.J3.CI(this.WF);this.Init(aArg);},_Done:function(){
this.__proto__=C.En;this.WF._Done();this.Zp._Done();this.J3._Done();C.En._Done.call(
this);},_ReInit:function(){C.En._ReInit.call(this);this.WF._ReInit();this.Zp._ReInit(
);this.J3._ReInit();this.Zp.T(A.aaR(A.acf.A7u));this.J3.T(A.aaR(A.acf.Ba4));this.
J3.A$I(A.aaR(A.acf.Ok));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=
this.VF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.WF)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Zp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.J3)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::DeviceAnimalDataMenuScreen"};C.
APH={_Init:function(aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APH;this.Text.
R(A.aaR(A.acf.Aec));},_ReInit:function(){C.Kz._ReInit.call(this);this.Text.R(A.aaR(
A.acf.Aec));},_className:"Application::HeaderDeviceAnimalDataMenu"};C.AOy={VF:null
,Zo:null,Ace:null,Init:function(aArg){this.Bb(this.Zo);A.pe([this,this.M3],this);
},Bf1:function(G){var B;var AAA=A._GetAutoObject(A.Device.Device).AEx();switch(AAA
){case 1:A._GetAutoObject(A.Device.Device).AV(84,true,A.jV,0,null);break;case 0:
A._GetAutoObject(A.Device.Device).AV(91,true,Vj,0,[this,this.Bgi]);break;case 2:{
this.VF=[this,this.Bf1];A.zX([this,this.XW],[B=A._GetAutoObject(A.Device.Device)
,B.UI,B.Vo],0);A._GetAutoObject(A.Device.Device).AV(74,true,A.jV,0,[this,this.AgF
]);}break;default:throw new Error(BbN+AAA.toFixed());}},AgF:function(G){var B;var
At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===5)){
A.z$([this,this.XW],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vo],0);this.VF=null;
}},XW:function(G){var B;if(A._GetAutoObject(A.Device.Device).Qm.Aai===3){A._GetAutoObject(
A.Device.Device).AV(74,false,A.jV,0,[this,this.AgF]);A.z$([this,this.XW],[B=A._GetAutoObject(
A.Device.Device),B.UI,B.Vo],0);if(!!this.VF)A.pe(this.VF,this);this.VF=null;}},Bgk:
function(G){var B;var AAA=A._GetAutoObject(A.Device.Device).AEy();switch(AAA){case
1:A._GetAutoObject(A.Device.Device).AV(84,true,A.jV,0,null);break;case 0:A._GetAutoObject(
A.Device.Device).AV(95,true,A.jV,0,[this,this.BBW]);break;case 2:{this.VF=[this,
this.Bgk];A.zX([this,this.XW],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vo],0);
A._GetAutoObject(A.Device.Device).AV(74,true,A.jV,0,[this,this.AgF]);}break;case
3:A._GetAutoObject(A.Device.Device).AV(94,true,A.jV,0,null);break;case 4:A._GetAutoObject(
A.Device.Device).AV(93,true,A.jV,0,null);break;default:throw new Error(BbN+AAA.toFixed(
));}},Bgi:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);switch(
At.Id){case 91:if(At.PopupState===9)A.aaS([this,this.BAn],this);break;case 92:if(
At.PopupState===9)A.aaS([this,this.BAp],this);break;default:throw new Error(BvB+
At.Id.toFixed());}},BAn:function(G){if(A._GetAutoObject(A.Device.Device).ACZ()){
var A34=A._GetAutoObject(A.Device.Device).Am.Q2();A._GetAutoObject(A.Device.Device
).AV(80,true,A34.toFixed(),0,null);}else A._GetAutoObject(A.Device.Device).AV(82
,true,A.jV,0,null);A.aaS([this,this.BBR],this);},BAp:function(G){if(A._GetAutoObject(
A.Device.Device).AG1()){var A34=A._GetAutoObject(A.Device.Device).Am.Q2();A._GetAutoObject(
A.Device.Device).AV(81,true,A34.toFixed(),0,null);}else A._GetAutoObject(A.Device.
Device).AV(83,true,A.jV,0,null);A.aaS([this,this.BCw],this);},BBW:function(G){var
At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))
A.pe([this,this.BDD],this);},BDD:function(G){A._GetAutoObject(A.Device.Device).AV(
92,true,Vj,0,[this,this.Bgi]);},BCw:function(G){A._GetAutoObject(A.Device.Device
).AV(92,false,A.jV,0,null);},BBR:function(G){A._GetAutoObject(A.Device.Device).AV(
91,false,A.jV,0,null);},_Init:function(aArg){C.En._Init.call(this,aArg);C.Cn._Init.
call(this.Zo={I:this},0);C.Cn._Init.call(this.Ace={I:this},0);this.__proto__=C.AOy;
this.Du(C.APK);this.Zo.H(HC);this.Zo.Af(true);this.Zo.T(A.aaR(A.acf.ACZ));this.Zo.
Bh(false);this.Ace.H(Pr);this.Ace.Af(true);this.Ace.T(A.aaR(A.acf.AG1));this.Ace.
Bh(true);this.J(this.Zo,-1);this.J(this.Ace,-1);this.Zo.AQ=[this,this.Bf1];this.
Ace.AQ=[this,this.Bgk];this.Init(aArg);},_Done:function(){this.__proto__=C.En;this.
Zo._Done();this.Ace._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.
call(this);this.Zo._ReInit();this.Ace._ReInit();this.Zo.T(A.aaR(A.acf.ACZ));this.
Ace.T(A.aaR(A.acf.AG1));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=
this.VF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Zo)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ace)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DeviceDeviceDataMenuScreen"
};C.APK={_Init:function(aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APK;this.
Text.R(A.aaR(A.acf.AC5));},_ReInit:function(){C.Kz._ReInit.call(this);this.Text.
R(A.aaR(A.acf.AC5));},_className:"Application::HeaderDeviceDeviceDataMenu"};C.Mx={
Mb:null,AU5:0,AEA:false,AEw:false,AEB:false,AgD:function(G){this.A7e(this);},AT8:
function(E){if(this.Mb===E)return;this.Mb=E;if(!this.Mb)return;this.DR.AutoActions=
E;A.zV([this,this.Bhm],this.Mb,0);A.zV([this,this.Apb],this.Mb,0);A.pe([this,this.
Bhm],this);A.pe([this,this.Apb],this);},AMO:function(){this.AMQ(A.aaR(A.acf.Bba)
,[this,this.BDT],[this,this.A9U,this.AFT]);this.AMQ(A.aaR(A.acf.AGR),[this,this.
BDR],[this,this.A9R,this.AFR]);this.AMQ(A.aaR(A.acf.Aoq),[this,this.BDS],[this,this.
A9S,this.AFS]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).NZ(A.aaR(A.acf.
Bpt)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();},AMQ:function(Byc,Bzm,ByI){
if(!this.Mb)return;this.Ave(Byc,Bzm,ByI);},BDT:function(G){this.AFT(!this.AEB);}
,BDR:function(G){this.AFR(!this.AEw);},BDS:function(G){this.AFS(!this.AEA);},A5f:
function(Ek,ByH){if(!this.Mb)return;if(ByH)this.Mb.Bii(Ek);else this.Mb.BpN(Ek);
this.Mb.Cj();},A50:function(AiC,AiD,BzF){A._GetAutoObject(C.B4).ACe(AiC,AiD,[this
,this.A9_,this.AUj],BzF);},AHa:function(Ek){if(!this.Mb)return;this.Mb.AHa(Ek);this.
Mb.Cj();},AFT:function(E){if(this.AEB===E)return;this.AEB=E;this.A5f(256,E);A.abo([
this,this.A9U,this.AFT],0);},AFR:function(E){if(this.AEw===E)return;this.AEw=E;this.
A5f(2,E);A.abo([this,this.A9R,this.AFR],0);},AFS:function(E){if(this.AEA===E)return;
this.AEA=E;this.A5f(1,E);A.abo([this,this.A9S,this.AFS],0);},Bhm:function(G){this.
AFT(this.Mb.Contains(256));this.AFR(this.Mb.Contains(2));this.AFS(this.Mb.Contains(
1));if(this.Mb.Np()>0)this.AUj(this.Mb.ADD());},AUj:function(E){if(this.AU5===E)
return;this.AU5=E;A.abo([this,this.A9_,this.AUj],0);},A9U:function(){return this.
AEB;},A9R:function(){return this.AEw;},A9S:function(){return this.AEA;},A9_:function(
){return this.AU5;},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=
C.Mx;},_Mark:function(D){var B;C.GM._Mark.call(this,D);if((B=this.Mb)&&(B._cycle
!=D))B._Mark(B._cycle=D);},_className:"Application::ActionListAnimalListScreen"};
C.Aws={Q:null,Cj:function(){var F;(F=this.Q,F[2].call(F[0],this.toString()));},AEu:
function(Ek){switch(Ek){case 16384:case 131072:case 1024:case 1:case 2:case 256:
return true;default:return false;}},Hh:function(G){var F;if(!!this.Q)this.EP((F=
this.Q,F[1].call(F[0])));A.we(this,0);},Au:function(E){if(A.aaZ(this.Q,E))return;
if(!!this.Q)A.z$([this,this.Hh],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Hh],E,
0);if(!!E)A.pe([this,this.Hh],this);},AHa:function(Ek){if(this.Np()>0)this.Ax8(this.
Np()-1,Ek);},Bii:function(Ek){if(this.Contains(Ek))return;if(this.CC>=17){A.ab5(
"%s",AtG);return;}var AAt=0;for(;(AAt<=this.Np())&&(this.OY(AAt)<Ek);AAt++);var ABJ=
this.Np()-1;this.J(this.OY(ABJ));for(;ABJ>AAt;ABJ--)this.Ax8(ABJ,this.OY(ABJ-1));
this.Ax8(AAt,Ek);},BpN:function(Ek){var index=this.D0(Ek);if(index<0)return;for(;
index<(this.Np()-1);index++)this.Ax8(index,this.OY(index+1));this.Ax8(index,0);this.
CC--;},ADD:function(){var TA=0;if(this.Np()>0)TA=this.OY(this.Np()-1);return TA;
},_Init:function(aArg){C.VT._Init.call(this,aArg);this.__proto__=C.Aws;},_Mark:function(
D){var B;C.VT._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Application::ListActionsListClass"};C.AwB={_Init:function(){C.Aws.
_Init.call(this,0);var B;this.Au([B=A._GetAutoObject(A.Device.Device),B.A94,B.Bcs
]);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.AwC={
_Init:function(){C.Aws._Init.call(this,0);var B;this.Au([B=A._GetAutoObject(A.Device.
Device),B.A95,B.Bct]);},_ReInit:function(){},_variants:function(){return this;},
_this:null};C.AyE={_Init:function(){C.Aws._Init.call(this,0);var B;this.Au([B=A.
_GetAutoObject(A.Device.Device),B.A_A,B.BcH]);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.AD2={Ra:null,Akh:null,_Init:function(aArg){C.Df._Init.
call(this,aArg);C.CG._Init.call(this.Ra={I:this},0);A.acg.Ap._Init.call(this.Akh={
I:this},0);this.__proto__=C.AD2;this.Eu.H(BvC);this.DT.H(BvD);this.Ra.H(BvE);this.
Ra.R(A.aaR(A.acf.UE));this.Ra.A6(0x11);this.Ra.L(A.jb.Text);this.Akh.H(A05);this.
Akh.L(A.jb.Text);this.J(this.Ra,0);this.J(this.Akh,0);this.Ra.S(A.aaL(A.fl.Ag));
this.Ra.AZ(A.aaL(A.fl.Ak));this.Ra.Co(A.aaL(A.fl.Bi));this.Akh.Ax(A.aaL(A.ach.Av9
));},_Done:function(){this.__proto__=C.Df;this.Ra._Done();this.Akh._Done();C.Df.
_Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Ra._ReInit();
this.Akh._ReInit();this.Ra.R(A.aaR(A.acf.UE));this.Ra.S(A.aaL(A.fl.Ag));this.Ra.
AZ(A.aaL(A.fl.Ak));this.Ra.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Df._Mark.
call(this,D);if((B=this.Ra)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Akh)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineNaisIdAnimalId"};C.ACH={
AP:null,Th:null,Pf:null,Bfu:A.jV,Bfv:A.jV,Mw:0,Init:function(aArg){},Bl:function(
aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize)
);this.V.H(A.abN(this.V.M,((aSize[0]*40)/100)|0));this.Pf.H([this.V.M[2]-1,0,((aSize[
0]*70)/100)|0,aSize[1]]);this.AP.H([this.Pf.M[2]-1,0,this.Pf.M[2]+1,aSize[1]]);this.
Th.H([this.Pf.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);
this.Pf.L(this.V.AR);this.Th.L(this.V.AR);this.T(this.Bfu);this.Pf.R(this.Bfv);this.
Th.R(this.Mw.toFixed());},Ci:function(Ad){if(!this.AY)return;this.Hu=Ad;if(!!this.
AY){var Kn=this.AY.K2(Ad,26);var A3W=A._GetAutoObject(A.Device.Converter).Ach(Kn
);this.Bfu=A.abV(A3W,A3W.length-5);this.Bfv=A.ab2(A3W,5);this.Mw=this.AY.CH(Ad,1
);this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.AP={I:this},0);C.CG._Init.call(this.Th={I:this},0);C.CG._Init.call(this.Pf={
I:this},0);this.__proto__=C.ACH;this.V.H(BvF);this.AP.H(A08);this.AP.L(A.jb.Bc);
this.Th.H(A09);this.Pf.H(BvG);this.J(this.AP,0);this.J(this.Th,0);this.J(this.Pf
,0);this.V.S(A.aaL(A.fl.Bi));this.V.AZ(A.aaL(A.fl.Bi));this.Th.S(A.aaL(A.fl.Ak));
this.Th.AZ(A.aaL(A.fl.Bi));this.Th.Co(A.aaL(A.fl.Bi));this.Pf.S(A.aaL(A.fl.Ag));
this.Pf.AZ(A.aaL(A.fl.Bi));this.Pf.Co(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.AP._Done();this.Th._Done();this.Pf._Done();C.Ba._Done.
call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.Th.
_ReInit();this.Pf._ReInit();this.V.S(A.aaL(A.fl.Bi));this.V.AZ(A.aaL(A.fl.Bi));this.
Th.S(A.aaL(A.fl.Ak));this.Th.AZ(A.aaL(A.fl.Bi));this.Th.Co(A.aaL(A.fl.Bi));this.
Pf.S(A.aaL(A.fl.Ag));this.Pf.AZ(A.aaL(A.fl.Bi));this.Pf.Co(A.aaL(A.fl.Bi));},_Mark:
function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Th)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pf)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListNaisIdAnimalIdItem"};C.AQa={Q:null
,Init:function(aArg){var B;this.ABy(this);this.Au([B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj]);},AFm:function(G){var B;var F;var Filter;var FilterCriterion;if(
!!this.Q&&!!(F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(
A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.DN(26,4))?B:null);}
else{Filter=A._NewObject(A.Device.Filter,0);FilterCriterion=null;}if(!!FilterCriterion
)Filter.NE(FilterCriterion);var Ajq=this.AwO();if((Ajq.length>0)&&(Ajq!==Vj)){FilterCriterion=
A._NewObject(A.Device.UInt64PartialFilterCriterion,0);FilterCriterion.Initialize(
26,4,Ajq,0,6,false);Filter.CY(FilterCriterion);}if(!!this.Q)(F=this.Q,F[2].call(
F[0],Filter));this.AX.Afh(false);},ABy:function(G){var B;var F;var Filter;var FilterCriterion;
if(!!this.Q&&!!(F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc(
);FilterCriterion=(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.
DN(26,4))?B:null);if(!!FilterCriterion)Filter.NE(FilterCriterion);(F=this.Q,F[2].
call(F[0],Filter));}},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([
this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this
,this.C7],this);},C7:function(G){var B;var F;if(!(F=this.Q,F[1].call(F[0]))){this.
AX.AT1(A.jV);return;}var Azr=(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(
B=(F=this.Q,F[1].call(F[0])).DN(26,4))?B:null);if(!Azr){this.AX.AT1(Vj);this.AX.
Afh(true);}else this.AX.AT1(Azr.A4);},_Init:function(aArg){C.Akd._Init.call(this
,aArg);this.__proto__=C.AQa;this.AX.Axl(0);this.AX.Boe(true);this.AX.Dl=[this,this.
AFm];this.Init(aArg);},_Mark:function(D){var B;C.Akd._Mark.call(this,D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::HeaderSearchNaisId"
};C.AWm={FF:null,Db:null,Do:null,EO:null,Atr:null,Init:function(aArg){var B;A.zX([
this,this.Bgr],[B=A._GetAutoObject(A.Device.Device),B.ATF,B.A1t],0);A.zX([this,this.
AdQ],[B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl],0);A.zX([this,this.AdQ],[B=
A._GetAutoObject(A.Device.Device),B.UH,B.Vm],0);A.pe([this,this.Bgr],this);A.pe([
this,this.AdQ],this);},Bgr:function(G){var Aa$=false;switch(A._GetAutoObject(A.Device.
Device).Aow){case 0:Aa$=false;break;case 3:Aa$=true;break;default:throw new Error(
BvH+A._GetAutoObject(A.Device.Device).Aow.toFixed());}A._GetAutoObject(A.Device.
Helper).JI(this.Db,Aa$);A._GetAutoObject(A.Device.Helper).JI(this.Do,Aa$);A._GetAutoObject(
A.Device.Helper).JI(this.EO,Aa$);},AdQ:function(G){var F,Cv;if(((F=this.Db.Q,F[1
].call(F[0]))+(Cv=this.Do.Q,Cv[1].call(Cv[0])))>12)(Cv=this.Do.Q,Cv[2].call(Cv[0
],12-(F=this.Db.Q,F[1].call(F[0]))));},_Init:function(aArg){C.Ch._Init.call(this
,aArg);C.BW._Init.call(this.FF={I:this},0);C.IA._Init.call(this.Db={I:this},0);C.
IA._Init.call(this.Do={I:this},0);C.Aww._Init.call(this.EO={I:this},0);C.AWl._Init.
call(this.Atr={I:this},0);this.__proto__=C.AWm;var B;this.Jl(A.aaR(A.acf.UnlinkTransponder
));this.FF.H(Vi);this.FF.Af(true);this.FF.Y(true);this.FF.T(A.aaR(A.acf.AqX));this.
FF.Bh(true);this.Db.H(AlJ);this.Db.Af(true);this.Db.Y(true);this.Db.T(A.aaR(A.acf.
Ari));this.Db.Bh(false);this.Db.Gh(2);this.Db.EZ(6);this.Db.I2(A.aaR(A.acf.OW));
this.Db.Jm(A.aaR(A.acf.EB));this.Do.H(Ada);this.Do.Af(true);this.Do.T(A.aaR(A.acf.
ZD));this.Do.Bh(true);this.Do.Gh(0);this.Do.EZ(12);this.Do.I2(A.aaR(A.acf.OW));this.
Do.Jm(A.aaR(A.acf.EB));this.EO.H(Ao1);this.EO.Aq(true);this.EO.Af(true);this.EO.
Bh(false);this.EO.AsE(A.aaR(A.acf.AqZ));this.J(this.FF,0);this.J(this.Db,0);this.
J(this.Do,0);this.J(this.EO,0);this.FF.Au([B=this.Atr,B.Cb,B.Cd]);this.FF.CI(this.
Atr);this.Db.Au([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl]);this.Do.Au([B=A.
_GetAutoObject(A.Device.Device),B.UH,B.Vm]);this.EO.DD(A.aaL(A.ach.Aki));this.EO.
O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vl]);this.EO.Qd([B=A._GetAutoObject(
A.Device.Device),B.UH,B.Vm]);this.Init(aArg);},_Done:function(){this.__proto__=C.
Ch;this.FF._Done();this.Db._Done();this.Do._Done();this.EO._Done();this.Atr._Done(
);C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.FF._ReInit(
);this.Db._ReInit();this.Do._ReInit();this.EO._ReInit();this.Atr._ReInit();this.
Jl(A.aaR(A.acf.UnlinkTransponder));this.FF.T(A.aaR(A.acf.AqX));this.Db.T(A.aaR(A.
acf.Ari));this.Db.I2(A.aaR(A.acf.OW));this.Db.Jm(A.aaR(A.acf.EB));this.Do.T(A.aaR(
A.acf.ZD));this.Do.I2(A.aaR(A.acf.OW));this.Do.Jm(A.aaR(A.acf.EB));this.EO.AsE(A.
aaR(A.acf.AqZ));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.FF).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Db)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Do)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EO)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Atr)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderUnlinkSettingsScreen"
};C.AWl={TransponderLinkageIdChangeMethodToString:null,Init:function(aArg){var B;
A.zX([this,this.BhV],[B=A._GetAutoObject(A.Device.Device),B.ATF,B.A1t],0);A.pe([
this,this.BhV],this);},Dx:function(){return 2;},Ge:function(aIndex){if((aIndex<0
)||(aIndex>=4))return A.jV;return this.TransponderLinkageIdChangeMethodToString.
BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).AxN(E);},BhV:function(G){this.Q=A._GetAutoObject(A.Device.Device).Aow;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.TransponderLinkageIdChangeMethodToString._Init.call(this.TransponderLinkageIdChangeMethodToString={
I:this},0);this.__proto__=C.AWl;this.BL.Set(0,0);this.BL.Set(1,3);this.Init(aArg
);},_Done:function(){this.__proto__=C.Cp;this.TransponderLinkageIdChangeMethodToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
TransponderLinkageIdChangeMethodToString._ReInit();},_Mark:function(D){var B;C.Cp.
_Mark.call(this,D);if((B=this.TransponderLinkageIdChangeMethodToString)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::TransponderUnlinkIdChangeMode"};
C.AOf={Ge:function(aIndex){if((aIndex<0)||(aIndex>=40))return A.jV;return this.CountryToString.
BU(aIndex);},_Init:function(aArg){C.BK._Init.call(this,aArg);this.__proto__=C.AOf;
},_className:"Application::CountryLongName"};C.AUY={MH:null,Y3:null,Wo:null,Y2:null
,Init:function(aArg){this.Bb(this.Wo);},TJ:function(G){var F;var Aa=(C.Cn.isPrototypeOf(
G)?G:null);var A5k=!!this.MH&&!(F=this.MH,F[1].call(F[0]));var Az2=0;if(!Aa)return;
if(Aa===this.Y3)Az2=4;else if(Aa===this.Wo)Az2=3;else if(Aa===this.Y2)Az2=5;else
throw new Error(AtC);if(!!Az2)A._GetAutoObject(A.Device.Device).Arc(A._GetAutoObject(
A.Device.Device).BK,Az2,A5k);A._GetAutoObject(A.Device.Device).Dr(0);},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);C.KZ._Init.call(this.Y3={I:this},0);C.
KZ._Init.call(this.Wo={I:this},0);C.KZ._Init.call(this.Y2={I:this},0);this.__proto__=
C.AUY;var B;this.H(AaA);this.Y3.H(HC);this.Y3.Aq(true);this.Y3.T(A.aaR(A.acf.A6E
));this.Y3.Bh(true);this.Wo.H(Pr);this.Wo.Aq(true);this.Wo.T(A.aaR(A.acf.A6D));this.
Wo.Bh(true);this.Y2.H(BC);this.Y2.Aq(true);this.Y2.T(A.aaR(A.acf.AOt));this.Y2.Bh(
true);this.J(this.Y3,0);this.J(this.Wo,0);this.J(this.Y2,0);this.Y3.AQ=[this,this.
TJ];this.Wo.AQ=[this,this.TJ];this.MH=[B=A._GetAutoObject(A.Device.Device),B.ATv
,B.A1l];this.Y2.AQ=[this,this.TJ];this.Init(aArg);},_Done:function(){this.__proto__=
C.OverlayMenu;this.Y3._Done();this.Wo._Done();this.Y2._Done();C.OverlayMenu._Done.
call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Y3._ReInit(
);this.Wo._ReInit();this.Y2._ReInit();this.Y3.T(A.aaR(A.acf.A6E));this.Wo.T(A.aaR(
A.acf.A6D));this.Y2.T(A.aaR(A.acf.AOt));},_Mark:function(D){var B;C.OverlayMenu.
_Mark.call(this,D);if((B=this.MH)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Y3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Wo)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Y2)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PurchasedAnimalsListOverlayMenu"
};
C._Init=function(){C.ANn.__proto__=A.Core.Root;C.AB.__proto__=C.AbH;C.W9.__proto__=
A.Core.P;C.OS.__proto__=A.Core.P;C.ZT.__proto__=A.acl.Gp;C.Eo.__proto__=A.Core.P;
C.Yh.__proto__=C.AB;C.AVO.__proto__=C.AB;C.Av8.__proto__=C.AB;C.Rs.__proto__=C.AB;
C.Fs.__proto__=C.Hk;C.Ay.__proto__=A.Core.P;C.Ch.__proto__=C.AB;C.ArE.__proto__=
C.BT;C.BT.__proto__=A.Core.P;C.N.__proto__=A.Core.P;C.ADU.__proto__=C.Anq;C.AHs.
__proto__=C.DS;C.Cn.__proto__=C.Pe;C.Dv.__proto__=C.Ej;C.IA.__proto__=C.Dv;C.BW.
__proto__=C.Dv;C.Tc.__proto__=C.Dv;C.O3.__proto__=C.Cp;C.Rx.__proto__=C.AC;C.AV3.
__proto__=C.Ba;C.Gj.__proto__=A.Core.P;C.Ba.__proto__=C.Cn;C.GM.__proto__=C.AB;C.
ACG.__proto__=C.Ba;C.Aes.__proto__=C.AB;C.MD.__proto__=C.OS;C.AVY.__proto__=C.AB;
C.ArD.__proto__=C.ADU;C.Gender.__proto__=C.AC;C.BirthType.__proto__=C.AC;C.AnimalType.
__proto__=C.AC;C.AVD.__proto__=C.AcN;C.EE.__proto__=A.Core.P;C.Rating.__proto__=
A.Core.P;C.As8.__proto__=A.Core.P;C.AHe.__proto__=C.Dv;C.CG.__proto__=A.Core.P;C.
Akc.__proto__=C.YK;C.AmW.__proto__=C.Rw;C.AhW.__proto__=A.Core.P;C.En.__proto__=
C.AB;C.AUO.__proto__=C.AB;C.KZ.__proto__=C.Cn;C.AnJ.__proto__=C.Cn;C.OverlayMenu.
__proto__=C.AbH;C.AQq.__proto__=C.OverlayMenu;C.GN.__proto__=A.Core.P;C.AbH.__proto__=
A.Core.P;C.AVI.__proto__=A.acl.AeG;C.Anq.__proto__=C.BT;C.ADV.__proto__=C.Anq;C.
Kv.__proto__=C.AC;C.AVF.__proto__=C.Dv;C.AGS.__proto__=C.AB;C.H5.__proto__=C.AB;
C.WS.__proto__=C.Ar$;C.IV.__proto__=C.ADV;C.Jd.__proto__=C.AB;C.AMX.__proto__=C.
AGS;C.AMT.__proto__=C.GM;C.AOb.__proto__=C.GM;C.AeK.__proto__=C.Cn;C.PK.__proto__=
C.AeK;C.AQd.__proto__=C.BT;C.Akd.__proto__=C.BT;C.DH.__proto__=C.EB;C.AX.__proto__=
A.Core.P;C.D5.__proto__=C.AC;C.Z4.__proto__=C.BW;C.AU6.__proto__=C.AB;C.Acf.__proto__=
C.Cn;C.Uy.__proto__=C.Cn;C.AOo.__proto__=C.Ch;C.AV5.__proto__=C.Ch;C.AOC.__proto__=
C.Ch;C.AVg.__proto__=C.Ch;C.Xm.__proto__=A.Core.P;C.Rd.__proto__=C.Fs;C.D4.__proto__=
A.Core.P;C.Uu.__proto__=C.AB;C.AWD.__proto__=C.GM;C.AMY.__proto__=C.AyC;C.AWo.__proto__=
C.Ch;C.Ae_.__proto__=C.AC;C.AyC.__proto__=C.AB;C.AWM.__proto__=C.Ch;C.AVE.__proto__=
C.AcN;C.ACa.__proto__=A.Graphics.HB;C.AqT.__proto__=C.AB;C.ASt.__proto__=A.Core.
P;C.Fv.__proto__=C.OverlayMenu;C.Abf.__proto__=C.BW;C.AjH.__proto__=C.Cn;C.AMF.__proto__=
C.Fv;C.Cp.__proto__=C.AC;C.AutoAction.__proto__=C.AC;C.AML.__proto__=C.VT;C.AMM.
__proto__=C.Fv;C.SB.__proto__=C.Uy;C.ANs.__proto__=C.VT;C.WH.__proto__=C.Fs;C.VP.
__proto__=A.Core.P;C.KJ.__proto__=A.Core.P;C.ASR.__proto__=C.H5;C.AU9.__proto__=
C.OverlayMenu;C.RatingMode.__proto__=C.Cp;C.AOc.__proto__=C.AmW;C.Hk.__proto__=A.
Core.P;C.AWF.__proto__=C.OverlayMenu;C.WeightRecordingMode.__proto__=C.Cp;C.Abp.
__proto__=C.D5;C.Ayu.__proto__=C.ACa;C.AUJ.__proto__=C.OverlayMenu;C.APh.__proto__=
A.Core.P;C.Oj.__proto__=A.Core.P;C.AUK.__proto__=A.Core.P;C.AVH.__proto__=A.acl.
AeG;C.Alh.__proto__=C.IA;C.AmY.__proto__=C.OverlayMenu;C.ACJ.__proto__=C.Ba;C.YL.
__proto__=C.Akd;C.Arm.__proto__=C.H5;C.AcM.__proto__=C.Dv;C.WeightRecordingScope.
__proto__=C.AC;C.Avj.__proto__=C.AB;C.AVG.__proto__=C.IA;C.AMV.__proto__=C.AB;C.
Ar$.__proto__=C.H5;C.AHP.__proto__=A.Core.P;C.AWI.__proto__=A.Core.P;C.Ej.__proto__=
C.Cn;C.Afa.__proto__=C.Ej;C.Ar8.__proto__=C.Afa;C.SetTransponderScreen.__proto__=
C.Rs;C.AD3.__proto__=C.EE;C.AHT.__proto__=C.Ba;C.WeightListScreen.__proto__=C.AB;
C.My.__proto__=C.Rs;C.AMD.__proto__=C.My;C.ManualActionScanScreen.__proto__=C.My;
C.AME.__proto__=A.Core.P;C.AQh.__proto__=C.Df;C.AD1.__proto__=C.Df;C.Uh.__proto__=
C.Df;C.AQj.__proto__=C.Df;C.ANS.__proto__=C.Ba;C.Nj.__proto__=C.Ba;C.ANQ.__proto__=
C.Ba;C.JB.__proto__=A.Core.P;C.ANP.__proto__=C.Ba;C.Anp.__proto__=C.T5;C.AGH.__proto__=
C.AxY;C.Ak4.__proto__=C.AxY;C.ZS.__proto__=C.Ak4;C.AOk.__proto__=C.Pe;C.Pe.__proto__=
C.Hk;C.AQm.__proto__=C.EE;C.DT.__proto__=A.Core.P;C.ANM.__proto__=C.AjZ;C.ADX.__proto__=
C.Ui;C.Ku.__proto__=A.Core.P;C.Am8.__proto__=C.KZ;C.APE.__proto__=C.KA;C.AutoRegistrationMode.
__proto__=C.AC;C.AQn.__proto__=C.EE;C.TY.__proto__=C.AB;C.Ea.__proto__=A.Core.P;
C.AM9.__proto__=C.Sh;C.ANl.__proto__=C.Abm;C.ANg.__proto__=C.Abm;C.AU8.__proto__=
C.Ba;C.AQl.__proto__=C.EE;C.ANa.__proto__=C.Abm;C.IQ.__proto__=C.Jc;C.Sb.__proto__=
C.FC;C.Sf.__proto__=C.FC;C.TX.__proto__=C.JW;C.QW.__proto__=C.FC;C.TW.__proto__=
C.JW;C.AMU.__proto__=C.AqT;C.ARQ.__proto__=C.Ch;C.Abm.__proto__=C.Ea;C.Kt.__proto__=
C.Cp;C.ASp.__proto__=C.Ch;C.AM7.__proto__=C.Lk;C.AM8.__proto__=C.Ea;C.AM5.__proto__=
C.Lk;C.AM6.__proto__=C.Lk;C.W$.__proto__=C.Ej;C.AVB.__proto__=C.W$;C.Sg.__proto__=
C.FC;C.AQc.__proto__=C.IV;C.AOd.__proto__=C.AB;C.ANW.__proto__=C.Aes;C.AMS.__proto__=
C.Jd;C.AWC.__proto__=C.Jd;C.APG.__proto__=C.KA;C.AQe.__proto__=C.KA;C.AQi.__proto__=
C.Ui;C.ANR.__proto__=C.AjZ;C.Ui.__proto__=C.Df;C.Aq9.__proto__=A.acv.ACT;C.AjZ.__proto__=
C.Ba;C.DS.__proto__=A.Core.P;C.AND.__proto__=C.DS;C.Pm.__proto__=C.DS;C.ArB.__proto__=
A.Core.P;C.ANc.__proto__=C.Gj;C.AVa.__proto__=A.Core.P;C.Lk.__proto__=C.Ea;C.AOl.
__proto__=C.Ch;C.AvG.__proto__=C.Cn;C.ADR.__proto__=C.BT;C.ADS.__proto__=C.BT;C.
FC.__proto__=C.JW;C.APk.__proto__=C.GM;C.APj.__proto__=C.Jd;C.APU.__proto__=C.KA;
C.ADZ.__proto__=C.Df;C.ACF.__proto__=C.Ba;C.AU7.__proto__=C.AhW;C.FactoryResetScope.
__proto__=C.Cp;C.SetSaveTransponderScreen.__proto__=C.SetTransponderScreen;C.AS3.
__proto__=C.Mx;C.AS2.__proto__=C.Jd;C.ADT.__proto__=C.KA;C.ACn.__proto__=C.D5;C.
AMI.__proto__=C.Fv;C.AMW.__proto__=C.Avj;C.NewAnimalSetTransponderScreen.__proto__=
C.Atc;C.BK.__proto__=C.AC;C.Pi.__proto__=A.Core.P;C.Sc.__proto__=C.FC;C.Sd.__proto__=
C.FC;C.EaseOfDelivery.__proto__=C.AC;C.Breed.__proto__=C.AC;C.ASA.__proto__=C.OverlayMenu;
C.Wa.__proto__=C.Uy;C.Aww.__proto__=C.Cn;C.AnimalSingleInfoScreen.__proto__=C.TY;
C.AnimalMultiInfoScreen.__proto__=C.TY;C.AM$.__proto__=C.OverlayMenu;C.Jh.__proto__=
A.Core.P;C.AMH.__proto__=C.GM;C.AMG.__proto__=C.Jd;C.AQb.__proto__=C.IV;C.Atm.__proto__=
C.Pi;C.ArS.__proto__=C.Pi;C.AvC.__proto__=C.AC;C.AM3.__proto__=C.AC;C.AHd.__proto__=
C.Ej;C.G7.__proto__=A.Core.P;C.ART.__proto__=C.HP;C.AWt.__proto__=C.Yh;C.ASN.__proto__=
C.WS;C.AEq.__proto__=C.Lq;C.HP.__proto__=C.G7;C.Lq.__proto__=C.G7;C.EartagNrAssignmentMode.
__proto__=C.AC;C.Awm.__proto__=C.HP;C.AVz.__proto__=C.BW;C.NewAnimalsSetTransponderScreen.
__proto__=C.Atc;C.ReasonOfLeaving.__proto__=C.AC;C.Pb.__proto__=C.BW;C.Afd.__proto__=
C.Ep;C.ASG.__proto__=C.Ep;C.ASF.__proto__=C.Ep;C.Ep.__proto__=A.Core.P;C.Rt.__proto__=
C.Ej;C.ARU.__proto__=C.Lq;C.Awl.__proto__=A.Core.P;C.EB.__proto__=A.Core.P;C.FE.
__proto__=C.AB;C.AOV.__proto__=C.AB;C.AOY.__proto__=C.FE;C.AOZ.__proto__=C.FE;C.
Arp.__proto__=C.FE;C.AbT.__proto__=C.Akc;C.KA.__proto__=C.Akc;C.Av6.__proto__=C.
AbT;C.APS.__proto__=C.AbT;C.APR.__proto__=C.AbT;C.APQ.__proto__=C.BT;C.AeS.__proto__=
C.EE;C.Ane.__proto__=C.Ba;C.AjP.__proto__=C.IQ;C.ADi.__proto__=A.Core.P;C.Ale.__proto__=
A.Core.P;C.Rw.__proto__=C.AB;C.AV4.__proto__=C.Rw;C.APT.__proto__=C.BT;C.Df.__proto__=
C.EE;C.Kz.__proto__=C.BT;C.APM.__proto__=C.Kz;C.APO.__proto__=C.Kz;C.YG.__proto__=
C.Ane;C.AgW.__proto__=C.Hk;C.AOI.__proto__=C.GM;C.AOH.__proto__=C.Jd;C.APP.__proto__=
C.KA;C.AbO.__proto__=C.AcM;C.Aj6.__proto__=C.PK;C.ACz.__proto__=C.PK;C.AQg.__proto__=
C.Df;C.ANO.__proto__=C.Ba;C.Se.__proto__=C.FC;C.AM4.__proto__=C.FC;C.AOA.__proto__=
C.En;C.AOB.__proto__=C.En;C.APN.__proto__=C.Kz;C.Nx.__proto__=C.Acf;C.AOw.__proto__=
C.En;C.API.__proto__=C.Kz;C.Qa.__proto__=C.Cn;C.SC.__proto__=C.AB;C.AOW.__proto__=
C.SC;C.AOX.__proto__=C.SC;C.AO0.__proto__=C.Arp;C.AOT.__proto__=C.FE;C.Abl.__proto__=
C.IQ;C.PJ.__proto__=C.IQ;C.ANe.__proto__=C.AmY;C.ASn.__proto__=C.Uu;C.ASm.__proto__=
C.Uu;C.ASY.__proto__=C.Mx;C.ASX.__proto__=C.Jd;C.AP7.__proto__=C.KA;C.Ala.__proto__=
C.GM;C.AVh.__proto__=C.Jd;C.AeP.__proto__=C.YK;C.ACE.__proto__=C.Ba;C.ADY.__proto__=
C.Df;C.AP9.__proto__=C.BT;C.Abo.__proto__=C.N1;C.X$.__proto__=C.N1;C.Sh.__proto__=
C.Ea;C.Ya.__proto__=C.Sh;C.X9.__proto__=C.IP;C.Abj.__proto__=C.IP;C.X8.__proto__=
C.IP;C.Abi.__proto__=C.IP;C.ANb.__proto__=C.AB;C.IP.__proto__=C.Jc;C.Jc.__proto__=
C.Hk;C.N1.__proto__=C.FC;C.AxX.__proto__=C.ZS;C.AOj.__proto__=C.Am8;C.AxZ.__proto__=
C.ZS;C.AUW.__proto__=C.Ch;C.AUU.__proto__=C.Ep;C.ARR.__proto__=C.Lq;C.AUV.__proto__=
C.Ep;C.NewMenu.__proto__=C.AB;C.ASO.__proto__=C.H5;C.ANd.__proto__=C.AmY;C.ANt.__proto__=
C.VT;C.JW.__proto__=C.Jc;C.AP$.__proto__=C.YL;C.AbN.__proto__=C.Cp;C.AQk.__proto__=
C.EE;C.MotherScanScreen.__proto__=C.My;C.AP_.__proto__=C.ArD;C.Jr.__proto__=A.Core.
P;C.AP6.__proto__=C.BT;C.SetSaveNaisIdScreen.__proto__=C.Rs;C.AOJ.__proto__=C.Arm;
C.U$.__proto__=C.Cp;C.Va.__proto__=C.U$;C.Ac8.__proto__=C.U$;C.Aed.__proto__=C.AC;
C.AHc.__proto__=C.Ej;C.AOz.__proto__=C.En;C.APL.__proto__=C.Kz;C.AOx.__proto__=C.
En;C.APJ.__proto__=C.Kz;C.ArF.__proto__=C.Uh;C.AQf.__proto__=C.Uh;C.Aq_.__proto__=
C.Nj;C.ANN.__proto__=C.Nj;C.ASH.__proto__=C.Afd;C.YK.__proto__=C.BT;C.AcN.__proto__=
C.BW;C.FP.__proto__=C.AC;C.ANh.__proto__=C.FP;C.ANi.__proto__=C.FP;C.AM0.__proto__=
C.Jd;C.T5.__proto__=C.BW;C.ASQ.__proto__=C.AB;C.Atc.__proto__=C.SetTransponderScreen;
C.AEr.__proto__=C.HP;C.Atd.__proto__=C.Pb;C.Ax_.__proto__=C.Pb;C.AcP.__proto__=C.
Cp;C.AWS.__proto__=C.Mx;C.AWR.__proto__=C.Jd;C.ARV.__proto__=A.Core.P;C.ARS.__proto__=
C.HP;C.ADn.__proto__=C.AbO;C.Mc.__proto__=A.Core.P;C.AVf.__proto__=C.Ch;C.AVe.__proto__=
C.Ch;C.AWj.__proto__=C.Ch;C.AfN.__proto__=C.Cp;C.Jo.__proto__=A.acn.Jo;C.AV9.__proto__=
C.AB;C.AUZ.__proto__=C.Ala;C.AD0.__proto__=C.Df;C.ANB.__proto__=C.Ala;C.APF.__proto__=
C.AeP;C.AP8.__proto__=C.AeP;C.ACI.__proto__=C.Ba;C.AVy.__proto__=C.Tc;C.AVC.__proto__=
C.Rt;C.AP5.__proto__=C.BT;C.ASy.__proto__=C.Fv;C.ASx.__proto__=C.Fv;C.ASw.__proto__=
C.Fv;C.AMN.__proto__=C.AmX;C.ASC.__proto__=C.Uy;C.ANz.__proto__=C.OverlayMenu;C.
AEL.__proto__=C.AC;C.AHw.__proto__=C.Pe;C.AHU.__proto__=C.Cp;C.AVA.__proto__=C.BW;
C.WF.__proto__=C.Cp;C.AOv.__proto__=C.En;C.APH.__proto__=C.Kz;C.AOy.__proto__=C.
En;C.APK.__proto__=C.Kz;C.Mx.__proto__=C.GM;C.Aws.__proto__=C.VT;C.AD2.__proto__=
C.Df;C.ACH.__proto__=C.Ba;C.AQa.__proto__=C.Akd;C.AWm.__proto__=C.Ch;C.AWl.__proto__=
C.Cp;C.AOf.__proto__=C.BK;C.AUY.__proto__=C.OverlayMenu;};C._ReInit=function(){var
B;if((B=C.Ayc._this))B._ReInit(),C.Ayc._ReInit.call(B);if((B=C.Ayd._this))B._ReInit(
),C.Ayd._ReInit.call(B);if((B=C.A7._this))B._ReInit(),C.A7._ReInit.call(B);if((B=
C.PH._this))B._ReInit(),C.PH._ReInit.call(B);if((B=C.AutoActions._this))B._ReInit(
),C.AutoActions._ReInit.call(B);if((B=C.AfD._this))B._ReInit(),C.AfD._ReInit.call(
B);if((B=C.B4._this))B._ReInit(),C.B4._ReInit.call(B);if((B=C.W3._this))B._ReInit(
),C.W3._ReInit.call(B);if((B=C.Ate._this))B._ReInit(),C.Ate._ReInit.call(B);if((
B=C.Aol._this))B._ReInit(),C.Aol._ReInit.call(B);if((B=C.DR._this))B._ReInit(),C.
DR._ReInit.call(B);if((B=C.Avr._this))B._ReInit(),C.Avr._ReInit.call(B);if((B=C.
AmT._this))B._ReInit(),C.AmT._ReInit.call(B);if((B=C.AwB._this))B._ReInit(),C.AwB.
_ReInit.call(B);if((B=C.AwC._this))B._ReInit(),C.AwC._ReInit.call(B);if((B=C.AyE.
_this))B._ReInit(),C.AyE._ReInit.call(B);};C.DJ=function(D){var B;if((B=C.Ayc._this
)&&(B._cycle!=D))B._Done(C.Ayc._this=null);if((B=C.Ayd._this)&&(B._cycle!=D))B._Done(
C.Ayd._this=null);if((B=C.A7._this)&&(B._cycle!=D))B._Done(C.A7._this=null);if((
B=C.PH._this)&&(B._cycle!=D))B._Done(C.PH._this=null);if((B=C.AutoActions._this)&&(
B._cycle!=D))B._Done(C.AutoActions._this=null);if((B=C.AfD._this)&&(B._cycle!=D)
)B._Done(C.AfD._this=null);if((B=C.B4._this)&&(B._cycle!=D))B._Done(C.B4._this=null
);if((B=C.W3._this)&&(B._cycle!=D))B._Done(C.W3._this=null);if((B=C.Ate._this)&&(
B._cycle!=D))B._Done(C.Ate._this=null);if((B=C.Aol._this)&&(B._cycle!=D))B._Done(
C.Aol._this=null);if((B=C.DR._this)&&(B._cycle!=D))B._Done(C.DR._this=null);if((
B=C.Avr._this)&&(B._cycle!=D))B._Done(C.Avr._this=null);if((B=C.AmT._this)&&(B._cycle
!=D))B._Done(C.AmT._this=null);if((B=C.AwB._this)&&(B._cycle!=D))B._Done(C.AwB._this=
null);if((B=C.AwC._this)&&(B._cycle!=D))B._Done(C.AwC._this=null);if((B=C.AyE._this
)&&(B._cycle!=D))B._Done(C.AyE._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */