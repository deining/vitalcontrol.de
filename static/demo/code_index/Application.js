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
var Cg=[0,0,240,320];var BC=[0,0,240,40];var E_=[0,0,20,30];var Hu=[6,21,14,25];var
I6=[6,15,14,19];var IC=[6,9,14,13];var Po=[209,7,229,37];var Qr=[0,40,240,320];var
Qs=[0,228,240,298];var CK=" ";var Fi=[0,40,240,280];var LL=[0,40,232,280];var Qt=[
0,40,116,160];var Kc=[114,40,230,160];var Ou=[0,160,116,280];var Qu=[116,160,232
,280];var M4=[0,280,116,400];var RD=[116,280,232,400];var Vc=[0,400,116,520];var
Aap=[116,400,232,520];var Xt=[-1,520,115,640];var ID=[232,40,240,280];var Tr=[5,
40,235,120];var Aaq=[120,140,210,230];var Vd=[20,140,110,230];var Aar=[0,0,116,120
];var Xu=[0,0,120,120];var Aas=[0,0,116,45];var Aat=[0,0,8,200];var Ve=[0,0,8,20
];var Xv=[30,0,210,40];var Pp=[0,0,40,40];var Aau=[7,8,200,40];var Ov=[0,0,200,40
];var RE=[6,1];var Xw="ERROR: Invalid value for ItemHighlighting";var Xx=[10,10,
40,30];var Vf=[0,0,120,40];var Xy=[60,0,180,40];var Aav=[120,0,240,40];var Xz=[0
,0,100,40];var XA=[83,0,157,40];var Ts=[140,0,240,40];var Tt=[0,0,20,40];var RF=[
220,0,240,40];var Aaw=[0,0,300,30];var Tu=[0,30,300,60];var Aax=[0,60,300,90];var
AfY=[0,90,300,120];var Aay=[0,100,300,110];var XB=[0,50,300,60];var Aaz=[0,30,300
,40];var AaA="*";var Vg=[40,40];var KN=[0,0,240,80];var Ada=[0,0,240,50];var LM=
"Cap";var Aif=[0,40,40,80];var AoJ=[200,40,240,80];var NJ=[30,40,210,80];var XC=
"--";var AoK="%d";var AfZ="%m";var Adb="%Y";var AaB=" (";var Vh=[0,0,232,80];var
Alz="Date";var AoL=[48,40,88,78];var AoM=[39,40,79,80];var AoN=[80,44,87,77];var
Af0=".";var AlA=[88,44,120,77];var AoO=[120,44,127,77];var AoP=[127,44,191,77];var
Mh=[0,0,80,40];var Pq="Text";var AoQ=[430,102,430,102];var RG=[0,0,240,240];var AlB=[
232,0,240,240];var AoR=[0,10,240,240];var AoS="UpdateData is called for the base class ListItemBase. Please make "+
"sure this method is implemented by a derived class.";var Af1=[0,80,240,280];var
AoT="Unhandled option";var AaC="Unhandled animal list action";var Aig="Animal list content not handled.";
var HD=[0,40,240,80];var Af2="Set Selected";var Aih=" %%";var Tv=[0,180,240,220];
var Aii=[82,127,167,150];var Aij="Group";var Aik=[77,91,167,124];var Ail=[0,0,90
,33];var AlC=[4,4,18,29];var Af3=[20,4,34,29];var AoU=[36,4,50,29];var AoV=[52,4
,66,29];var AoW=[68,4,82,29];var AlD="ERROR: Unhandled Device::SyncState";var AoX=
":\n";var NK="{1}";var AoY="{2}";var AyH=[0,49,240,109];var AyI=[0,170,240,243];
var AWW=[0,110,240,170];var AWX=[20,243,220,268];var AHY=[30,8];var AHZ="\u2265 ";
var Af4=[0,0,240,160];var AoZ=[0,0,0,0];var AWY=[0,0,240,66];var AH0=[10,0,76,66
];var AlE=[33,33];var AH1=[87,0,153,66];var AH2=[164,0,230,66];var AWZ="No statistics available";
var AH3="in this environment.";var AW0=" fps";var AW1="CPU: - %%";var AaD=[0,0,240
,120];var AW2=[130,0,237,20];var AW3=[20,0,120,20];var AH4=[0,20,240,40];var AtC=[
40,20,100,40];var AH5=[100,20,240,40];var AH6=[0,40,240,60];var AyJ=[40,40,100,60
];var AH7=[100,40,240,60];var AyK=[0,60,50,80];var AW4=[100,60,240,80];var AW5=[
0,80,50,100];var AW6=[100,80,240,100];var AW7=[0,100,50,120];var AH8=[100,100,240
,120];var AW8=[5,5,15,15];var M5="%H";var AyL="%M";var AW9="Time";var AW_=[79,40
,119,78];var AW$=[125,40,164,80];var AXa=[86,40,126,80];var AXb=":";var AXc=[75,
40,115,80];var AH9=[0,0,240,150];var AH_=[60,0,155,40];var AH$=[30,0,65,40];var AtD=[
60,0,100,40];var AyM=[88,0,128,40];var AXd=[60,0,71,40];var AXe=[60,0,74,40];var
AIa=[90,0,123,40];var AXf=[120,0,161,40];var AIb=[120,0,165,40];var AIc=[60,0,88
,40];var AId=[60,0,95,40];var AXg="Did not expect iterator bigger than number of records";
var AIe=[20,0,240,20];var AXh=[0,38,240,40];var AXi=[0,0,8,4];var Qv=[0,0,240,280
];var Vi=[0,280,240,320];var AXj="ERROR: Parameter list has reached its size limit! Ignoring parameters:[";
var AXk="]";var AXl="ERROR: Cannot find closing bracket \'}\' in text [";var AXm=
"] opened at index ";var AXn="#";var AXo="ERROR: Invalid parameter: {";var AXp="}";
var Aim=[20,20];var AIf=[0,12];var AXq="ERROR: Not expected Application::FooterFocus, ";
var AXr="%M:%S";var AIg=[30,150,207,170];var AIh=[20,70,217,194];var AtE="Unhandled item.";
var Pr=[0,80,240,120];var AXs="Unhandled Overlay Menu ";var AXt="Invalid bootloader message: ";
var AXu="Unknown USBState: ";var AtF="Invalid fader";var AXv=[2,4,32,40];var AXw=[
29,4,80,40];var AXx=[120,4,200,40];var AXy=[80,0,114,40];var AXz="-1";var AXA="< ";
var AtG=[0,0,232,40];var AXB=[22,40,180,80];var AXC=[2,40,22,80];var AXD=[23,40,
163,80];var AXE=[210,40,230,80];var AXF=[164,40,210,80];var AXG=[169,43,205,77];
var AXH="ERROR: No outlet assigned";var AXI="Unhandled screen";var AXJ="ERROR: Cannot cache null screen.";
var AXK="ERROR: Cannot go back, ScreenStack is empty. Falling back to home "+"screen.";
var AIi="Untreated Rating Method type!";var AlF="Unhandled animal type";var AXL=[
5,60,235,140];var AXM=[0,130,240,196];var AXN=[49,240,229,280];var AyN="Implement in derived classes!";
var AlG="Implement in derived class";var AlH=[0,40,230,120];var AyO=[0,120,230,200
];var Ao0=[0,200,230,280];var Ain=[0,280,230,360];var AXO=[0,360,230,440];var AIj=[
0,440,230,520];var AyP=[230,40,238,280];var AIk="WARNING: Unhandled filter field: ";
var Af5="Should not happen.";var AIl="Invalid Boolean item";var AaE=[0,120,240,160
];var AlI=[0,160,240,200];var Ao1=[0,200,240,240];var AXP=[1152,11,1392,51];var AXQ=[
1152,51,1392,91];var AXR=[1152,91,1392,131];var AXS=[1152,131,1392,171];var AXT=[
1152,171,1392,211];var Ao2=[0,240,240,280];var AIm=[10,0,240,40];var AIn=[190,0,
230,40];var AXU=[60,3,95,39];var AXV=[95,4,200,40];var AXW=[3,3];var AXX=[6,6];var
AXY=[59,5,197,35];var AXZ=[59,2,200,38];var AX0=[3,2,43,42];var AX1=[0,17,43,40];
var AX2=[50,40];var AX3=[50,0];var AX4="Illegal shifting direction";var AyQ=[0,0
,160,30];var AIo=[0,0,25,30];var AIp=[27,0,52,30];var AIq=[54,0,79,30];var AIr=[
81,0,106,30];var AIs=[108,0,133,30];var AIt=[135,0,160,30];var AX5="Internal queue error";
var AX6="ERROR: No corresponding Id ";var AX7=" found.";var AX8="ERROR: Error in range test";
var AX9=[120,67,210,157];var AX_=[0,40,240,70];var AX$=[20,67,110,157];var AyR=[
0,160,240,280];var AIu=[20,77,90,147];var AYa=[0,0,210,40];var AIv=[195,0,235,40
];var Aio=[0,40,232,120];var Vj=[0,120,232,200];var AYb=[0,40,232,200];var AaF=[
0,200,232,280];var AYc=[0,320,240,400];var AYd=[0,120,53,200];var AlJ=[0,280,232
,360];var Af6="%%";var Adc=[0,360,232,440];var Ao3=[0,440,232,520];var AYe=[0,80
,207,120];var Ps=")";var AIw="/";var AIx=[5,0,88,30];var AYf=[88,0,240,30];var AIy=
"276000312345678";var AIz=[5,30,100,60];var AIA=[100,30,240,60];var AYg="Manufacturer";
var AYh="Country";var AYi=[5,60,240,90];var AYj="Niedersachsen";var AYk=[5,90,145
,120];var AYl=[140,90,240,120];var AYm="Protocol";var AYn=[0,0,120,100];var AIB=[
0,40,116,120];var AYo=[40,80,92,107];var AIC=[0,0,50,23];var AID="ERROR: Unhandled Device::MeasureState";
var AyS=[0,120,240,280];var AYp=[178,159,248,203];var AYq=[10,145,170,225];var AYr=[
0,61,240,101];var AYs=[0,0,40,23];var AYt=[101,113,141,136];var AYu=[101,235,141
,258];var AYv=[69,288,101,313];var AYw=[0,40,240,200];var Ao4=[0,200,240,280];var
AtH=[0,280,240,360];var AIE="\u2264 ";var AYx=[0,80,94,160];var AYy=[94,80,184,160
];var AYz=[184,80,240,160];var AYA=[197,105,231,139];var AYB=[105,101,173,127];var
AIF=[7,101,75,127];var AYC=[94,125,184,151];var AYD=[2,125,92,151];var AYE=[0,70
,240,101];var AYF=[0,106,240,280];var AYG=[30,40,240,70];var AYH=[0,40,30,70];var
AYI="\u278B";var AYJ=[0,0,240,175];var AIG=[0,0,232,175];var AYK=[232,0,240,175];
var AYL="Text Here !";var AYM=[200,0,240,40];var AIH="1";var AII="2";var AIJ="3";
var AIK="4";var AyT=[0,360,232,400];var AyU="ERROR: invalid item class.";var AyV=[
10,220,250,260];var AYN=[185,0,225,40];var AtI="ERROR: Exceeded limit of maximum actions; No more actions will be "+
"added!";var AIL="ERROR: Received more actions than expected!";var AIM=", ";var AYO=
"ERROR: Cannot set action at position=";var AYP=". Current elements:";var AYQ=", max elements:";
var AYR="17";var AYS=[0,0,58,58];var AYT=[0,0,60,60];var AYU=[30,0,58,20];var AYV=[
7,6,25,24];var AYW=[30,60,130,160];var AYX=[0,0,28,20];var AYY=[4,3,40,24];var AYZ=[
0,0,42,27];var AyW=[0,0,17,17];var AY0="Unknown direction of counting enum value: ";
var AY1="Unknown id generation method enum value: ";var AyX="Invalid animal id generation method: ";
var AtJ="Unhandled popup id";var Vk="0";var AtK=";";var AY2=[0,400,230,480];var AY3=[
5,120,235,200];var AY4=[0,640,230,760];var AIN=[0,0,300,200];var AY5=[20,40,220,
80];var AIO=[20,80,220,280];var AY6=[140,0,188,40];var AY7="ERROR: Row containing birth weight could not be loaded";
var AtL="ID";var AY8=[40,40,198,70];var AY9="Extra info: ";var AIP=" -";var AY_=[
0,0,230,120];var AY$=[0,0,230,40];var AZa=[0,80,230,120];var AZb="\xB0Brix";var Add=[
0,320,230,400];var AZc=[0,410,230,490];var AZd="ERROR: aNumberOfDays can not be < 0 ";
var AZe="{WEIGHTGAIN} ";var AZf="\xB1";var AIQ="+";var AZg="{WEIGHTGAIN}";var AZh=
"{DAYS}";var AZi="ERROR: aString can not be null";var AZj=[166,70,240,114];var AZk=[
0,60,160,120];var AZl=[30,0,240,60];var AIR=[1,6,29,54];var AZm=[30,60,240,120];
var AZn="Con";var AZo=[70,50,170,70];var AIS="Unhandled Device::NaisIdValidationResult: ";
var AIT="Unhandled PopupId";var AZp=[110,123,230,248];var AZq=[5,0,250,40];var AZr=[
102,0,186,40];var AZs=[153,0,240,40];var RH="-";var AtM=[170,0,240,40];var AIU=[
220,0,320,30];var AIV=[200,20,300,50];var Ao5=[180,0,180,40];var Ao6=[170,0,170,
40];var AyY="Untreated state";var AZt="ERROR: Animal id scanned in an unexpected state : ";
var AIW="ERROR: Null animal id scanned.";var AZu=[40,40,235,100];var AZv=[120,100
,210,190];var AZw=[20,100,110,190];var AZx=[0,40,40,100];var AZy="\u278A";var AZz=
"Action untreated";var AZA="ERROR: No corresponding ";var AZB=" action found!";var
AZC="Unhandled action: ";var AZD=[0,186,240,216];var AZE=[0,220,232,280];var AZF=[
5,190,235,270];var AZG=[232,60];var AZH=[0,2];var AZI=[58,58];var AZJ="A";var AZK=[
56,0,156,40];var Ao7=[156,0,240,40];var AIX=" 7 ";var AZL=[40,0,156,40];var AIY=
"/-1/-2";var AIZ=[72,0,144,40];var Ade="\n";var AI0="(";var AZM=[72,0,156,40];var
AI1="%y/%m";var AZN=[70,0,240,40];var AyZ=[70,0,120,40];var AZO=[160,0,245,40];var
AZP="- ";var Ay0=" - ";var AZQ="{parc}{clr3}";var AZR="{clr0}/^{clr2}";var AZS="{clr0}/^{clr1}";
var AI2=[0,0,85,40];var Ao8="?";var AI3=[0,0,120,140];var AZT=[0,0,116,40];var AI4=[
15,0,100,40];var AI5=[110,0,200,40];var AlK=[0,0,34,34];var AZU=[129,0,157,40];var
Ao9=[0,0,25,25];var AZV="\u2611";var AI6="\u2610";var AI7=[5,0,72,40];var AZW=[150
,0,240,40];var AZX=[72,0,139,40];var AI8="Unvalid content class: ";var AZY=[0,320
,240,360];var AZZ=[0,360,240,400];var AZ0=[144,0,170,40];var AZ1=[187,0,213,40];
var AZ2=[207,10,233,50];var AZ3=[247,20,273,60];var AZ4=[140,0,150,100];var AZ5=[
165,0,175,100];var AZ6=[185,0,195,100];var AZ7=[205,0,215,100];var AZ8=[211,0,233
,40];var AZ9=[189,0,211,40];var AZ_=[167,0,189,40];var AZ$=[145,0,167,40];var AI9=[
5,0,240,40];var AaG=[10,0,10,40];var A0a="= \u2211 ";var Ay1=[125,0,240,40];var A0b=[
130,0,170,40];var A0c="\xD8 ";var A0d=[100,10,116,36];var AI_=[117,10,133,36];var
A0e=[135,10,151,36];var AI$="Implement in derieved class";var AtN=[0,80,240,240];
var AtO=[0,120,232,160];var AtP=[0,160,232,200];var AtQ=[0,200,232,240];var Ay2=[
0,240,232,280];var Ao_=[0,320,232,360];var A0f=[-61,360,232,400];var A0g=[0,400,
32,440];var A0h=[0,100];var A0i=[0,40,240,240];var A0j=[0,50000];var A0k=[0,500];
var A0l=[0,0,240,105];var A0m=[0,105,240,210];var A0n=[0,40,240,81];var A0o=[0,81
,240,122];var A0p=[0,122,240,163];var A0q=[0,163,240,205];var A0r=[0,205,240,240
];var A0s=[0,200];var AJa=[0,40,240,73];var Ay3=[0,0,30,40];var A0t=[0,40,30,80];
var Ay4=[60,40];var Ay5=[60,0];var A0u=[10,0,40,40];var A0v=[0,190,240,260];var A0w=[
0,130,240,190];var AJb=[40,40,200,130];var AJc=[90,230,170,253];var AtR=[80,190,
170,223];var A0x=[0,130,240,180];var A0y=[0,250,240,280];var A0z=[129,0,156,40];
var A0A=[72,0,100,40];var A0B=[100,0,129,40];var A0C=[78,8,103,33];var AJd=[0,0,
300,120];var A0D=[1,-1];var A0E=[20,40,240,120];var A0F=[20,0,240,40];var A0G=[0
,118,240,120];var A0H=[0,20,130,40];var A0I=[130,20,240,40];var A0J=[0,0,10,20];
var AJe="\u2191";var A0K=[230,0,240,20];var Ao$=[0,40,232,80];var A0L=[0,80,232,
160];var AJf=[0,160,230,240];var AtS=" p. p.";var Ay6="Unknown animal type";var AtT=[
80,0,140,40];var A0M=[50,0,172,40];var A0N=[172,0,240,40];var A0O=[0,90,240,92];
var AJg="Unhandled menu item";var AJh=[0,0,50,30];var AlL=[0,0,30,30];var A0P="No AnimalActionTemperatureScreen found!";
var A0Q="840003123456789";var A0R=[40,0,230,40];var A0S=[50,10,230,30];var Ay7="No AnimalMultiInfoScreen found!";
var AtU=[0,0,25,40];var AJi="/^";var AJj="?/?";var A0T=[100,4,180,40];var A0U=[65
,0,99,40];var A0V=[165,0,200,40];var AJk=[0,0,60,40];var AJl="9999/^9999";var A0W=
"Invalid index: ";var Bsg="Unknown AnimalIdGenerationMethod: ";var Bsh="Invalid gender: ";
var AtV="Invalid input state: ";var Bsi="Unhandled AnimalIdGenerationMethod";var
Bsj=[42,35,67,75];var Bsk=[5,35,39,75];var Bsl=[70,40,228,70];var Bsm="Invalid direction for setting focus";
var Aip="Invalid index";var Bsn="Unvalid direction";var Bso=[0,0,42,30];var Bbo=[
22,0,42,30];var Bsp=[20,0,40,30];var Bsq=[0,0,158,30];var Bbp=[32,0,62,30];var Bbq=[
64,0,94,30];var Bbr=[96,0,126,30];var Bsr=[128,0,158,30];var Bss=" %% ";var Bst=[
0,70,240,220];var Bsu=[0,237,240,307];var Bbs="\n44 %% done";var Bsv=[0,0,166,30
];var AJm=[0,0,12,30];var Ay8=[14,0,26,30];var A0X=[28,0,40,30];var A0Y=[42,0,54
,30];var A0Z=[56,0,68,30];var A00=[70,0,82,30];var A01=[84,0,96,30];var A02=[98,
0,110,30];var Bbt=[112,0,124,30];var A03=[126,0,138,30];var Bsw=[140,0,152,30];var
Bsx=[154,0,166,30];var Bbu=[20,0,46,30];var Bsy="\u2642";var Bsz="{fnt3}\u2642{fnt1}";
var BsA="\u2640";var BsB="{fnt3}\u2640{fnt1}";var BsC="{parc}";var BsD=[30,30,210
,80];var BsE="Implement in derieved class!";var BsF=[60,4,226,34];var Bbv=[30,4,
58,34];var Bbw=[4,0,27,40];var BsG=[116,4,228,34];var BsH=[60,4,86,34];var BsI=[
88,4,114,34];var Apa="Implement in derived class!";var Bbx="Implement in derived class.";
var BsJ="Invalid nais id view: ";var BsK=[0,35,240,75];var BsL=[0,0,110,30];var BsM=[
0,0,26,30];var BsN="100";var A04="\n\n";var BsO=[240,240];var BsP=[0,240];var BsQ=
"Unknown rated attribute: ";var BsR=[120,80,240,280];var BsS=[0,80,120,280];var AJn=
" %% (";var Ay9=" \xB1 ";var Ay_=" (n = ";var A05=[0,80,232,120];var BsT=[0,242,
232,282];var A06=[0,280,232,320];var BsU=[35,0,200,40];var BsV=[1,0,31,40];var BsW=[
32,40];var BsX=[32,0];var BsY=[3,0,83,40];var Bby=[180,0,240,40];var BsZ=[120,0,
180,40];var Bs0=[65,0,125,40];var Bs1=[0,0,120,200];var Bs2=[0,40,120,150];var Bbz=[
15,160,60,190];var BbA=[60,160,105,190];var Bs3=[0,65,240,135];var Bs4=[10,112,170
,192];var Bs5=[178,129,248,173];var Bs6=[0,40,240,110];var Bs7=[10,98,170,178];var
Bs8=[178,112,248,156];var Bs9=[85,190,160,265];var Bs_=[89,194,155,260];var Bs$=[
26,190,111,250];var Bta=[125,181,225,211];var Btb=[100,220,183,250];var Btc="38.7";
var Btd=[180,220,225,250];var Bte="\xB0C";var Btf=[0,99,240,178];var Btg=[100,280
,140,320];var Bth=[0,26,240,105];var BbB=[30,40];var BbC=[30,0];var Bti=[149,0,200
,40];var Btj=[145,40];var Btk=[145,0];var Btl=[38,0,88,40];var A07=[0,0,35,40];var
Btm=[0,0,50,40];var Btn=[40,0,200,40];var Bto=[95,0,145,40];var Btp=[65,5,223,35
];var A08=[0,0,15,40];var Btq=[72,0,140,40];var BbD="\n(";var Btr="%y/%m/%d";var
Bts="%y ";var Btt=" %m ";var Btu=" %d ";var Btv="20";var Btw=[225,0,240,40];var Btx=[
0,400,232,440];var Bty=[0,440,232,480];var Btz=[0,480,232,520];var BtA=[0,520,232
,560];var BtB=[0,560,232,600];var BtC=[0,598,232,638];var BtD=[5,0,215,40];var BtE=[
215,8,240,33];var BtF="Implement in dervied class.";var BtG="ERROR: Unhandled temperature unit: ";
var AJo="ERROR: Unhandled mass unit: ";var BtH=[-1,160,115,280];var BtI=[114,160
,230,280];var A09=[116,40,232,160];var Ay$="Unknown weight class index: ";var BtJ=
"< 35";var BtK="35 - 40";var BtL="40 - 45";var BtM="45 - 50";var BtN="\u2265 50";
var BtO="< 80";var BtP="80 - 90";var BtQ="90 - 100";var BtR="100 - 110";var BtS=
"\u2265 110";var BbE="Unknown mass unit";var BtT=[143,0,193,40];var BbF=[192,0,240
,40];var BtU=[44,28,44,28];var BtV="0 %%";var BtW=[-1,40,115,160];var BtX=[117,40
,233,160];var BtY=[1,160,117,280];var BtZ=[114,158,230,278];var Bt0=[1,280,117,400
];var Bt1=[30,0,155,40];var BbG="\u2620";var A0_=[380,150,380,190];var BbH=[105,
0,155,50];var A0$=[190,1,240,41];var Bt2=[72,0,108,40];var Bt3=[108,0,180,40];var
Bt4=[60,0,94,40];var Bt5=[94,0,200,40];var Bt6="Scroll direction not supported.";
var Bt7=[44,0,207,40];var Bt8=[207,0,240,40];var Bt9="99";var Bt_="Unknown birth type";
var Bt$=[44,0,189,40];var Bua=[5,0,44,40];var Bub=[44,0,240,40];var Buc=[240,0,240
,40];var Bud="\u25C9";var BbI="\u25CB";var Aza=[0,40,240,120];var A1a=[0,120,240
,200];var Bue=[75,4,215,34];var Buf=[47,4,73,34];var BbJ=[17,4,45,34];var Bug=[0
,0,138,30];var Buh=[47,4,215,34];var A1b="Unhandled MotherSelectionFilterMode: ";
var Bui="Read only!";var Buj="actions array too small to hold all actions";var Buk=[
120,40];var Bul=[120,0];var Bum=[5,0,115,40];var Bun=[0,0,205,40];var Buo=[59,4,
170,34];var Bup=[59,1,173,37];var Buq=[175,1,205,37];var Bur=[0,0,37,40];var Bus=[
115,98,205,188];var But=[0,40,235,100];var Buu=[2,200,240,280];var Buv=" 01234";
var Buw=[0,0];var Bux=[33,63];var Buy=[25,56];var Buz="Unknown transponder image type: ";
var AJp=[0,0,82,82];var BuA=[0,0,81,26];var BuB=[105,120,195,210];var BuC=[10,140
,100,230];var BbK="Unhandled EartagNrAssignmentMode: ";var BuD="Unhandled Gender";
var BuE=[10,35,35,75];var BuF=[44,40,202,70];var BuG=[204,35,232,75];var BuH="Unvalid FatoryResetScope";
var BuI=[144,0,192,40];var BuJ=[144,0,240,40];var BuK=[195,0,245,50];var BuL=[120
,0,120,40];var BuM=[140,0,240,30];var BuN=[30,0,232,40];var BuO=[60,0,160,40];var
BuP=[160,0,200,40];var BuQ=[150,17,200,40];var BuR=[155,40];var BuS=[155,0];var BuT=[
146,80,240,160];var BuU=[56,80,146,160];var BuV=[0,80,56,160];var BuW=[13,107,47
,141];var BuX=[74,109,104,139];var BuY=[50,100,130,150];var BuZ=[55,112,145,140];
var Bu0=[146,112,236,140];var Bu1=[150,86,223,110];var Bu2="Menu item for animal table field not found";
var BbL=[0,360,240,440];var Bu3=[0,440,240,520];var Bu4=[0,520,230,600];var Bu5=[
5,40,235,104];var Bu6=[120,108,226,218];var Bu7=[20,120,110,210];var Bu8=[5,223,
235,280];var Bu9=[0,0,64,30];var Bu_=[44,0,64,30];var Bu$=[185,5,225,35];var Bva=[
170,5,234,35];var BbM=[0,80,240,200];var Bvb="Error!";var Bvc="Unhandled number of digits";
var Bvd=[0,0,126,30];var Bve=[22,5,149,35];var Bvf=[149,0,232,40];var BbN=[5,20];
var Bvg=[5,0];var Bvh=[2,440,230,520];var Bvi="Unhandled AnimalIdAutoGenerationMethod: ";
var Bvj=[4,440,236,520];var Bvk="Unhandled TransponderAssignmentIdChangeMethod: ";
var Bvl="\n";var Bvm="%";var Bvn=[0,0,160,120];var Bvo=[2,2,157,117];var Bvp=[50
,70];var Bvq=[50,50];var Bvr="Unhandled Device::DataExportType: ";var Bvs=[0,0,168
,40];var Bvt=[168,0,240,40];var Bvu=[0,47,232,77];var Bvv=[65,0,101,40];var Bvw=[
135,0,175,40];var Bvx=[85,17,135,40];var Bvy=[125,17,175,40];var Bvz=[40,0];var BbO=[
0,40,230,280];var BvA="ERROR: Exceeded limit of maximum animal table fields; No more animal "+
"table fields will be added!";var BvB="ERROR: Received more animal table fields than expected!";
var BvC=[0,80,240,130];var BvD="Unhandled Device::MassDeregistrationCriterion: ";
var BbP="Unhandled BackupError: ";var BvE="Unhandled PopupId: ";var BvF=[203,0,240
,40];var BvG=[168,0,203,40];var BvH=[35,0,152,40];var BvI=[0,0,84,40];var BvJ=[84
,0,167,40];var BvK="Unhandled TransponderLinkageIdChangeMethod: ";
C.ANo={Device:null,A7e:null,GN:null,Init:function(aArg){},DriveCursorHitting:function(
Tx,BK,Fl){if(this.K&&this.K.DriveCursorHitting)return this.K.DriveCursorHitting.
apply(this,arguments);else return A.Core.Root.DriveCursorHitting.apply(this,arguments
);},_Init:function(aArg){A.Core.Root._Init.call(this,aArg);C.GN._Init.call(this.
GN={I:this},0);this.__proto__=C.ANo;this.H(Cg);this.J(this.GN,0);this.Device=A._GetAutoObject(
A.Device.Device);this.A7e=A._GetAutoObject(A.Device.Helper);this.Init(aArg);var Kd=
this._variants();if(Kd){this.K={};Kd._Init.call(this,aArg);}},_Done:function(){if(
this.K)this.K._Done.call(this);this.__proto__=A.Core.Root;this.GN._Done();A.Core.
Root._Done.call(this);},_ReInit:function(){A.Core.Root._ReInit.call(this);this.GN.
_ReInit();if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;A.Core.Root.
_Mark.call(this,D);if((B=this.Device)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
A7e)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.GN)._cycle!=D)B._Mark(B._cycle=
D);if(this.K)this.K._Mark(D);},_variants:function(){return A.aco.A6k._variants();
},K:null,_className:"Application::Application"};C.Atc=[240,320];C.AB={Background:
null,Eo:null,ADN:null,AoA:0,Init:function(aArg){A.pe([this,this.A1M],this);A.pe([
this,this.Bf$],this);},L4:function(G){},A1M:function(s){this.L4(s);},CD:function(
G){},AJr:function(s){this.CD(s);},E7:function(G){},Azb:function(s){this.E7(s);},
Du:function(E){if(this.ADN===E)return;this.ADN=E;A.pe([this,this.Bf$],this);},Bf$:
function(G){var B;if(!!this.ADN)this.Eo.Acr((C.BT.isPrototypeOf(B=A._NewObject(this.
ADN,0))?B:null));else this.Eo.Acr(null);},_Init:function(aArg){C.AbJ._Init.call(
this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.Eo._Init.call(this.
Eo={I:this},0);this.__proto__=C.AB;this.Background.A1(0x3F);this.Background.H(Cg
);this.Background.L(A.jb.CX);this.Eo.H(BC);this.Eo.Aq(false);this.J(this.Background
,-1);this.J(this.Eo,0);this.Init(aArg);},_Done:function(){this.__proto__=C.AbJ;this.
Background._Done();this.Eo._Done();C.AbJ._Done.call(this);},_ReInit:function(){C.
AbJ._ReInit.call(this);this.Background._ReInit();this.Eo._ReInit();},_Mark:function(
D){var B;C.AbJ._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Screen"
};C.Xa={Ir:null,ZI:function(E){var B;if(this.Ir===E)return;if(!!this.Ir)this.Arl(
this.Ir,null,null,null,[B=this.Ir,B.Azb],null,false);this.Ir=E;if(!!this.Ir)this.
Ak_(this.Ir,null,null,null,null,null,null,[B=this.Ir,B.AJr],null,false);},AE9:function(
){return this.Ir;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=
C.Xa;this.H([0,0,C.Atc[0],C.Atc[1]]);},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.Ir)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::ScreenContainer"
};C.OS={Vs:null,Q:null,Aod:null,ZV:null,N$:null,OQ:null,T2:null,T3:null,AGP:255,
Hi:function(G){var F;if(!!this.Q){this.A3j();var Adx=(F=this.Q,F[1].call(F[0]));
if(Adx>20)this.OQ.L(A.jb.E5);else this.OQ.L(A.jb.Gn);this.OQ.L((this.OQ.AR&0x00FFFFFF
)|(this.Amb(Adx,0,30)<<24));this.T2.L((this.T2.AR&0x00FFFFFF)|(this.Amb(Adx,31,60
)<<24));this.T3.L((this.T3.AR&0x00FFFFFF)|(this.Amb(Adx,61,100)<<24));}},A1K:function(
s){this.Hi(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,
this.A1K],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.A1K],E,0);if(!!E)A.pe([this,
this.A1K],this);},A4y:function(G){var F;if(!!this.Aod)this.ZV.Aq((F=this.Aod,F[1
].call(F[0])));else this.ZV.Aq(false);this.A$z(255);},A$s:function(E){if(A.aaZ(this.
Aod,E))return;if(!!this.Aod)A.z$([this,this.A4y],this.Aod,0);this.Aod=E;if(!!E)A.
zX([this,this.A4y],E,0);if(!!E)A.pe([this,this.A4y],this);},A$z:function(E){if(this.
AGP===E)return;this.AGP=E;if(!!this.Vs)this.Vs.L((this.Vs.AR&0x00FFFFFF)|((E&0xFF
)<<24));},Amb:function(A1Q,Bdd,ByW){if(A1Q<Bdd)return 0;else if((A1Q>=Bdd)&&(A1Q<
ByW))return this.AGP&0xFF;else return 255;},A3j:function(){var F;if(!!this.Q){if((
F=this.Q,F[1].call(F[0]))>60)this.Vs=this.T3;else if((F=this.Q,F[1].call(F[0]))>
30)this.Vs=this.T2;else this.Vs=this.OQ;}else this.Vs=null;},BmB:function(){return this.
AGP;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);C.ZV._Init.call(this.ZV={
I:this},0);A.acg.Ap._Init.call(this.N$={I:this},0);A.acg.AL._Init.call(this.OQ={
I:this},0);A.acg.AL._Init.call(this.T2={I:this},0);A.acg.AL._Init.call(this.T3={
I:this},0);this.__proto__=C.OS;this.H(E_);this.ZV.Fu(2000);this.N$.H(E_);this.N$.
L(A.jb.Text);this.OQ.H(Hu);this.OQ.L(A.jb.E5);this.T2.H(I6);this.T2.L(A.jb.E5);this.
T3.H(IC);this.T3.L(A.jb.E5);this.J(this.N$,0);this.J(this.OQ,0);this.J(this.T2,0
);this.J(this.T3,0);this.ZV.Q=[this,this.BmB,this.A$z];this.N$.Ax(A.aaL(A.ach.ANy
));},_Done:function(){this.__proto__=A.Core.P;this.ZV._Done();this.N$._Done();this.
OQ._Done();this.T2._Done();this.T3._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.ZV._ReInit();this.N$._ReInit();this.OQ._ReInit(
);this.T2._ReInit();this.T3._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.Vs)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aod)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ZV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N$)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.OQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T2
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T3)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::BatteryIndicator"};C.ZV={_Init:function(aArg){A.acl.Gp._Init.call(
this,aArg);this.__proto__=C.ZV;this.All=true;this.B5=0;this.Cy=255;},_className:
"Application::PulseAnimation"};C.Eo={GN:null,AQ:null,Background:null,OS:null,Bo:
null,Dp:null,Lh:0,AvX:0,AvY:0,ApF:0,LX:false,KU:false,QN:false,Aj:function(Ae){var
B;A.Core.P.Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);
var GH=this.Bo.Bw;if(!Hh){this.ApF=A.jb.CX;this.Lh=A.jb.Text;}else if(GH){this.ApF=
this.AvX;this.Lh=this.AvY;}else if(Fz){this.ApF=this.AvX;this.Lh=this.AvY;}else{
this.ApF=A.jb.CX;this.Lh=A.jb.Text;}this.Background.L(this.ApF);if(!!this.GN){this.
GN.W2(this.ApF);this.GN.Dh(this.Lh);}this.LX=Hh;this.KU=Fz;this.QN=GH;},QM:function(
G){this.An();A.pe(this.AQ,this);},Ajd:function(G){if(this.Dp.AcJ)return;this.An(
);if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);},Acr:function(
E){if(this.GN===E)return;if(!!this.GN)this.HU(this.GN);this.GN=E;if(!!this.GN)this.
J(this.GN,0);this.Bb(E);this.An();},A$a:function(E){if(this.AvX===E)return;this.
AvX=E;this.An();},A$b:function(E){if(this.AvY===E)return;this.AvY=E;this.An();},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={
I:this},0);C.OS._Init.call(this.OS={I:this},0);A.Core.Timer._Init.call(this.Bo={
I:this},0);A.Core.BI._Init.call(this.Dp={I:this},0);this.__proto__=C.Eo;var B;this.
H(BC);this.Background.A1(0x3F);this.Background.H(BC);this.Background.L(A.jb.CX);
this.OS.H(Po);this.Lh=A.jb.Text;this.Bo.Qe(0);this.Bo.W3(50);this.Dp.Filter=1;this.
AvX=A.jb.AW;this.AvY=A.jb.Bm;this.ApF=A.jb.Text;this.J(this.Background,0);this.J(
this.OS,0);this.OS.Au([B=A._GetAutoObject(A.Device.Device),B.AwH,B.Azc]);this.OS.
A$s([B=A._GetAutoObject(A.Device.Device),B.AwK,B.Azd]);this.Bo.MV=[this,this.QM];
this.Dp.BJ=[this,this.Ajd];},_Done:function(){this.__proto__=A.Core.P;this.Background.
_Done();this.OS._Done();this.Bo._Done();this.Dp._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.
OS._ReInit();this.Bo._ReInit();this.Dp._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.GN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.OS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bo)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::Header"};C.Yl={Ae_:null,UY:null,CD:function(G){if(this.K&&this.K.CD
)return this.K.CD.apply(this,arguments);else return C.AB.CD.apply(this,arguments
);},E7:function(G){if(this.K&&this.K.E7)return this.K.E7.apply(this,arguments);else
return C.AB.E7.apply(this,arguments);},_Init:function(aArg){C.AB._Init.call(this
,aArg);A.acg.Ap._Init.call(this.Ae_={I:this},0);A.acg.Text._Init.call(this.UY={I:
this},0);this.__proto__=C.Yl;this.Ae_.H(Qr);this.UY.H(Qs);this.UY.R(A.jV);this.UY.
L(A.jb.Text);this.UY.Y(false);this.J(this.Ae_,0);this.J(this.UY,0);this.Ae_.Ax(null
);this.UY.S(A.aaL(A.fl.EN));var Kd=this._variants();if(Kd){this.K={};Kd._Init.call(
this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=
C.AB;this.Ae_._Done();this.UY._Done();C.AB._Done.call(this);},_ReInit:function(){
C.AB._ReInit.call(this);this.Ae_._ReInit();this.UY._ReInit();this.UY.S(A.aaL(A.fl.
EN));if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.Ae_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UY)._cycle!=D)B.
_Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:function(){return A.acq.
Yl._variants();},K:null,_className:"Application::BootScreen"};C.AVR={AA$:function(
G){A._GetAutoObject(C.A7).Acy(2);},_Init:function(aArg){C.AB._Init.call(this,aArg
);this.__proto__=C.AVR;this.Background.L(0xFF000000);this.Eo.Y(false);},_className:
"Application::SleepScreen"};C.Av_={DZ:null,Z:null,Yx:null,Yy:null,V5:null,Yo:null
,V6:null,Ym:null,Yr:null,T8:null,Yq:null,Yz:null,Ay:null,CT:function(){this.DM(this
);},Init:function(aArg){var B;A.zX([this,this.DM],[B=A._GetAutoObject(A.Device.Device
),B.Asf,B.AtW],0);A._GetAutoObject(A.Device.Helper).Alc();this.Bb(this.V5);this.
N.Cu(A.aaL(A.ach.AEh));A.pe([this,this.DM],this);},Bb:function(E){var B;var A3$=
this.AW;C.AB.Bb.call(this,E);if((this.AW!==A3$)&&(!!this.AW&&((this.AW.U&0x400)===
0x400))){var AKH=A._NewObject(A.acl.AGM,0);AKH.Fu(250);AKH.HT(1);AKH.W5(6);this.
Z.HN(this.AW,true,AKH,null);}},CD:function(G){this.A5F(this);A._GetAutoObject(A.
Device.Device).Am.Bk(null);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(
A.Device.Helper).Alc();A._GetAutoObject(A.Device.Helper).As7();},Fo:function(G){
var B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.
Ay.MT(-this.Z.Bs[1]);},Ip:function(G){var CA=(C.Fs.isPrototypeOf(G)?G:null);if(!
CA)return;if(CA===this.V5)A._GetAutoObject(C.A7).Cc(35);else if(CA===this.Yo)A._GetAutoObject(
C.A7).Cc(34);else if(CA===this.Yr)A._GetAutoObject(C.A7).Cc(69);else if(CA===this.
V6)A._GetAutoObject(C.A7).Cc(8);else if(CA===this.Ym)A._GetAutoObject(C.A7).Cc(50
);else if(CA===this.T8)A._GetAutoObject(C.A7).Cc(25);else if(CA===this.Yx)A._GetAutoObject(
C.A7).Cc(77);else if(CA===this.Yy)A._GetAutoObject(C.A7).Cc(70);else if(CA===this.
Yz)A._GetAutoObject(C.A7).Cc(6);else if(CA===this.Yq)A._GetAutoObject(C.A7).Cc(63
);},BCd:function(G){A._GetAutoObject(A.Device.Device).Afm(!A._GetAutoObject(A.Device.
Device).Ank);},DM:function(G){if(A._GetAutoObject(A.Device.Device).Ank)this.N.HB((
A.aaR(A.acf.A8E)+CK)+A.aaR(A.acf.Off).toLowerCase());else this.N.HB((A.aaR(A.acf.
A8E)+CK)+A.aaR(A.acf.A9j).toLowerCase());},AdR:function(G){A._GetAutoObject(A.Device.
Device).Dr(1);},A5F:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).L_());this.V6.ZR(A._GetAutoObject(A.Device.Device).Am.B8().toFixed(
));},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={
I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.Fs._Init.call(this.Yx={I:this
},0);C.Fs._Init.call(this.Yy={I:this},0);C.Fs._Init.call(this.V5={I:this},0);C.Fs.
_Init.call(this.Yo={I:this},0);C.Rc._Init.call(this.V6={I:this},0);C.Fs._Init.call(
this.Ym={I:this},0);C.Fs._Init.call(this.Yr={I:this},0);C.Fs._Init.call(this.T8={
I:this},0);C.Fs._Init.call(this.Yq={I:this},0);C.Fs._Init.call(this.Yz={I:this},
0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.Av_;this.Background.L(A.
jb.CX);this.N.Aq(false);this.N.Y(true);this.Du(C.ArG);this.DZ.A1(0x3F);this.DZ.H(
Fi);this.DZ.L(A.jb.CM);this.Z.H(LL);this.Z.J6(9);this.Yx.H(Qt);this.Yx.Af(true);
this.Yx.T(A.aaR(A.acf.Gu));this.Yy.H(Kc);this.Yy.Af(true);this.Yy.T(A.aaR(A.acf.
A82));this.V5.H(Ou);this.V5.Af(true);this.V5.T(A.aaR(A.acf.VS));this.Yo.H(Qu);this.
Yo.Af(true);this.Yo.T(A.aaR(A.acf.TT));this.V6.H(M4);this.V6.Af(true);this.V6.T(
A.aaR(A.acf.AQq));this.Ym.H(RD);this.Ym.Af(true);this.Ym.T(A.aaR(A.acf.Animal));
this.Yr.H(Kc);this.Yr.Af(true);this.Yr.T(A.aaR(A.acf.A8H));this.T8.H(Vc);this.T8.
Aq(true);this.T8.Af(true);this.T8.Y(true);this.T8.T(A.aaR(A.acf.A7t));this.Yq.H(
Aap);this.Yq.Af(true);this.Yq.T(A.aaR(A.acf.Device));this.Yz.H(Xt);this.Yz.Af(true
);this.Yz.T(A.aaR(A.acf.Settings));this.Ay.H(ID);this.J(this.DZ,0);this.J(this.Z
,0);this.J(this.Yx,0);this.J(this.Yy,0);this.J(this.V5,0);this.J(this.Yo,0);this.
J(this.V6,0);this.J(this.Ym,0);this.J(this.Yr,0);this.J(this.T8,0);this.J(this.Yq
,0);this.J(this.Yz,0);this.J(this.Ay,0);this.N.CF=[this,this.BCd];this.N.Cf=[this
,this.AdR];this.Z.Eq=[this,this.Fo];this.Yx.AQ=[this,this.Ip];this.Yx.DD(A.aaL(A.
ach.AEk));this.Yy.AQ=[this,this.Ip];this.Yy.DD(A.aaL(A.ach.AEn));this.V5.AQ=[this
,this.Ip];this.V5.DD(A.aaL(A.ach.AQv));this.Yo.AQ=[this,this.Ip];this.Yo.DD(A.aaL(
A.ach.AQI));this.V6.AQ=[this,this.Ip];this.V6.DD(A.aaL(A.ach.AQ7));this.Ym.AQ=[this
,this.Ip];this.Ym.DD(A.aaL(A.ach.AQz));this.Yr.AQ=[this,this.Ip];this.Yr.DD(A.aaL(
A.ach.ARf));this.T8.AQ=[this,this.Ip];this.T8.DD(A.aaL(A.ach.AQW));this.Yq.AQ=[this
,this.Ip];this.Yq.DD(A.aaL(A.ach.AQT));this.Yz.AQ=[this,this.Ip];this.Yz.DD(A.aaL(
A.ach.ARz));this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done(
);this.Z._Done();this.Yx._Done();this.Yy._Done();this.V5._Done();this.Yo._Done();
this.V6._Done();this.Ym._Done();this.Yr._Done();this.T8._Done();this.Yq._Done();
this.Yz._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.DZ._ReInit();this.Z._ReInit();this.Yx._ReInit();this.Yy.
_ReInit();this.V5._ReInit();this.Yo._ReInit();this.V6._ReInit();this.Ym._ReInit(
);this.Yr._ReInit();this.T8._ReInit();this.Yq._ReInit();this.Yz._ReInit();this.Ay.
_ReInit();this.Yx.T(A.aaR(A.acf.Gu));this.Yy.T(A.aaR(A.acf.A82));this.V5.T(A.aaR(
A.acf.VS));this.Yo.T(A.aaR(A.acf.TT));this.V6.T(A.aaR(A.acf.AQq));this.Ym.T(A.aaR(
A.acf.Animal));this.Yr.T(A.aaR(A.acf.A8H));this.T8.T(A.aaR(A.acf.A7t));this.Yq.T(
A.aaR(A.acf.Device));this.Yz.T(A.aaR(A.acf.Settings));this.CT();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yx)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Yy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V5)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V6)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ym)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yr
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T8)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Yq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yz)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HomeScreen"
};C.Rr={Number:null,Jr:null,I5:null,T0:null,Ats:0,Init:function(aArg){var B;A.zX([
this,this.BcR],[B=A._GetAutoObject(A.Device.Device),B.ATB,B.A1q],0);A.pe([this,this.
BcR],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.AoB();},CD:function(G){A.
_GetAutoObject(A.Device.Device).Ah6();},E7:function(G){A._GetAutoObject(A.Device.
Device).Aor();},Amy:function(G){var F;this.An();this.T0.Aq(A._GetAutoObject(A.Device.
Device).ScanState===1);if(A._GetAutoObject(A.Device.Device).ScanState===2)A._GetAutoObject(
A.Device.Helper).AeJ.Aq(true);if(!this.T0.Bw)(F=this.T0.Q,F[2].call(F[0],this.T0.
B5));},BcR:function(s){this.Amy(s);},AoB:function(){switch(A._GetAutoObject(A.Device.
Device).ScanState){case 4:this.Background.L(A.jb.Gn);break;case 3:this.Background.
L(A.jb.If);break;default:this.Background.L(A.jb.CM);}},Ak3:function(E){if(this.Ats===
E)return;this.Ats=E;this.Jr.Ak3(E);},_Init:function(aArg){C.AB._Init.call(this,aArg
);A.acg.Text._Init.call(this.Number={I:this},0);C.Jr._Init.call(this.Jr={I:this}
,0);A.acg.Ap._Init.call(this.I5={I:this},0);A.acl.Gp._Init.call(this.T0={I:this}
,0);this.__proto__=C.Rr;var B;this.Background.L(A.jb.CM);this.N.Y(false);this.Number.
H(Tr);this.Number.LC(true);this.Number.L(A.jb.Text);this.Jr.H(Aaq);this.Jr.Ak3(0
);this.I5.H(Vd);this.I5.L(A.jb.AW);this.I5.ZK(true);this.T0.Fu(1750);this.T0.UM(
750);this.T0.AkZ(0);this.T0.Aq(true);this.T0.B5=3;this.J(this.Number,0);this.J(this.
Jr,0);this.J(this.I5,0);this.Number.S(A.aaL(A.fl.Ag));this.I5.Ax(A.aaL(A.ach.AEm
));this.T0.Q=[B=this.I5,B.ATn,B.Cx];this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Number._Done();this.Jr._Done();this.I5._Done();this.T0._Done();C.AB._Done.
call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Number._ReInit();this.
Jr._ReInit();this.I5._ReInit();this.T0._ReInit();this.Number.S(A.aaL(A.fl.Ag));}
,_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Number)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Jr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I5)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.T0)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::ScanScreen"};C.Fs={C$:null,AD_:null,AQ:null,Bo:null,Dp:null,Background:
null,MM:null,OX:null,Ri:null,Ha:null,A6M:true,LX:false,KU:false,QN:false,Init:function(
aArg){},Bl:function(aSize){var B;C.Hl.Bl.call(this,aSize);this.MM.H([0,0,(B=this.
M)[2]-B[0],B[3]-B[1]]);this.Ri.H([0,0+20,(B=this.M)[2]-B[0],(B=this.M)[3]-B[1]]);
this.OX.H(this.Ri.M);this.Ha.H([].concat(0,this.Ha.M.slice(1,4)));this.Ha.H(A.abN(
this.Ha.M,aSize[0]));this.Ha.H(A.abP(this.Ha.M,0));this.Ha.H([].concat(this.Ha.M.
slice(0,3),47));},Aj:function(Ae){var B;C.Hl.Aj.call(this,Ae);var Hh=((Ae&0x10)===
0x10);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;if(!Hh){this.Ri.L(A.jb.Anw);this.
Ha.L(A.jb.CM);this.OX.Y(true);this.OX.L(A.jb.ARR);this.MM.Y(false);}else if(GH){
this.Ri.L(A.jb.Bm);this.Ha.L(A.jb.Bm);this.OX.Y(false);this.MM.Y(true);}else if(
Fz){this.Ri.L(A.jb.Bm);this.Ha.L(A.jb.Bm);this.OX.Y(false);this.MM.Y(true);}else{
this.Ri.L(A.jb.Text);this.Ha.L(A.jb.Text);this.OX.Y(true);this.OX.L(A.jb.CX);this.
MM.Y(false);}this.LX=Hh;this.KU=Fz;this.QN=GH;},QM:function(G){this.An();A.pe(this.
AQ,this);},Ajd:function(G){if(this.Dp.AcJ)return;this.An();if(this.Bo.Bw){A.pe(this.
AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);},T:function(E){if(this.DN===E)return;
this.DN=E;this.Ha.R(E);},DD:function(E){if(this.C$===E)return;this.C$=E;this.Ri.
Ax(E);this.OX.Ax(E);},Acq:function(E){if(this.A6M===E)return;this.A6M=E;this.Ha.
Y(E);},Act:function(E){if(this.AD_===E)return;this.AD_=E;this.MM.Ax(E);this.MM.H(
A.abK(this.MM.M,E.FrameSize));},_Init:function(aArg){C.Hl._Init.call(this,aArg);
A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.BI._Init.call(this.Dp={I:this
},0);A.acg.AL._Init.call(this.Background={I:this},0);A.acg.Ap._Init.call(this.MM={
I:this},0);A.acg.Ap._Init.call(this.OX={I:this},0);A.acg.Ap._Init.call(this.Ri={
I:this},0);C.CG._Init.call(this.Ha={I:this},0);this.__proto__=C.Fs;this.H(Aar);this.
Bo.Qe(0);this.Bo.W3(50);this.Dp.Filter=1;this.Background.H(Xu);this.Background.Y(
false);this.MM.A1(0x14);this.MM.L(A.jb.AW);this.MM.Cx(0);this.OX.L(A.jb.CX);this.
OX.Cx(1);this.Ha.H(Aas);this.J(this.Background,0);this.J(this.MM,0);this.J(this.
OX,0);this.J(this.Ri,0);this.J(this.Ha,0);this.Bo.MV=[this,this.QM];this.Dp.BJ=[
this,this.Ajd];this.MM.Ax(A.aaL(A.ach.Oc));this.OX.Ax(A.aaL(A.ach.Awj));this.Ri.
Ax(A.aaL(A.ach.Awj));this.Ha.S(A.aaL(A.fl.Ag));this.Ha.AZ(A.aaL(A.fl.Ak));this.Ha.
Co(A.aaL(A.fl.Bi));this.AD_=A.aaL(A.ach.Oc);this.Init(aArg);},_Done:function(){this.
__proto__=C.Hl;this.Bo._Done();this.Dp._Done();this.Background._Done();this.MM._Done(
);this.OX._Done();this.Ri._Done();this.Ha._Done();C.Hl._Done.call(this);},_ReInit:
function(){C.Hl._ReInit.call(this);this.Bo._ReInit();this.Dp._ReInit();this.Background.
_ReInit();this.MM._ReInit();this.OX._ReInit();this.Ri._ReInit();this.Ha._ReInit(
);this.Ha.S(A.aaL(A.fl.Ag));this.Ha.AZ(A.aaL(A.fl.Ak));this.Ha.Co(A.aaL(A.fl.Bi)
);},_Mark:function(D){var B;C.Hl._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.AD_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.MM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
OX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ri)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ha)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemTopLevel"
};C.Ay={AxW:null,Background:null,Ph:null,AsZ:0,Alu:10,Aj2:100,AR:0,Apx:true,Bl:function(
aSize){A.Core.P.Bl.call(this,aSize);this.Background.H([0,0,aSize[0],aSize[1]]);this.
Ph.H([].concat(2,this.Ph.M.slice(1,4)));this.Ph.H(A.abN(this.Ph.M,aSize[0]));},Aj:
function(Ae){var B;A.Core.P.Aj.call(this,Ae);var XX=this.Alu<this.Aj2;var AKe=(B=
this.M)[3]-B[1];var A3X=10;var Au4=AKe;var A5B=0;if(10>AKe)A3X=AKe;if(this.Alu<this.
Aj2)Au4=((Au4*this.Alu)/this.Aj2)|0;if(Au4<A3X)Au4=A3X;if(this.Alu<this.Aj2)A5B=((
this.Bmz()*(AKe-Au4))/(this.Aj2-this.Alu))|0;this.Ph.H(A.abP(this.Ph.M,A5B));this.
Ph.H([].concat(this.Ph.M.slice(0,3),A5B+Au4));this.Ph.Y(XX);this.Background.Y(XX
);if(!!this.AxW&&(this.Apx!==XX))A.pe(this.AxW,this);this.Apx=XX;},Bmz:function(
){var E=this.AsZ;var HI=this.Aj2-this.Alu;if((HI>0)&&(E>HI))E=HI;if(HI<=0)E=0;return E;
},MT:function(E){if(E<0)E=0;if(this.AsZ===E)return;this.AsZ=E;this.An();},MU:function(
E){if(E<0)E=0;if(this.Alu===E)return;this.Alu=E;this.An();},MR:function(E){if(E<
0)E=0;if(this.Aj2===E)return;this.Aj2=E;this.An();},L:function(E){if(this.AR===E
)return;this.AR=E;this.Ph.L(E);},BoG:function(E){if(A.aa0(this.AxW,E))return;this.
AxW=E;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(
this.Background={I:this},0);A.acg.AL._Init.call(this.Ph={I:this},0);this.__proto__=
C.Ay;this.H(Aat);this.Aq(false);this.AR=A.jb.AW;this.Background.A1(0x0);this.Background.
H(Ve);this.Background.L(A.jb.CX);this.Ph.A1(0x0);this.Ph.H(Ve);this.Ph.L(A.jb.AW
);this.J(this.Background,0);this.J(this.Ph,0);},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Ph._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.Ph._ReInit(
);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AxW)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ph)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::VertScrollbar"
};C.Ch={Hm:null,Z:null,Ay:null,Ap:null,A79:A.jV,Init:function(aArg){A.pe([this,this.
ABJ],this);},DG:function(G){var B;C.AB.DG.call(this,G);this.An();if(!!this.AW&&((
this.AW.U&0x400)===0x400))this.Z.HN(this.AW,true,null,null);this.ABJ(this);},Amv:
function(G){if(!!this.N.CF)A.pe(this.N.CF,this);},Aqp:function(G){if(!!this.N.Ce
)A.pe(this.N.Ce,this);},AA$:function(G){if(!!this.N.Cf)A.pe(this.N.Cf,this);},Fo:
function(G){var B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[
3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);A.pe([this,this.BCB],this);},ABJ:function(G){
var B;var G3=(C.Cn.isPrototypeOf(B=this.AW)?B:null);this.N.HB(A.jV);this.N.C5(A.
aaL(A.ach.YU));this.N.CF=[this,this.Ez];if(!!G3&&!!G3.AmU){this.N.E8(A.jV);this.
N.JJ.C1(255);this.N.Asu(G3.Arw);this.N.Cu(G3.Awg);this.N.Cf=G3.AmU;}else{this.N.
E8(A.jV);this.N.Cu(null);this.N.Cf=null;}if(!!G3&&!!G3.AgT){this.N.CU(G3.Ayp);this.
N.GZ.C1(G3.AxX);this.N.An3(G3.Anm);this.N.C6(G3.ArO);this.N.Ce=G3.AgT;}else{this.
N.CU(A.jV);this.N.C6(null);this.N.Ce=null;}},Jl:function(E){if(this.A79===E)return;
this.A79=E;this.Hm.R(E);},Ez:function(G){A._GetAutoObject(C.A7).FD();},BCB:function(
G){var B;var BBw=this.Ay.Background.Ft();var Bfa=(BBw?this.M[2]-((B=this.Ay.M)[2
]-B[0]):this.M[2]);var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var AjD=X;
X=X.Ai;if(((AjD.U&0x400)===0x400)){if(!!(A.Core.AkE.isPrototypeOf(AjD)?AjD:null)
){var Bfg=(A.Core.AkE.isPrototypeOf(AjD)?AjD:null);Bfg.DE([Bfa,Bfg.EH[1]]);}else
if(!!(A.Core.Ex.isPrototypeOf(AjD)?AjD:null)){var Bha=(A.Core.Ex.isPrototypeOf(AjD
)?AjD:null);Bha.H(A.abN(Bha.M,Bfa));}}}},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.CG._Init.call(this.Hm={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0
);C.Ay._Init.call(this.Ay={I:this},0);A.acg.Ap._Init.call(this.Ap={I:this},0);this.
__proto__=C.Ch;this.N.Y(true);this.Hm.H(Xv);this.Hm.Aq(false);this.Hm.R(A.aaR(A.
acf.Settings));this.Hm.L(A.jb.Text);this.Z.H(Fi);this.Z.J6(1);this.Ay.H(ID);this.
Ap.H(Pp);this.Ap.L(A.jb.Text);this.J(this.Hm,0);this.J(this.Z,0);this.J(this.Ay,
0);this.J(this.Ap,0);this.Hm.S(A.aaL(A.fl.Ky));this.Hm.AZ(A.aaL(A.fl.HO));this.Z.
Eq=[this,this.Fo];this.Ap.Ax(A.aaL(A.ach.ADR));this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Hm._Done();this.Z._Done();this.Ay._Done();this.Ap._Done(
);C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Hm._ReInit(
);this.Z._ReInit();this.Ay._ReInit();this.Ap._ReInit();this.Hm.R(A.aaR(A.acf.Settings
));this.Hm.S(A.aaL(A.fl.Ky));this.Hm.AZ(A.aaL(A.fl.HO));},_Mark:function(D){var B;
C.AB._Mark.call(this,D);if((B=this.Hm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsScreen"
};C.ArG={Timer:null,Text:null,Init:function(aArg){var B;A.zX([this,this.Bh8],[B=
A._GetAutoObject(A.Device.Helper),B.Vl,B.Vo],0);},Dh:function(E){C.BT.Dh.call(this
,E);this.Text.L(E);},Bh8:function(G){this.Text.R(A._GetAutoObject(A.acj.K0).Bj$(
A._GetAutoObject(A.Device.Helper).Dq()));},_Init:function(aArg){C.BT._Init.call(
this,aArg);A.Core.Timer._Init.call(this.Timer={I:this},0);A.acg.Text._Init.call(
this.Text={I:this},0);this.__proto__=C.ArG;this.Timer.W3(1);this.Timer.Aq(true);
this.Text.H(Aau);this.Text.R(A.jV);this.J(this.Text,0);this.Timer.MV=[this,this.
Bh8];this.Text.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.BT;this.Timer._Done();this.Text._Done();C.BT._Done.call(this);},_ReInit:function(
){C.BT._ReInit.call(this);this.Timer._ReInit();this.Text._ReInit();this.Text.S(A.
aaL(A.fl.Ag));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.Timer
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderTime"};C.BT={K6:0xFFFFFFFF,L7:0,Dh:function(E){if(
this.K6===E)return;this.K6=E;},W2:function(E){if(this.L7===E)return;this.L7=E;},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=C.BT;this.H(Ov
);},_className:"Application::HeaderContent"};C.N={Wg:null,Wh:null,Wi:null,Aho:null
,Ahp:null,Ahq:null,CF:null,Cf:null,Ce:null,Background:null,N4:null,Jp:null,JJ:null
,GZ:null,PY:null,IY:null,Lo:null,Uk:null,Ul:null,Aot:A.jV,Aou:A.jV,Aov:A.jV,ArP:
0,ArQ:0,ArR:0,AhI:0,ZX:false,W9:false,As5:false,Ati:false,Ath:false,Init:function(
aArg){},Aj:function(Ae){if(!!this.Wg)this.Jp.S(this.Wg);if(!!this.Wh)this.JJ.S(this.
Wh);if(!!this.Wi)this.GZ.S(this.Wi);switch(this.AhI){case 0:{this.N4.Y(false);this.
Jp.L(A.jb.Bm);this.JJ.L(A.jb.Bm);this.GZ.L(A.jb.Bm);this.PY.L(A.jb.Bm);this.IY.L(
A.jb.Bm);this.Lo.L(A.jb.Bm);}break;case 1:{if(!this.Aho)this.N4.H(A.aaT(this.Jp.
ATe(),RE));else this.N4.H(this.PY.De());this.N4.Y(true);this.Jp.L(A.jb.Text);this.
JJ.L(A.jb.Bm);this.GZ.L(A.jb.Bm);this.PY.L(A.jb.Text);this.IY.L(A.jb.Bm);this.Lo.
L(A.jb.Bm);}break;case 3:{if(!this.Ahq)this.N4.H(A.aaT(this.GZ.ATe(),RE));else this.
N4.H(this.Lo.De());this.N4.Y(true);this.Jp.L(A.jb.Bm);this.JJ.L(A.jb.Bm);this.GZ.
L(A.jb.Text);this.PY.L(A.jb.Bm);this.IY.L(A.jb.Bm);this.Lo.L(A.jb.Text);}break;case
2:{if(!this.Ahp)this.N4.H(A.aaT(this.JJ.ATe(),RE));else this.N4.H(this.IY.De());
this.N4.Y(true);this.Jp.L(A.jb.Bm);this.JJ.L(A.jb.Text);this.GZ.L(A.jb.Bm);this.
PY.L(A.jb.Bm);this.IY.L(A.jb.Text);this.Lo.L(A.jb.Bm);}break;default:{this.N4.Y(
false);A.ab5("%s",Xw);}}if(!!this.PY.Al){this.PY.Y(true);this.Jp.Y(false);}else{
this.PY.Y(false);this.Jp.Y(true);}if(this.Aou.length<=0){this.IY.Y(true);this.JJ.
Y(false);}else{this.IY.Y(false);this.JJ.Y(true);}if(!!this.Lo.Al){this.Lo.Y(true
);this.GZ.Y(false);}else{this.Lo.Y(false);this.GZ.Y(true);}},HB:function(E){if(this.
Aot===E)return;this.Aot=E;this.Jp.R(E);this.An();},E8:function(E){if(this.Aou===
E)return;this.Aou=E;this.JJ.R(E);this.An();},CU:function(E){if(this.Aov===E)return;
this.Aov=E;this.GZ.R(E);this.An();},AFV:function(E){if(this.AhI===E)return;this.
AhI=E;this.An();},AFM:function(E){if(this.Wg===E)return;this.Wg=E;this.Jp.S(E);this.
An();},Asu:function(E){if(this.Wh===E)return;this.Wh=E;this.JJ.S(E);this.An();},
An3:function(E){if(this.Wi===E)return;this.Wi=E;this.GZ.S(E);this.An();},A4N:function(
G){this.An();},C5:function(E){if(this.Aho===E)return;this.Aho=E;this.PY.Ax(E);this.
An();},Cu:function(E){if(this.Ahp===E)return;this.Ahp=E;this.IY.Ax(E);this.An();
},C6:function(E){if(this.Ahq===E)return;this.Ahq=E;this.Lo.Ax(E);this.An();},O8:
function(E){if(this.Ath===E)return;this.Ath=E;this.Uk.Y(E);if(E)this.Jp.H([].concat(
this.Uk.M[2],this.Jp.M.slice(1,4)));else this.Jp.H([].concat(0,this.Jp.M.slice(1
,4)));this.An();},O9:function(E){if(this.Ati===E)return;this.Ati=E;this.Ul.Y(E);
if(E)this.GZ.H(A.abN(this.GZ.M,this.Ul.M[0]));else this.GZ.H(A.abN(this.GZ.M,this.
M[2]));this.An();},Bn5:function(E){if(this.ArP===E)return;this.ArP=E;this.PY.Cx(
E);this.An();},AT5:function(E){if(this.ArQ===E)return;this.ArQ=E;this.IY.Cx(E);this.
An();},A$f:function(E){if(this.ArR===E)return;this.ArR=E;this.Lo.Cx(E);this.An();
},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={
I:this},0);A.acg.AL._Init.call(this.N4={I:this},0);C.CG._Init.call(this.Jp={I:this
},0);C.CG._Init.call(this.JJ={I:this},0);C.CG._Init.call(this.GZ={I:this},0);A.acg.
Ap._Init.call(this.PY={I:this},0);A.acg.Ap._Init.call(this.IY={I:this},0);A.acg.
Ap._Init.call(this.Lo={I:this},0);A.acg.Ap._Init.call(this.Uk={I:this},0);A.acg.
Ap._Init.call(this.Ul={I:this},0);this.__proto__=C.N;this.H(BC);this.Background.
A1(0x3F);this.Background.H(BC);this.Background.L(A.jb.Aew);this.N4.H(Xx);this.N4.
L(A.jb.CX);this.N4.Y(false);this.Jp.A1(0x14);this.Jp.H(Vf);this.Jp.A6(0x12);this.
JJ.A1(0x14);this.JJ.H(Xy);this.JJ.A6(0x12);this.GZ.H(Aav);this.PY.H(Xz);this.IY.
H(XA);this.Lo.H(Ts);this.Lo.Y(false);this.Uk.H(Tt);this.Uk.Y(false);this.Ul.H(RF
);this.Ul.Y(false);this.J(this.Background,0);this.J(this.N4,0);this.J(this.Jp,0);
this.J(this.JJ,0);this.J(this.GZ,0);this.J(this.PY,0);this.J(this.IY,0);this.J(this.
Lo,0);this.J(this.Uk,0);this.J(this.Ul,0);this.Jp.S(A.aaL(A.fl.Ak));this.Jp.AZ(A.
aaL(A.fl.Bi));this.Jp.Rm([this,this.A4N]);this.JJ.S(A.aaL(A.fl.Ak));this.JJ.AZ(A.
aaL(A.fl.Bi));this.JJ.Rm([this,this.A4N]);this.GZ.S(A.aaL(A.fl.Ak));this.GZ.AZ(A.
aaL(A.fl.Bi));this.GZ.Rm([this,this.A4N]);this.Wg=A.aaL(A.fl.Ak);this.Wh=A.aaL(A.
fl.Ak);this.Wi=A.aaL(A.fl.Ak);this.PY.Ax(null);this.IY.Ax(null);this.Lo.Ax(null);
this.Uk.Ax(A.aaL(A.ach.ANr));this.Ul.Ax(A.aaL(A.ach.AjR));this.Init(aArg);},_Done:
function(){this.__proto__=A.Core.P;this.Background._Done();this.N4._Done();this.
Jp._Done();this.JJ._Done();this.GZ._Done();this.PY._Done();this.IY._Done();this.
Lo._Done();this.Uk._Done();this.Ul._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Background._ReInit();this.N4._ReInit();this.Jp.
_ReInit();this.JJ._ReInit();this.GZ._ReInit();this.PY._ReInit();this.IY._ReInit(
);this.Lo._ReInit();this.Uk._ReInit();this.Ul._ReInit();this.Jp.S(A.aaL(A.fl.Ak)
);this.Jp.AZ(A.aaL(A.fl.Bi));this.JJ.S(A.aaL(A.fl.Ak));this.JJ.AZ(A.aaL(A.fl.Bi)
);this.GZ.S(A.aaL(A.fl.Ak));this.GZ.AZ(A.aaL(A.fl.Bi));this.AFM(A.aaL(A.fl.Ak));
this.Asu(A.aaL(A.fl.Ak));this.An3(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Wg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Wh)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wi)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Aho)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahp)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ahq)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.CF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cf)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ce)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N4)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Jp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JJ).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.GZ)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.PY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IY)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Lo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Uk)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ul)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Footer"
};C.ADV={Init:function(aArg){var B;A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.
Helper),B.Ash,B.Ak2],0);A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.Helper)
,B.A_c,B.AGh],0);A.pe([this,this.NL],this);},DY:function(G){if(!!A._GetAutoObject(
A.Device.Helper).Ah2)this.Acs(A._GetAutoObject(A.Device.Helper).Ah2.APA());else this.
Acs(-1);if(!!A._GetAutoObject(A.Device.Helper).W$)this.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).Aoz(A._GetAutoObject(A.Device.Helper).W$.Id));else this.OnSetAnimalId(-
1);},_Init:function(aArg){C.Ans._Init.call(this,aArg);this.__proto__=C.ADV;this.
Init(aArg);},_className:"Application::HeaderScannedIds"};C.AHt={EB:null,Em:null,
Ga:null,Yj:null,T1:null,IR:null,IS:null,Init:function(aArg){},W8:function(G){var
B;C.DS.W8.call(this,G);var ALu=this.AzV(A._GetAutoObject(A.Device.Helper).U1.Get(
A._GetAutoObject(A.Device.Helper).W.AnimalType));var AMi=this.AzV(A._GetAutoObject(
A.Device.Helper).U2.Get(A._GetAutoObject(A.Device.Helper).W.AnimalType));var BBl=
this.AzV(A._GetAutoObject(A.Device.Device).Ac6);this.EB.H(A.abP(this.EB.M,0));this.
EB.H([].concat(this.EB.M.slice(0,3),((B=this.M)[3]-B[1])-ALu));this.IS.H(A.abO(this.
IS.M,this.EB.M[3]-((((B=this.IS.M)[3]-B[1])/2)|0)));this.Em.H(A.abP(this.Em.M,this.
EB.M[3]));this.Em.H([].concat(this.Em.M.slice(0,3),((B=this.M)[3]-B[1])-AMi));this.
IR.H(A.abO(this.IR.M,(this.Em.M[3]-((((B=this.IR.M)[3]-B[1])/2)|0))+2));this.Ga.
H(A.abP(this.Ga.M,this.Em.M[3]));this.Ga.H([].concat(this.Ga.M.slice(0,3),((B=this.
M)[3]-B[1])-BBl));this.T1.H(A.abO(this.T1.M,this.Ga.M[3]-((((B=this.T1.M)[3]-B[1
])/2)|0)));this.Yj.H(A.abP(this.Yj.M,this.Ga.M[3]));this.Yj.H([].concat(this.Yj.
M.slice(0,3),(B=this.M)[3]-B[1]));},AKr:function(Apt){return A._GetAutoObject(A.
Device.Converter).Alp(Apt);},AK0:function(){return A._GetAutoObject(A.acj.Temperature
).Amc();},_Init:function(aArg){C.DS._Init.call(this,aArg);A.acg.AL._Init.call(this.
EB={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.acg.AL._Init.call(this.
Ga={I:this},0);A.acg.AL._Init.call(this.Yj={I:this},0);A.acg.AL._Init.call(this.
T1={I:this},0);A.acg.AL._Init.call(this.IR={I:this},0);A.acg.AL._Init.call(this.
IS={I:this},0);this.__proto__=C.AHt;this.EB.A1(0xD);this.EB.H(Aaw);this.EB.L(A.jb.
Gn);this.Em.A1(0xD);this.Em.H(Tu);this.Em.L(A.jb.If);this.Ga.A1(0xD);this.Ga.H(Aax
);this.Ga.L(A.jb.E5);this.Yj.A1(0xD);this.Yj.H(AfY);this.Yj.L(A.jb.AfR);this.T1.
A1(0xD);this.T1.H(Aay);this.T1.Aw7(A.jb.AfR);this.T1.Aw8(A.jb.AfR);this.T1.Aw_(A.
jb.E5);this.T1.Aw9(A.jb.E5);this.IR.A1(0xD);this.IR.H(XB);this.IR.Aw7(A.jb.E5);this.
IR.Aw8(A.jb.E5);this.IR.Aw_(A.jb.If);this.IR.Aw9(A.jb.If);this.IS.A1(0xD);this.IS.
H(Aaz);this.IS.Aw7(A.jb.If);this.IS.Aw8(A.jb.If);this.IS.Aw_(A.jb.Gn);this.IS.Aw9(
A.jb.Gn);this.J(this.EB,-1);this.J(this.Em,-1);this.J(this.Ga,-1);this.J(this.Yj
,-1);this.J(this.T1,-1);this.J(this.IR,-1);this.J(this.IS,-1);this.Init(aArg);},
_Done:function(){this.__proto__=C.DS;this.EB._Done();this.Em._Done();this.Ga._Done(
);this.Yj._Done();this.T1._Done();this.IR._Done();this.IS._Done();C.DS._Done.call(
this);},_ReInit:function(){C.DS._ReInit.call(this);this.EB._ReInit();this.Em._ReInit(
);this.Ga._ReInit();this.Yj._ReInit();this.T1._ReInit();this.IR._ReInit();this.IS.
_ReInit();},_Mark:function(D){var B;C.DS._Mark.call(this,D);if((B=this.EB)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ga)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yj)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.T1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IR)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.IS)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureGraph"
};C.Cn={AvZ:null,Anm:null,AQ3:null,ArO:null,Arw:null,Awg:null,AQ:null,AgT:null,AmU:
null,N:null,Bo:null,Q_:null,Ayp:A.jV,AVM:false,AHh:false,ApW:false,AxX:255,LX:false
,KU:false,QN:false,Aj:function(Ae){var B;C.Pe.Aj.call(this,Ae);var Hh=((Ae&0x10)===
0x10);var Fz=((Ae&0x20)===0x20);var IM=((Ae&0x40)===0x40);var GH=this.Bo.Bw;var FX=
A.jb.CM;var G1=A.jb.Text;if(this.Ho){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hh){this.Background.
L(A.jb.CX);this.V.L(A.jb.CM);}else if(GH){this.Background.L(A.jb.AW);this.V.L(A.
jb.Bm);}else if(IM){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(Fz){this.
Background.L(A.jb.Anw);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1
);}this.LX=Hh;this.KU=Fz;this.QN=GH;this.ApW=IM;},QM:function(G){this.An();A.pe(
this.AQ,this);},Bx_:function(s){this.QM(s);},H4:function(G){if(this.Q_.AcJ)return;
this.An();if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);
},AlM:function(s){this.H4(s);},Acp:function(E){if(A.aa0(this.AgT,E))return;this.
AgT=E;},A$K:function(E){if(this.Ayp===E)return;this.Ayp=E;},ZN:function(E){if(this.
AvZ===E)return;this.AvZ=E;},ZO:function(E){if(this.Anm===E)return;this.Anm=E;},A$q:
function(E){if(this.AxX===E)return;this.AxX=E;},FU:function(E){if(A.aaZ(this.N,E
))return;this.N=E;},T:function(E){if(this.DN===E)return;this.DN=E;this.AL2();},A4k:
function(G){},BH9:function(s){this.A4k(s);},AkY:function(E){if(this.ArO===E)return;
this.ArO=E;},Lz:function(E){if(A.aa0(this.AmU,E))return;this.AmU=E;},BnY:function(
E){if(this.Arw===E)return;this.Arw=E;},KF:function(E){if(this.Awg===E)return;this.
Awg=E;},ZS:function(E){if(this.AHh===E)return;this.AHh=E;this.AL2();},AL2:function(
){var B;var Nh=this.DN;if(this.AHh)Nh=Nh+A.aaR(A.acf.Colon);if(this.AVM)Nh=Nh+AaA;
this.V.R(Nh);},AUr:function(E){if(this.AVM===E)return;this.AVM=E;this.AL2();},_Init:
function(aArg){C.Pe._Init.call(this,aArg);A.Core.Timer._Init.call(this.Bo={I:this
},0);A.Core.BI._Init.call(this.Q_={I:this},0);this.__proto__=C.Cn;this.Bo.Qe(0);
this.Bo.W3(50);this.Bo.Aq(false);this.Q_.Filter=1;this.Bo.MV=[this,this.Bx_];this.
Q_.BJ=[this,this.AlM];this.AvZ=A.aaL(A.fl.Ak);this.Anm=A.aaL(A.fl.Ak);this.AQ3=A.
aaL(A.ach.E6);this.Arw=A.aaL(A.fl.Ak);},_Done:function(){this.__proto__=C.Pe;this.
Bo._Done();this.Q_._Done();C.Pe._Done.call(this);},_ReInit:function(){C.Pe._ReInit.
call(this);this.Bo._ReInit();this.Q_._ReInit();this.ZN(A.aaL(A.fl.Ak));this.ZO(A.
aaL(A.fl.Ak));this.BnY(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Pe._Mark.call(
this,D);if((B=this.AvZ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Anm)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AQ3)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.ArO)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Arw)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.Awg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AgT)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.AmU)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.N)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Q_)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItem"
};C.Dv={Q:null,AnG:null,AnI:null,HA:null,Ia:null,AM:0,Gt:0,Gg:100,FM:0,Init:function(
aArg){},H4:function(G){this.FM=1;C.Ej.H4.call(this,G);},Bl:function(aSize){C.Ej.
Bl.call(this,aSize);this.HA.H([0,aSize[1]-40,40,aSize[1]]);this.Ia.H([].concat(A.
abe(aSize,Vg),aSize));},Aj:function(Ae){var B;C.Ej.Aj.call(this,Ae);var Fz=((Ae&
0x20)===0x20);var GH=this.Bo.Bw;this.HA.L(this.V.AR);this.Ia.L(this.V.AR);this.HA.
Y((Fz||GH)&&(this.AM>this.Gt));this.Ia.Y((Fz||GH)&&(this.AM<this.Gg));if(this.FM===
6)this.HA.L(A.jb.E5);if(this.FM===7)this.Ia.L(A.jb.E5);},Bgk:function(G){this.FM=
6;this.An();if(this.Bo.Bw){A.pe([this,this.Azl],this);this.Bo.Aq(false);}this.Bo.
Aq(true);},QM:function(G){if(this.FM===6)A.pe([this,this.Azl],this);if(this.FM===
7)A.pe([this,this.Azm],this);if(this.FM===1)A.pe(this.AQ,this);this.FM=0;this.An(
);},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},Adh:function(
s){this.C7(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,
this.Adh],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Adh],E,0);if(!!E)A.pe([this,
this.Adh],this);},Bgl:function(G){this.FM=7;this.An();if(this.Bo.Bw){A.pe([this,
this.Azm],this);this.Bo.Aq(false);}this.Bo.Aq(true);},Km:function(G){this.FM=0;}
,Azm:function(s){this.Km(s);},Kh:function(G){this.FM=0;},Azl:function(s){this.Kh(
s);},By:function(E){if(E<this.Gt)E=this.Gt;if(E>this.Gg)E=this.Gg;if(this.AM===E
)return;this.AM=E;this.An();},Bcg:function(Ar){this.By(Ar);},Gh:function(E){if(this.
Gt===E)return;this.Gt=E;this.An();},EZ:function(E){if(this.Gg===E)return;this.Gg=
E;this.An();},UF:function(){return this.AM;},_Init:function(aArg){C.Ej._Init.call(
this,aArg);A.Core.BI._Init.call(this.AnG={I:this},0);A.Core.BI._Init.call(this.AnI={
I:this},0);A.acg.Ap._Init.call(this.HA={I:this},0);A.acg.Ap._Init.call(this.Ia={
I:this},0);this.__proto__=C.Dv;this.H(KN);this.AnG.Filter=6;this.AnI.Filter=7;this.
Background.H(KN);this.V.H(Ada);this.V.R(LM);this.HA.H(Aif);this.Ia.H(AoJ);this.Ia.
Cx(1);this.J(this.HA,0);this.J(this.Ia,0);this.AnG.BJ=[this,this.Bgk];this.AnG.D3=[
this,this.Bgk];this.AnI.BJ=[this,this.Bgl];this.AnI.D3=[this,this.Bgl];this.V.S(
A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(null);this.HA.Ax(A.aaL(A.ach.
AjS));this.Ia.Ax(A.aaL(A.ach.AjS));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ej;this.AnG._Done();this.AnI._Done();this.HA._Done();this.Ia._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.AnG._ReInit();this.
AnI._ReInit();this.HA._ReInit();this.Ia._ReInit();this.V.S(A.aaL(A.fl.Ag));this.
V.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AnG)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.AnI)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HA)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Ia)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemBase"
};C.AC={Q:0,Dx:function(){return-1;},C9:function(aIndex){return-1;},Ge:function(
aIndex){return A.jV;},D0:function(A8){return-1;},H$:function(){return-1;},Au:function(
E){this.Q=E;},Cd:function(Ar){this.Au(Ar);},ADy:function(aIndex){return null;},ADA:
function(aIndex){return 0;},Cb:function(){return this.Q;},_Init:function(aArg){this.
__proto__=C.AC;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Application::Selection"};C.IB={Ayg:null
,BX:null,AHH:A.jV,AWq:A.jV,Akq:1,Init:function(aArg){},Aj:function(Ae){var B;var
F;C.Dv.Aj.call(this,Ae);if(!this.Ayg){this.BX.L(this.V.AR);if(!!this.Q){if((F=this.
Q,F[1].call(F[0]))===1)this.BX.R(((F=this.Q,F[1].call(F[0])).toFixed()+CK)+this.
AWq);else this.BX.R(((F=this.Q,F[1].call(F[0])).toFixed()+CK)+this.AHH);}}else(B=
this.Ayg)?B[1].call(B[0],this):null;},Km:function(G){var F;var BR=this.AM;C.Dv.Km.
call(this,G);this.By(this.AM+this.Akq);if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[
2].call(F[0],this.AM));A.abo(this.Q,0);}},Kh:function(G){var F;var BR=this.AM;C.
Dv.Kh.call(this,G);this.By(this.AM-this.Akq);if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},I2:function(E){if(this.AHH===E)return;
this.AHH=E;this.An();},Jm:function(E){if(this.AWq===E)return;this.AWq=E;this.An(
);},AT6:function(E){if(this.Akq===E)return;this.Akq=E;},A$H:function(E){if(A.aa0(
this.Ayg,E))return;this.Ayg=E;},_Init:function(aArg){C.Dv._Init.call(this,aArg);
C.CG._Init.call(this.BX={I:this},0);this.__proto__=C.IB;this.H(KN);this.BX.H(NJ);
this.J(this.BX,-1);this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));this.Init(
aArg);},_Done:function(){this.__proto__=C.Dv;this.BX._Done();C.Dv._Done.call(this
);},_ReInit:function(){C.Dv._ReInit.call(this);this.BX._ReInit();this.BX.S(A.aaL(
A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Dv._Mark.call(this
,D);if((B=this.Ayg)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemValue"};C.BW={AC:
null,DC:null,HS:null,CT:function(){this.Aj(this.U);},Init:function(aArg){},Bl:function(
aSize){var B;C.Dv.Bl.call(this,aSize);this.DC.H([this.HA.M[2]-10,this.HA.M[1],this.
Ia.M[0]+10,this.HA.M[3]]);this.DC.AFW((B=this.DC.M)[2]-B[0]);this.DC.HN(this.DC.
Gw,true,null,null);},Aj:function(Ae){var B;C.Dv.Aj.call(this,Ae);var Fz=((Ae&0x20
)===0x20);var GH=this.Bo.Bw;this.DC.Ab5(0,this.DC.A0-1);this.HA.Y(Fz||GH);this.Ia.
Y(Fz||GH);},C7:function(G){var F;if(!!this.Q&&!!this.AC)this.By(this.AC.D0((F=this.
Q,F[1].call(F[0]))));},Km:function(G){var F;var BR=this.AM;C.Dv.Km.call(this,G);
this.By(this.AM+1);if(this.AM!==BR){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[
0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},Kh:function(G){var F;var BR=this.AM;
C.Dv.Kh.call(this,G);this.By(this.AM-1);if(this.AM!==BR){if(!!this.Q&&!!this.AC)(
F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(E){
var QS=0;if(E<this.Gt){E=this.Gg;QS=-this.DC.Wz*this.DC.A0;}if(E>this.Gg){E=this.
Gt;QS=this.DC.Wz;}C.Dv.By.call(this,E);if(!!QS)this.DC.Gi(QS);this.DC.GX(this.AM
);if(this.DC.Bk6())this.DC.BqA(false,false);this.DC.HN(this.DC.Gw,true,this.HS,null
);},Hp:function(G){var B;var Gk=this.DC.G9;var CB=(C.CG.isPrototypeOf(B=this.DC.
Ck)?B:null);if(!CB)return;CB.S(this.V.B_);CB.AxG(19);CB.AZ(this.V.Anl);CB.BoQ(19
);CB.Co(this.V.Arv);CB.BoR(19);CB.L(this.V.AR);if(!!this.AC)CB.R(this.AC.Ge(Gk));
else CB.R(XC);CB.H(A.abK(CB.M,[this.DC.Wz,(B=this.DC.M)[3]-B[1]]));},BxL:function(
s){this.Hp(s);},CI:function(E){if(this.AC===E)return;this.AC=E;if(!!this.AC){this.
Gh(0);this.EZ(this.AC.Dx()-1);this.DC.JH(this.AC.Dx());this.DC.Ab5(0,this.DC.A0-
1);}},_Init:function(aArg){C.Dv._Init.call(this,aArg);A.Core.DC._Init.call(this.
DC={I:this},0);A.acl.Gp._Init.call(this.HS={I:this},0);this.__proto__=C.BW;this.
H(KN);this.DC.Oi(C.CG);this.HS.W5(23);this.HS.HT(1);this.HS.Fu(200);this.J(this.
DC,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.DC.Hp=[this,this.BxL
];this.Init(aArg);},_Done:function(){this.__proto__=C.Dv;this.DC._Done();this.HS.
_Done();C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.
DC._ReInit();this.HS._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak)
);this.CT();},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.AC)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.DC)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HS)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroup"
};C.Tb={FQ:null,O0:null,Dn:null,Av:null,JF:null,HR:null,PR:null,We:null,Rh:null,
YH:null,Qq:null,GB:null,GA:null,Gb:0,A_:0,As3:false,Bk2:false,Init:function(aArg
){},Aj:function(Ae){C.Dv.Aj.call(this,Ae);this.HA.Y(false);this.Ia.Y(false);var Aux=
A.jV;if(!!this.Dn){this.PR.R(this.Av.Format(AoK));this.Rh.R(this.Av.Format(AfZ));
this.Qq.R(this.Av.Format(Adb));}if(this.A_===1){this.HR.Y(true);this.HR.H(this.PR.
M);this.HR.L(this.V.AR);this.PR.L(this.Background.AR);this.Rh.L(this.V.AR);this.
Qq.L(this.V.AR);Aux=A.aaR(A.acf.A66);}else if(this.A_===2){this.HR.Y(true);this.
HR.H(this.Rh.M);this.HR.L(this.V.AR);this.PR.L(this.V.AR);this.Rh.L(this.Background.
AR);this.Qq.L(this.V.AR);Aux=A.aaR(A.acf.Hn);}else if(this.A_===3){this.HR.Y(true
);this.HR.H(this.Qq.M);this.HR.L(this.V.AR);this.PR.L(this.V.AR);this.Rh.L(this.
V.AR);this.Qq.L(this.Background.AR);Aux=A.aaR(A.acf.Year);}else{this.HR.Y(false);
this.PR.L(this.V.AR);this.YH.L(this.V.AR);this.Rh.L(this.V.AR);this.We.L(this.V.
AR);this.Qq.L(this.V.AR);}if(Aux.length>0){if(this.AHh)this.V.R((((this.DN+AaB)+
Aux)+String.fromCharCode(0x29))+A.aaR(A.acf.Colon));else this.V.R(((this.DN+AaB)+
Aux)+String.fromCharCode(0x29));}else this.AL2();},QM:function(G){if(this.FM===1
)A.pe([this,this.Vx],this);else if(this.FM===4)A.pe([this,this.Ai4],this);else if(
this.FM===5)A.pe([this,this.AiQ],this);C.Dv.QM.call(this,G);},Km:function(G){switch(
this.A_){case 0:C.Dv.Km.call(this,G);break;case 3:break;default:this.AdT(this);}
},Kh:function(G){switch(this.A_){case 0:C.Dv.Kh.call(this,G);break;default:this.
AiP(this);}},AdV:function(G){var F;if(!!this.Dn)this.UK((F=this.Dn,F[1].call(F[0
])));},Acv:function(E){if(A.aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdV
],this.Dn,0);this.Dn=E;if(!!E)A.zX([this,this.AdV],E,0);if(!!E)A.pe([this,this.AdV
],this);},UK:function(E){if(this.Gb===E)return;this.Gb=E;this.Av.Initialize(this.
Gb);this.An();},AdT:function(G){this.FM=1;this.An();if(this.Bo.Bw){A.pe([this,this.
Vx],this);this.Bo.Aq(false);}this.Bo.Aq(true);},BcP:function(s){this.AdT(s);},Vx:
function(G){this.EA(this.A_+1);},Amx:function(G){this.FM=4;this.An();if(this.Bo.
Bw){A.pe([this,this.Ai4],this);this.Bo.Aq(false);}this.Bo.Aq(true);},Amw:function(
G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.AiQ],this);this.Bo.Aq(false
);}this.Bo.Aq(true);},Ai4:function(G){var B;var F;var BR=this.Gb;switch(this.A_){
case 1:{if(this.As3){var ABS=A._NewObject(A.Core.Aow,0);ABS.Kv=1;if(this.Av.J(ABS
).J5()>A._GetAutoObject(A.Device.Helper).Dq())return;}if(this.Av.GO<this.Av.ZH()
)this.Av.LB(this.Av.GO+1);}break;case 2:{if(this.As3){var ABS=A._NewObject(A.Core.
Aow,0);ABS.Kv=this.Av.ZH();if(this.Av.J(ABS).J5()>A._GetAutoObject(A.Device.Helper
).Dq())return;}this.Av.UO(this.Av.Hn+1);if(this.Av.ZH()<this.Av.GO)this.Av.LB(this.
Av.ZH());}break;case 3:{if(this.As3){var A2F=A._NewObject(A.Core.Bp,0);A2F.Initialize(
this.Av.J5());A2F.Year+=1;if(A2F.J5()>A._GetAutoObject(A.Device.Helper).Dq())return;
}if(this.Av.Year>=2100)return;this.Av.Year=this.Av.Year+1;}break;default:;}this.
UK(((B=(this.Av.J5()|0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.
Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},AiQ:function(G){var B;var F;var BR=
this.Gb;if(this.A_===1)this.Av.LB(this.Av.GO-1);if(this.A_===2){this.Av.UO(this.
Av.Hn-1);if(this.Av.ZH()<this.Av.GO)this.Av.LB(this.Av.ZH());}if(this.A_===3){if(
this.Av.Year<=2000)return;this.Av.Year=this.Av.Year-1;}this.UK(((B=(this.Av.J5()|
0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],
this.Gb));A.abo(this.Dn,0);}},DM:function(G){var F;if(!this.N)return;switch(this.
A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[
0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[
0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=
null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeX));(F=this.N,F[1].call(F[0])).
CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vx];}break;case 2:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N
,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Anu
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiP];(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeX));(F=this.N,F[1].call(F[0])).
CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vx];}break;case 3:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N
,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Anu
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiP];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CU(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Ald((F=this.N,F[1].call(F[
0])));}},AGf:function(E){if(this.As3===E)return;this.As3=E;},F0:function(G){this.
EA(1);},Hg:function(G){this.EA(0);},EA:function(ES){var F;var AAY=this.A_;if(!this.
A_){this.FQ.AjZ((F=this.N,F[1].call(F[0])));if((ES===1)&&!this.Gb){var BR=this.Gb;
this.UK(A._GetAutoObject(A.Device.Helper).Dq());if(this.Gb!==BR){if(!!this.Dn)(F=
this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}}}this.A_=ES;this.Bk2=true;if((
this.A_<0)||(this.A_>3))this.A_=0;this.DM(this);this.GB.Bw=!!this.A_;this.GA.Bw=
!!this.A_;if((!!AAY&&!this.A_)&&!!this.O0)A.pe(this.O0,this);this.An();},AiP:function(
G){if(this.A_>1)this.EA(this.A_-1);},_Init:function(aArg){C.Dv._Init.call(this,aArg
);A.Core.Bp._Init.call(this.Av={I:this},0);A.Core.BI._Init.call(this.JF={I:this}
,0);A.acg.AL._Init.call(this.HR={I:this},0);A.acg.Text._Init.call(this.PR={I:this
},0);A.acg.Text._Init.call(this.We={I:this},0);A.acg.Text._Init.call(this.Rh={I:
this},0);A.acg.Text._Init.call(this.YH={I:this},0);A.acg.Text._Init.call(this.Qq={
I:this},0);A.Core.BI._Init.call(this.GB={I:this},0);A.Core.BI._Init.call(this.GA={
I:this},0);this.__proto__=C.Tb;this.H(Vh);this.V.R(Alz);this.HA.Y(false);this.Ia.
Y(false);this.JF.Filter=1;this.HR.H(AoL);this.HR.L(0x55FFFFFF);this.PR.H(AoM);this.
PR.Jk(true);this.PR.A6(0x14);this.We.H(AoN);this.We.Jk(true);this.We.A6(0x14);this.
We.R(Af0);this.Rh.H(AlA);this.Rh.Jk(true);this.YH.H(AoO);this.YH.Jk(true);this.YH.
R(Af0);this.Qq.H(AoP);this.Qq.Jk(true);this.Qq.A6(0x11);this.GB.Filter=4;this.GB.
Bw=false;this.GA.Filter=5;this.GA.Bw=false;this.J(this.HR,0);this.J(this.PR,0);this.
J(this.We,0);this.J(this.Rh,0);this.J(this.YH,0);this.J(this.Qq,0);this.JF.BJ=[this
,this.BcP];this.PR.S(A.aaL(A.fl.EN));this.We.S(A.aaL(A.fl.EN));this.Rh.S(A.aaL(A.
fl.EN));this.YH.S(A.aaL(A.fl.EN));this.Qq.S(A.aaL(A.fl.EN));this.GB.BJ=[this,this.
Amx];this.GB.D3=[this,this.Ai4];this.GA.BJ=[this,this.Amw];this.GA.D3=[this,this.
AiQ];this.FQ=A._NewObject(C.AeQ,0);this.Init(aArg);},_Done:function(){this.__proto__=
C.Dv;this.Av._Done();this.JF._Done();this.HR._Done();this.PR._Done();this.We._Done(
);this.Rh._Done();this.YH._Done();this.Qq._Done();this.GB._Done();this.GA._Done(
);C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.Av._ReInit(
);this.JF._ReInit();this.HR._ReInit();this.PR._ReInit();this.We._ReInit();this.Rh.
_ReInit();this.YH._ReInit();this.Qq._ReInit();this.GB._ReInit();this.GA._ReInit(
);this.PR.S(A.aaL(A.fl.EN));this.We.S(A.aaL(A.fl.EN));this.Rh.S(A.aaL(A.fl.EN));
this.YH.S(A.aaL(A.fl.EN));this.Qq.S(A.aaL(A.fl.EN));},_Mark:function(D){var B;C.
Dv._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
O0)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Dn)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Av)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JF
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HR)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.PR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.We)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Rh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YH)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Qq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GB)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemDate"};C.O3={LanguageToString:null,Init:function(aArg){
var B;A.zX([this,this.Bfd],[B=A._GetAutoObject(A.Device.Device),B.A9X,B.Bco],0);
A.pe([this,this.Bfd],this);},Dx:function(){return 27;},Ge:function(aIndex){return this.
LanguageToString.BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(
A.Device.Device).An6(E);},Bfd:function(G){this.Q=A._GetAutoObject(A.Device.Device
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
"Application::Languages"};C.Rw={TemperatureUnitToString:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.TemperatureUnitToString.
BU(aIndex);},D0:function(A8){return A8;},H$:function(){return 1;},Au:function(E){
C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).AxK(E);},Init:function(aArg
){var B;A.zX([this,this.BhL],[B=A._GetAutoObject(A.Device.Device),B.Asi,B.AtX],0
);A.pe([this,this.BhL],this);},BhL:function(G){this.Q=A._GetAutoObject(A.Device.
Device).TemperatureUnit;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.
AC._Init.call(this,aArg);A.Device.TemperatureUnitToString._Init.call(this.TemperatureUnitToString={
I:this},0);this.__proto__=C.Rw;this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.TemperatureUnitToString._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.TemperatureUnitToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.TemperatureUnitToString)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::TemperatureUnits"};C.AV6={AjX:null,
Ac1:null,KL:null,AP:null,A$:null,Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.
Background.H(A.abN(this.Background.M,((aSize[0]*60)/100)|0));this.V.H(A.abN(this.
V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);
this.KL.H([this.V.M[2],0,this.Background.M[2],aSize[1]]);this.A$.H([this.Background.
M[2]-1,0,this.Background.M[2]+1,aSize[1]]);this.AjX.H([this.Background.M[2],0,aSize[
0],aSize[1]]);this.Ac1.H(this.AjX.M);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.
KL.L(this.V.AR);},Init:function(aArg){},Ci:function(Ad){if(!this.AY)return;this.
Hv=Ad;if(!!this.AY){var Al5=this.AY.Hy(Ad,6);var Aqz=this.AY.CH(Ad,7);var AuN=this.
AY.Jf(Ad,9);this.T(A._GetAutoObject(A.acj.K0).ADu(Al5));this.KL.R(A._GetAutoObject(
A.acj.K0).A7K(Al5));this.Ac1.R(A._GetAutoObject(A.Device.Converter).Alp(Aqz));this.
Ac1.L(A._GetAutoObject(A.acj.Assessment).XU(AuN));this.AjX.L(A._GetAutoObject(A.
acj.Assessment).QJ(AuN));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,
aArg);A.acg.AL._Init.call(this.AjX={I:this},0);A.acg.Text._Init.call(this.Ac1={I:
this},0);A.acg.Text._Init.call(this.KL={I:this},0);A.acg.AL._Init.call(this.AP={
I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=C.AV6;this.V.H(
Mh);this.Ac1.L(A.jb.Text);this.KL.R(Pq);this.KL.L(A.jb.Text);this.AP.L(A.jb.Bd);
this.A$.H(AoQ);this.A$.L(A.jb.Bd);this.J(this.AjX,0);this.J(this.Ac1,0);this.J(this.
KL,0);this.J(this.AP,0);this.J(this.A$,0);this.Ac1.S(A.aaL(A.fl.Ag));this.KL.S(A.
aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AjX._Done(
);this.Ac1._Done();this.KL._Done();this.AP._Done();this.A$._Done();C.Ba._Done.call(
this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AjX._ReInit();this.Ac1._ReInit(
);this.KL._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ac1.S(A.aaL(A.fl.Ag
));this.KL.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((
B=this.AjX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac1)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.KL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureListItem"
};C.Gj={AY:null,AQ:null,Cs:null,AD:null,AfJ:null,N7:null,K1:A.jV,Lt:null,AWs:true
,Hp:function(G){var B;var Gk=this.AD.G9;var Aa=(C.Ba.isPrototypeOf(B=this.AD.Ck)?
B:null);if(!Aa)return;Aa.ZL(this.AY);Aa.Ci(Gk);Aa.AQ=this.AQ;Aa.H(A.abK(Aa.M,[(B=
this.AD.M)[2]-B[0],this.AD.GT]));},Oi:function(E){if(E===this.Lt)return;this.Lt=
E;this.AD.Oi(E);},ZL:function(E){if(this.AY===E)return;if(!!this.AY)A.z9([this,this.
Ci],this.AY,0);this.AY=E;if(!!E)A.zV([this,this.Ci],E,0);A.pe([this,this.Ci],this
);},Ci:function(G){if(this.AWs===false)return;if(!!this.AY){this.AD.JH(this.AY.B8(
));this.AD.Ab5(0,this.AD.A0-1);}else this.AD.JH(0);if((this.AD.A0>0)&&(this.FS()<
0))this.GX(0);if(this.FS()>=this.AD.A0){this.GX(0);this.AD.Gi(0);}if(this.AD.A0<=
0){this.N7.Y(true);this.GX(-1);}else{this.N7.Y(false);this.ACg(null,null);}},Fo:
function(G){var B;this.AfJ.MR(this.AD.GT*this.AD.A0);this.AfJ.MU((B=this.AD.M)[3
]-B[1]);this.AfJ.MT(-this.AD.Bs);},DG:function(G){if(this.AD.A0>0){switch(this.Cs.
CS){case 4:if(this.FS()>0)this.GX(this.FS()-1);break;case 5:if(this.FS()<(this.AD.
A0-1))this.GX(this.FS()+1);break;default:this.Cs.MJ=true;}this.AD.HN(this.FS(),true
,null,null);}else if((this.Cs.CS!==4)&&(this.Cs.CS!==5))this.Cs.MJ=true;},ZP:function(
E){if(A.aa0(this.AQ,E))return;this.AQ=E;this.AD.Ab5(0,this.AD.A0);},GX:function(
E){this.AD.GX(E);this.AD.HN(E,true,null,null);},FS:function(){return this.AD.Gw;
},Dm:function(E){if(this.K1===E)return;this.K1=E;this.N7.R(E);},ACg:function(Adk
,E$){this.AD.ACg(Adk,E$);},AUH:function(E){if(this.AWs===E)return;this.AWs=E;if(
E)A.pe([this,this.Ci],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.Core.BI._Init.call(this.Cs={I:this},0);A.Core.CO._Init.call(this.AD={I:this}
,0);C.Ay._Init.call(this.AfJ={I:this},0);A.acg.Text._Init.call(this.N7={I:this},
0);this.__proto__=C.Gj;this.H(RG);this.Lt=C.Ba;this.Cs.Filter=147;this.AD.A1(0x3F
);this.AD.H(RG);this.AD.Afr(40);this.AfJ.A1(0x3A);this.AfJ.H(AlB);this.N7.A1(0x3F
);this.N7.H(AoR);this.N7.Hq(10);this.N7.LC(true);this.N7.A6(0xA);this.N7.L(A.jb.
Text);this.J(this.AD,0);this.J(this.AfJ,0);this.J(this.N7,0);this.Cs.BJ=[this,this.
DG];this.Cs.D3=[this,this.DG];this.AD.Eq=[this,this.Fo];this.AD.Hp=[this,this.Hp
];this.N7.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=A.Core.P;this.Cs._Done(
);this.AD._Done();this.AfJ._Done();this.N7._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Cs._ReInit();this.AD._ReInit();this.
AfJ._ReInit();this.N7._ReInit();this.N7.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.AY)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cs)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfJ
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N7)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::VertScrollList"};C.Ba={AY:null,Hv:-1,CT:function(){this.Ci(this.Hv
);},Aj:function(Ae){var B;C.Cn.Aj.call(this,Ae);if(!((Ae&0x20)===0x20)){if((this.
Hv%2)===1)this.Background.L(A.jb.CM);else this.Background.L(A.jb.CX);}},ZL:function(
E){if(this.AY===E)return;this.AY=E;},Ci:function(Ad){A.ab5("%s",AoS);},_Init:function(
aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.Ba;},_ReInit:function(){C.Cn._ReInit.
call(this);this.CT();},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.
AY)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::ListItem"};C.GM={
Bg:null,FG:null,DR:null,Fr:null,Wl:null,Kt:null,K1:A.jV,AU6:0,AU7:0,ASn:Af1,AfK:
false,CT:function(){if(A._GetAutoObject(A.Device.Device).OverlayMenu===6){A._GetAutoObject(
A.Device.Device).Dr(0);A.pe([this,this.Bb3],this);}},Init:function(aArg){var B;A.
zX([this,this.BfU],[B=A._GetAutoObject(A.Device.Device),B.AE$,B.AJt],0);A.zV([this
,this.Bx8],A._GetAutoObject(A.Device.Device).Am,0);A.zV([this,this.Aal],A._GetAutoObject(
A.Device.Device).Am,0);A.zX([this,this.BCG],[B=A._GetAutoObject(A.Device.Helper)
,B.Vl,B.Vo],0);A.pe([this,this.Aal],this);A.pe([this,this.A1z],this);A.pe([this,
this.Ayb],this);},W0:function(G){this.AgU();var O;for(O=this.Kt.Dx()-1;O>=0;O=O-
1)switch(this.Kt.C9(O)){case 0:this.Aeb(A.aaR(A.acf.A6d),[this,this.Bpe],0);break;
case 14:this.Aeb(A.aaR(A.acf.Biq),[this,this.Bpf],14);break;case 1:this.Aeb(A.aaR(
A.acf.Temperature),[this,this.AUK],1);break;case 2:this.Aeb(A.aaR(A.acf.Rating),[
this,this.AUJ],2);break;case 3:this.Aeb(A.aaR(A.acf.AfS),[this,this.AUL],3);break;
default:A.ab5("%s",AoT);}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).N0(A.
aaR(A.acf.Bjo));A._GetAutoObject(A.Device.Device).Dr(6);},Bb3:function(s){this.W0(
s);},DG:function(G){var D8=(A.Core.BI.isPrototypeOf(G)?G:null);var Agm=this.Kt.D0(
A._GetAutoObject(A.Device.Device).Kt);if(this.AfK)return;switch(D8.CS){case 6:{Agm=
Agm-1;if(Agm<0)Agm=this.Kt.Dx()-1;A._GetAutoObject(A.Device.Device).ZJ(this.Kt.C9(
Agm));}break;case 7:{Agm=Agm+1;if(Agm>=this.Kt.Dx())Agm=0;A._GetAutoObject(A.Device.
Device).ZJ(this.Kt.C9(Agm));}break;default:D8.MJ=true;}},CD:function(G){if(this.
DR.AAy()){this.DR.Adu();if(this.DR.AAy()===false)this.Bg.AUH(true);return;}else if(
this.AfK)this.ABA(this);if(!!this.Bg)this.Bg.AUH(true);},E7:function(G){if(!!this.
Bg)this.Bg.AUH(false);},Ayb:function(G){var B;if(!!this.Bg)this.HU(this.Bg);this.
Bg=A._NewObject(C.ANd,0);this.Bg.H(this.ASn);this.Bg.ZL(A._GetAutoObject(A.Device.
Device).Am);this.Bg.ZP([this,this.AaH]);if(!!this.FG)this.Bg.A_J([B=this.FG,B.A_e
,B.A$D]);this.A5m(this);this.J(this.Bg,0);if(this.AfK===false)this.Bb(this.Bg);this.
BfU(this);this.Bay(this);},A_G:function(G){A._GetAutoObject(A.Device.Device).Dr(
0);this.Du(this.A7W());this.Eo.AQ=[this,this.AaH];this.AL7(this);this.Eo.Aq(true
);this.Bb(this.Eo);this.AfK=true;},BlY:function(G){var B;A._GetAutoObject(A.Device.
Device).Dr(0);if(!this.Bg)return;var Aa=(C.ACH.isPrototypeOf(B=this.Bg.AD.BkF(this.
Bg.AD.Gw))?B:null);if(!!Aa)A._GetAutoObject(A.Device.Helper).GW(Aa.Hv);else A._GetAutoObject(
A.Device.Helper).W.E9();this.AgG();},AgD:function(G){var F;if(!this.Fr)this.A7i(
this);else switch((F=this.Fr,F[1].call(F[0]))){case 19:break;case 0:this.A7i(this
);break;case 1:this.Bjp(this);break;case 9:this.A7j(this);break;case 4:this.Bjr(
this);break;case 6:this.Bjs(this);break;case 8:this.Bju(this);break;case 2:this.
Bjv(this);break;case 3:this.Bjw(this);break;case 7:this.Bjy(this);break;case 5:this.
Bjz(this);break;case 10:this.BjB(this);break;case 11:this.Bjq(this);break;case 12:
this.Bjt(this);break;case 13:this.A7o(this);break;case 14:this.A7k(this);break;case
18:this.A7l(this);break;case 15:this.A7m(this);break;case 16:this.Bjx(this);break;
case 17:this.A7n(this);break;default:A.ab5("%s%e",AaC,(F=this.Fr,F[1].call(F[0])
));}},AaH:function(s){this.AgD(s);},Bm_:function(G){this.Du(C.KA);this.Eo.AQ=null;
this.AfK=false;this.Aal(this);this.Bhd();this.N.Uk.C1(255);this.N.Ul.C1(255);this.
Bb(this.Bg);this.Eo.Aq(false);},AnR:function(G){A._GetAutoObject(C.A7).FD();},Dm:
function(E){if(this.K1===E)return;this.K1=E;this.A5m(this);},AbT:function(){switch(
A._GetAutoObject(A.Device.Device).Kt){case 14:return C.ANO;case 2:return C.ANQ;case
1:return C.ANR;case 3:return C.ANT;case 0:case 8:case 9:case 10:case 4:case 5:case
6:return C.Ara;case 7:return C.ACG;case 12:return C.ACJ;case 11:return C.ACF;case
13:return C.ACI;default:throw new Error(Aig);}},AbU:function(){switch(A._GetAutoObject(
A.Device.Device).Kt){case 14:return C.AQh;case 2:return C.AD2;case 1:return C.AQj;
case 3:return C.AQl;case 4:return C.ADY;case 0:case 8:case 9:case 10:case 5:case
6:return C.ArH;case 7:return C.AD0;case 12:return C.AD1;case 11:return C.ADZ;case
13:return C.AD3;default:throw new Error(Aig);}},BfU:function(G){this.AUk(A._GetAutoObject(
A.Device.Device).Kt);if(!!this.Bg){this.Bg.Oi(this.AbT());this.Bqq(this);}},Bqq:
function(G){var B;if(!!this.FG)this.HU(this.FG);this.FG=(C.Df.isPrototypeOf(B=A.
_NewObject(this.AbU(),0))?B:null);this.FG.H(HD);if(!!this.Bg)this.Bg.A_J([B=this.
FG,B.A_e,B.A$D]);this.J(this.FG,0);},BlW:function(G){this.Rp(this);A._GetAutoObject(
A.Device.Device).Dr(0);},AUK:function(G){A._GetAutoObject(A.Device.Device).ZJ(1);
},AUJ:function(G){A._GetAutoObject(A.Device.Device).ZJ(2);},AUL:function(G){A._GetAutoObject(
A.Device.Device).ZJ(3);},Rp:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(
A._GetAutoObject(A.Device.Helper).L_());},A1z:function(s){this.Rp(s);},HV:function(
G){if(this.AfK){this.AL7(this);return;}this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(
A.ach.AEi));this.N.C6(A.aaL(A.ach.Options));this.N.CF=[this,this.AnR];this.N.Cf=[
this,this.A_G];this.N.Ce=[this,this.Bb3];this.N.HB(A.jV);this.N.E8(A.jV);this.N.
CU(A.jV);if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.N.IY.C1(100);this.N.
Cf=null;}else this.N.IY.C1(255);},Apd:function(s){this.HV(s);},Aeb:function(AiD,
AiE,AJ5){A._GetAutoObject(C.B4).ACf(AiD,AiE,[this,this.A9_,this.AUk],AJ5);},Aa5:
function(G){this.A5m(this);if(this.AfK)A.pe([this,this.AL7],this);},Bx8:function(
s){this.Aa5(s);},AgG:function(){A._GetAutoObject(C.A7).Cc(9);},A5m:function(G){if(
!this.Bg)return;if(!A._GetAutoObject(A.Device.Device).Am.Q1()||!A._GetAutoObject(
A.Device.Device).Am.Filter)this.Bg.Dm(A.aaR(A.acf.AE0));else if(A._GetAutoObject(
A.Device.Helper).ArX(A._GetAutoObject(A.Device.Device).Am.Filter))this.Bg.Dm(this.
K1);else if(!A._GetAutoObject(A.Device.Device).Am.Filter.DH(1,4)){if(A._GetAutoObject(
A.Device.Helper).ADD(A._GetAutoObject(A.Device.Device).Am.Filter)===1)this.Bg.Dm(
A.aaR(A.acf.AOP));else this.Bg.Dm(A.aaR(A.acf.AOO));}else this.Bg.Dm(A.aaR(A.acf.
AS1));},AFp:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],0));},Axr:function(
E){if(A.aaZ(this.Fr,E))return;if(!!this.Fr)A.z$([this,this.A1I],this.Fr,0);this.
Fr=E;if(!!E)A.zX([this,this.A1I],this.Fr,0);if(!!E)A.pe([this,this.A1I],this);},
AFv:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],1));},Axw:function(
G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],2));},AUo:function(G){var F;if(!
!this.Fr)(F=this.Fr,F[2].call(F[0],3));},AUC:function(G){var F;if(!!this.Fr)(F=this.
Fr,F[2].call(F[0],7));},AUD:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(
F[0],5));},Bjv:function(G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.
Helper).GW(this.Bg.FS());this.DR.QH(1);}},Jb:function(AiD,AiE,ApA){A._GetAutoObject(
C.B4).ACf(AiD,AiE,[this,this.A9$,this.AUl],ApA);},Bnj:function(G){var F;if(!!this.
Fr)(F=this.Fr,F[2].call(F[0],4));},Bjr:function(G){if(!this.Bg)return;if(this.Nw(
)){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.BC8();}},Bnk:function(
G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],6));},Bjs:function(G){if(!this.Bg
)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.
BC9();}},Bju:function(G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.
Helper).GW(this.Bg.FS());this.DR.QH(1024);}},Bot:function(G){var F;if(!!this.Fr)(
F=this.Fr,F[2].call(F[0],8));},AkR:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2
].call(F[0],9));},Bjw:function(G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QH(2);}},A7i:function(G){if(!this.Bg)return;
if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());if(A._GetAutoObject(
A.Device.Helper).Aks(A._GetAutoObject(A.Device.Helper).W.WhereAbouts))A._GetAutoObject(
A.Device.Device).AV(66,true,A.jV,0,null);else this.BCU();}},Bjp:function(G){if(!
this.Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());
this.DR.QH(16);}},BCU:function(){A._GetAutoObject(C.A7).Cc(94);},Bjy:function(G){
if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS(
));this.DR.QH(4);}},Bjz:function(G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QH(8);}},A7j:function(G){var B;if(!this.
Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());if(this.
AfK){A.zX([this,this.AA0],[B=this.DR,B.S0,B.EQ],0);this.ABA(this);}this.DR.Adu();
}},Avg:function(AiD,AiE,BzK){A._GetAutoObject(C.B4).Bim(AiD,AiE,BzK);},AL7:function(
G){this.N.HB(A.jV);this.N.CU(A.jV);this.N.C5(A.aaL(A.ach.AeW));this.N.CF=[this,this.
Bm_];this.N.Uk.C1(100);this.N.Ul.C1(100);var Gl=A._GetAutoObject(A.Device.Device
).Am.B8();if(Gl<=0){this.N.Cu(null);this.N.C6(null);this.N.Cf=null;this.N.Ce=null;
this.N.W9=false;this.N.ZX=false;}else if(Gl===1){this.N.Cu(null);this.N.C6(A.aaL(
A.ach.AeX));this.N.Cf=null;this.N.Ce=[this,this.AaH];this.N.W9=false;this.N.ZX=false;
}else{this.N.Cu(A.aaL(A.ach.ArN));this.N.C6(A.aaL(A.ach.ArV));this.N.Cf=[this,this.
A4G];this.N.Ce=[this,this.A4H];this.N.W9=true;this.N.ZX=true;}},A4G:function(G){
if(!this.Bg)return;if(this.Bg.FS()<(A._GetAutoObject(A.Device.Device).Am.B8()-1)
)this.Bg.GX(this.Bg.FS()+1);},A4H:function(G){if(!this.Bg)return;if(this.Bg.FS()>
0)this.Bg.GX(this.Bg.FS()-1);},Bay:function(G){if(A._GetAutoObject(A.Device.Helper
).W.Id>0){var Be=A._GetAutoObject(A.Device.Device).Am.L9(0,A._GetAutoObject(A.Device.
Helper).W.Id);if(Be>=0){this.Bg.GX(Be);A.ab5("%s",Af2);}}},Nw:function(){return this.
Bg.FS()>=0;},AkF:function(){return A._GetAutoObject(A.Device.Device).Am.B8()>5;}
,AgU:function(){this.A53();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.AVu),[this,this.
A_G]);A._GetAutoObject(C.B4).F$();},Aal:function(G){if(this.AfK)this.AL7(this);else
this.HV(this);},ABA:function(G){var aFilter=A._GetAutoObject(A.Device.Device).Am.
Filter.Fc();var Azy=aFilter.DH(1,4);if(!!Azy){aFilter.MZ(Azy);A._GetAutoObject(A.
Device.Device).Am.Bk(aFilter);if(!!this.Bg)this.Bg.GX(0);}},BIb:function(s){this.
ABA(s);},AA0:function(G){var B;if(!this.DR.EI&&this.AfK){A.z$([this,this.AA0],[B=
this.DR,B.S0,B.EQ],0);this.ABA(this);}},Bo7:function(G){var F;if(!!this.Fr)(F=this.
Fr,F[2].call(F[0],10));},BjB:function(G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QH(256);}},A4v:function(G){var F;this.
AUl((F=this.Fr,F[1].call(F[0])));A.pe([this,this.Apd],this);},A1I:function(s){this.
A4v(s);},Bng:function(G){var F;if(!!this.Fr)(F=this.Fr,F[2].call(F[0],11));},Bjq:
function(G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(
this.Bg.FS());this.DR.QH(4096);}},Bjt:function(G){if(!this.Bg)return;if(this.Nw(
)){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.QH(16384);}},A7o:function(
G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.BCV();}},BCV:function(){A._GetAutoObject(C.A7).Acy(75);},A7k:function(
G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.DR.QH(32768);}},A7m:function(G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QH(65536);}},Bjx:function(G){if(!this.
Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.
DR.QH(131072);}},A53:function(){if(!A._GetAutoObject(A.Device.Device).Am.Filter||
A._GetAutoObject(A.Device.Helper).ArX(A._GetAutoObject(A.Device.Device).Am.Filter
))A._GetAutoObject(C.B4).Abj(A.aaR(A.acf.ACM));else A._GetAutoObject(C.B4).TU(A.
aaR(A.acf.ACM),[this,this.BlW]);A._GetAutoObject(C.B4).TU(A.aaR(A.acf.Alh),[this
,this.BlY]);A._GetAutoObject(C.B4).F$();},A7n:function(G){if(!this.Bg)return;if(
this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.FS());this.DR.QH(128);}}
,BCG:function(G){var B;if(!this.Bg)return;A.pe([B=this.Bg,B.Ci],this);},A7l:function(
G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(A.Device.Helper).GW(this.Bg.
FS());this.DR.QH(524288);}},BjA:function(G){if(!this.Bg)return;if(this.Nw()){A._GetAutoObject(
A.Device.Helper).GW(this.Bg.FS());this.DR.QH(262144);}},AUk:function(E){if(this.
AU6===E)return;this.AU6=E;A.abo([this,this.A9_,this.AUk],0);},AUl:function(E){if(
this.AU7===E)return;this.AU7=E;A.abo([this,this.A9$,this.AUl],0);},A7W:function(
){return C.YP;},Bhd:function(){var B;var Filter;var FilterCriterion;if(!!A._GetAutoObject(
A.Device.Device).Am.Filter){Filter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc(
);FilterCriterion=(A.Device.Int32FilterCriterion.isPrototypeOf(B=Filter.DH(1,4))?
B:null);if(!!FilterCriterion)Filter.MZ(FilterCriterion);A._GetAutoObject(A.Device.
Device).Am.Bk(Filter);}},Bpe:function(G){A._GetAutoObject(A.Device.Device).ZJ(0);
},Bpf:function(G){A._GetAutoObject(A.Device.Device).ZJ(14);},A$l:function(E){if(
A.aaY(this.ASn,E))return;this.ASn=E;if(!!this.Bg)this.Bg.H(E);},A9_:function(){return this.
AU6;},A9$:function(){return this.AU7;},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.AD2._Init.call(this.Wl={I:this},0);C.Kt._Init.call(this.Kt={I:this},0);
this.__proto__=C.GM;this.Background.H(Cg);this.N.Y(true);this.N.O8(true);this.N.
O9(true);this.Eo.A$a(A.jb.CX);this.Eo.A$b(A.jb.Text);this.Du(C.KA);this.Wl.H(HD);
this.K1=A.aaR(A.acf.AE0);this.J(this.Wl,0);this.DR=A._GetAutoObject(C.DR);this.Init(
aArg);},_Done:function(){this.__proto__=C.AB;this.Wl._Done();this.Kt._Done();C.AB.
_Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Wl._ReInit();
this.Kt._ReInit();this.Dm(A.aaR(A.acf.AE0));this.CT();},_Mark:function(D){var B;
C.AB._Mark.call(this,D);if((B=this.Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.FG)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DR)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Fr)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Wl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Kt)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::AnimalListScreen"};C.ACH={AP:null,A$:null,U4:null,AcZ:
null,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(
A.abN(this.V.M,((aSize[0]*40)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,
aSize[1]]);this.U4.H([this.V.M[2],0,((aSize[0]*80)/100)|0,aSize[1]]);this.A$.H([
this.U4.M[2]-1,0,this.U4.M[2]+1,aSize[1]]);this.AcZ.H([this.U4.M[2],0,aSize[0],aSize[
1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.U4.L(this.V.AR);this.AcZ.L(this.
V.AR);},Ci:function(Ad){if(!this.AY)return;this.Hv=Ad;if(!!this.AY){this.T(this.
AY.CH(Ad,1).toFixed());this.U4.R(this.AY.CH(Ad,2).toFixed());this.AcZ.R(this.AY.
CH(Ad,3).toFixed());this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);
A.acg.Text._Init.call(this.U4={I:this},0);A.acg.Text._Init.call(this.AcZ={I:this
},0);this.__proto__=C.ACH;this.AP.L(A.jb.Bd);this.A$.L(A.jb.Bd);this.U4.L(A.jb.Text
);this.AcZ.L(A.jb.Text);this.J(this.AP,0);this.J(this.A$,0);this.J(this.U4,0);this.
J(this.AcZ,0);this.U4.S(A.aaL(A.fl.Ag));this.AcZ.S(A.aaL(A.fl.Ag));this.Init(aArg
);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.A$._Done();this.U4.
_Done();this.AcZ._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.
call(this);this.AP._ReInit();this.A$._ReInit();this.U4._ReInit();this.AcZ._ReInit(
);this.U4.S(A.aaL(A.fl.Ag));this.AcZ.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.Ba._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AcZ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListItem"
};C.Aeu={OU:null,Tc:null,MG:null,Init:function(aArg){var B;A.zX([this,this.A4d],[
B=A._GetAutoObject(A.Device.Device),B.AwK,B.Azd],0);A.zX([this,this.AdU],[B=A._GetAutoObject(
A.Device.Device),B.AwH,B.Azc],0);A.pe([this,this.AdU],this);},Aj:function(Ae){C.
AB.Aj.call(this,Ae);this.Tc.R(A._GetAutoObject(A.Device.Device).Abu.toFixed()+Aih
);this.OU.Y(A._GetAutoObject(A.Device.Device).Am7);},AdU:function(G){this.An();}
,Nf:function(G){A._GetAutoObject(C.A7).FD();},A4d:function(G){if(A._GetAutoObject(
A.Device.Device).Am7===false){this.OU.Y(false);A._GetAutoObject(C.A7).FD();}else
this.OU.Y(true);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.Text._Init.
call(this.OU={I:this},0);A.acg.Text._Init.call(this.Tc={I:this},0);C.MG._Init.call(
this.MG={I:this},0);this.__proto__=C.Aeu;var B;this.Background.L(A.jb.CX);this.N.
Y(true);this.N.CU(A.aaR(A.acf.Ok));this.OU.H(Tv);this.OU.R(A.aaR(A.acf.OU));this.
OU.L(A.jb.Text);this.OU.Y(false);this.Tc.H(Aii);this.Tc.R(Aij);this.Tc.L(A.jb.Text
);this.MG.H(Aik);this.J(this.OU,0);this.J(this.Tc,0);this.J(this.MG,0);this.N.Ce=[
this,this.Nf];this.OU.S(A.aaL(A.fl.Ag));this.Tc.S(A.aaL(A.fl.Ag));this.MG.Au([B=
A._GetAutoObject(A.Device.Device),B.AwH,B.Azc]);this.MG.A$s([B=A._GetAutoObject(
A.Device.Device),B.AwK,B.Azd]);this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.OU._Done();this.Tc._Done();this.MG._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.OU._ReInit();this.Tc._ReInit();this.MG._ReInit(
);this.N.CU(A.aaR(A.acf.Ok));this.OU.R(A.aaR(A.acf.OU));this.OU.S(A.aaL(A.fl.Ag)
);this.Tc.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((
B=this.OU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Tc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.MG)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ChargeScreen"
};C.MG={Aep:null,Aeq:null,Hi:function(G){var F;if(!!this.Q){this.A3j();var Adx=(
F=this.Q,F[1].call(F[0]));if(Adx>20)this.OQ.L(A.jb.E5);else this.OQ.L(A.jb.Gn);this.
OQ.L((this.OQ.AR&0x00FFFFFF)|(this.Amb(Adx,0,20)<<24));this.T2.L((this.T2.AR&0x00FFFFFF
)|(this.Amb(Adx,21,40)<<24));this.T3.L((this.T3.AR&0x00FFFFFF)|(this.Amb(Adx,41,
60)<<24));this.Aep.L((this.Aep.AR&0x00FFFFFF)|(this.Amb(Adx,61,80)<<24));this.Aeq.
L((this.Aeq.AR&0x00FFFFFF)|(this.Amb(Adx,81,100)<<24));}},A3j:function(){var F;if(
!!this.Q){if((F=this.Q,F[1].call(F[0]))>80)this.Vs=this.Aeq;else if((F=this.Q,F[
1].call(F[0]))>60)this.Vs=this.Aep;else if((F=this.Q,F[1].call(F[0]))>40)this.Vs=
this.T3;else if((F=this.Q,F[1].call(F[0]))>20)this.Vs=this.T2;else this.Vs=this.
OQ;}else this.Vs=null;},_Init:function(aArg){C.OS._Init.call(this,aArg);A.acg.AL.
_Init.call(this.Aep={I:this},0);A.acg.AL._Init.call(this.Aeq={I:this},0);this.__proto__=
C.MG;this.H(Ail);this.N$.H(Ail);this.OQ.H(AlC);this.T2.H(Af3);this.T3.H(AoU);this.
Aep.H(AoV);this.Aep.L(A.jb.E5);this.Aeq.H(AoW);this.Aeq.L(A.jb.E5);this.J(this.Aep
,0);this.J(this.Aeq,0);this.N$.Ax(A.aaL(A.ach.ANx));},_Done:function(){this.__proto__=
C.OS;this.Aep._Done();this.Aeq._Done();C.OS._Done.call(this);},_ReInit:function(
){C.OS._ReInit.call(this);this.Aep._ReInit();this.Aeq._ReInit();},_Mark:function(
D){var B;C.OS._Mark.call(this,D);if((B=this.Aep)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aeq)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::BatteryIndicatorBig"
};C.AV1={Or:null,LE:null,Alt:null,Aai:null,Aah:null,CT:function(){this.An();},Init:
function(aArg){var B;A.zX([this,this.Aqq],[B=A._GetAutoObject(A.Device.Device),B.
ATD,B.A1s],0);A.zX([this,this.Aqq],[B=A._GetAutoObject(A.Device.Device),B.ATG,B.
A1u],0);A.zX([this,this.Aqq],[B=A._GetAutoObject(A.Device.Device),B.A_o,B.Bcy],0
);A.pe([this,this.Aqq],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.GK(this
);this.AB4(this);this.BD1(this);this.DM(this);},BCi:function(G){A._GetAutoObject(
A.Device.Device).Atl();},Aqq:function(G){this.An();},GK:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:case 1:case 2:case 3:case 5:case 6:case 7:this.
Aai.Y(false);break;case 4:{var A40;if(!A._GetAutoObject(A.Device.Device).AfO)A40=
0;else A40=((A._GetAutoObject(A.Device.Device).Ays*100)/A._GetAutoObject(A.Device.
Device).AfO)|0;this.Aai.By(A40);this.Aai.Y(true);}break;default:A.ab5("%s%e",AlD
,A._GetAutoObject(A.Device.Device).SyncState);}},BD1:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:case 1:case 2:case 3:case 4:case 5:case 6:{this.
Background.L(A.jb.CM);this.LE.L(A.jb.Text);this.Or.L(A.jb.Text);}break;case 7:{this.
Background.L(A.jb.Gn);this.LE.L(A.jb.Bm);this.Or.L(A.jb.Bm);}break;default:A.ab5(
"%s%e",AlD,A._GetAutoObject(A.Device.Device).SyncState);}},DM:function(G){switch(
A._GetAutoObject(A.Device.Device).SyncState){case 1:case 2:case 3:case 4:case 5:
case 0:case 6:{this.N.C5(null);this.N.CF=null;this.N.CU(A.jV);this.N.Ce=null;}break;
case 7:{this.N.C5(null);this.N.CF=null;this.N.CU(A.aaR(A.acf.Ok));this.N.Ce=[this
,this.BCi];}break;default:A.ab5("%s%e",AlD,A._GetAutoObject(A.Device.Device).SyncState
);}},AB4:function(G){switch(A._GetAutoObject(A.Device.Device).SyncState){case 0:
case 6:this.LE.R(A.aaR(A.acf.Bre));break;case 1:this.LE.R(A.aaR(A.acf.Brb));break;
case 2:this.LE.R(A.aaR(A.acf.Bq_));break;case 3:this.LE.R(A.aaR(A.acf.Brc));break;
case 4:this.LE.R((A.aaR(A.acf.Bra)+AoX)+A._GetAutoObject(A.Device.Helper).M1(A._GetAutoObject(
A.Device.Helper).M1(A.aaR(A.acf.BpL),NK,A._GetAutoObject(A.Device.Device).Ays.toFixed(
)),AoY,A._GetAutoObject(A.Device.Device).AfO.toFixed()));break;case 5:this.LE.R(
A.aaR(A.acf.Brd));break;case 7:this.LE.R(A.aaR(A.acf.Bq$));break;default:A.ab5("%s%e"
,AlD,A._GetAutoObject(A.Device.Device).SyncState);}},_Init:function(aArg){C.AB._Init.
call(this,aArg);C.CG._Init.call(this.Or={I:this},0);C.CG._Init.call(this.LE={I:this
},0);A.acg.Ap._Init.call(this.Alt={I:this},0);A.acs.AD5._Init.call(this.Aai={I:this
},0);A.acs.AD6._Init.call(this.Aah={I:this},0);this.__proto__=C.AV1;this.N.Y(true
);this.Or.H(AyH);this.Or.R(A.aaR(A.acf.Or));this.LE.A1(0x3F);this.LE.H(AyI);this.
LE.A6(0x12);this.Alt.H(AWW);this.Alt.L(A.jb.AW);this.Aai.H(AWX);this.Aai.Aq(false
);this.Aai.By(0);this.Aah.Bo1(0);this.Aah.A$Q(0);this.Aah.A$O(A.jb.AW);this.Aah.
A$N(0);this.Aah.AGD(AHY);this.J(this.Or,0);this.J(this.LE,0);this.J(this.Alt,0);
this.J(this.Aai,0);this.Or.S(A.aaL(A.fl.EN));this.Or.AZ(A.aaL(A.fl.Ag));this.Or.
Co(A.aaL(A.fl.Ak));this.LE.S(A.aaL(A.fl.Ag));this.LE.AZ(A.aaL(A.fl.Ak));this.LE.
Co(A.aaL(A.fl.Bi));this.Alt.Ax(A.aaL(A.ach.ARF));this.Aai.OnSetAppearance(this.Aah
);this.Aah.A$P(A.aaL(A.ach.Oc));this.Aah.A$M(A.aaL(A.ach.Oc));this.Init(aArg);},
_Done:function(){this.__proto__=C.AB;this.Or._Done();this.LE._Done();this.Alt._Done(
);this.Aai._Done();this.Aah._Done();C.AB._Done.call(this);},_ReInit:function(){C.
AB._ReInit.call(this);this.Or._ReInit();this.LE._ReInit();this.Alt._ReInit();this.
Aai._ReInit();this.Aah._ReInit();this.Or.R(A.aaR(A.acf.Or));this.Or.S(A.aaL(A.fl.
EN));this.Or.AZ(A.aaL(A.fl.Ag));this.Or.Co(A.aaL(A.fl.Ak));this.LE.S(A.aaL(A.fl.
Ag));this.LE.AZ(A.aaL(A.fl.Ak));this.LE.Co(A.aaL(A.fl.Bi));this.CT();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Or)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.LE)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Alt)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aai)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aah)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SyncScreen"};C.ArF={_Init:function(aArg){
C.ADV._Init.call(this,aArg);this.__proto__=C.ArF;this.A$d(false);},_className:"Application::HeaderScannedAnimalId"
};C.Gender={Animal:null,GenderToString:null,BL:A.abi(3,0,{0:2,2:1}),Dx:function(
){return 3;},C9:function(aIndex){if(aIndex>=3)return-1;return this.BL.Get(aIndex
);},Ge:function(aIndex){return this.GenderToString.BU(this.C9(aIndex));},D0:function(
A8){var O=0;while(O<3){if(this.BL.Get(O)===A8)return O;O=O+1;}return-1;},H$:function(
){var O=0;var max=-1;while(O<3){if(this.BL.Get(O)>max)max=this.BL.Get(O);O=O+1;}
return max;},Au:function(E){C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.J7(
E);},Me:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.z$([this,
this.Agq],[B=this.Animal,B.WZ,B.J7],0);this.Animal=E;if(!!this.Animal)A.zX([this
,this.Agq],[B=this.Animal,B.WZ,B.J7],0);A.pe([this,this.Agq],this);},Agq:function(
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
BL.Get(O)===A8)return O;O=O+1;}return-1;},H$:function(){var O=0;var max=-1;while(
O<4){if(this.BL.Get(O)>max)max=this.BL.Get(O);O=O+1;}return max;},Au:function(E){
C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.AkS(E);},A2x:function(G){if(!!
this.Animal)this.Q=this.Animal.BirthType;else this.Q=0;A.abo([this,this.Cb,this.
Cd],0);},Me:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.z$([this
,this.A2x],[B=this.Animal,B.ATg,B.AkS],0);this.Animal=E;if(!!this.Animal)A.zX([this
,this.A2x],[B=this.Animal,B.ATg,B.AkS],0);A.pe([this,this.A2x],this);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.BirthTypeToString._Init.call(this.BirthTypeToString={
I:this},0);(this.BL=[]).__proto__=C.BirthType.BL;this.__proto__=C.BirthType;},_Done:
function(){this.__proto__=C.AC;this.BirthTypeToString._Done();C.AC._Done.call(this
);},_ReInit:function(){C.AC._ReInit.call(this);this.BirthTypeToString._ReInit();
},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.BirthTypeToString)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::BirthType"};C.AnimalType={Animal:null,AcQ:null,Dx:
function(){return A._GetAutoObject(A.Device.Helper).Aek.M0;},C9:function(aIndex){
if(aIndex>=A._GetAutoObject(A.Device.Helper).Aek.M0)return-1;return A._GetAutoObject(
A.Device.Helper).Aek.Get(aIndex);},Ge:function(aIndex){return this.AcQ.BU(this.C9(
aIndex));},D0:function(A8){var O=0;while(O<A._GetAutoObject(A.Device.Helper).Aek.
M0){if(A._GetAutoObject(A.Device.Helper).Aek.Get(O)===A8)return O;O=O+1;}return-
1;},H$:function(){var O=0;var max=-1;while(O<A._GetAutoObject(A.Device.Helper).U1.
M0){if(A._GetAutoObject(A.Device.Helper).U1.Get(O)>max)max=A._GetAutoObject(A.Device.
Helper).U1.Get(O);O=O+1;}return max;},Au:function(E){C.AC.Au.call(this,E);if(!!this.
Animal)this.Animal.EG(E);},A2q:function(G){if(!!this.Animal)this.Q=this.Animal.AnimalType;
else this.Q=0;A.abo([this,this.Cb,this.Cd],0);},Me:function(E){var B;if(this.Animal===
E)return;if(!!this.Animal)A.z$([this,this.A2q],[B=this.Animal,B.Qc,B.EG],0);this.
Animal=E;if(!!this.Animal)A.zX([this,this.A2q],[B=this.Animal,B.Qc,B.EG],0);A.pe([
this,this.A2q],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
AnimalTypeToString._Init.call(this.AcQ={I:this},0);this.__proto__=C.AnimalType;}
,_Done:function(){this.__proto__=C.AC;this.AcQ._Done();C.AC._Done.call(this);},_ReInit:
function(){C.AC._ReInit.call(this);this.AcQ._ReInit();},_Mark:function(D){var B;
C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.AcQ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalType"
};C.AVG={Init:function(aArg){var B;A.pe([this,this.Af7],this);A.zX([this,this.Af7
],[B=A._GetAutoObject(A.Device.Device),B.Asi,B.AtX],0);},A45:function(G){A._GetAutoObject(
A.Device.Device).AV(38,true,A.jV,0,[this,this.BcQ]);},A4E:function(G){var B;var At=(
A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))A._GetAutoObject(
A.Device.Device).As8(this);},A2Q:function(G){var F;if(this.A_===1){var BR=this.D_;
this.D_=this.D_-10;if(this.D_<this.Amj)this.D_=this.Amj;if(this.D_<A._GetAutoObject(
A.Device.Device).Ac6)this.D_=A._GetAutoObject(A.Device.Device).Ac6;if(this.DX!==
BR){if(!!this.J_)(F=this.J_,F[2].call(F[0],this.D_));A.abo(this.J_,0);}}if(this.
A_===2){var BR=this.DX;this.DX=this.DX-10;if(this.DX<this.D_)this.DX=this.D_;if(
this.DX!==BR){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.DX));A.abo(this.J9,0);
}}this.DM(this);this.An();},A3s:function(G){var F;if(this.A_===1){var BR=this.D_;
this.D_=this.D_+10;if(this.D_>this.DX)this.D_=this.DX;if(this.D_!==BR){if(!!this.
J_)(F=this.J_,F[2].call(F[0],this.D_));A.abo(this.J_,0);}}if(this.A_===2){var BR=
this.DX;this.DX=this.DX+10;if(this.DX>this.Ame)this.DX=this.Ame;if(this.DX!==BR){
if(!!this.J9)(F=this.J9,F[2].call(F[0],this.DX));A.abo(this.J9,0);}}this.DM(this
);this.An();},GK:function(G){this.P8.R(AHZ+A._GetAutoObject(A.Device.Converter).
Alp(this.D_));this.P9.R(AHZ+A._GetAutoObject(A.Device.Converter).Alp(this.DX));this.
SU.R(A._GetAutoObject(A.acj.Temperature).Amc());},A3l:function(At3){if(At3===1)return this.
P8;else if(At3===2)return this.P9;else return null;},_Init:function(aArg){C.AcP.
_Init.call(this,aArg);this.__proto__=C.AVG;this.Ame=5000;this.Amj=3000;this.T(A.
aaR(A.acf.Ar9));this.Background.H(Af4);this.V.H(BC);this.V.R(A.aaR(A.acf.AHy));this.
V.A6(0x12);this.Init(aArg);},_ReInit:function(){C.AcP._ReInit.call(this);this.T(
A.aaR(A.acf.Ar9));this.V.R(A.aaR(A.acf.AHy));},_className:"Application::SettingsItemThresholdsTemp"
};C.EF={Background:null,_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.
AL._Init.call(this.Background={I:this},0);this.__proto__=C.EF;this.H(BC);this.Background.
H(BC);this.Background.L(A.jb.CM);this.J(this.Background,0);},_Done:function(){this.
__proto__=A.Core.P;this.Background._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Background._ReInit();},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::ListHeadline"};C.Rating={AQ:null,Abx:null,AbB:null,Abz:
null,Background:null,Abw:null,AbA:null,Aby:null,Aj3:null,Asd:null,V_:null,A4:0,BB0:
function(G){if(this.Aj3.CS===6){if(this.A4===1)this.Aoa(2);else if(this.A4===2)this.
Aoa(3);else this.Aoa(1);}else if(this.Aj3.CS===7){if(this.A4===3)this.Aoa(2);else
if(this.A4===2)this.Aoa(1);else this.Aoa(3);}},Aoa:function(E){if(this.A4===E)return;
this.A4=E;switch(this.A4){case 3:this.Background.H(this.Abw.M);break;case 2:this.
Background.H(this.AbA.M);break;case 1:this.Background.H(this.Aby.M);break;default:
this.Background.H(AoZ);}},H4:function(G){var B;if(!!this.AQ)(B=this.AQ)?B[1].call(
B[0],this):null;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Hs._Init.
call(this.Abx={I:this},0);A.acg.Hs._Init.call(this.AbB={I:this},0);A.acg.Hs._Init.
call(this.Abz={I:this},0);A.acg.Ap._Init.call(this.Background={I:this},0);A.acg.
AeL._Init.call(this.Abw={I:this},0);A.acg.AeL._Init.call(this.AbA={I:this},0);A.
acg.AeL._Init.call(this.Aby={I:this},0);A.Core.BI._Init.call(this.Aj3={I:this},0
);A.Core.BI._Init.call(this.Asd={I:this},0);A.Graphics.ANp._Init.call(this.V_={I:
this},0);this.__proto__=C.Rating;this.H(AWY);this.Abx.H(AH0);this.Abx.L(A.jb.Text
);this.Abx.An_(AlE);this.Abx.NF(3);this.Abx.Y(true);this.AbB.H(AH1);this.AbB.L(A.
jb.Text);this.AbB.An_(AlE);this.AbB.NF(3);this.AbB.Y(true);this.Abz.H(AH2);this.
Abz.L(A.jb.Text);this.Abz.An_(AlE);this.Abz.NF(3);this.Abz.Y(true);this.Background.
H(AoZ);this.Background.L(A.jb.AW);this.Abw.H(AH0);this.Abw.L(A.jb.E5);this.Abw.An_(
AlE);this.Abw.Y(true);this.AbA.H(AH1);this.AbA.L(A.jb.If);this.AbA.An_(AlE);this.
AbA.Y(true);this.Aby.H(AH2);this.Aby.L(A.jb.Gn);this.Aby.An_(AlE);this.Aby.Y(true
);this.Aj3.Filter=147;this.Asd.Filter=1;this.V_.Bnz(360);this.V_.BoO(22);this.V_.
BoZ(2);this.J(this.Abx,0);this.J(this.AbB,0);this.J(this.Abz,0);this.J(this.Background
,0);this.J(this.Abw,0);this.J(this.AbA,0);this.J(this.Aby,0);this.Abx.ZQ(this.V_
);this.AbB.ZQ(this.V_);this.Abz.ZQ(this.V_);this.Background.Ax(A.aaL(A.ach.Ob));
this.Abw.ZQ(this.V_);this.AbA.ZQ(this.V_);this.Aby.ZQ(this.V_);this.Aj3.BJ=[this
,this.BB0];this.Asd.BJ=[this,this.H4];},_Done:function(){this.__proto__=A.Core.P;
this.Abx._Done();this.AbB._Done();this.Abz._Done();this.Background._Done();this.
Abw._Done();this.AbA._Done();this.Aby._Done();this.Aj3._Done();this.Asd._Done();
this.V_._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Abx._ReInit();this.AbB._ReInit();this.Abz._ReInit();this.Background.
_ReInit();this.Abw._ReInit();this.AbA._ReInit();this.Aby._ReInit();this.Aj3._ReInit(
);this.Asd._ReInit();this.V_._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Abx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbB)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Abz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Abw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbA).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Aby)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aj3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Asd)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.V_)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Rating"
};C.As_={AkH:null,AsV:null,Background:null,Uc:null,T_:null,Acm:null,Acl:null,Ack:
null,AcU:null,AcT:null,AcS:null,AcL:null,AcK:null,Ace:null,Acd:null,AcA:null,Acz:
null,Arg:null,Init:function(aArg){},Bly:function(G){this.Acm.R(AWZ);this.Acl.R(A.
jV);this.Ack.R(A.jV);this.AcU.R(AH3);this.AcT.R(A.jV);this.AcS.R(A.jV);this.AcL.
R(A.jV);this.AcK.R(A.jV);this.Ace.R(A.jV);this.Acd.R(A.jV);this.AcA.R(A.jV);this.
Acz.R(A.jV);},Bps:function(G){this.T_.Y(true);this.Uc.Y(true);var IO=this.Iv();if(
!IO)return;this.Uc.R(IO.GetFPS().toFixed()+AW0);this.T_.R(AW1);this.T_.L(0xFFFFFFFF
);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Core.Timer._Init.call(
this.AkH={I:this},0);A.Core.Timer._Init.call(this.AsV={I:this},0);A.acg.AL._Init.
call(this.Background={I:this},0);A.acg.Text._Init.call(this.Uc={I:this},0);A.acg.
Text._Init.call(this.T_={I:this},0);A.acg.Text._Init.call(this.Acm={I:this},0);A.
acg.Text._Init.call(this.Acl={I:this},0);A.acg.Text._Init.call(this.Ack={I:this}
,0);A.acg.Text._Init.call(this.AcU={I:this},0);A.acg.Text._Init.call(this.AcT={I:
this},0);A.acg.Text._Init.call(this.AcS={I:this},0);A.acg.Text._Init.call(this.AcL={
I:this},0);A.acg.Text._Init.call(this.AcK={I:this},0);A.acg.Text._Init.call(this.
Ace={I:this},0);A.acg.Text._Init.call(this.Acd={I:this},0);A.acg.Text._Init.call(
this.AcA={I:this},0);A.acg.Text._Init.call(this.Acz={I:this},0);A.acg.AL._Init.call(
this.Arg={I:this},0);this.__proto__=C.As_;this.H(AaD);this.Aq(false);this.AkH.Qe(
2000);this.AkH.W3(1);this.AkH.Aq(true);this.AsV.Aq(true);this.Background.A1(0x3F
);this.Background.H(AaD);this.Background.L(0x78000000);this.Uc.H(AW2);this.Uc.A6(
0x14);this.Uc.R(A.jV);this.Uc.L(0xFFFFFC00);this.Uc.Y(false);this.T_.H(AW3);this.
T_.A6(0x11);this.T_.R(A.jV);this.T_.Y(false);this.Acm.H(AH4);this.Acm.A6(0x11);this.
Acm.R(A.jV);this.Acl.H(AtC);this.Acl.A6(0x11);this.Acl.R(A.jV);this.Ack.H(AH5);this.
Ack.A6(0x14);this.Ack.R(A.jV);this.AcU.H(AH6);this.AcU.A6(0x11);this.AcU.R(A.jV);
this.AcT.H(AyJ);this.AcT.A6(0x11);this.AcT.R(A.jV);this.AcS.H(AH7);this.AcS.A6(0x14
);this.AcS.R(A.jV);this.AcL.H(AyK);this.AcL.A6(0x11);this.AcL.R(A.jV);this.AcK.H(
AW4);this.AcK.A6(0x14);this.AcK.R(A.jV);this.Ace.H(AW5);this.Ace.A6(0x11);this.Ace.
R(A.jV);this.Acd.H(AW6);this.Acd.A6(0x14);this.Acd.R(A.jV);this.AcA.H(AW7);this.
AcA.A6(0x11);this.AcA.R(A.jV);this.Acz.H(AH8);this.Acz.A6(0x14);this.Acz.R(A.jV);
this.Arg.H(AW8);this.J(this.Background,0);this.J(this.Uc,0);this.J(this.T_,0);this.
J(this.Acm,0);this.J(this.Acl,0);this.J(this.Ack,0);this.J(this.AcU,0);this.J(this.
AcT,0);this.J(this.AcS,0);this.J(this.AcL,0);this.J(this.AcK,0);this.J(this.Ace,
0);this.J(this.Acd,0);this.J(this.AcA,0);this.J(this.Acz,0);this.J(this.Arg,0);this.
AkH.MV=[this,this.Bly];this.AsV.MV=[this,this.Bps];this.Uc.S(A.aaL(A.fl.Ak));this.
T_.S(A.aaL(A.fl.Ak));this.Acm.S(A.aaL(A.fl.Ak));this.Acl.S(A.aaL(A.fl.Ak));this.
Ack.S(A.aaL(A.fl.Ak));this.AcU.S(A.aaL(A.fl.Ak));this.AcT.S(A.aaL(A.fl.Ak));this.
AcS.S(A.aaL(A.fl.Ak));this.AcL.S(A.aaL(A.fl.Ak));this.AcK.S(A.aaL(A.fl.Ak));this.
Ace.S(A.aaL(A.fl.Ak));this.Acd.S(A.aaL(A.fl.Ak));this.AcA.S(A.aaL(A.fl.Ak));this.
Acz.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;
this.AkH._Done();this.AsV._Done();this.Background._Done();this.Uc._Done();this.T_.
_Done();this.Acm._Done();this.Acl._Done();this.Ack._Done();this.AcU._Done();this.
AcT._Done();this.AcS._Done();this.AcL._Done();this.AcK._Done();this.Ace._Done();
this.Acd._Done();this.AcA._Done();this.Acz._Done();this.Arg._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.AkH._ReInit();this.
AsV._ReInit();this.Background._ReInit();this.Uc._ReInit();this.T_._ReInit();this.
Acm._ReInit();this.Acl._ReInit();this.Ack._ReInit();this.AcU._ReInit();this.AcT.
_ReInit();this.AcS._ReInit();this.AcL._ReInit();this.AcK._ReInit();this.Ace._ReInit(
);this.Acd._ReInit();this.AcA._ReInit();this.Acz._ReInit();this.Arg._ReInit();this.
Uc.S(A.aaL(A.fl.Ak));this.T_.S(A.aaL(A.fl.Ak));this.Acm.S(A.aaL(A.fl.Ak));this.Acl.
S(A.aaL(A.fl.Ak));this.Ack.S(A.aaL(A.fl.Ak));this.AcU.S(A.aaL(A.fl.Ak));this.AcT.
S(A.aaL(A.fl.Ak));this.AcS.S(A.aaL(A.fl.Ak));this.AcL.S(A.aaL(A.fl.Ak));this.AcK.
S(A.aaL(A.fl.Ak));this.Ace.S(A.aaL(A.fl.Ak));this.Acd.S(A.aaL(A.fl.Ak));this.AcA.
S(A.aaL(A.fl.Ak));this.Acz.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P.
_Mark.call(this,D);if((B=this.AkH)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AsV).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Uc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T_)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Acm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Acl)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ack)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AcU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcT)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AcS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcL)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AcK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ace)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Acd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AcA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Acz)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Arg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ResourceMonitor"
};C.AHf={FQ:null,Dn:null,Av:null,JF:null,HR:null,UD:null,Bd:null,SI:null,GB:null
,GA:null,Gb:0,A_:0,Bk7:false,Init:function(aArg){},Aj:function(Ae){C.Dv.Aj.call(
this,Ae);this.HA.Y(false);this.Ia.Y(false);if(!!this.Dn){this.SI.R(this.Av.Format(
M5));this.UD.R(this.Av.Format(AyL));}if(this.A_===1){this.HR.Y(true);this.HR.H(this.
SI.M);this.HR.L(A.jb.Bm);this.SI.L(this.Background.AR);this.UD.L(A.jb.Bm);}else if(
this.A_===2){this.HR.Y(true);this.HR.H(this.UD.M);this.HR.L(A.jb.Bm);this.SI.L(A.
jb.Bm);this.UD.L(this.Background.AR);}else{this.HR.Y(false);this.SI.L(this.V.AR);
this.Bd.L(this.V.AR);this.UD.L(this.V.AR);}},QM:function(G){if(this.FM===1)A.pe([
this,this.Vx],this);else if(this.FM===4)A.pe([this,this.Ai4],this);else if(this.
FM===5)A.pe([this,this.AiQ],this);C.Dv.QM.call(this,G);},Km:function(G){switch(this.
A_){case 0:C.Dv.Km.call(this,G);break;case 2:break;default:this.AdT(this);}},Kh:
function(G){switch(this.A_){case 0:C.Dv.Kh.call(this,G);break;default:this.AiP(this
);}},AdV:function(G){var F;if(!!this.Dn)this.UK((F=this.Dn,F[1].call(F[0])));},Acv:
function(E){if(A.aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdV],this.Dn
,0);this.Dn=E;if(!!E)A.zX([this,this.AdV],E,0);if(!!E)A.pe([this,this.AdV],this);
},UK:function(E){if(this.Gb===E)return;this.Gb=E;this.Av.Initialize(this.Gb);this.
An();},AdT:function(G){this.FM=1;this.An();if(this.Bo.Bw){A.pe([this,this.Vx],this
);this.Bo.Aq(false);}this.Bo.Aq(true);},Vx:function(G){this.EA(this.A_+1);},Amx:
function(G){this.FM=4;this.An();if(this.Bo.Bw){A.pe([this,this.Ai4],this);this.Bo.
Aq(false);}this.Bo.Aq(true);},Amw:function(G){this.FM=5;this.An();if(this.Bo.Bw){
A.pe([this,this.AiQ],this);this.Bo.Aq(false);}this.Bo.Aq(true);},Ai4:function(G){
var B;var F;var BR=this.Gb;if(this.A_===1)this.Av.An5(this.Av.Akf+1);if(this.A_===
2)this.Av.An8(this.Av.Awz+1);this.Av.An$(0);this.UK(((B=(this.Av.J5()|0))<0)?B+0x100000000:
B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.
Dn,0);}},AiQ:function(G){var B;var F;var BR=this.Gb;if(this.A_===1)this.Av.An5(this.
Av.Akf-1);if(this.A_===2)this.Av.An8(this.Av.Awz-1);this.Av.An$(0);this.UK(((B=(
this.Av.J5()|0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn,F[
2].call(F[0],this.Gb));A.abo(this.Dn,0);}},DM:function(G){var F;if(!this.N)return;
switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N
,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeX));(F=this.N,F[1].call(
F[0])).CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vx];}break;case 2:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.
N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Anu
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiP];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CU(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Ald((F=this.N,F[1].call(F[
0])));}},F0:function(G){this.EA(1);},Hg:function(G){this.EA(0);},EA:function(ES){
var F;if(!this.A_)this.FQ.AjZ((F=this.N,F[1].call(F[0])));this.A_=ES;this.Bk7=true;
if((this.A_<0)||(this.A_>2))this.A_=0;this.DM(this);this.GB.Bw=!!this.A_;this.GA.
Bw=!!this.A_;this.An();},AiP:function(G){if(this.A_>1)this.EA(this.A_-1);},_Init:
function(aArg){C.Dv._Init.call(this,aArg);A.Core.Bp._Init.call(this.Av={I:this},
0);A.Core.BI._Init.call(this.JF={I:this},0);A.acg.AL._Init.call(this.HR={I:this}
,0);A.acg.Text._Init.call(this.UD={I:this},0);A.acg.Text._Init.call(this.Bd={I:this
},0);A.acg.Text._Init.call(this.SI={I:this},0);A.Core.BI._Init.call(this.GB={I:this
},0);A.Core.BI._Init.call(this.GA={I:this},0);this.__proto__=C.AHf;this.H(Vh);this.
V.R(AW9);this.V.L(A.jb.Bm);this.HA.Y(false);this.Ia.Y(false);this.JF.Filter=1;this.
HR.H(AW_);this.HR.L(0x55FFFFFF);this.UD.H(AW$);this.UD.Jk(true);this.Bd.H(AXa);this.
Bd.A6(0x14);this.Bd.R(AXb);this.SI.H(AXc);this.SI.Jk(true);this.SI.A6(0x14);this.
GB.Filter=4;this.GB.Bw=false;this.GA.Filter=5;this.GA.Bw=false;this.J(this.HR,0);
this.J(this.UD,0);this.J(this.Bd,0);this.J(this.SI,0);this.JF.BJ=[this,this.AdT];
this.UD.S(A.aaL(A.fl.EN));this.Bd.S(A.aaL(A.fl.EN));this.SI.S(A.aaL(A.fl.EN));this.
GB.BJ=[this,this.Amx];this.GB.D3=[this,this.Ai4];this.GA.BJ=[this,this.Amw];this.
GA.D3=[this,this.AiQ];this.FQ=A._NewObject(C.AeQ,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.Dv;this.Av._Done();this.JF._Done();this.HR._Done();this.UD._Done(
);this.Bd._Done();this.SI._Done();this.GB._Done();this.GA._Done();C.Dv._Done.call(
this);},_ReInit:function(){C.Dv._ReInit.call(this);this.Av._ReInit();this.JF._ReInit(
);this.HR._ReInit();this.UD._ReInit();this.Bd._ReInit();this.SI._ReInit();this.GB.
_ReInit();this.GA._ReInit();this.UD.S(A.aaL(A.fl.EN));this.Bd.S(A.aaL(A.fl.EN));
this.SI.S(A.aaL(A.fl.EN));},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((
B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Dn)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Av)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JF
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HR)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.UD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bd)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.SI)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GB)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemTime"
};C.CG={B_:null,Anl:null,Arv:null,Eq:null,Text:null,String:A.jV,BeX:A.jV,Ks:0x12
,ALQ:0,AR:0xFFFFFFFF,Oo:0,AVn:0,Bal:0,BeY:true,G7:function(CP){var LY=(A.Core.ASh.
isPrototypeOf(CP)?CP:null);if(!!LY)this.BEa(this);return A.Core.P.G7.call(this,CP
);},Bl:function(aSize){A.Core.P.Bl.call(this,aSize);A.pe([this,this.AjJ],this);}
,De:function(aFilter){return A.abh(this.Text.De(),this.M.slice(0,2));},R:function(
E){if(this.String===E)return;this.String=E;if(this.BeY){this.BeX=E;this.BeY=false;
}this.ALQ=E.length;A.pe([this,this.AjJ],this);},S:function(E){if(this.B_===E)return;
this.B_=E;A.pe([this,this.AjJ],this);},AZ:function(E){if(this.Anl===E)return;this.
Anl=E;A.pe([this,this.AjJ],this);},Co:function(E){if(this.Arv===E)return;this.Arv=
E;A.pe([this,this.AjJ],this);},A6:function(E){if(E===this.Ks)return;this.Ks=E;this.
Text.A6(E);},AjJ:function(G){var B;var ALW=0;if(!this.ALQ){this.Text.Y(false);return;
}this.Text.Y(true);this.Text.R(this.String);this.Text.LC(false);if(!!this.B_){ALW=
this.B_.YN(this.String,0,this.ALQ);if(ALW<(((B=this.M)[2]-B[0])-(2*this.Text.Jn)
)){this.Text.S(this.B_);this.Text.AxG(this.Oo);return;}}this.Text.LC(true);if(!!
this.Anl){ALW=this.Anl.YN(this.String,0,this.ALQ);this.Text.S(this.Anl);this.Text.
AxG(this.AVn);if((ALW<(((B=this.M)[2]-B[0])-(2*this.Text.Jn)))&&(((B=this.Text.De(
))[3]-B[1])<=((B=this.M)[3]-B[1])))return;}if(!!this.Arv){this.Text.S(this.Arv);
if(((B=this.Text.De())[3]-B[1])>((B=this.M)[3]-B[1]))this.Text.AxG((((this.Text.
B_.Ascent+this.Text.B_.Descent)*75)/100)|0);}},L:function(E){if(E===this.AR)return;
this.AR=E;this.Text.L(E);},BEa:function(G){this.R(this.BeX);},Rm:function(E){if(
A.aa0(this.Eq,E))return;this.Eq=E;this.Text.Rm(E);},ATe:function(){return A.abh(
this.Text.De(),this.M.slice(0,2));},AfD:function(Apo){return A.abf(this.M.slice(
0,2),this.Text.AfD(Apo));},AxG:function(E){if(this.Oo===E)return;this.Oo=E;A.pe([
this,this.AjJ],this);},BoQ:function(E){if(this.AVn===E)return;this.AVn=E;A.pe([this
,this.AjJ],this);},BoR:function(E){if(this.Bal===E)return;this.Bal=E;A.pe([this,
this.AjJ],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text.
_Init.call(this.Text={I:this},0);this.__proto__=C.CG;this.H(AH9);this.Aq(false);
this.Text.A1(0x3F);this.Text.H(AH9);this.Text.R(Pq);this.J(this.Text,0);},_Done:
function(){this.__proto__=A.Core.P;this.Text._Done();A.Core.P._Done.call(this);}
,_ReInit:function(){A.Core.P._ReInit.call(this);this.Text._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Anl)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Arv)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AutoSizeText"
};C.Akd={Z:null,IX:null,Ae8:null,Jg:null,Nt:null,Ae2:null,Ae7:null,Ae6:null,Ae3:
null,Ae5:null,Ae4:null,Nv:null,Od:null,MN:null,Dh:function(E){C.YO.Dh.call(this,
E);this.IX.L(E);this.Ae8.L(E);this.Jg.L(E);this.Nt.L(E);this.MN.L(E);this.Ae2.L(
E);this.Nv.L(E);this.Od.L(E);this.Ae7.L(E);this.Ae6.L(E);this.Ae3.L(E);this.Ae5.
L(E);this.Ae4.L(E);},DY:function(G){C.YO.DY.call(this,G);this.X8(8,1,this.Nt);this.
X8(12,1,this.MN);this.X8(11,1,this.Ae2);this.X8(7,1,this.Nv);this.X8(14,1,this.Od
);this.X8(1,4,this.IX);this.X8(1,1,this.Ae8);this.X8(4,1,this.Jg);this.X8(22,1,this.
Ae7);this.X8(26,1,this.Ae6);this.X8(30,1,this.Ae3);this.X8(19,1,this.Ae5);this.X8(
31,1,this.Ae4);this.Text.Y(!this.Z.Ua(null,0x1));},X8:function(AJ6,Ed,Agh){var ABL=
false;if(!!A._GetAutoObject(A.Device.Device).Am.Filter){var AdG=A._GetAutoObject(
A.Device.Device).Am.Filter.DH(AJ6,Ed);if(!!AdG){ABL=true;switch(AJ6){case 14:{var
AzY=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(AdG)?AdG:null);if(!!AzY)Agh.
Ax(A._GetAutoObject(A.Device.Converter).A6h(AzY.A4));}break;case 7:{var AzY=(A.Device.
GenderFilterCriterion.isPrototypeOf(AdG)?AdG:null);if(!!AzY)Agh.Ax(A._GetAutoObject(
A.Device.Converter).Ann(AzY.A4));}break;case 1:if(Ed===4)Agh.Ax(A.aaL(A.ach.AEi)
);else if(AdG.Operator===4)ABL=false;break;case 22:switch(AdG.Operator){case 0:case
3:Agh.Ax(A.aaL(A.ach.ARn));break;default:Agh.Ax(A.aaL(A.ach.Akj));}break;case 26:
switch(AdG.Operator){case 0:case 3:Agh.Ax(A.aaL(A.ach.ARl));break;default:Agh.Ax(
A.aaL(A.ach.Av$));}break;default:;}}else if((AJ6===1)&&(Ed===4)){ABL=true;Agh.Ax(
A.aaL(A.ach.AeY));}}else if((AJ6===1)&&(Ed===4)){ABL=true;Agh.Ax(A.aaL(A.ach.AeY
));}Agh.Y(ABL);},_Init:function(aArg){C.YO._Init.call(this,aArg);A.Core.Z._Init.
call(this.Z={I:this},0);A.acg.Ap._Init.call(this.IX={I:this},0);A.acg.Ap._Init.call(
this.Ae8={I:this},0);A.acg.Ap._Init.call(this.Jg={I:this},0);A.acg.Ap._Init.call(
this.Nt={I:this},0);A.acg.Ap._Init.call(this.Ae2={I:this},0);A.acg.Ap._Init.call(
this.Ae7={I:this},0);A.acg.Ap._Init.call(this.Ae6={I:this},0);A.acg.Ap._Init.call(
this.Ae3={I:this},0);A.acg.Ap._Init.call(this.Ae5={I:this},0);A.acg.Ap._Init.call(
this.Ae4={I:this},0);A.acg.Ap._Init.call(this.Nv={I:this},0);A.acg.Ap._Init.call(
this.Od={I:this},0);A.acg.Ap._Init.call(this.MN={I:this},0);this.__proto__=C.Akd;
this.Z.A1(0x3F);this.Z.H(AH_);this.Z.J6(3);this.IX.H(AH$);this.Ae8.H(AtD);this.Ae8.
Af(true);this.Jg.H(AyM);this.Jg.Af(true);this.Nt.H(AXd);this.Nt.Af(true);this.Ae2.
H(AXe);this.Ae2.Af(true);this.Ae7.H(AIa);this.Ae7.Af(true);this.Ae6.H(AIa);this.
Ae6.Af(true);this.Ae3.H(AXf);this.Ae3.Af(true);this.Ae5.H(AIb);this.Ae5.Af(true);
this.Ae4.H(AIb);this.Ae4.Af(true);this.Nv.H(AIc);this.Nv.Af(true);this.Od.H(AId);
this.Od.Af(true);this.Text.R(A.aaR(A.acf.None));this.MN.H(AIc);this.MN.Af(true);
this.IA(this.Gy,-3);this.IA(this.D4,-3);this.IA(this.A$,-3);this.IA(this.AP,-2);
this.J(this.Z,-2);this.J(this.IX,-2);this.J(this.Ae8,-2);this.J(this.Jg,-2);this.
J(this.Nt,-2);this.J(this.Ae2,-2);this.J(this.Ae7,-2);this.J(this.Ae6,-2);this.J(
this.Ae3,-2);this.J(this.Ae5,-2);this.J(this.Ae4,-2);this.J(this.Nv,-2);this.J(this.
Od,-2);this.J(this.MN,0);this.IX.Ax(A.aaL(A.ach.AeY));this.Ae8.Ax(A.aaL(A.ach.ARa
));this.Jg.Ax(A.aaL(A.ach.AQy));this.Nt.Ax(A.aaL(A.ach.AEd));this.Ae2.Ax(A.aaL(A.
ach.Ahr));this.Ae7.Ax(A.aaL(A.ach.Akj));this.Ae6.Ax(A.aaL(A.ach.Av$));this.Ae3.Ax(
A.aaL(A.ach.AQ9));this.Ae5.Ax(A.aaL(A.ach.AQ_));this.Ae4.Ax(A.aaL(A.ach.AQ8));this.
Nv.Ax(A.aaL(A.ach.AEf));this.Od.Ax(A.aaL(A.ach.Awd));this.MN.Ax(A.aaL(A.ach.AEl)
);},_Done:function(){this.__proto__=C.YO;this.Z._Done();this.IX._Done();this.Ae8.
_Done();this.Jg._Done();this.Nt._Done();this.Ae2._Done();this.Ae7._Done();this.Ae6.
_Done();this.Ae3._Done();this.Ae5._Done();this.Ae4._Done();this.Nv._Done();this.
Od._Done();this.MN._Done();C.YO._Done.call(this);},_ReInit:function(){C.YO._ReInit.
call(this);this.Z._ReInit();this.IX._ReInit();this.Ae8._ReInit();this.Jg._ReInit(
);this.Nt._ReInit();this.Ae2._ReInit();this.Ae7._ReInit();this.Ae6._ReInit();this.
Ae3._ReInit();this.Ae5._ReInit();this.Ae4._ReInit();this.Nv._ReInit();this.Od._ReInit(
);this.MN._ReInit();this.Text.R(A.aaR(A.acf.None));},_Mark:function(D){var B;C.YO.
_Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IX)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ae8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nt)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ae2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae7)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ae6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae3)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ae5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae4)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Nv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Od)._cycle!=D)B._Mark(B._cycle=D);if((B=this.MN)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderFilter"};C.AmY={Ie:null,CD:function(G){if(A._GetAutoObject(
A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HP().toFixed(),0,null);this.Ie.Gu();this.Ie.OnSetAnimalId(A.
_GetAutoObject(A.Device.Helper).W.Id);C.Rv.CD.call(this,G);},AoB:function(){C.Rv.
AoB.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case 3:{this.
Background.L(A._GetAutoObject(A.acj.Temperature).BA9(A._GetAutoObject(A.Device.Helper
).W.AnimalType,A._GetAutoObject(A.Device.Device).LI));this.C$.L(A._GetAutoObject(
A.acj.Temperature).BBa(A._GetAutoObject(A.Device.Helper).W.AnimalType,A._GetAutoObject(
A.Device.Device).LI));this.J0.L(A._GetAutoObject(A.acj.Temperature).BA_(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LI));this.HK.L(A.
_GetAutoObject(A.acj.Temperature).BA$(A._GetAutoObject(A.Device.Helper).W.AnimalType
,A._GetAutoObject(A.Device.Device).LI));this.M2.L(this.J0.AR);this.TemperatureUnit.
L(this.J0.AR);}break;default:;}},Aal:function(){C.Rv.Aal.call(this);switch(A._GetAutoObject(
A.Device.Device).MeasureState){case 3:{this.N.Cu(A.aaL(A.ach.ARy));this.N.C6(A.aaL(
A.ach.Anv));}break;case 4:{this.N.Cu(null);this.N.C6(A.aaL(A.ach.Awl));}break;default:;
}},Xf:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
case 1:if((A._GetAutoObject(A.Device.Device).LI>3240)&&(A._GetAutoObject(A.Device.
Device).LI<5460)){A._GetAutoObject(A.Device.Device).Ah9();A._GetAutoObject(A.Device.
Device).UpdateMeasureState(3);}break;case 3:{this.Ie.OnSetTemperature(A._GetAutoObject(
A.Device.Device).LI);var B3=A._GetAutoObject(A.Device.Converter).Atn(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LI);this.Ie.OnSetRatingTemperature(
B3);this.Ie.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();
}break;case 4:this.ALk(this);break;default:;}},Alk:function(G){C.Rv.Alk.call(this
,G);switch(A._GetAutoObject(A.Device.Device).MeasureState){case 3:A._GetAutoObject(
A.Device.Device).Dr(9);break;case 4:this.ALk(this);break;default:;}},Ayy:function(
){C.Rv.Ayy.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
3:this.J0.R(A._GetAutoObject(A.acj.Temperature).BBh(A._GetAutoObject(A.Device.Helper
).W.AnimalType,A._GetAutoObject(A.Device.Device).LI));break;default:;}},Ayz:function(
){C.Rv.Ayz.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
3:{A._GetAutoObject(A.Device.Device).W4(A._GetAutoObject(A.acj.Temperature).BBb(
A._GetAutoObject(A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).
LI));this.Jq.Aq(true);}break;case 4:{A._GetAutoObject(A.Device.Device).W4(16711680
);this.Jq.Aq(true);}break;default:this.Jq.Aq(false);}},AVA:function(){this.C$.Ax(
A.aaL(A.ach.Awk));this.C$.Cx(A._GetAutoObject(A.acj.Temperature).BBi(A._GetAutoObject(
A.Device.Helper).W.AnimalType,A._GetAutoObject(A.Device.Device).LI));this.Ob.Cx(
0);},_Init:function(aArg){C.Rv._Init.call(this,aArg);this.__proto__=C.AmY;this.Du(
C.IV);this.Ie=A._NewObject(A.Device.Rating,0);},_Mark:function(D){var B;C.Rv._Mark.
call(this,D);if((B=this.Ie)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::AnimalActionTemperatureScreen"
};C.AhW={On:null,DN:null,Iu:null,Bd:null,Au$:null,String:A.jV,Aym:A.jV,MQ:7,Aky:
2,K6:0,AVN:false,Init:function(aArg){},Bl:function(aSize){A.Core.P.Bl.call(this,
aSize);this.DN.H([0,0,aSize[0]-this.Aky,(aSize[1]/2)|0]);if(aSize[1]<=40)this.DN.
S(A.aaL(A.fl.Bi));else this.DN.S(A.aaL(A.fl.Ak));this.Iu.S(this.DN.B_);this.Iu.H(
this.DN.M);this.Bd.H([].concat([0,aSize[1]-2],aSize));A.pe([this,this.W8],this);
},R:function(E){if(this.String===E)return;this.String=E;this.DN.R(E);},AhS:function(
E){if(this.Aym===E)return;this.Aym=E;this.Iu.R(E);},Acu:function(E){this.MQ=E;if(
E<10)this.AT7(2);else if(E<40)this.AT7(1);else this.AT7(0);A.pe([this,this.W8],this
);},W8:function(G){var B;while(!!this.Bd.Ai)this.HU(this.Bd.Ai);if(this.MQ>1){var
AdB=this.APv();var A3c=this.APt();var Ap6=(((B=this.M)[3]-B[1])/2)|0;var x1;var x2;
var AAD;var ALK;var AuK;var AmE=null;if(!!this.On&&(this.On.A0>0))AmE=this.On.La;
while((AdB>=A3c)&&(AdB>0)){var Auj=A._NewObject(C.AjT,0);x1=Math.round(((((B=this.
M)[2]-B[0])-this.Aky)*(((AdB-A3c)/86400)|0))/this.MQ)|0;x2=Math.round(((((B=this.
M)[2]-B[0])-this.Aky)*((((AdB-A3c)/86400)|0)+1))/this.MQ)|0;while(!!AmE&&(AmE.Timestamp>=
AdB)){if(AmE.Timestamp<(AdB+86400))Auj.OM(AmE.A4,AmE.Timestamp);AmE=AmE.Ai;}var AuW=
0;if(Auj.A0>0)AuW=((((((B=this.M)[3]-B[1])/2)|0)-((B=this.Bd.M)[3]-B[1]))/Auj.A0
)|0;else if(this.MQ<10){AuW=((((B=this.M)[3]-B[1])/2)|0)-((B=this.Bd.M)[3]-B[1]);
AuK=A._NewObject(A.acg.Text,0);AuK.H([x1,Ap6,x2,Ap6+AuW]);AuK.S(A.aaL(A.fl.Bi));
AuK.L(A.jb.Text);AuK.R(A.aaR(A.acf.AfA));this.J(AuK,0);}var AKy=Auj.La;var O=0;while(
!!AKy){if(O>=Auj.A0)throw new Error(AXg);AAD=A._NewObject(A.acg.AL,0);AAD.L(A._GetAutoObject(
A.acj.Assessment).QJ(AKy.A4));if(O===(Auj.A0-1))AAD.H([x1,Ap6+(O*AuW),x2,this.Bd.
M[1]]);else AAD.H([x1,Ap6+(O*AuW),x2,Ap6+((O+1)*AuW)]);this.J(AAD,0);AKy=AKy.Ai;
O=O+1;}if(this.AVN){var BzR=A._GetAutoObject(A.Device.Helper).Aq7(A._GetAutoObject(
A.Device.Helper).Dq());var BzQ=A._GetAutoObject(A.Device.Helper).Aq7(AdB);if(BzR===
BzQ){var AMb=A._NewObject(A.acg.AeL,0);AMb.L(A.jb.Text);var Bfk=(x1+this.Aky)+(((
x2-x1)/2)|0);AMb.H([Bfk-4,this.Bd.M[1]-4,Bfk+4,this.Bd.M[1]]);AMb.ZQ(this.Au$);this.
J(AMb,0);}}AdB=AdB-86400;if(this.Aky>0){ALK=A._NewObject(A.acg.AL,0);ALK.H([x1,Ap6
,x1+this.Aky,Ap6+((((B=this.M)[3]-B[1])/2)|0)]);ALK.L(A.jb.Bd);this.J(ALK,0);}}}
},Acw:function(E){this.On=E;A.pe([this,this.W8],this);},AT7:function(E){if(this.
Aky===E)return;this.Aky=E;A.pe([this,this.W8],this);},Dh:function(E){if(this.K6===
E)return;this.K6=E;this.DN.L(E);this.Iu.L(E);},APt:function(){var B;return this.
APv()-(((((B=this.MQ)<0)?B+0x100000000:B)-1)*86400);},APv:function(){return A._GetAutoObject(
A.Device.Converter).Aib();},BoV:function(E){if(this.AVN===E)return;this.AVN=E;A.
pe([this,this.W8],this);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.
acg.Text._Init.call(this.DN={I:this},0);A.acg.Text._Init.call(this.Iu={I:this},0
);A.acg.AL._Init.call(this.Bd={I:this},0);C.Ayw._Init.call(this.Au$={I:this},0);
this.__proto__=C.AhW;this.H(BC);this.Aq(false);this.DN.H(AIe);this.DN.Hq(5);this.
DN.A6(0x11);this.DN.L(A.jb.Text);this.Iu.H(AIe);this.Iu.Hq(5);this.Iu.A6(0x14);this.
Iu.L(A.jb.Text);this.Bd.H(AXh);this.Bd.L(A.jb.Bd);this.K6=A.jb.Text;this.Au$.H(AXi
);this.J(this.DN,0);this.J(this.Iu,0);this.J(this.Bd,0);this.DN.S(A.aaL(A.fl.Ak)
);this.Iu.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=A.
Core.P;this.DN._Done();this.Iu._Done();this.Bd._Done();this.Au$._Done();A.Core.P.
_Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.DN._ReInit(
);this.Iu._ReInit();this.Bd._ReInit();this.Au$._ReInit();this.DN.S(A.aaL(A.fl.Ak
));this.Iu.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P._Mark.call(this,
D);if((B=this.On)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DN)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Iu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bd)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Au$)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RatingHistoryItem"};C.A6n={Ai:null,Timestamp:0,A4:0,_Init:function(
aArg){this.__proto__=C.A6n;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::AssessmentRecord"};C.AjT={La:null,Nd:null,A0:0,OM:
function(A8,QA){var Hk;Hk=A._NewObject(C.A6n,0);Hk.A4=A8;Hk.Timestamp=QA;if(!this.
La){this.La=Hk;this.Nd=Hk;this.A0=1;}else{this.Nd.Ai=Hk;this.Nd=Hk;this.A0=this.
A0+1;}},_Init:function(aArg){this.__proto__=C.AjT;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
La)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Nd)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::AssessmentRecordList"};C.En={Z:null,Ay:null,Init:function(
aArg){A.pe([this,this.M6],this);},DG:function(G){var B;var Fm=0;var X=this.AW;switch(
this.Cs.CS){case 6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;
default:;}X=this.Q0(X,Fm,0x414);if(!!X)this.Bb(X);if(!!X&&((X.U&0x400)===0x400))
this.Z.HN(X,true,null,null);this.DM(this);},Amv:function(G){A._GetAutoObject(C.A7
).FD();},Aqp:function(G){var B;if(!!(C.Cn.isPrototypeOf(B=this.AW)?B:null).AgT)A.
pe((C.Cn.isPrototypeOf(B=this.AW)?B:null).AgT,this);},Fo:function(G){var B;this.
Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.
Z.Bs[1]);},DM:function(G){var B;var G3=(C.Cn.isPrototypeOf(B=this.AW)?B:null);if(
!!G3){this.N.HB(A.jV);this.N.CU(G3.Ayp);this.N.Jp.C1(255);this.N.GZ.C1(G3.AxX);this.
N.AFM(G3.AvZ);this.N.An3(G3.Anm);this.N.C5(G3.AQ3);this.N.C6(G3.ArO);G3.A4k(this
);}},M6:function(s){this.DM(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);
A.Core.Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.
__proto__=C.En;this.Background.H(Qv);this.Background.L(A.jb.CX);this.N.H(Vi);this.
N.Aq(false);this.N.Y(true);this.Z.H(Fi);this.Z.J6(1);this.Ay.H(ID);this.J(this.Z
,0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Z._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.Z._ReInit();this.Ay._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DeviceScreen"
};C.AUR={NX:null,ATM:null,Aeo:null,V4:null,GY:null,PopupTimeout:null,AcB:null,Ag4:
null,PopupIdToString:null,Aue:null,Text:A.jV,Ak6:A.jV,AKR:A.jV,Alr:0,ALY:-1,AzW:-
1,ALr:0,AUT:0,A3o:false,CT:function(){this.A$J(this.PopupIdToString.BU(this.AUT)
);},Init:function(aArg){this.Bqo(this);},Bh9:function(G){var B;if(this.Alr>0){this.
A$X((this.Alr/1000)|0);this.PopupTimeout.W3(0);this.PopupTimeout.Qe(1000);this.PopupTimeout.
StartTimer(this);}else this.PopupTimeout.Ayl(this);},Bh5:function(G){var Nh=this.
Text;var Agk=this.Ak6;var ALp=A.abi(16,A.jV,null);var index=0;var AzR=0;while(Agk
!==A.jV){AzR=Agk.indexOf(A.Device.PopupParamSeparator,0);if(AzR!==-1){ALp.Set(index
,A.ab1(Agk,AzR,(Agk.length-AzR)+1));Agk=A.ab1(Agk,0,AzR+1);index=index+1;if(index>=
16){A.ab5("%s",(AXj+Agk)+AXk);Agk=A.jV;}}else{ALp.Set(index,Agk);Agk=A.jV;}}index=
0;while(index<Nh.length){if((Nh.charCodeAt(index)||0)===0x7B){var BeW=Nh.indexOf(
String.fromCharCode(0x7D),index);if(BeW===-1){A.ab5("%s",(((AXl+Nh)+AXm)+index.toFixed(
))+Af0);index=Nh.length;}else{var BgP=(BeW-index)-1;var A4W=A.abW(Nh,index+1,BgP
);var ALo=A.wz(A4W,-1,10);Nh=A.ab1(Nh,index,BgP+2);if(A4W===AXn)this.Bpb(index);
else if(((ALo>0)&&(ALo<=16))&&(this.Ak6!==A.jV)){Nh=A.abU(Nh,ALp.Get(ALo-1),index
);if(this.A3o===true)this.Bpa(A.wz(ALp.Get(ALo-1),0,10));}else A.ab5("%s",(AXo+A4W
)+AXp);}}index=index+1;}this.Bo$(Nh);},CD:function(G){A.pe([this,this.Bh9],this);
},Aj:function(Ae){var B;this.Aeo.H(A.aaT(this.GY.De(),Aim));this.V4.H(A.aaT(this.
GY.De(),Aim));if(!!this.NX){this.NX.H(A.abM(this.NX.M,this.GY.M[0]));this.NX.H(A.
abO(this.NX.M,this.GY.M[3]+10));this.NX.H(A.abL(this.NX.M,(B=this.GY.M)[2]-B[0])
);this.NX.H(A.abI(this.NX.M,8));this.Aeo.H(A.abh(A.aaT(this.GY.De(),Aim),AIf));this.
V4.H(A.abh(A.aaT(this.GY.De(),Aim),AIf));}else{this.Aeo.H(A.aaT(this.GY.De(),Aim
));this.V4.H(A.aaT(this.GY.De(),Aim));}},DG:function(G){var JN=(A.Core.BI.isPrototypeOf(
G)?G:null);if((JN.CS===4)&&((this.V4.M[1]+this.M[1])<this.M[1])){this.GY.H(A.abO(
this.GY.M,this.GY.M[1]+28));this.An();}else if((JN.CS===5)&&((this.V4.M[3]+this.
M[1])>this.N.M[1])){this.GY.H(A.abO(this.GY.M,this.GY.M[1]-28));this.An();}if((JN.
CS===6)&&!!this.D2().CF)this.D2().AFV(1);else if((JN.CS===7)&&!!this.D2().Ce)this.
D2().AFV(3);},H4:function(G){switch(this.D2().AhI){case 1:this.Amv(this);break;case
3:this.Aqp(this);break;case 2:this.AA$(this);break;case 0:break;default:A.ab5("%s%e"
,AXq,this.D2().AhI);}},Amv:function(G){var B;(B=this.D2().CF)?B[1].call(B[0],this
):null;},Aqp:function(G){var B;(B=this.D2().Ce)?B[1].call(B[0],this):null;},AA$:
function(G){var B;(B=this.D2().Cf)?B[1].call(B[0],this):null;},L4:function(G){this.
N.IY.L((this.N.IY.AR&0x00FFFFFF)|(100<<24));},E7:function(G){var B;this.PopupTimeout.
Ayl(this);},A$J:function(E){if(this.Text===E)return;this.Text=E;A.pe([this,this.
Bh5],this);},BCn:function(G){var B;this.A$X(this.AzW-1);if(this.AzW<=0){this.PopupTimeout.
Ayl(this);(B=this.ATM)?B[1].call(B[0],this):null;}},A$L:function(E){if(this.Alr===
E)return;this.Alr=E;A.pe([this,this.Bh9],this);},A$w:function(E){if(this.Ak6===E
)return;this.Ak6=E;A.pe([this,this.Bh5],this);},Bo$:function(E){if(this.AKR===E)
return;this.AKR=E;this.AB4(this);this.BzY(this);},AB4:function(G){if((this.AzW!==-
1)&&(this.ALY!==-1)){var BAQ=this.Aue.Format(AXr);this.GY.R(A.abU(this.AKR,BAQ,this.
ALY));}else this.GY.R(this.AKR);this.GY.H(AIg);},Bpb:function(E){if(this.ALY===E
)return;this.ALY=E;this.AB4(this);},A$X:function(E){if(this.AzW===E)return;this.
AzW=E;this.Aue.AGo(E);A.pe([this,this.AB4],this);},BzY:function(G){this.GY.De();
if(this.GY.M[1]<=this.M[1])this.GY.H(A.abO(this.GY.M,28));this.An();},A$Z:function(
E){if(this.A3o===E)return;this.A3o=E;if(E===true)A.pe([this,this.BCZ],this);},BCZ:
function(G){if(!this.NX){this.NX=A._NewObject(A.acs.AD5,0);this.NX.Gh(0);this.NX.
EZ(100);this.NX.OnSetAppearance(this.AcB);this.J(this.NX,0);this.AhZ(this.NX,this.
GY);}this.NX.By(this.ALr);},Bpa:function(E){if(this.ALr===E)return;this.ALr=E;if(
!!this.NX)this.NX.By(this.ALr);},Bqo:function(G){var B;this.N.C1(0);this.Ag4.Aoo(
this);},BoK:function(E){if(this.AUT===E)return;this.AUT=E;},_Init:function(aArg){
C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.Aeo={I:this},0);A.acg.BY._Init.
call(this.V4={I:this},0);A.acg.Text._Init.call(this.GY={I:this},0);A.Core.Timer.
_Init.call(this.PopupTimeout={I:this},0);A.acs.AD6._Init.call(this.AcB={I:this},
0);A.acl.Gp._Init.call(this.Ag4={I:this},0);A.Device.PopupIdToString._Init.call(
this.PopupIdToString={I:this},0);A.Core.Bp._Init.call(this.Aue={I:this},0);this.
__proto__=C.AUR;var B;this.H(Cg);this.Background.H(Fi);this.Background.L(0x88FFFFFF
);this.Background.Y(false);this.Eo.Aq(false);this.Eo.Y(false);this.Aeo.H(AIh);this.
Aeo.L(A.jb.CM);this.V4.H(AIh);this.V4.NF(2);this.V4.L(A.jb.Text);this.GY.H(AIg);
this.GY.Hq(10);this.GY.Jk(true);this.GY.Bo9(0);this.GY.LC(true);this.GY.L(A.jb.Text
);this.PopupTimeout.Qe(0);this.AcB.A$Q(0);this.AcB.A$O(A.jb.AW);this.AcB.A$N(0);
this.AcB.AGD(AHY);this.Ag4.HT(1);this.Ag4.B5=255;this.Ag4.Cy=0;this.IA(this.Eo,-
1);this.J(this.Aeo,0);this.J(this.V4,0);this.J(this.GY,0);this.GY.S(A.aaL(A.fl.Ag
));this.PopupTimeout.MV=[this,this.BCn];this.AcB.A$P(A.aaL(A.ach.Oc));this.AcB.A$M(
A.aaL(A.ach.Oc));this.Ag4.Q=[B=this.N,B.AwW,B.A1l];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Aeo._Done();this.V4._Done();this.GY._Done();this.PopupTimeout.
_Done();this.AcB._Done();this.Ag4._Done();this.PopupIdToString._Done();this.Aue.
_Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.
Aeo._ReInit();this.V4._ReInit();this.GY._ReInit();this.PopupTimeout._ReInit();this.
AcB._ReInit();this.Ag4._ReInit();this.PopupIdToString._ReInit();this.Aue._ReInit(
);this.GY.S(A.aaL(A.fl.Ag));this.CT();},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.NX)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ATM)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aeo)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.V4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GY)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.PopupTimeout)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcB).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Ag4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.PopupIdToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aue)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::PopUpWindow"};C.KZ={Aj:function(Ae
){C.Cn.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(this.Ho){FX=A.jb.Text;
G1=A.jb.Bm;}if(!this.LX){this.Background.L(FX);this.V.L(A.jb.Anw);}else if(this.
QN){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(this.KU){this.Background.
L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}},_Init:function(
aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.KZ;},_className:"Application::DarkThemeMenuItem"
};C.AnL={AdZ:0,_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.
AnL;},_className:"Application::MenuItemPopUp"};C.OverlayMenu={Aa7:function(G){A.
_GetAutoObject(A.Device.Device).Dr(0);},Lx:function(){if(!this.BS){this.BS=A._NewObject(
C.N,0);this.BS.Ce=[this,this.A4l];this.BS.Cf=null;this.BS.CF=[this,this.Aa7];this.
BS.CU(A.aaR(A.acf.Ok));this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.AeW));}return this.
BS;},A4l:function(G){var B;if(!!(C.Cn.isPrototypeOf(B=this.AW)?B:null))(C.Cn.isPrototypeOf(
B=this.AW)?B:null).H4(this);},CD:function(G){},AJr:function(s){this.CD(s);},E7:function(
G){},Azb:function(s){this.E7(s);},_Init:function(aArg){C.AbJ._Init.call(this,aArg
);this.__proto__=C.OverlayMenu;},_className:"Application::OverlayMenu"};C.AQs={Ww:
null,Y$:null,Y3:null,Init:function(aArg){this.Bb(this.Ww);},TJ:function(G){var Aa=(
C.Cn.isPrototypeOf(G)?G:null);if(!Aa)return;if(Aa===this.Y$)A._GetAutoObject(A.Device.
Device).AV(6,true,A.jV,0,[this,this.BDb]);else if(Aa===this.Ww)A._GetAutoObject(
A.Device.Device).AV(9,true,A.jV,0,[this,this.BDw]);else if(Aa===this.Y3)A._GetAutoObject(
C.A7).Cc(4);else throw new Error(AtE);A._GetAutoObject(A.Device.Device).Dr(0);},
BDb:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(
At.PopupState===7))A._GetAutoObject(A.Device.Device).AG1();},BDw:function(G){var
At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))
A._GetAutoObject(A.Device.Device).Ayc();},_Init:function(aArg){C.OverlayMenu._Init.
call(this,aArg);C.KZ._Init.call(this.Ww={I:this},0);C.KZ._Init.call(this.Y$={I:this
},0);C.KZ._Init.call(this.Y3={I:this},0);this.__proto__=C.AQs;this.H(AaD);this.Ww.
H(BC);this.Ww.Aq(true);this.Ww.T(A.aaR(A.acf.BaD));this.Ww.Bh(true);this.Y$.H(HD
);this.Y$.Aq(true);this.Y$.T(A.aaR(A.acf.Bak));this.Y$.Bh(true);this.Y3.H(Pr);this.
Y3.Aq(true);this.Y3.T(A.aaR(A.acf.Tc));this.Y3.Bh(true);this.J(this.Ww,0);this.J(
this.Y$,0);this.J(this.Y3,0);this.Ww.AQ=[this,this.TJ];this.Y$.AQ=[this,this.TJ];
this.Y3.AQ=[this,this.TJ];this.Init(aArg);},_Done:function(){this.__proto__=C.OverlayMenu;
this.Ww._Done();this.Y$._Done();this.Y3._Done();C.OverlayMenu._Done.call(this);}
,_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Ww._ReInit();this.Y$._ReInit(
);this.Y3._ReInit();this.Ww.T(A.aaR(A.acf.BaD));this.Y$.T(A.aaR(A.acf.Bak));this.
Y3.T(A.aaR(A.acf.Tc));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);
if((B=this.Ww)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y$)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Y3)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HomeOverlayMenu"
};C.GN={Aa3:null,OverlayMenu:null,Xa:null,A5f:null,Lm:null,A4V:null,Ak8:null,Ol:
null,AAJ:100,BdN:false,Init:function(aArg){var B;A.zX([this,this.Bgh],[B=A._GetAutoObject(
A.Device.Device),B.AwX,B.Azk],0);A.zX([this,this.Bgc],[B=A._GetAutoObject(A.Device.
Device),B.ATr,B.A1j],0);A.zX([this,this.A4d],[B=A._GetAutoObject(A.Device.Device
),B.AwK,B.Azd],0);A.zX([this,this.BBV],[B=A._GetAutoObject(A.Device.Device),B.AwH
,B.Azc],0);A.zX([this,this.BBW],[B=A._GetAutoObject(A.Device.Device),B.A9G,B.Bce
],0);A.zX([this,this.Aqq],[B=A._GetAutoObject(A.Device.Device),B.ATD,B.A1s],0);A.
zX([this,this.Bgx],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vp],0);A.pe([this
,this.Bgh],this);A.pe([this,this.Bgc],this);A.pe([this,this.Aqq],this);A.pe([this
,this.Bgx],this);this.A5f.Au([B=this.Xa,B.AE9,B.ZI]);this.J(this.Xa,0);this.Bb(this.
Xa);this.BzB(this);},Aj:function(Ae){},Bgc:function(G){var B;if(A._GetAutoObject(
A.Device.Device).AEV){if(!this.Aa3){this.Aa3=A._NewObject(C.As_,0);this.Aa3.H(A.
abJ(this.Aa3.M,this.Xa.M.slice(0,2)));this.Aa3.H(A.abO(this.Aa3.M,this.Xa.M[3]-((
B=this.Aa3.M)[3]-B[1])));this.J(this.Aa3,1);}}else{if(!!this.Aa3)this.HU(this.Aa3
);this.Aa3=null;}},Bgh:function(G){switch(A._GetAutoObject(A.Device.Device).OverlayMenu
){case 0:this.Dr(null);break;case 1:this.Dr(A._NewObject(C.AQs,0));break;case 8:
this.Dr(A._NewObject(C.AMJ,0));break;case 2:this.Dr(A._NewObject(C.AMG,0));break;
case 3:this.Dr(A._NewObject(C.AMN,0));break;case 4:this.Dr(A._NewObject(C.AVa,0)
);break;case 5:this.Dr(A._NewObject(C.AWI,0));break;case 6:this.Dr(A._NewObject(
C.AUM,0));break;case 7:this.Dr(A._NewObject(C.Am0,0));break;case 11:this.Dr(A._NewObject(
C.ANf,0));break;case 12:this.Dr(A._NewObject(C.ANe,0));break;case 9:this.Dr(A._NewObject(
C.ASC,0));break;case 10:this.Dr(A._NewObject(C.ANa,0));break;case 14:this.Dr(A._NewObject(
C.ASy,0));break;case 15:this.Dr(A._NewObject(C.ASz,0));break;case 13:this.Dr(A._NewObject(
C.ASA,0));break;case 16:this.Dr(A._NewObject(C.ANA,0));break;case 17:this.Dr(A._NewObject(
C.AU1,0));break;default:throw new Error(AXs+A._GetAutoObject(A.Device.Device).OverlayMenu.
toFixed());}},Dr:function(E){var B;if(this.OverlayMenu===E)return;if(!!this.OverlayMenu
){A._GetAutoObject(C.W6).Asn(null);this.Ol.Arl(this.OverlayMenu,A._GetAutoObject(
C.Ayf),null,null,[B=this.OverlayMenu,B.Azb],null,true);this.Bb(this.Xa);}this.OverlayMenu=
E;if(!!this.OverlayMenu){this.Ol.Ak_(this.OverlayMenu,A._GetAutoObject(C.Aye),null
,null,null,null,null,[B=this.OverlayMenu,B.AJr],null,false);this.Bb(this.Ol);A._GetAutoObject(
C.W6).Asn(this.OverlayMenu.Lx());}else if(!!this.Lm){this.Bb(this.Ol);A._GetAutoObject(
C.W6).Asn(this.Lm.AkN().Lx());}},AhN:function(E){var B;if(this.Lm===E)return;if(
!!this.Lm){A._GetAutoObject(C.W6).Asn(null);this.Ol.Arl(this.Lm.AkN(),A._GetAutoObject(
C.AfF),null,null,[B=this.Lm.AkN(),B.Azb],null,false);this.Bb(this.Xa);}this.Lm=E;
if(!!this.Lm){this.Ol.Ak_(this.Lm.AkN(),A._GetAutoObject(C.AfF),null,null,null,null
,null,[this,this.Bm8],null,false);this.Bb(this.Ol);A._GetAutoObject(C.W6).Asn(this.
Lm.AkN().Lx());}else if(!!this.OverlayMenu){this.Bb(this.Ol);A._GetAutoObject(C.
W6).Asn(this.OverlayMenu.Lx());}},BzB:function(G){var B;var F;this.J(this.A4V,0);(
F=A._GetAutoObject(C.W6),F.H(A.abO(F.M,((B=this.M)[3]-B[1])-((B=A._GetAutoObject(
C.W6).M)[3]-B[1]))));this.ZY(this.Ol);},A4d:function(G){if(A._GetAutoObject(A.Device.
Device).Am7)switch(A._GetAutoObject(A.Device.Device).Ir){case 4:case 38:case 5:break;
case 39:A._GetAutoObject(C.A7).Acy(4);break;default:if(A._GetAutoObject(A.Device.
Device).Abu<98)A._GetAutoObject(C.A7).Cc(4);}else{this.AAJ=100;this.BdX();}},BBV:
function(G){this.BdX();},BdX:function(){if(!A._GetAutoObject(A.Device.Device).Am7
){if(A._GetAutoObject(A.Device.Device).Abu<=2){if(this.AAJ>2)switch(A._GetAutoObject(
A.Device.Device).Ir){case 38:break;case 4:case 39:A._GetAutoObject(C.A7).Acy(38);
break;default:A._GetAutoObject(C.A7).Cc(38);}}else if(A._GetAutoObject(A.Device.
Device).Abu<=10){if(this.AAJ>10)switch(A._GetAutoObject(A.Device.Device).Ir){case
39:break;case 4:case 38:A._GetAutoObject(C.A7).Acy(39);break;default:A._GetAutoObject(
C.A7).Cc(39);}}else if(A._GetAutoObject(A.Device.Device).Abu<=20){if(this.AAJ>20
)switch(A._GetAutoObject(A.Device.Device).Ir){case 39:break;case 4:case 38:A._GetAutoObject(
C.A7).Acy(39);break;default:A._GetAutoObject(C.A7).Cc(39);}}else switch(A._GetAutoObject(
A.Device.Device).Ir){case 38:case 4:case 39:A._GetAutoObject(C.A7).FD();break;default:;
}this.AAJ=A._GetAutoObject(A.Device.Device).Abu;}},BBW:function(G){switch(A._GetAutoObject(
A.Device.Device).Aq_){case 0:break;case 1:{A._GetAutoObject(A.Device.Device).AV(
40,true,A.jV,0,null);A._GetAutoObject(A.Device.Device).An0(0);}break;case 2:{A._GetAutoObject(
A.Device.Device).AV(75,true,A.jV,0,null);A._GetAutoObject(A.Device.Device).An0(0
);}break;default:A.ab5("%s",AXt+A._GetAutoObject(A.Device.Device).Aq_.toFixed());
}},Aqq:function(G){switch(A._GetAutoObject(A.Device.Device).SyncState){case 1:{A.
_GetAutoObject(A.Device.Device).Dr(0);A._GetAutoObject(C.A7).Cc(5);}break;case 0:
if(A._GetAutoObject(A.Device.Device).Ir===5)A._GetAutoObject(C.A7).Acy(3);break;
default:;}},Bgx:function(G){switch(A._GetAutoObject(A.Device.Device).Qm.Aak){case
0:case 1:case 2:A._GetAutoObject(A.Device.Device).UP(false);break;case 5:{A._GetAutoObject(
A.Device.Device).W4(65535);A._GetAutoObject(A.Device.Device).UP(true);}break;case
3:{A._GetAutoObject(A.Device.Device).W4(255);A._GetAutoObject(A.Device.Device).UP(
true);}break;case 4:{A._GetAutoObject(A.Device.Device).W4(16776960);A._GetAutoObject(
A.Device.Device).UP(true);}break;case 6:{A._GetAutoObject(A.Device.Device).W4(16711935
);A._GetAutoObject(A.Device.Device).UP(true);}break;default:A.ab5("%s",AXu+A._GetAutoObject(
A.Device.Device).Qm.Aak.toFixed());}this.Bo_(A._GetAutoObject(A.Device.Helper).AR5(
));},Bm8:function(G){var B;this.Lm.AkN().CD(this);this.Lm.BCl(this);},Bo_:function(
E){if(this.BdN===E)return;this.BdN=E;if(E){if(A._GetAutoObject(A.Device.Device).
Ir===3)A._GetAutoObject(C.A7).Cc(27);else if(A._GetAutoObject(A.Device.Device).Ir
!==27)A._GetAutoObject(A.Device.Device).AV(111,true,A.jV,0,null);}else if(A._GetAutoObject(
A.Device.Device).Ir===27)A._GetAutoObject(A.Device.Device).AV(112,true,A.jV,0,[this
,this.A1_]);},A1_:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null
);if((!!At&&(At.Id===112))&&(At.PopupState===7))A._GetAutoObject(C.A7).Acy(85);}
,Bl$:function(){return this.Lm;},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);C.Ak8._Init.call(this.Ak8={I:this},0);C.Ol._Init.call(this.Ol={I:this},0);this.
__proto__=C.GN;this.H(Cg);this.Ol.H(Qv);this.J(this.Ol,0);this.Xa=A._NewObject(C.
Xa,0);this.A5f=A._GetAutoObject(C.A7);this.Ak8.AOh=[this,this.Bl$,this.AhN];this.
A4V=A._GetAutoObject(C.W6);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.
P;this.Ak8._Done();this.Ol._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Ak8._ReInit();this.Ol._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Aa3)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.OverlayMenu)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Xa)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.A5f)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Lm)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.A4V)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Ak8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ol)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Content"};C.AbJ={A$_:
null,BS:null,N:null,Cs:null,AnD:null,AnF:null,Q_:null,AnE:null,AnB:null,AnH:null
,AnC:null,DG:function(G){var Fm=0;var X=this.AW;switch(this.Cs.CS){case 6:Fm=2;break;
case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.Q0(X,Fm,0x14
);if(!!X)this.Bb(X);},BcO:function(s){this.DG(s);},Amv:function(G){var D8=(A.Core.
BI.isPrototypeOf(G)?G:null);if(D8.AcJ&&(this.D2().As5===false))return;A.pe(this.
D2().CF,this);},AJE:function(s){this.Amv(s);},Aqp:function(G){var D8=(A.Core.BI.
isPrototypeOf(G)?G:null);if(D8.AcJ&&(this.D2().ZX===false))return;A.pe(this.D2().
Ce,this);},AJG:function(s){this.Aqp(s);},H4:function(G){if(this.Q_.AcJ)return;},
AlM:function(s){this.H4(s);},AA$:function(G){var D8=(A.Core.BI.isPrototypeOf(G)?
G:null);if(D8.AcJ&&(this.D2().W9===false))return;A.pe(this.D2().Cf,this);},AJF:function(
s){this.AA$(s);},D2:function(){if(!!this.Lx())return this.BS;else return this.N;
},Lx:function(){return this.BS;},Gv:function(E){this.A$_=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);C.N._Init.call(this.N={I:this},0);A.Core.BI._Init.
call(this.Cs={I:this},0);A.Core.BI._Init.call(this.AnD={I:this},0);A.Core.BI._Init.
call(this.AnF={I:this},0);A.Core.BI._Init.call(this.Q_={I:this},0);A.Core.BI._Init.
call(this.AnE={I:this},0);A.Core.BI._Init.call(this.AnB={I:this},0);A.Core.BI._Init.
call(this.AnH={I:this},0);A.Core.BI._Init.call(this.AnC={I:this},0);this.__proto__=
C.AbJ;this.H([0,0,C.Atc[0],C.Atc[1]]);this.N.H(Vi);this.N.Aq(false);this.N.Y(false
);this.Cs.Filter=147;this.AnD.Filter=26;this.AnF.Filter=28;this.Q_.Filter=1;this.
AnE.Filter=27;this.AnB.Filter=44;this.AnH.Filter=9;this.AnC.Filter=42;this.J(this.
N,0);this.Cs.BJ=[this,this.BcO];this.Cs.D3=[this,this.BcO];this.AnD.BJ=[this,this.
AJE];this.AnD.D3=[this,this.AJE];this.AnF.BJ=[this,this.AJG];this.AnF.D3=[this,this.
AJG];this.Q_.BJ=[this,this.AlM];this.Q_.D3=[this,this.AlM];this.AnE.BJ=[this,this.
AJF];this.AnE.D3=[this,this.AJF];this.AnB.BJ=[this,this.AJE];this.AnB.D3=[this,this.
AJE];this.AnH.BJ=[this,this.AJG];this.AnH.D3=[this,this.AJG];this.AnC.BJ=[this,this.
AJF];this.AnC.D3=[this,this.AJF];},_Done:function(){this.__proto__=A.Core.P;this.
N._Done();this.Cs._Done();this.AnD._Done();this.AnF._Done();this.Q_._Done();this.
AnE._Done();this.AnB._Done();this.AnH._Done();this.AnC._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.N._ReInit();this.Cs.
_ReInit();this.AnD._ReInit();this.AnF._ReInit();this.Q_._ReInit();this.AnE._ReInit(
);this.AnB._ReInit();this.AnH._ReInit();this.AnC._ReInit();},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.A$_)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.BS)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.N)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnD)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AnF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q_
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnE)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AnB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnH)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AnC)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Dialog"
};C.Aye={_Init:function(){A.acl.AHl._Init.call(this,0);this.Ks=0x22;this.Aes=true;
this.AvD=4;},_ReInit:function(){},_variants:function(){return this;},_this:null};
C.Ayf={_Init:function(){A.acl.AHl._Init.call(this,0);this.Ks=0x22;this.Aes=true;
this.AvD=5;},_ReInit:function(){},_variants:function(){return this;},_this:null};
C.AVL={Su:function(){var B;var Ao=(A.acl.Afy.isPrototypeOf(B=A.acl.AeI.Su.call(this
))?B:null);if(!Ao)throw new Error(AtF);Ao.Cr.Cy=100;return Ao;},St:function(){var
B;var Ao=(A.acl.AxY.isPrototypeOf(B=A.acl.AeI.St.call(this))?B:null);if(!Ao)throw new
Error(AtF);Ao.E4.B5=100;return Ao;},_Init:function(aArg){A.acl.AeI._Init.call(this
,aArg);this.__proto__=C.AVL;},_className:"Application::ShadeTransition"};C.Ans={
Ahu:null,Th:null,HW:null,DT:null,AnimalId:-1,GroupId:-1,ADM:true,Dh:function(E){
C.BT.Dh.call(this,E);this.Th.L(E);this.HW.L(E);this.Ahu.L(E);},OnSetAnimalId:function(
E){if(this.AnimalId===E)return;this.AnimalId=E;if(E<0)this.HW.R(A.aaR(A.acf.AfA)
);else this.HW.R(E.toFixed());},Acs:function(E){if(this.GroupId===E)return;this.
GroupId=E;if(E<0)this.Th.R(A.aaR(A.acf.AfA));else this.Th.R(E.toFixed());},DY:function(
G){},NL:function(s){this.DY(s);},A$d:function(E){if(this.ADM===E)return;this.ADM=
E;this.Th.Y(this.ADM);this.Ahu.Y(this.ADM);},_Init:function(aArg){C.BT._Init.call(
this,aArg);A.acg.Ap._Init.call(this.Ahu={I:this},0);A.acg.Text._Init.call(this.Th={
I:this},0);A.acg.Text._Init.call(this.HW={I:this},0);C.DT._Init.call(this.DT={I:
this},0);this.__proto__=C.Ans;this.Ahu.H(AXv);this.Th.H(AXw);this.Th.A6(0x11);this.
Th.R(A.aaR(A.acf.AfA));this.HW.H(AXx);this.HW.A6(0x11);this.HW.R(A.aaR(A.acf.AfA
));this.DT.H(AXy);this.J(this.Ahu,0);this.J(this.Th,0);this.J(this.HW,0);this.J(
this.DT,0);this.Ahu.Ax(A.aaL(A.ach.ARg));this.Th.S(A.aaL(A.fl.Ag));this.HW.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.BT;this.Ahu._Done();this.Th._Done(
);this.HW._Done();this.DT._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT.
_ReInit.call(this);this.Ahu._ReInit();this.Th._ReInit();this.HW._ReInit();this.DT.
_ReInit();this.Th.R(A.aaR(A.acf.AfA));this.HW.R(A.aaR(A.acf.AfA));this.Th.S(A.aaL(
A.fl.Ag));this.HW.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BT._Mark.call(this
,D);if((B=this.Ahu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Th)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.HW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::HeaderIds"};C.ADW={Init:function(
aArg){var B;A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.Helper).W,B.Asj,B.S5
],0);A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.Helper).W,B.A90,B.An7],0);
A.zV([this,this.NL],A._GetAutoObject(A.Device.Helper).W,0);A.zX([this,this.NL],[
B=A._GetAutoObject(A.Device.Helper).W,B.Qc,B.EG],0);A.zX([this,this.NL],[B=A._GetAutoObject(
A.Device.Helper).W,B.A_B,B.AxU],0);A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.
Helper).W,B.A9R,B.Afn],0);A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.Helper
).W,B.A9S,B.UN],0);A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.Helper).W,B.
A9V,B.Afq],0);A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.Helper).W,B.A9Z,B.
Afs],0);A.pe([this,this.NL],this);},Dh:function(E){C.Ans.Dh.call(this,E);this.DT.
Dh(E);},DY:function(G){if(A._GetAutoObject(A.Device.Helper).W.ArE()){this.Acs(A.
_GetAutoObject(A.Device.Helper).W.LocationId);this.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.VisualId);}else{this.Acs(-1);this.OnSetAnimalId(-1);}this.DT.
EG(A._GetAutoObject(A.Device.Helper).W.AnimalType);this.DT.AFG(A._GetAutoObject(
A.Device.Helper).W.WorstAssessment);this.DT.Afn(A._GetAutoObject(A.Device.Helper
).W.IsAlarm);this.DT.UN(A._GetAutoObject(A.Device.Helper).W.IsFever);this.DT.Afq(
A._GetAutoObject(A.Device.Helper).W.IsWatch);this.DT.Afs(A._GetAutoObject(A.Device.
Helper).W.LastTemperature);},_Init:function(aArg){C.Ans._Init.call(this,aArg);this.
__proto__=C.ADW;this.Init(aArg);},_className:"Application::HeaderSelectedAnimalIds"
};C.Kv={Ah_:A.abi(3,A.jV,null),BL:A.abi(3,0,{0:7,1:30,2:90}),AnP:3,Dx:function(){
if(this.AnP<3)return this.AnP;else return 3;},C9:function(aIndex){if((aIndex>=3)||(
aIndex>=this.AnP))return-1;return this.BL.Get(aIndex);},Ge:function(aIndex){if((
aIndex>=3)||(aIndex>=this.AnP))return AXz;return this.Ah_.Get(aIndex);},D0:function(
A8){var O=0;while((O<3)&&(O<=this.AnP)){if(this.BL.Get(O)===A8)return O;O=O+1;}return-
1;},H$:function(){var O=0;var max=-1;while((O<3)&&(O<=this.AnP)){if(this.BL.Get(
O)>max)max=this.BL.Get(O);O=O+1;}return max;},_Init:function(aArg){C.AC._Init.call(
this,aArg);(this.Ah_=[]).__proto__=C.Kv.Ah_;(this.BL=[]).__proto__=C.Kv.BL;this.
__proto__=C.Kv;this.Ah_.Set(0,A.aaR(A.acf.A8C));this.Ah_.Set(1,A.aaR(A.acf.A8A));
this.Ah_.Set(2,A.aaR(A.acf.A8B));},_ReInit:function(){C.AC._ReInit.call(this);this.
Ah_.Set(0,A.aaR(A.acf.A8C));this.Ah_.Set(1,A.aaR(A.acf.A8A));this.Ah_.Set(2,A.aaR(
A.acf.A8B));},_className:"Application::Days"};C.AVI={Am2:null,BX:null,Rn:null,QX:
null,Ba3:A.jV,Init:function(aArg){var B;this.V.R(A.aaR(A.acf.Undertemperature));
A.zX([this,this.BCH],[B=A._GetAutoObject(A.Device.Device),B.Asi,B.AtX],0);},Bl:function(
aSize){},Aj:function(Ae){var B;var F;C.Dv.Aj.call(this,Ae);var Fz=((Ae&0x20)===0x20
);var GH=this.Bo.Bw;this.BX.L(A.jb.Bm);if(!!this.Q)this.BX.R(((AXA+A._GetAutoObject(
A.Device.Converter).Alp((F=this.Q,F[1].call(F[0]))))+CK)+A._GetAutoObject(A.acj.
Temperature).Amc());this.Ia.Y((this.AM<A._GetAutoObject(A.Device.Helper).A7Z())&&(
Fz||GH));},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));
},Km:function(G){var F;var BR=this.AM;C.Dv.Km.call(this,G);if(this.AM<A._GetAutoObject(
A.Device.Helper).A7Z()){this.By(this.AM+10);if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}},Kh:function(G){var F;var BR=this.
AM;C.Dv.Kh.call(this,G);this.By(this.AM-10);if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},A$S:function(E){if(this.Ba3===E)return;
this.Ba3=E;this.An();},BCH:function(G){this.An();},_Init:function(aArg){C.Dv._Init.
call(this,aArg);A.acg.AL._Init.call(this.Am2={I:this},0);C.CG._Init.call(this.BX={
I:this},0);A.acg.AL._Init.call(this.Rn={I:this},0);A.acg.Ap._Init.call(this.QX={
I:this},0);this.__proto__=C.AVI;this.H(Vh);this.Background.H(Vh);this.V.H(AtG);this.
V.L(A.jb.Bm);this.Am2.H(AXB);this.Am2.L(A.jb.AfR);this.HA.H(AXC);this.BX.H(AXD);
this.BX.A6(0x12);this.BX.L(A.jb.Text);this.Ia.H(AXE);this.Rn.H(AXF);this.Rn.L(A.
jb.E5);this.QX.H(AXG);this.J(this.Am2,-2);this.J(this.BX,-1);this.J(this.Rn,0);this.
J(this.QX,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.BX.S(A.aaL(
A.fl.EN));this.BX.AZ(A.aaL(A.fl.Ag));this.QX.Ax(A.aaL(A.ach.AEa));this.Init(aArg
);},_Done:function(){this.__proto__=C.Dv;this.Am2._Done();this.BX._Done();this.Rn.
_Done();this.QX._Done();C.Dv._Done.call(this);},_ReInit:function(){C.Dv._ReInit.
call(this);this.Am2._ReInit();this.BX._ReInit();this.Rn._ReInit();this.QX._ReInit(
);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.BX.S(A.aaL(A.fl.EN));this.
BX.AZ(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.
Am2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BX)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Rn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.QX)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::SettingsItemUndertemperature"};C.Aok={Q:null
,Ajq:null,Init:function(aArg){var B;A.zX([this,this.BcL],[B=A._GetAutoObject(A.Device.
Device),B.AE9,B.Bb9],0);A.pe([this,this.BcL],this);},Au:function(E){if(A.aaZ(this.
Q,E))return;this.Q=E;},Acy:function(AlR){A._GetAutoObject(A.Device.Device).ZI(AlR
);},ALe:function(G){if(this.K&&this.K.ALe)return this.K.ALe.apply(this,arguments
);else return C.Aok.BcS.apply(this,arguments);},BcS:function(G){var F;if(!this.Q
){A.ab5("%s",AXH);return;}var Bz=null;if(this.Ajq.Contains(A._GetAutoObject(A.Device.
Device).Ir)){Bz=this.Ajq.A$8();while(!!Bz&&(Bz.AoA!==A._GetAutoObject(A.Device.Device
).Ir))Bz=this.Ajq.A$8();}if(!Bz)Bz=this.BBf(A._GetAutoObject(A.Device.Device).Ir
);(F=this.Q,F[2].call(F[0],Bz));},BcL:function(s){this.ALe(s);},BBf:function(AlR
){var Bz=null;switch(AlR){case 0:case 1:Bz=A._NewObject(C.AVR,0);break;case 2:Bz=
A._NewObject(C.Yl,0);break;case 3:Bz=A._NewObject(C.Av_,0);break;case 53:Bz=A._NewObject(
C.AWw,0);break;case 77:Bz=A._NewObject(C.NewMenu,0);break;case 27:Bz=A._NewObject(
C.ASS,0);break;case 6:Bz=A._NewObject(C.ASr,0);break;case 16:Bz=A._NewObject(C.AOp
,0);break;case 22:Bz=A._NewObject(C.AWr,0);break;case 17:Bz=A._NewObject(C.AV8,0
);break;case 42:Bz=A._NewObject(C.AOm,0);break;case 87:Bz=A._NewObject(C.AVi,0);
break;case 88:Bz=A._NewObject(C.AVh,0);break;case 89:Bz=A._NewObject(C.AWm,0);break;
case 95:Bz=A._NewObject(C.AWp,0);break;case 23:Bz=A._NewObject(C.AWP,0);break;case
18:Bz=A._NewObject(C.AOD,0);break;case 19:Bz=A._NewObject(C.AVj,0);break;case 37:
Bz=A._NewObject(C.ARS,0);break;case 76:Bz=A._NewObject(C.AUZ,0);break;case 63:Bz=
A._NewObject(C.AOB,0);break;case 64:Bz=A._NewObject(C.AOC,0);break;case 82:Bz=A.
_NewObject(C.AOA,0);break;case 83:Bz=A._NewObject(C.AOy,0);break;case 92:Bz=A._NewObject(
C.AOw,0);break;case 93:Bz=A._NewObject(C.AOz,0);break;case 65:Bz=A._NewObject(C.
AOx,0);break;case 5:Bz=A._NewObject(C.AV1,0);break;case 4:Bz=A._NewObject(C.Aeu,
0);break;case 39:Bz=A._NewObject(C.ANX,0);break;case 38:Bz=A._NewObject(C.AOe,0);
break;case 28:Bz=A._NewObject(C.WV,0);break;case 7:Bz=A._NewObject(C.Aro,0);break;
case 81:Bz=A._NewObject(C.AOK,0);break;case 31:Bz=A._NewObject(C.Asb,0);break;case
78:Bz=A._NewObject(C.ASQ,0);break;case 34:Bz=A._NewObject(C.AME,0);break;case 35:
Bz=A._NewObject(C.ManualActionScanScreen,0);break;case 32:Bz=A._NewObject(C.SetTransponderScreen
,0);break;case 45:Bz=A._NewObject(C.SetSaveTransponderScreen,0);break;case 49:Bz=
A._NewObject(C.NewAnimalSetTransponderScreen,0);break;case 55:Bz=A._NewObject(C.
NewAnimalsSetTransponderScreen,0);break;case 79:Bz=A._NewObject(C.MotherScanScreen
,0);break;case 80:Bz=A._NewObject(C.SetSaveNaisIdScreen,0);break;case 8:Bz=A._NewObject(
C.GM,0);break;case 9:Bz=A._NewObject(C.Jd,0);break;case 24:Bz=A._NewObject(C.AMV
,0);break;case 10:Bz=A._NewObject(C.AmY,0);break;case 21:Bz=A._NewObject(C.AMZ,0
);break;case 11:Bz=A._NewObject(C.AMY,0);break;case 29:Bz=A._NewObject(C.Avl,0);
break;case 48:Bz=A._NewObject(C.AMX,0);break;case 30:Bz=A._NewObject(C.AMW,0);break;
case 12:Bz=A._NewObject(C.AMU,0);break;case 40:Bz=A._NewObject(C.AMT,0);break;case
14:Bz=A._NewObject(C.AOc,0);break;case 13:Bz=A._NewObject(C.AOd,0);break;case 20:
Bz=A._NewObject(C.AWG,0);break;case 41:Bz=A._NewObject(C.AWF,0);break;case 43:Bz=
A._NewObject(C.APl,0);break;case 44:Bz=A._NewObject(C.APk,0);break;case 61:Bz=A.
_NewObject(C.AOJ,0);break;case 62:Bz=A._NewObject(C.AOI,0);break;case 46:Bz=A._NewObject(
C.AS5,0);break;case 47:Bz=A._NewObject(C.AS4,0);break;case 85:Bz=A._NewObject(C.
AWV,0);break;case 86:Bz=A._NewObject(C.AWU,0);break;case 71:Bz=A._NewObject(C.AS0
,0);break;case 72:Bz=A._NewObject(C.ASZ,0);break;case 74:Bz=A._NewObject(C.ANC,0
);break;case 90:Bz=A._NewObject(C.AU2,0);break;case 73:Bz=A._NewObject(C.AVk,0);
break;case 51:Bz=A._NewObject(C.AMI,0);break;case 52:Bz=A._NewObject(C.AMH,0);break;
case 15:Bz=A._NewObject(C.AU9,0);break;case 60:Bz=A._NewObject(C.AV7,0);break;case
69:Bz=A._NewObject(C.ASp,0);break;case 70:Bz=A._NewObject(C.ASo,0);break;case 26:
Bz=A._NewObject(C.AST,0);break;case 54:Bz=A._NewObject(C.ASP,0);break;case 25:Bz=
A._NewObject(C.AOX,0);break;case 66:Bz=A._NewObject(C.AOY,0);break;case 59:Bz=A.
_NewObject(C.AOW,0);break;case 58:Bz=A._NewObject(C.AOZ,0);break;case 56:Bz=A._NewObject(
C.AO0,0);break;case 57:Bz=A._NewObject(C.Arr,0);break;case 68:Bz=A._NewObject(C.
AO1,0);break;case 67:Bz=A._NewObject(C.AOU,0);break;case 84:Bz=A._NewObject(C.AM1
,0);break;case 33:Bz=A._NewObject(C.WeightListScreen,0);break;case 36:Bz=A._NewObject(
C.AnimalSingleInfoScreen,0);break;case 50:Bz=A._NewObject(C.AnimalMultiInfoScreen
,0);break;case 75:Bz=A._NewObject(C.ANc,0);break;case 91:Bz=A._NewObject(C.AWa,0
);break;case 94:Bz=A._NewObject(C.AqV,0);break;default:throw new Error(AXI);}if(
!!Bz)Bz.AoA=AlR;return Bz;},Cc:function(AlR){var F;if(!(F=this.Q,F[1].call(F[0])
))A.ab5("%s",AXJ);else this.Ajq.BpC((F=this.Q,F[1].call(F[0])));A._GetAutoObject(
A.Device.Device).ZI(AlR);},FD:function(){var Bg5=3;var Bg4=this.Ajq.Bpr();if(!!Bg4
)Bg5=Bg4.AoA;else A.ab5("%s",AXK);A._GetAutoObject(A.Device.Device).ZI(Bg5);},_Init:
function(aArg){C.Bas._Init.call(this.Ajq={I:this},0);this.__proto__=C.Aok;this.Init(
aArg);var Kd=this._variants();if(Kd){this.K={};Kd._Init.call(this,aArg);}A.h7++;
},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=null;this.Ajq.
_Done();A.h7--;},_ReInit:function(){this.Ajq._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ajq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:function(){return A.
aco.Aok._variants();},K:null,I:null,_cycle:0,_observers:null,_className:"Application::ScreenLoaderClass"
};C.A7={_Init:function(){C.Aok._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AGT={Ie:null,YQ:null,AfB:null,Aa_:null,MX:
null,Az3:1,RatingMode:0,RatedAttribute:0,CT:function(){this.YQ.R(this.Bex(this.RatedAttribute
));this.ALj(this);},Aj:function(Ae){this.MX.R(A._GetAutoObject(A.Device.Helper).
M1(A.aaR(A.acf.ASG),NK,this.Az3.toFixed()));if(this.RatingMode===1)this.MX.Y(true
);else this.MX.Y(false);},CD:function(G){var B;C.AB.CD.call(this,G);if(A._GetAutoObject(
A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HP().toFixed(),0,null);this.Ie.Gu();this.Ie.OnSetAnimalId(A.
_GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.Helper).Ax9(this.
Ie,5);A.zX([this,this.ALj],[B=A._GetAutoObject(A.Device.Device),B.ATA,B.A1p],0);
A.zX([this,this.ALj],[B=A._GetAutoObject(A.Device.Helper).W,B.Qc,B.EG],0);A.pe([
this,this.ALj],this);},Atk:function(G){var a=this.AKZ(this.RatedAttribute);this.
Bhj();this.Az3=this.Az3-1;this.An();if(!a)this.ASN();else this.S4(a);},Xf:function(
G){var a=this.BeF(this.RatedAttribute);this.Bhj();this.Az3=this.Az3+1;this.An();
if(!a)this.A80();else this.S4(a);},AKZ:function(NN){if(!this.RatingMode)return 0;
else if(this.RatingMode===1)switch(NN){case 1:return 2;case 4:return 1;case 3:return 4;
default:return 0;}else throw new Error(AIi);},BeF:function(NN){if(!this.RatingMode
)return 0;else if(this.RatingMode===1)switch(NN){case 2:return 1;case 1:return 4;
case 4:return 3;default:return 0;}else throw new Error(AIi);},S4:function(E){if(
this.RatedAttribute===E)return;this.RatedAttribute=E;this.YQ.R(this.Bex(E));this.
DM(E);this.AfB.Aoa(this.Ie.Bkj(E));if(!this.AKZ(E)){if(this.AR1())this.N.Cu(A.aaL(
A.ach.AeZ));else this.N.Cu(null);}else this.N.Cu(A.aaL(A.ach.AeW));},Bex:function(
NN){return this.Aa_.BU(NN);},BBe:function(NN){if(!!NN){var a=this.AKZ(NN);if(!a)
return A.jV;else return this.Bey(a);}else return A.jV;},BBc:function(NN){if(!!NN
){var a=this.BeF(NN);if(!a)return A.jV;else return this.Bey(a);}else return A.jV;
},ASN:function(){},A80:function(){},A70:function(){return null;},Bey:function(NN
){return this.Aa_.LJ(NN);},Bhj:function(){if(!!this.RatedAttribute)this.Ie.Bqc(this.
RatedAttribute,this.AfB.A4);},ALj:function(G){if(this.AR1())this.RatingMode=A._GetAutoObject(
A.Device.Device).RatingMode;else this.RatingMode=0;this.S4(2);this.DM(this.RatedAttribute
);this.An();},AdR:function(G){A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(
4);},Alk:function(G){var a=this.AKZ(this.RatedAttribute);if(!a){if(this.AR1())this.
AdR(this);}else this.ASN();},DM:function(NN){this.N.HB(this.BBe(NN));if(!!this.N.
Aot){this.N.C5(null);this.N.O8(true);}else{this.N.C5(A.aaL(A.ach.AeW));this.N.O8(
false);}this.N.CU(this.BBc(NN));if(!!this.N.Aov){this.N.C6(null);this.N.O9(true);
}else{this.N.C6(this.A70());this.N.O9(false);}},AR1:function(){switch(A._GetAutoObject(
A.Device.Helper).W.AnimalType){case 0:case 2:return true;case 1:return false;default:
A.ab5("%s%e",AlF,A._GetAutoObject(A.Device.Helper).W.AnimalType);}return false;}
,_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.Text._Init.call(this.YQ={
I:this},0);C.Rating._Init.call(this.AfB={I:this},0);A.Device.RatedAttributeToString.
_Init.call(this.Aa_={I:this},0);A.acg.Text._Init.call(this.MX={I:this},0);this.__proto__=
C.AGT;this.Background.L(A.jb.CM);this.N.Y(true);this.Du(C.IV);this.YQ.H(AXL);this.
YQ.LC(true);this.YQ.L(A.jb.Text);this.AfB.H(AXM);this.MX.H(AXN);this.MX.A6(0x14);
this.MX.R(A.aaR(A.acf.ASG));this.MX.L(A.jb.Text);this.J(this.YQ,0);this.J(this.AfB
,0);this.J(this.MX,0);this.Bb(this.AfB);this.N.CF=[this,this.Atk];this.N.Cf=[this
,this.Alk];this.N.Ce=[this,this.Xf];this.YQ.S(A.aaL(A.fl.Ag));this.AfB.AQ=[this,
this.Xf];this.MX.S(A.aaL(A.fl.Ag));this.Ie=A._NewObject(A.Device.Rating,0);},_Done:
function(){this.__proto__=C.AB;this.YQ._Done();this.AfB._Done();this.Aa_._Done();
this.MX._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.YQ._ReInit();this.AfB._ReInit();this.Aa_._ReInit();this.MX._ReInit();this.
MX.R(A.aaR(A.acf.ASG));this.YQ.S(A.aaL(A.fl.Ag));this.MX.S(A.aaL(A.fl.Ag));this.
CT();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Ie)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.YQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AfB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aa_)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.MX)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RateScreen"
};C.H6={Z:null,Gender:null,AnimalType:null,Breed:null,Js:null,PL:null,AtA:null,B1:
null,Dc:null,Da:null,CJ:null,Gq:null,Ji:null,Ay:null,D5:null,KX:0,Init:function(
aArg){A.zX([this,this.BcM],this.B1.Q,0);A.pe([this,this.BcM],this);A.pe([this,this.
ABJ],this);},Aj:function(Ae){C.AB.Aj.call(this,Ae);A._GetAutoObject(A.Device.Helper
).AN$(this.Z);},DG:function(G){var B;var Fm=0;var X=this.AW;switch(this.Cs.CS){case
6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.
Q0(X,Fm,0x415);if(!!X)this.Bb(X);if(!!X&&((X.U&0x400)===0x400))this.Z.HN(X,true,
null,null);this.ABJ(this);},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1))[3
]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},Afi:function(
E){if(this.KX===E)return;this.KX=E;A.abo([this,this.AwI,this.Afi],0);},ABJ:function(
G){var B;var G3=(C.Cn.isPrototypeOf(B=this.AW)?B:null);this.N.HB(A.jV);this.N.C5(
A.aaL(A.ach.E6));this.N.CF=[this,this.AJD];if(!!G3&&!!G3.AmU){this.N.E8(A.jV);this.
N.JJ.C1(255);this.N.Asu(G3.Arw);this.N.Cu(G3.Awg);this.N.Cf=G3.AmU;}else{this.N.
E8(A.jV);this.N.Cu(null);this.N.Cf=null;}if(!!G3&&!!G3.AgT){this.N.CU(G3.Ayp);this.
N.GZ.C1(G3.AxX);this.N.An3(G3.Anm);this.N.C6(G3.ArO);this.N.Ce=G3.AgT;}else this.
AuY();},AgE:function(G){A.ab5("%s",AyN);},Azn:function(s){this.AgE(s);},Ez:function(
G){A.ab5("%s",AyN);},AJD:function(s){this.Ez(s);},AuY:function(){A.ab5("%s",AlG);
},Amt:function(G){A.ab5("%s",AyN);},Adf:function(s){this.Amt(s);},JT:function(Ah
){this.Bb(Ah);this.Z.HN(Ah,true,null,null);this.Z.VV(null,null);},Aql:function(G
){var F;this.Da.AhR(A._GetAutoObject(A.Device.Helper).AbR((F=this.B1.Q,F[1].call(
F[0]))));},BcM:function(s){this.Aql(s);},AwI:function(){return this.KX;},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Gender.
_Init.call(this.Gender={I:this},0);C.AnimalType._Init.call(this.AnimalType={I:this
},0);C.Breed._Init.call(this.Breed={I:this},0);C.Va._Init.call(this.Js={I:this},
0);A.Device.Nl._Init.call(this.PL={I:this},0);A.Device.K_._Init.call(this.AtA={I:
this},0);C.BW._Init.call(this.B1={I:this},0);C.BW._Init.call(this.Dc={I:this},0);
C.Ali._Init.call(this.Da={I:this},0);C.Aya._Init.call(this.CJ={I:this},0);C.Atf.
_Init.call(this.Gq={I:this},0);C.Z6._Init.call(this.Ji={I:this},0);C.Ay._Init.call(
this.Ay={I:this},0);C.D5._Init.call(this.D5={I:this},0);this.__proto__=C.H6;var B;
this.N.Y(true);this.Du(C.IV);this.Z.H(Fi);this.Z.J6(1);this.KX=A._GetAutoObject(
A.Device.Helper).AbR(this.AnimalType.Q);this.B1.H(AlH);this.B1.Af(true);this.B1.
T(A.aaR(A.acf.AfQ));this.Dc.H(AyO);this.Dc.Af(true);this.Dc.T(A.aaR(A.acf.AfL));
this.Da.H(Ao0);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KX));this.Da.Gh(1000);this.
Da.EZ(99000);this.Da.AhR(A._GetAutoObject(A.Device.Helper).AbR(this.AnimalType.Q
));this.CJ.H(Ain);this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.Gq.H(AXO);
this.Gq.Af(true);this.Gq.T(A.aaR(A.acf.Js));this.Ji.H(AIj);this.Ji.Af(true);this.
Ji.T(A.aaR(A.acf.AGQ));this.Ay.H(AyP);this.J(this.Z,0);this.J(this.B1,0);this.J(
this.Dc,0);this.J(this.Da,0);this.J(this.CJ,0);this.J(this.Gq,0);this.J(this.Ji,
0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.Gender.Me(A._GetAutoObject(A.
Device.Helper).W);this.AnimalType.Me(A._GetAutoObject(A.Device.Helper).W);this.Breed.
Me(A._GetAutoObject(A.Device.Helper).W);this.Js.Me(A._GetAutoObject(A.Device.Helper
).W);this.B1.Au([B=this.AnimalType,B.Cb,B.Cd]);this.B1.CI(this.AnimalType);this.
Dc.Au([B=this.Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.Da.Au([this,this.AwI
,this.Afi]);this.CJ.FU([this,this.D2,this.Gv]);this.CJ.Lz([B=this.CJ,B.F0]);this.
CJ.KF(A.aaL(A.ach.Edit));this.CJ.Au([B=this.Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed
);this.CJ.An2(this.PL);this.Gq.FU([this,this.D2,this.Gv]);this.Gq.Lz([B=this.Gq,
B.F0]);this.Gq.KF(A.aaL(A.ach.Edit));this.Gq.Au([B=this.Js,B.Cb,B.Cd]);this.Gq.CI(
this.Js);this.Gq.An2(this.AtA);this.Ji.FU([this,this.D2,this.Gv]);this.Ji.KF(A.aaL(
A.ach.Edit));this.Ji.CI(this.D5);this.Ji.Afu([B=A._GetAutoObject(A.Device.Helper
).W,B.AwS,B.O7]);this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.Z._Done(
);this.Gender._Done();this.AnimalType._Done();this.Breed._Done();this.Js._Done();
this.PL._Done();this.AtA._Done();this.B1._Done();this.Dc._Done();this.Da._Done();
this.CJ._Done();this.Gq._Done();this.Ji._Done();this.Ay._Done();this.D5._Done();
C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.Z._ReInit(
);this.Gender._ReInit();this.AnimalType._ReInit();this.Breed._ReInit();this.Js._ReInit(
);this.PL._ReInit();this.AtA._ReInit();this.B1._ReInit();this.Dc._ReInit();this.
Da._ReInit();this.CJ._ReInit();this.Gq._ReInit();this.Ji._ReInit();this.Ay._ReInit(
);this.D5._ReInit();this.B1.T(A.aaR(A.acf.AfQ));this.Dc.T(A.aaR(A.acf.AfL));this.
Da.T(A.aaR(A.acf.KX));this.CJ.T(A.aaR(A.acf.Breed));this.Gq.T(A.aaR(A.acf.Js));this.
Ji.T(A.aaR(A.acf.AGQ));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Js)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PL
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AtA)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dc)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Da)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Gq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ji)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.D5
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalDataScreen"};C.
WV={AzC:false,L4:function(G){if(A._GetAutoObject(A.Device.Device).Am.Lr())A._GetAutoObject(
A.Device.Device).AV(41,true,A._GetAutoObject(A.Device.Device).Am.HP().toFixed(),
0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(A.Device.Helper
).AqY(A._GetAutoObject(A.Device.Helper).W);},AuY:function(){this.N.CU(A.jV);this.
N.C6(A.aaL(A.ach.AEe));this.N.Ce=[this,this.Azn];},CD:function(G){if(!this.AzC){
this.AzC=true;A.pe([this,this.Adf],this);}else C.Asb.CD.call(this,G);},Amt:function(
G){A._GetAutoObject(C.A7).Cc(49);},_Init:function(aArg){C.Asb._Init.call(this,aArg
);this.__proto__=C.WV;this.IA(this.Ay,-1);},_className:"Application::NewAnimalManualDataScreen"
};C.IV={_Init:function(aArg){C.ADW._Init.call(this,aArg);this.__proto__=C.IV;this.
A$d(false);},_className:"Application::HeaderSelectedAnimalId"};C.Jd={Filter:null
,Gender:null,AnimalType:null,Transponder:null,Ep:null,Z:null,NI:null,Pj:null,Mg:
null,Pk:null,LK:null,ON:null,R9:null,OO:null,R_:null,N1:null,JZ:null,It:null,JK:
null,KE:null,SC:null,Pl:null,OP:null,Qg:null,Ay:null,AyC:0,AyB:0,Avj:0,Avi:0,Asa:
0,Atr:0,AvV:0,AvW:0,AmX:false,AoG:false,Init:function(aArg){A.zX([this,this.Av1]
,this.JZ.Q,0);A.zX([this,this.Avo],this.It.Q,0);A.zX([this,this.Brq],this.JK.Q,0
);A.zX([this,this.BlE],this.KE.Q,0);A.zX([this,this.BrV],this.LK.Q,0);A.zX([this
,this.BrU],this.Mg.Q,0);A.zX([this,this.Bio],this.N1.Q,0);A.zX([this,this.Bin],this.
OO.Q,0);this.Bb(this.NI);},DG:function(G){var Fm=0;var X=this.AW;switch(this.Cs.
CS){case 6:Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;
}X=this.Q0(X,Fm,0x414);if(!!X)this.Bb(X);this.Na(this);},CD:function(G){if(!!A._GetAutoObject(
A.Device.Device).Am.Filter)this.Bk(A._GetAutoObject(A.Device.Device).Am.Filter.Fc(
));else this.Bk(A._NewObject(A.Device.Filter,0));},Ez:function(G){A._GetAutoObject(
C.A7).FD();},ALd:function(G){var El=(C.AeM.isPrototypeOf(G)?G:null);if(!El)return;
var Aw=this.Filter.DH(El.Eg,El.Operator);if(!!Aw){this.Filter.MZ(Aw);A.abo([this
,this.Ff,this.Fj],0);}else{if(El.Eg===11){Aw=A._NewObject(A.Device.BoolFilterCriterion
,0);Aw.ED=El.Eg;Aw.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=true;}else if(El.Eg===12){Aw=A._NewObject(A.Device.BoolFilterCriterion
,0);Aw.ED=El.Eg;Aw.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=true;}else if(El.Eg===8){Aw=A._NewObject(A.Device.BoolFilterCriterion
,0);Aw.ED=El.Eg;Aw.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=true;}else if(El.Eg===37){Aw=A._NewObject(A.Device.BoolFilterCriterion
,0);Aw.ED=El.Eg;Aw.Operator=El.Operator;(A.Device.BoolFilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=true;}else A.ab5("%s",AIk+El.Eg.toFixed());if(!!Aw){this.Filter.
CR(Aw);A.abo([this,this.Ff,this.Fj],0);}}},BBT:function(G){A._GetAutoObject(A.Device.
Device).Am.Bk(this.Filter);A._GetAutoObject(C.A7).FD();},AA1:function(G){var El=(
C.Anr.isPrototypeOf(G)?G:null);if(!El)return;var Aw=this.Filter.DH(El.Eg,El.Operator
);if(!!Aw){this.Filter.MZ(Aw);A.abo([this,this.Ff,this.Fj],0);}else{if(El.Eg===7
){Aw=A._NewObject(A.Device.GenderFilterCriterion,0);Aw.ED=El.Eg;Aw.Operator=El.Operator;
}else if(El.Eg===14){Aw=A._NewObject(A.Device.AnimalTypeFilterCriterion,0);Aw.ED=
El.Eg;Aw.Operator=El.Operator;}else if((El.Eg===22)||(El.Eg===26)){var A17=A._NewObject(
A.Device.UInt64FilterCriterion,0);A17.ED=El.Eg;A17.Operator=0;Aw=A17;}else A.ab5(
"%s",AIk+El.Eg.toFixed());if(!!Aw){this.Filter.CR(Aw);A.abo([this,this.Ff,this.Fj
],0);}}},A__:function(E){if(this.AvV===E)return;this.AvV=E;A.abo([this,this.Bmi,
this.A__],0);},A_$:function(E){if(this.AvW===E)return;this.AvW=E;A.abo([this,this.
Bmj,this.A_$],0);},Av1:function(G){var F;this.A_$((F=this.JZ.Q,F[1].call(F[0])));
var Aw=this.Filter.DH(7,0);if(!!Aw){var AAk=(A.Device.GenderFilterCriterion.isPrototypeOf(
Aw)?Aw:null);if(!!AAk)AAk.A4=this.AvW;else A.ab5("%s",Af5);}},Avo:function(G){var
F;this.A__((F=this.It.Q,F[1].call(F[0])));var Aw=this.Filter.DH(14,0);if(!!Aw){var
Vr=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!Vr)Vr.A4=
this.AvV;else A.ab5("%s",Af5);}},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1
))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},A$R:function(
E){if(this.Atr===E)return;this.Atr=E;A.abo([this,this.BmV,this.A$R],0);},Brq:function(
G){var F;this.A$R((F=this.JK.Q,F[1].call(F[0])));var Aw=this.Filter.DH(22,1);if(
!!Aw){var AjA=(A.Device.UInt64FilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!AjA
)switch(this.Atr){case 1:AjA.Operator=5;break;case 0:AjA.Operator=0;break;default:
A.ab5("%s%e",AIl,this.Atr);}else A.ab5("%s",Af5);}},A$m:function(E){if(this.Asa===
E)return;this.Asa=E;A.abo([this,this.Bmx,this.A$m],0);},BlE:function(G){var F;this.
A$m((F=this.KE.Q,F[1].call(F[0])));var Aw=this.Filter.DH(26,1);if(!!Aw){var AuC=(
A.Device.UInt64FilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!AuC)switch(this.Asa
){case 1:AuC.Operator=5;break;case 0:AuC.Operator=0;break;default:A.ab5("%s%e",AIl
,this.Asa);}else A.ab5("%s",Af5);}},Bk:function(E){var B;if(this.Filter===E)return;
this.Filter=E;if(!this.Filter)return;this.NI.Bk([this,this.Ff,this.Fj]);this.Pj.
Bk([this,this.Ff,this.Fj]);this.Mg.Bk([this,this.Ff,this.Fj]);this.Pk.Bk([this,this.
Ff,this.Fj]);this.LK.Bk([this,this.Ff,this.Fj]);this.ON.Bk([this,this.Ff,this.Fj
]);this.R9.Bk([this,this.Ff,this.Fj]);this.OO.Bk([this,this.Ff,this.Fj]);this.R_.
Bk([this,this.Ff,this.Fj]);this.N1.Bk([this,this.Ff,this.Fj]);this.JZ.Bk([this,this.
Ff,this.Fj]);this.It.Bk([this,this.Ff,this.Fj]);this.JK.Bk([this,this.Ff,this.Fj
]);this.KE.Bk([this,this.Ff,this.Fj]);this.SC.Bk([this,this.Ff,this.Fj]);this.Pl.
Bk([this,this.Ff,this.Fj]);this.OP.Bk([this,this.Ff,this.Fj]);this.Qg.Bk([this,this.
Ff,this.Fj]);this.AsP(false);A.pe([this,this.A5L],this);var Bfi=(A.Device.Int32FilterCriterion.
isPrototypeOf(B=this.Filter.DH(1,2))?B:null);if(!!Bfi){this.AsP(true);this.AGz(Bfi.
A4);}var BeL=(A.Device.Int32FilterCriterion.isPrototypeOf(B=this.Filter.DH(1,3))?
B:null);if(!!BeL){this.AsP(true);this.AGA(BeL.A4);}this.Asq(false);A.pe([this,this.
A5E],this);var Bfh=(A.Device.UInt32FilterCriterion.isPrototypeOf(B=this.Filter.DH(
4,3))?B:null);if(!!Bfh){this.Asq(true);this.AFq(A._GetAutoObject(A.Device.Helper
).Mr(Bfh.A4,A._GetAutoObject(A.Device.Helper).Dq()));}var BeK=(A.Device.UInt32FilterCriterion.
isPrototypeOf(B=this.Filter.DH(4,2))?B:null);if(!!BeK){this.Asq(true);this.AFs(A.
_GetAutoObject(A.Device.Helper).Mr(BeK.A4,A._GetAutoObject(A.Device.Helper).Dq()
)+1);}var AAk=(A.Device.GenderFilterCriterion.isPrototypeOf(B=this.Filter.DH(7,0
))?B:null);if(!!AAk)this.JZ.By(this.Gender.D0(AAk.A4));var Vr=(A.Device.AnimalTypeFilterCriterion.
isPrototypeOf(B=this.Filter.DH(14,0))?B:null);if(!!Vr)this.It.By(this.AnimalType.
D0(Vr.A4));var AjA=this.Filter.DH(22,1);if(!!AjA){if(!AjA.Operator)this.JK.By(0);
else this.JK.By(1);}var AuC=this.Filter.DH(26,1);if(!!AuC){if(!AuC.Operator)this.
KE.By(0);else this.KE.By(1);}},Fj:function(Ar){this.Bk(Ar);},AGA:function(E){if(
this.AyC===E)return;this.AyC=E;A.abo([this,this.A_t,this.AGA],0);},AGz:function(
E){if(this.AyB===E)return;this.AyB=E;A.abo([this,this.A_s,this.AGz],0);},BrV:function(
G){var F;this.AGA((F=this.LK.Q,F[1].call(F[0])));var Aw=this.Filter.DH(1,3);if(!
!Aw){var AB7=(A.Device.Int32FilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!AB7)
AB7.A4=this.AyC;else A.ab5("%s",Af5);}},BrU:function(G){var F;this.AGz((F=this.Mg.
Q,F[1].call(F[0])));var Aw=this.Filter.DH(1,2);if(!!Aw){var AB7=(A.Device.Int32FilterCriterion.
isPrototypeOf(Aw)?Aw:null);if(!!AB7)AB7.A4=this.AyB;else A.ab5("%s",Af5);}},BfO:
function(G){var El=(C.Aj7.isPrototypeOf(G)?G:null);if(!El)return;var Aw=this.Filter.
DH(El.Eg,El.Operator);if(!!Aw){this.Filter.MZ(Aw);A.abo([this,this.Ff,this.Fj],0
);}else{if(El===this.Pj){Aw=A._NewObject(A.Device.Int32FilterCriterion,0);Aw.ED=
El.Eg;Aw.Operator=El.Operator;(A.Device.Int32FilterCriterion.isPrototypeOf(Aw)?Aw:
null).A4=this.AyB;this.Bb(this.Mg);}else if(El===this.Pk){Aw=A._NewObject(A.Device.
Int32FilterCriterion,0);Aw.ED=El.Eg;Aw.Operator=El.Operator;(A.Device.Int32FilterCriterion.
isPrototypeOf(Aw)?Aw:null).A4=this.AyC;this.Bb(this.LK);}if(!!Aw){this.Filter.CR(
Aw);A.abo([this,this.Ff,this.Fj],0);}}A.pe([this,this.A5L],this);},A5L:function(
G){var A3S=!!this.Filter.DH(this.Mg.Eg,this.Mg.Operator);var A5M=!!this.Filter.DH(
this.LK.Eg,this.LK.Operator);A._GetAutoObject(A.Device.Helper).JI(this.Pj,this.AoG
);A._GetAutoObject(A.Device.Helper).JI(this.Pk,this.AoG);A._GetAutoObject(A.Device.
Helper).JI(this.Mg,A3S);A._GetAutoObject(A.Device.Helper).JI(this.LK,A5M);},Na:function(
G){var B;this.Z.VV(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HN(
this.AW,true,null,null);},BCO:function(G){A.pe([this,this.Fo],this);A.pe([this,this.
Na],this);},BBQ:function(G){this.AsP(!this.AoG);if(this.AoG===false){var Aw=this.
Filter.DH(this.NI.Eg,this.NI.Operator);while(!!Aw){this.Filter.MZ(Aw);Aw=this.Filter.
DH(this.NI.Eg,this.NI.Operator);}A.abo([this,this.Ff,this.Fj],0);}},AsP:function(
E){if(this.AoG===E)return;this.AoG=E;A.abo([this,this.A_r,this.AsP],0);A.pe([this
,this.A5L],this);},AFs:function(E){if(this.Avj===E)return;this.Avj=E;A.abo([this
,this.A9x,this.AFs],0);},AFq:function(E){if(this.Avi===E)return;this.Avi=E;A.abo([
this,this.A9v,this.AFq],0);},Bio:function(G){var F;this.AFs((F=this.N1.Q,F[1].call(
F[0])));var Aw=this.Filter.DH(4,2);if(!!Aw){var XK=(A.Device.UInt32FilterCriterion.
isPrototypeOf(Aw)?Aw:null);if(!!XK){var Abd=A._GetAutoObject(A.Device.Helper).Aaa(
this.Avj-1);XK.A4=Abd;}else A.ab5("%s",Af5);}},Bin:function(G){var F;this.AFq((F=
this.OO.Q,F[1].call(F[0])));var Aw=this.Filter.DH(4,3);if(!!Aw){var XK=(A.Device.
UInt32FilterCriterion.isPrototypeOf(Aw)?Aw:null);if(!!XK){var Abd=A._GetAutoObject(
A.Device.Helper).Aaa(this.Avi);XK.A4=Abd;}else A.ab5("%s",Af5);}},A5E:function(G
){var A3S=!!this.Filter.DH(this.OO.Eg,this.OO.Operator);var A5M=!!this.Filter.DH(
this.N1.Eg,this.N1.Operator);A._GetAutoObject(A.Device.Helper).JI(this.ON,true);
A._GetAutoObject(A.Device.Helper).JI(this.R9,this.AmX);A._GetAutoObject(A.Device.
Helper).JI(this.R_,this.AmX);A._GetAutoObject(A.Device.Helper).JI(this.OO,A3S);A.
_GetAutoObject(A.Device.Helper).JI(this.N1,A5M);},Asq:function(E){if(this.AmX===
E)return;this.AmX=E;A.abo([this,this.A9u,this.Asq],0);A.pe([this,this.A5E],this);
},BfN:function(G){var El=(C.Aj7.isPrototypeOf(G)?G:null);if(!El)return;var Aw=this.
Filter.DH(El.Eg,El.Operator);if(!!Aw){this.Filter.MZ(Aw);A.abo([this,this.Ff,this.
Fj],0);}else{if(El===this.R9){Aw=A._NewObject(A.Device.UInt32FilterCriterion,0);
Aw.ED=El.Eg;Aw.Operator=El.Operator;(A.Device.UInt32FilterCriterion.isPrototypeOf(
Aw)?Aw:null).A4=A._GetAutoObject(A.Device.Helper).Aaa(this.Avi);this.Bb(this.OO);
}else if(El===this.R_){Aw=A._NewObject(A.Device.UInt32FilterCriterion,0);Aw.ED=El.
Eg;Aw.Operator=El.Operator;(A.Device.UInt32FilterCriterion.isPrototypeOf(Aw)?Aw:
null).A4=A._GetAutoObject(A.Device.Helper).Aaa(this.Avj-1);this.Bb(this.N1);}if(
!!Aw){this.Filter.CR(Aw);A.abo([this,this.Ff,this.Fj],0);}}A.pe([this,this.A5E],
this);},BBP:function(G){this.Asq(!this.AmX);if(this.AmX===false){var Aw=this.Filter.
DH(this.ON.Eg,this.ON.Operator);while(!!Aw){this.Filter.MZ(Aw);Aw=this.Filter.DH(
this.ON.Eg,this.ON.Operator);}A.abo([this,this.Ff,this.Fj],0);}},Ff:function(){return this.
Filter;},Bmj:function(){return this.AvW;},Bmi:function(){return this.AvV;},BmV:function(
){return this.Atr;},Bmx:function(){return this.Asa;},A_t:function(){return this.
AyC;},A_s:function(){return this.AyB;},A_r:function(){return this.AoG;},A9x:function(
){return this.Avj;},A9v:function(){return this.Avi;},A9u:function(){return this.
AmX;},_Init:function(aArg){C.AB._Init.call(this,aArg);C.Gender._Init.call(this.Gender={
I:this},0);C.AnimalType._Init.call(this.AnimalType={I:this},0);C.ACo._Init.call(
this.Transponder={I:this},0);C.ACo._Init.call(this.Ep={I:this},0);A.Core.Z._Init.
call(this.Z={I:this},0);C.ACA._Init.call(this.NI={I:this},0);C.Aj7._Init.call(this.
Pj={I:this},0);C.AbQ._Init.call(this.Mg={I:this},0);C.Aj7._Init.call(this.Pk={I:
this},0);C.AbQ._Init.call(this.LK={I:this},0);C.ACA._Init.call(this.ON={I:this},
0);C.Aj7._Init.call(this.R9={I:this},0);C.ADo._Init.call(this.OO={I:this},0);C.Aj7.
_Init.call(this.R_={I:this},0);C.ADo._Init.call(this.N1={I:this},0);C.Anr._Init.
call(this.JZ={I:this},0);C.Anr._Init.call(this.It={I:this},0);C.Anr._Init.call(this.
JK={I:this},0);C.Anr._Init.call(this.KE={I:this},0);C.PK._Init.call(this.SC={I:this
},0);C.PK._Init.call(this.Pl={I:this},0);C.PK._Init.call(this.OP={I:this},0);C.PK.
_Init.call(this.Qg={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.Jd;var B;this.N.Y(true);this.N.CU(A.aaR(A.acf.A6l));this.Du(C.AQf);this.Gender.
Au(this.AvW);this.AnimalType.Au(this.AvV);this.Transponder.Au(this.Atr);this.Ep.
Au(this.Asa);this.Z.H(Fi);this.Z.J6(1);this.NI.H(HD);this.NI.Af(true);this.NI.T(
A._GetAutoObject(A.Device.Helper).Anp(0,1));this.NI.MS(1);this.Pj.H(Pr);this.Pj.
Af(true);this.Pj.T(A.aaR(A.acf.AEN));this.Pj.MS(1);this.Pj.Oj(2);this.Mg.H(AaE);
this.Mg.MS(1);this.Mg.Oj(2);this.Mg.AGs(A.aaR(A.acf.GS));this.Pk.H(AlI);this.Pk.
Af(true);this.Pk.T(A.aaR(A.acf.AHL));this.Pk.MS(1);this.Pk.Oj(3);this.LK.H(Ao1);
this.LK.Af(true);this.LK.MS(1);this.LK.Oj(3);this.LK.AGs(A.aaR(A.acf.GS));this.ON.
H(AXP);this.ON.Af(true);this.ON.T(A.aaR(A.acf.R8));this.ON.MS(4);this.R9.H(AXQ);
this.R9.Af(true);this.R9.T(A.aaR(A.acf.AEN));this.R9.MS(4);this.R9.Oj(3);this.OO.
H(AXR);this.OO.MS(4);this.OO.Oj(3);this.OO.A$r(2);this.R_.H(AXS);this.R_.Af(true
);this.R_.T(A.aaR(A.acf.AHL));this.R_.MS(4);this.R_.Oj(2);this.N1.H(AXT);this.N1.
Af(true);this.N1.MS(4);this.N1.Oj(2);this.N1.A$r(3);this.JZ.H(Ao2);this.JZ.Af(true
);this.JZ.MS(7);this.JZ.Afw(0);this.JZ.Oj(0);this.It.H(Vi);this.It.Af(true);this.
It.MS(14);this.It.Afw(0);this.It.Oj(0);this.JK.H(Vi);this.JK.Af(true);this.JK.MS(
22);this.JK.Afw(0);this.JK.Oj(1);this.KE.H(Vi);this.KE.Af(true);this.KE.MS(26);this.
KE.Afw(0);this.KE.Oj(1);this.SC.H(Vi);this.SC.Af(true);this.SC.MS(11);this.SC.Afw(
0);this.SC.Oj(0);this.Pl.H(Vi);this.Pl.Af(true);this.Pl.MS(12);this.Pl.Afw(0);this.
Pl.Oj(0);this.OP.H(Vi);this.OP.Af(true);this.OP.MS(8);this.OP.Afw(0);this.OP.Oj(
0);this.Qg.H(Vi);this.Qg.Aq(false);this.Qg.Af(false);this.Qg.Y(false);this.Qg.MS(
37);this.Qg.Afw(0);this.Qg.Oj(0);this.Ay.H(ID);this.J(this.Z,0);this.J(this.NI,0
);this.J(this.Pj,0);this.J(this.Mg,0);this.J(this.Pk,0);this.J(this.LK,0);this.J(
this.ON,0);this.J(this.R9,0);this.J(this.OO,0);this.J(this.R_,0);this.J(this.N1,
0);this.J(this.JZ,0);this.J(this.It,0);this.J(this.JK,0);this.J(this.KE,0);this.
J(this.SC,0);this.J(this.Pl,0);this.J(this.OP,0);this.J(this.Qg,0);this.J(this.Ay
,0);this.N.CF=[this,this.Ez];this.N.Ce=[this,this.BBT];this.N.C5(A.aaL(A.ach.E6)
);this.Z.Eq=[this,this.BCO];this.NI.AQ=[this,this.BBQ];this.NI.Au([this,this.A_r
,this.AsP]);this.Pj.AQ=[this,this.BfO];this.Mg.FU([this,this.D2,this.Gv]);this.Mg.
Au([this,this.A_s,this.AGz]);this.Pk.AQ=[this,this.BfO];this.LK.FU([this,this.D2
,this.Gv]);this.LK.Au([this,this.A_t,this.AGA]);this.ON.AQ=[this,this.BBP];this.
ON.Au([this,this.A9u,this.Asq]);this.R9.AQ=[this,this.BfN];this.OO.FU([this,this.
D2,this.Gv]);this.OO.Au([this,this.A9v,this.AFq]);this.R_.AQ=[this,this.BfN];this.
N1.FU([this,this.D2,this.Gv]);this.N1.Au([this,this.A9x,this.AFs]);this.JZ.AQ=[this
,this.AA1];this.JZ.Au([B=this.Gender,B.Cb,B.Cd]);this.JZ.CI(this.Gender);this.It.
AQ=[this,this.AA1];this.It.Au([B=this.AnimalType,B.Cb,B.Cd]);this.It.CI(this.AnimalType
);this.JK.AQ=[this,this.AA1];this.JK.Au([B=this.Transponder,B.Cb,B.Cd]);this.JK.
CI(this.Transponder);this.KE.AQ=[this,this.AA1];this.KE.Au([B=this.Ep,B.Cb,B.Cd]
);this.KE.CI(this.Ep);this.SC.AQ=[this,this.ALd];this.Pl.AQ=[this,this.ALd];this.
OP.AQ=[this,this.ALd];this.Qg.AQ=[this,this.ALd];this.Init(aArg);},_Done:function(
){this.__proto__=C.AB;this.Gender._Done();this.AnimalType._Done();this.Transponder.
_Done();this.Ep._Done();this.Z._Done();this.NI._Done();this.Pj._Done();this.Mg._Done(
);this.Pk._Done();this.LK._Done();this.ON._Done();this.R9._Done();this.OO._Done(
);this.R_._Done();this.N1._Done();this.JZ._Done();this.It._Done();this.JK._Done(
);this.KE._Done();this.SC._Done();this.Pl._Done();this.OP._Done();this.Qg._Done(
);this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.Gender._ReInit();this.AnimalType._ReInit();this.Transponder._ReInit();this.
Ep._ReInit();this.Z._ReInit();this.NI._ReInit();this.Pj._ReInit();this.Mg._ReInit(
);this.Pk._ReInit();this.LK._ReInit();this.ON._ReInit();this.R9._ReInit();this.OO.
_ReInit();this.R_._ReInit();this.N1._ReInit();this.JZ._ReInit();this.It._ReInit(
);this.JK._ReInit();this.KE._ReInit();this.SC._ReInit();this.Pl._ReInit();this.OP.
_ReInit();this.Qg._ReInit();this.Ay._ReInit();this.N.CU(A.aaR(A.acf.A6l));this.Pj.
T(A.aaR(A.acf.AEN));this.Mg.AGs(A.aaR(A.acf.GS));this.Pk.T(A.aaR(A.acf.AHL));this.
LK.AGs(A.aaR(A.acf.GS));this.ON.T(A.aaR(A.acf.R8));this.R9.T(A.aaR(A.acf.AEN));this.
R_.T(A.aaR(A.acf.AHL));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Filter)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Gender)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Transponder
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ep)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.NI)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Pj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Mg)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Pk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LK)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.ON)._cycle!=D)B._Mark(B._cycle=D);if((B=this.R9
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.OO)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.R_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N1)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.JZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.It)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.JK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KE)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.SC)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pl
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.OP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Qg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalListFilterScreen"};C.Bas={Aab:null,BpC:function(
Bzc){var EJ=A._NewObject(C.Bar,0);EJ.AB=Bzc;EJ.MP=this.Aab;this.Aab=EJ;},A$8:function(
){var VI=null;if(!!this.Aab){VI=this.Aab.AB;this.Aab=this.Aab.MP;}return VI;},Contains:
function(AlR){var EJ=this.Aab;while(!!EJ){if(EJ.AB.AoA===AlR)return true;EJ=EJ.MP;
}return false;},Bpr:function(){if(!!this.Aab)return this.Aab.AB;else return null;
},_Init:function(aArg){this.__proto__=C.Bas;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Aab)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Application::ScreenStack"};C.Bar={AB:null,
MP:null,_Init:function(aArg){this.__proto__=C.Bar;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
AB)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.MP)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::ScreenNode"};C.AMY={ASN:function(){A._GetAutoObject(
A.Device.Helper).Ax9(this.Ie,0);A._GetAutoObject(C.A7).FD();},A80:function(){this.
Ie.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();},A70:function(
){return A.aaL(A.ach.Anv);},_Init:function(aArg){C.AGT._Init.call(this,aArg);this.
__proto__=C.AMY;this.Du(C.IV);},_className:"Application::AnimalActionRateScreen"
};C.AMU={W0:function(G){this.AgU();this.Jb(A.aaR(A.acf.AWf),[this,this.AUD],5);this.
Jb(A.aaR(A.acf.A6P),[this,this.Bnj],4);this.Jb(A.aaR(A.acf.AGS),[this,this.AUo],
3);this.Jb(A.aaR(A.acf.Aos),[this,this.Axw],2);this.Jb(A.aaR(A.acf.Aee),[this,this.
AFv],1);this.Jb(A.aaR(A.acf.Ave),[this,this.AFp],0);A._GetAutoObject(C.B4).F$();
A._GetAutoObject(C.B4).N0(A.aaR(A.acf.Ar7)+A.aaR(A.acf.Colon));A._GetAutoObject(
A.Device.Device).Dr(6);},DG:function(G){},AbT:function(){return C.ANN;},AbU:function(
){return C.ADY;},Rp:function(G){var Bc=A._GetAutoObject(A.Device.Helper).L_();var
AzA=A._NewObject(A.Device.BoolFilterCriterion,0);AzA.Initialize(8,0,true,true);Bc.
CR(AzA);A._GetAutoObject(A.Device.Device).Am.Bk(Bc);},HV:function(G){var F;C.GM.
HV.call(this,G);if(this.AkF()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjP((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.AaH];this.N.E8(A.jV);}this.
N.O8(false);this.N.O9(false);},AgG:function(){A._GetAutoObject(C.A7).Cc(40);},_Init:
function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AMU;var B;this.Du(C.APG
);this.Dm(A.aaR(A.acf.A86));this.Axr([B=A._GetAutoObject(A.Device.Device),B.A9y,
B.Bb$]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A86));}
,_className:"Application::AlarmListScreen"};C.AOc={DG:function(G){},AgD:function(
G){if(!!this.Bg)A.ab5("%i",this.Bg.AD.Gw);var Aa=(C.ACH.isPrototypeOf(G)?G:null);
if(!!Aa){A._GetAutoObject(A.Device.Helper).GW(Aa.Hv);A._GetAutoObject(C.A7).Cc(13
);}},Rp:function(G){var Bc=A._GetAutoObject(A.Device.Helper).L_();var AzU=A._NewObject(
A.Device.BoolFilterCriterion,0);AzU.Initialize(9,0,true,true);Bc.CR(AzU);A._GetAutoObject(
A.Device.Device).Am.Bk(Bc);},HV:function(G){C.GM.HV.call(this,G);this.N.O8(false
);this.N.O9(false);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=
C.AOc;this.Du(C.API);this.Dm(A.aaR(A.acf.A87));},_ReInit:function(){C.GM._ReInit.
call(this);this.Dm(A.aaR(A.acf.A87));},_className:"Application::ControlListScreen"
};C.AeM={Filter:null,Eg:0,Jn:10,TableId:0,Operator:1,CT:function(){var F;this.TO((
F=this.Filter,F[1].call(F[0])).DH(this.Eg,this.Operator));},Bl:function(aSize){C.
Cn.Bl.call(this,aSize);this.V.H(A.abK(this.V.M,[aSize[0]-(2*this.Jn),aSize[1]]));
},Bk:function(E){if(A.aaZ(this.Filter,E))return;if(!!this.Filter)A.z$([this,this.
Mv],this.Filter,0);this.Filter=E;if(!!E)A.zX([this,this.Mv],E,0);A.pe([this,this.
Mv],this);},Mv:function(G){var F;if(!!this.Filter&&!!(F=this.Filter,F[1].call(F[
0])))this.TO((F=this.Filter,F[1].call(F[0])).DH(this.Eg,this.Operator));else this.
TO(null);},Afw:function(E){if(this.TableId===E)return;this.TableId=E;A.pe([this,
this.Mv],this);},MS:function(E){if(this.Eg===E)return;this.Eg=E;A.pe([this,this.
Mv],this);},TO:function(AI){if(!!AI)this.T(A._GetAutoObject(A.Device.Helper).A7T(
this.TableId,AI));else this.T(A._GetAutoObject(A.Device.Helper).Anp(this.TableId
,this.Eg));},Oj:function(E){if(this.Operator===E)return;this.Operator=E;A.pe([this
,this.Mv],this);},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=
C.AeM;this.V.H(AIm);this.V.A6(0x11);},_ReInit:function(){C.Cn._ReInit.call(this);
this.CT();},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.Filter)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::FilterItem"};C.
PK={Ic:null,Bl:function(aSize){var B;C.AeM.Bl.call(this,aSize);this.Ic.H([(aSize[
0]-((B=this.Ic.M)[2]-B[0]))-10,0,aSize[0]-10,aSize[1]]);this.V.H([this.Jn,0,this.
Ic.M[0]-this.Jn,aSize[1]]);},TO:function(AI){this.T(A._GetAutoObject(A.Device.Helper
).Anp(this.TableId,this.Eg));var Aw=(A.Device.BoolFilterCriterion.isPrototypeOf(
AI)?AI:null);if(!!Aw&&Aw.A4)this.Ic.Cx(1);else this.Ic.Cx(0);},_Init:function(aArg
){C.AeM._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ic={I:this},0);this.__proto__=
C.PK;this.Ic.H(AIn);this.Ic.Cx(0);this.J(this.Ic,0);this.Ic.Ax(A.aaL(A.ach.Aru));
},_Done:function(){this.__proto__=C.AeM;this.Ic._Done();C.AeM._Done.call(this);}
,_ReInit:function(){C.AeM._ReInit.call(this);this.Ic._ReInit();},_Mark:function(
D){var B;C.AeM._Mark.call(this,D);if((B=this.Ic)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::BoolFilterItem"};C.AQf={Ap:null,Text:null,Dh:function(
E){C.BT.Dh.call(this,E);this.Text.L(E);this.Ap.L(E);},_Init:function(aArg){C.BT.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={I:this},0);A.acg.Text._Init.call(
this.Text={I:this},0);this.__proto__=C.AQf;this.Ap.H(AXU);this.Text.H(AXV);this.
Text.A6(0x11);this.Text.R(A.aaR(A.acf.Filter));this.J(this.Ap,0);this.J(this.Text
,0);this.Ap.Ax(A.aaL(A.ach.AeY));this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=C.BT;this.Ap._Done();this.Text._Done();C.BT._Done.call(this);},_ReInit:
function(){C.BT._ReInit.call(this);this.Ap._ReInit();this.Text._ReInit();this.Text.
R(A.aaR(A.acf.Filter));this.Text.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BT.
_Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Text).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSetFilter"};C.Ake={
AX:null,Uq:null,Gy:null,D4:null,A$:null,Init:function(aArg){var B;A.zV([this,this.
DY],A._GetAutoObject(A.Device.Device).Am,0);A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);A.pe([this,this.DY],this);},Bl:function(aSize){
var B;C.BT.Bl.call(this,aSize);this.Uq.H(A.abJ(this.Uq.M,A.abe(this.AX.M.slice(0
,2),AXW)));this.Uq.H(A.abK(this.Uq.M,A.abf([(B=this.AX.M)[2]-B[0],B[3]-B[1]],AXX
)));},Aj:function(Ae){var B;C.BT.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40)&&(this.
AW===this.AX);if(IM)this.Uq.L(A.jb.AW);else this.Uq.L(A.jb.Anw);},Dh:function(E){
C.BT.Dh.call(this,E);this.Gy.L(E);this.D4.ZM(E);},W2:function(E){C.BT.W2.call(this
,E);this.D4.CY(E);},AkM:function(){return this.AX.AkM();},AwQ:function(){return this.
AX.AwQ();},DY:function(G){this.D4.T(A._GetAutoObject(A.Device.Device).Am.B8().toFixed(
));},_Init:function(aArg){C.BT._Init.call(this,aArg);C.AX._Init.call(this.AX={I:
this},0);A.acg.BY._Init.call(this.Uq={I:this},0);A.acg.Ap._Init.call(this.Gy={I:
this},0);C.D4._Init.call(this.D4={I:this},0);A.acg.C_._Init.call(this.A$={I:this
},0);this.__proto__=C.Ake;this.AX.H(AXY);this.Uq.H(AXZ);this.Uq.NF(2);this.Gy.H(
AX0);this.Gy.L(A.jb.CX);this.D4.A1(0x14);this.D4.H(AX1);this.D4.ZM(A.jb.Bm);this.
D4.CY(A.jb.Rz);this.D4.Hq(2);this.A$.DE(AX2);this.A$.DO(AX3);this.A$.L(A.jb.Bd);
this.J(this.AX,0);this.J(this.Uq,0);this.J(this.Gy,0);this.J(this.D4,0);this.J(this.
A$,0);this.Bb(this.AX);this.Gy.Ax(A.aaL(A.ach.Gy));this.D4.S(A.aaL(A.fl.Bi));this.
Init(aArg);},_Done:function(){this.__proto__=C.BT;this.AX._Done();this.Uq._Done(
);this.Gy._Done();this.D4._Done();this.A$._Done();C.BT._Done.call(this);},_ReInit:
function(){C.BT._ReInit.call(this);this.AX._ReInit();this.Uq._ReInit();this.Gy._ReInit(
);this.D4._ReInit();this.A$._ReInit();this.D4.S(A.aaL(A.fl.Bi));},_Mark:function(
D){var B;C.BT._Mark.call(this,D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Uq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderSearch"};C.DI={Dl:null,Iy:null,Ix:null
,AgC:function(G){if(this.EC<0)this.Mf(1);else if(this.EC===9)this.Mf(0);else this.
Mf(this.EC+1);A.pe(this.Dl,this);},Aj:function(Ae){var B;C.EC.Aj.call(this,Ae);var
Hh=((Ae&0x10)===0x10);var IM=((Ae&0x40)===0x40);if(IM){this.Background.L(A.jb.AW
);this.Text.L(A.jb.Bm);this.C1(256);}else if(Hh){this.Background.L(this.Nk);this.
Text.L(A.jb.Text);this.C1(256);}else{this.Background.L(this.Nk);this.Text.L(A.jb.
Text);this.C1(128);}},AgB:function(G){if(this.EC<=0)this.Mf(9);else this.Mf(this.
EC-1);A.pe(this.Dl,this);},_Init:function(aArg){C.EC._Init.call(this,aArg);A.Core.
BI._Init.call(this.Iy={I:this},0);A.Core.BI._Init.call(this.Ix={I:this},0);this.
__proto__=C.DI;this.Iy.Filter=4;this.Ix.Filter=5;this.Iy.BJ=[this,this.AgC];this.
Iy.D3=[this,this.AgC];this.Ix.BJ=[this,this.AgB];this.Ix.D3=[this,this.AgB];},_Done:
function(){this.__proto__=C.EC;this.Iy._Done();this.Ix._Done();C.EC._Done.call(this
);},_ReInit:function(){C.EC._ReInit.call(this);this.Iy._ReInit();this.Ix._ReInit(
);},_Mark:function(D){var B;C.EC._Mark.call(this,D);if((B=this.Dl)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Iy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ix)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputDigit"};C.AX={
Dl:null,Cw:null,CZ:null,DB:null,Eu:null,Gc:null,EX:null,Fq:null,Fe:null,Nq:0,AR2:
false,Aq9:false,Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);if(((Ae&0x40)===
0x40)&&this.Aq9)this.EX.Afj(true);else this.EX.Afj(false);},Axn:function(E){var B;
if(E===this.AkM())return;var Agw=E;var DW=this.EX;while(!!DW){if(Agw>0){DW.Mf(Agw
%10);Agw=(Agw/10)|0;}else DW.Mf(-1);DW=(C.DI.isPrototypeOf(B=this.Q0(DW,2,0x11))?
B:null);}},AkM:function(){return A.wz(this.AwQ(),-1,10);},OG:function(G){if(this.
Gc.EC>=0)this.Bhv(7);},Nf:function(G){if(((this.AkM()>0)||this.AR2)&&(this.Cw.EC<
0))this.Bhv(2);else if(this.AkM()<=0)this.Fe.MJ=true;},AdQ:function(G){A.pe(this.
Dl,this);},Bhv:function(GD){var B;var AMc=0;var DW=null;switch(GD){case 2:{DW=this.
Cw;AMc=7;}break;case 7:{DW=this.EX;AMc=2;}break;default:throw new Error(AX4);}while(
!!DW){var A35=(C.DI.isPrototypeOf(B=this.Q0(DW,AMc,0x11))?B:null);if(!!A35)DW.Mf(
A35.EC);else if(AMc===7)DW.Mf(0);else DW.Mf(-1);DW=A35;}A.pe([this,this.AdQ],this
);},Afj:function(E){if(this.Aq9===E)return;this.Aq9=E;this.An();},Boh:function(E
){if(this.AR2===E)return;this.AR2=E;},AT4:function(E){var B;if(E===this.AwQ())return;
var Agw=E;var DW=this.EX;while(!!DW){if(Agw.length>0){DW.Mf(A.wz(A.ab2(Agw,1),-1
,10));Agw=A.abV(Agw,Agw.length-1);}else DW.Mf(-1);DW=(C.DI.isPrototypeOf(B=this.
Q0(DW,2,0x11))?B:null);}},AwQ:function(){var B;var G2=A.jV;var O=0;var B9=this.Cw;
for(;O<6;O=O+1){if(!!B9&&(B9.EC>=0))G2=G2+B9.EC.toFixed();B9=(C.DI.isPrototypeOf(
B=this.Ua(B9,0x11))?B:null);}return G2;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);C.DI._Init.call(this.Cw={I:this},0);C.DI._Init.call(this.CZ={I:this},
0);C.DI._Init.call(this.DB={I:this},0);C.DI._Init.call(this.Eu={I:this},0);C.DI.
_Init.call(this.Gc={I:this},0);C.DI._Init.call(this.EX={I:this},0);A.Core.BI._Init.
call(this.Fq={I:this},0);A.Core.BI._Init.call(this.Fe={I:this},0);this.__proto__=
C.AX;this.H(AyQ);this.Cw.A1(0x3);this.Cw.H(AIo);this.CZ.A1(0x3);this.CZ.H(AIp);this.
DB.A1(0x3);this.DB.H(AIq);this.Eu.A1(0x3);this.Eu.H(AIr);this.Gc.A1(0x3);this.Gc.
H(AIs);this.EX.A1(0x3);this.EX.H(AIt);this.EX.Mf(0);this.Fq.Filter=6;this.Fe.Filter=
7;this.Nq=A.jb.CM;this.J(this.Cw,0);this.J(this.CZ,0);this.J(this.DB,0);this.J(this.
Eu,0);this.J(this.Gc,0);this.J(this.EX,0);this.Bb(this.EX);this.Cw.Dl=[this,this.
AdQ];this.CZ.Dl=[this,this.AdQ];this.DB.Dl=[this,this.AdQ];this.Eu.Dl=[this,this.
AdQ];this.Gc.Dl=[this,this.AdQ];this.EX.Dl=[this,this.AdQ];this.Fq.BJ=[this,this.
OG];this.Fe.BJ=[this,this.Nf];},_Done:function(){this.__proto__=A.Core.P;this.Cw.
_Done();this.CZ._Done();this.DB._Done();this.Eu._Done();this.Gc._Done();this.EX.
_Done();this.Fq._Done();this.Fe._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Cw._ReInit();this.CZ._ReInit();this.DB._ReInit(
);this.Eu._ReInit();this.Gc._ReInit();this.EX._ReInit();this.Fq._ReInit();this.Fe.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Dl)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Eu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gc)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.EX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fq
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputID"};C.Bi0="undefined";C.BEp={Undefined:0,BFu:1,BEH:2};C.Ak8={
TL:null,Aji:null,Lm:null,AOh:null,AoD:null,push:function(M7){if(!this.TL){M7.AhU=
null;M7.MP=null;this.TL=M7;this.Aji=this.TL;}else{M7.AhU=this.Aji;M7.MP=null;this.
Aji.MP=M7;this.Aji=M7;}},BDm:function(M7){var QD=this.TL;while(!!QD){if(QD.JY.Id===
M7.Id)return QD;QD=QD.MP;}return QD;},BC7:function(M7){if(M7===this.TL)this.pop(
);else if(M7===this.Aji){M7=M7.AhU;if(!!M7)M7.MP=null;this.Aji=M7;}else{M7.AhU.MP=
M7.MP;M7.MP.AhU=M7.AhU;}},AhN:function(E){var F;if(this.Lm===E)return;this.Lm=E;
if(!!this.Lm)this.Lm.Ag9(2);(F=this.AOh,F[2].call(F[0],this.Lm));},VF:function(G
){var QD=(C.AUS.isPrototypeOf(G)?G:null);if(!!QD){if(!QD.JY.PopupState){if(!this.
Lm)this.AhN(this.top());}else if(QD.JY.PopupState===4){this.pop();this.AhN(this.
top());}else if(QD.JY.PopupState===5){this.pop();this.AhN(this.top());}else if(QD.
JY.PopupState===7){this.pop();this.AhN(this.top());}else if(QD.JY.PopupState===8
){this.pop();this.AhN(this.top());}else if(QD.JY.PopupState===6){if(QD===this.Lm
){this.pop();this.AhN(this.top());}else this.BC7(QD);}else if(QD.JY.PopupState===
3){this.pop();this.AhN(this.top());}}},pop:function(){var ALz=null;if(!!this.TL){
ALz=this.TL;if(this.TL===this.Aji){this.TL=null;this.Aji=null;}else{this.TL=this.
TL.MP;if(!this.TL)throw new Error(AX5);this.TL.AhU=null;}ALz.AhU=null;ALz.MP=null;
}return ALz;},top:function(){return this.TL;},BCP:function(G){var B;var AuD=(A.Device.
PopupContext.isPrototypeOf(B=this.AoD.JY)?B:null);if(!!AuD){var A5g=this.BDm(AuD
);if(!!A5g){A5g.A_Z(AuD);if(!AuD.Show)A5g.Ag9(6);}else if(AuD.Show){var ALb=A._NewObject(
C.AUS,0);ALb.A_Z(AuD);ALb.ATL=[this,this.VF];this.push(ALb);ALb.Ag9(0);}}},_Init:
function(aArg){A.Core.BaR._Init.call(this.AoD={I:this},0);this.__proto__=C.Ak8;this.
AoD.ATa=[this,this.BCP];this.AoD.BnC(A._GetAutoObject(A.Device.Device).Aof);A.h7++;
},_Done:function(){this.__proto__=null;this.AoD._Done();A.h7--;},_ReInit:function(
){this.AoD._ReInit();},_Mark:function(D){var B;if((B=this.TL)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Aji)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Lm)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AOh)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AoD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::PopupQueue"
};C.AUS={RC:null,MP:null,AhU:null,JY:null,ATL:null,PopupIdToString:null,Agl:function(
Byk,ByT,Bzb,By4,By6,By3,ByD){var VH=A._NewObject(C.AUR,0);VH.BoK(this.JY.Id);VH.
A$J(Byk);VH.ATM=By3;VH.A$L(this.JY.Alr);VH.A$w(this.JY.Ak6);VH.BS=A._NewObject(C.
N,0);VH.Lx().Ce=By6;VH.Lx().Cf=null;VH.Lx().CF=By4;VH.Lx().CU(Bzb);VH.Lx().Cu(null
);VH.Lx().HB(ByT);VH.Lx().AFV(ByD);return VH;},AkN:function(){if(!this.RC){var AgN=
this.PopupIdToString.BU(this.JY.Id);switch(this.JY.Id){case 91:case 92:this.RC=this.
Agl(AgN,A.jV,A.jV,null,null,[this,this.Agy],0);break;case 39:this.RC=this.Agl(AgN
,A.aaR(A.acf.Am5),A.aaR(A.acf.Ok),[this,this.A4f],[this,this.A4g],[this,this.Agy
],3);break;case 13:this.RC=this.Agl(AgN,A.aaR(A.acf.Am5),A.aaR(A.acf.BpO),[this,
this.A4e],[this,this.ALh],[this,this.Agy],3);break;case 25:this.RC=this.Agl(AgN,
A.aaR(A.acf.Am5),A.aaR(A.acf.Ok),[this,this.A4e],[this,this.ALh],[this,this.Agy]
,3);break;case 16:case 24:case 49:case 74:this.RC=this.Agl(AgN,A.aaR(A.acf.Am5),
A.jV,[this,this.A4e],null,[this,this.Agy],1);break;case 0:case 1:case 2:case 5:case
27:case 64:case 28:case 30:case 42:case 41:case 50:case 51:case 57:case 52:case 53:
case 56:case 45:case 77:case 78:case 79:case 3:case 10:case 8:case 116:case 34:case
82:case 83:case 80:case 81:case 76:case 40:case 75:case 11:case 12:case 36:case 117:
case 14:case 15:case 35:case 21:case 22:case 43:case 85:case 26:case 23:case 69:
case 17:case 19:case 54:case 18:case 20:case 55:case 62:case 96:case 60:case 98:
case 65:case 66:case 61:case 104:case 31:case 67:case 106:case 86:case 68:case 70:
case 71:case 113:case 100:case 114:case 97:case 121:case 120:case 124:case 123:case
88:case 89:case 84:case 93:case 94:case 87:case 109:case 102:case 101:case 103:this.
RC=this.Agl(AgN,A.jV,A.aaR(A.acf.Ok),null,[this,this.ALh],[this,this.Agy],3);break;
case 58:case 9:case 6:case 29:case 107:case 32:case 47:case 48:case 59:case 72:case
99:case 119:case 122:case 90:case 73:case 118:case 105:this.RC=this.Agl(AgN,A.aaR(
A.acf.No),A.aaR(A.acf.Yes),[this,this.A4f],[this,this.A4g],[this,this.Agy],3);break;
case 110:this.RC=this.Agl(AgN,A.jV,A.jV,null,null,[this,this.Agy],1);break;case 46:
case 111:this.RC=this.Agl(AgN,A.jV,A.aaR(A.acf.Ok),null,[this,this.ALh],[this,this.
Agy],1);break;case 4:case 7:case 33:case 115:case 44:case 37:case 38:case 63:case
95:case 108:case 112:this.RC=this.Agl(AgN,A.aaR(A.acf.No),A.aaR(A.acf.Yes),[this
,this.A4f],[this,this.A4g],[this,this.Agy],1);break;default:A.ab5("%s",(AX6+this.
JY.Id.toFixed())+AX7);}}switch(this.JY.Id){case 16:case 49:this.RC.A$Z(true);break;
case 91:case 92:this.RC.A$Z(false);break;default:;}return this.RC;},ALh:function(
G){this.Ag9(4);},A4e:function(G){this.Ag9(5);},A4g:function(G){this.Ag9(7);},A4f:
function(G){this.Ag9(8);},Agy:function(G){this.Ag9(3);},A_Z:function(E){if(this.
JY===E)return;this.JY=E;if(!!this.RC){this.AkN().A$L(this.JY.Alr);this.AkN().A$w(
this.JY.Ak6);}},Ag9:function(By9){var B;this.JY.BoL(By9);(B=this.ATL)?B[1].call(
B[0],this):null;},BCl:function(G){this.Ag9(9);},_Init:function(aArg){A.Device.PopupIdToString.
_Init.call(this.PopupIdToString={I:this},0);this.__proto__=C.AUS;A.h7++;},_Done:
function(){this.__proto__=null;this.PopupIdToString._Done();A.h7--;},_ReInit:function(
){this.PopupIdToString._ReInit();},_Mark:function(D){var B;if((B=this.RC)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.MP)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.AhU)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.JY)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ATL)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
PopupIdToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::PopupEntry"
};C.D5={BooleanToYesNo:null,Dx:function(){return 2;},C9:function(aIndex){if((aIndex<
0)||(aIndex>=2))return-1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=
2))return A.jV;return this.BooleanToYesNo.BU(aIndex);},D0:function(A8){return A8;
},H$:function(){return 1;},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
BooleanToYesNo._Init.call(this.BooleanToYesNo={I:this},0);this.__proto__=C.D5;},
_Done:function(){this.__proto__=C.AC;this.BooleanToYesNo._Done();C.AC._Done.call(
this);},_ReInit:function(){C.AC._ReInit.call(this);this.BooleanToYesNo._ReInit();
},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.BooleanToYesNo)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::YesNo"};C.Z6={UQ:null,Km:function(
G){var F;var BR=this.AM;this.By(this.AM+1);if(this.AM!==BR){if(!!this.UQ&&!!this.
AC)switch(this.AC.C9(this.AM)){case 0:(F=this.UQ,F[2].call(F[0],false));break;case
1:(F=this.UQ,F[2].call(F[0],true));break;default:;}A.abo(this.UQ,0);}},Kh:function(
G){var F;var BR=this.AM;this.By(this.AM-1);if(this.AM!==BR){if(!!this.UQ&&!!this.
AC)switch(this.AC.C9(this.AM)){case 0:(F=this.UQ,F[2].call(F[0],false));break;case
1:(F=this.UQ,F[2].call(F[0],true));break;default:;}A.abo(this.UQ,0);}},Afu:function(
E){if(A.aaZ(this.UQ,E))return;if(!!this.Q)A.z$([this,this.A4T],this.UQ,0);this.UQ=
E;if(!!E)A.zX([this,this.A4T],E,0);if(!!E)A.pe([this,this.A4T],this);},A4T:function(
G){var F;if(!!this.UQ){if((F=this.UQ,F[1].call(F[0])))this.By(1);else this.By(0);
}},_Init:function(aArg){C.BW._Init.call(this,aArg);this.__proto__=C.Z6;this.IA(this.
V,-1);},_Mark:function(D){var B;C.BW._Mark.call(this,D);if((B=this.UQ)&&((B=B[0]
)._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::SettingsItemBoolValue"
};C.AU9={Jr:null,Pd:null,I5:null,Gp:null,AL:null,AbI:null,Ahd:null,T9:null,Ss:null
,Ac3:null,Xp:null,Hm:null,AB6:true,Init:function(aArg){var B;A.zX([this,this.Amy
],[B=A._GetAutoObject(A.Device.Device),B.ATB,B.A1q],0);A.pe([this,this.Amy],this
);},Aj:function(Ae){var F;C.AB.Aj.call(this,Ae);if(this.AB6)this.N.C6(A.aaL(A.ach.
ARG));else this.N.C6(A.aaL(A.ach.ARH));if(A._GetAutoObject(A.Device.Device).ScanState===
4){this.Pd.L(A.jb.Bm);this.Ss.Y(false);this.T9.Y(false);this.I5.Y(true);this.Gp.
Aq(false);(F=this.Gp.Q,F[2].call(F[0],this.Gp.B5));this.Background.L(A.jb.Gn);}else
if(this.AbI.Bw){this.Pd.L(A.jb.Text);this.Ss.Y(true);this.T9.Y(true);this.I5.Y(false
);this.Gp.Aq(false);(F=this.Gp.Q,F[2].call(F[0],this.Gp.B5));this.Background.L(A.
jb.E5);}else{this.Pd.L(A.jb.Text);this.Ss.Y(false);this.T9.Y(false);this.I5.Y(true
);this.Gp.Aq(true);this.Background.L(A.jb.CM);}if(this.Ahd.Bw)this.Xp.Y(true);else
this.Xp.Y(false);},CD:function(G){A._GetAutoObject(A.Device.Device).Ah6();},E7:function(
G){A._GetAutoObject(A.Device.Device).Aor();A._GetAutoObject(A.Device.Device).Afx(
false);A._GetAutoObject(A.Device.Device).UP(false);},Amy:function(G){var B;this.
An();switch(A._GetAutoObject(A.Device.Device).ScanState){case 2:A.pe([this,this.
BB3],this);break;case 3:{A.pe([this,this.Bgn],this);A.pe([B=this.AbI,B.Ayl],this
);A.pe(this.AbI.MV,this);}break;case 4:A.ab5("%s",AX8);break;default:;}},Ez:function(
G){A._GetAutoObject(C.A7).FD();},BCR:function(G){this.Bpc(!this.AB6);},Bpc:function(
E){if(this.AB6===E)return;this.AB6=E;if(!E)A._GetAutoObject(A.Device.Device).Afx(
false);this.An();},BB3:function(G){var B;this.Bgn(this);if(this.AB6)A._GetAutoObject(
A.Device.Device).Afx(true);A._GetAutoObject(A.Device.Device).W4(65280);A._GetAutoObject(
A.Device.Device).UP(true);A.pe([B=this.AbI,B.StartTimer],this);A.pe([B=this.Ahd,
B.StartTimer],this);this.An();},BB4:function(G){A._GetAutoObject(A.Device.Device
).Afx(false);A._GetAutoObject(A.Device.Device).UP(false);this.An();},BB6:function(
G){this.An();},Bgn:function(G){A._GetAutoObject(A.Device.Device).Ah6();},_Init:function(
aArg){C.AB._Init.call(this,aArg);C.Jr._Init.call(this.Jr={I:this},0);C.CG._Init.
call(this.Pd={I:this},0);A.acg.Ap._Init.call(this.I5={I:this},0);A.acl.Gp._Init.
call(this.Gp={I:this},0);A.acg.AL._Init.call(this.AL={I:this},0);A.Core.Timer._Init.
call(this.AbI={I:this},0);A.Core.Timer._Init.call(this.Ahd={I:this},0);A.acg.Ap.
_Init.call(this.T9={I:this},0);A.acg.Ap._Init.call(this.Ss={I:this},0);A.acg.Text.
_Init.call(this.Ac3={I:this},0);C.Xp._Init.call(this.Xp={I:this},0);C.CG._Init.call(
this.Hm={I:this},0);this.__proto__=C.AU9;var B;this.Background.L(A.jb.CM);this.N.
Y(true);this.Jr.H(AX9);this.Jr.Ak3(0);this.Pd.H(AX_);this.Pd.R(A.aaR(A.acf.BaW));
this.Pd.L(A.jb.Text);this.I5.H(AX$);this.I5.L(A.jb.AW);this.I5.ZK(true);this.Gp.
Fu(1750);this.Gp.UM(750);this.Gp.AkZ(0);this.Gp.Aq(true);this.Gp.B5=3;this.AL.H(
AyR);this.AbI.Qe(-1);this.AbI.W3(1000);this.Ahd.Qe(-1);this.Ahd.W3(5000);this.T9.
H(AIu);this.Ss.H(AIu);this.Ss.L(A.jb.E5);this.Ac3.H(AyR);this.Ac3.R(A.aaR(A.acf.
Bat));this.Ac3.L(A.jb.Text);this.Xp.H(AyR);this.Hm.H(AYa);this.Hm.Aq(false);this.
Hm.R(A.aaR(A.acf.RangeTest));this.Hm.L(A.jb.Text);this.J(this.Jr,0);this.J(this.
Pd,0);this.J(this.I5,0);this.J(this.AL,0);this.J(this.T9,0);this.J(this.Ss,0);this.
J(this.Ac3,0);this.J(this.Xp,0);this.J(this.Hm,0);this.N.CF=[this,this.Ez];this.
N.Ce=[this,this.BCR];this.N.C5(A.aaL(A.ach.E6));this.Pd.S(A.aaL(A.fl.Ag));this.Pd.
AZ(A.aaL(A.fl.Ak));this.Pd.Co(A.aaL(A.fl.Bi));this.I5.Ax(A.aaL(A.ach.AEm));this.
Gp.Q=[B=this.I5,B.ATn,B.Cx];this.AbI.MV=[this,this.BB4];this.Ahd.MV=[this,this.BB6
];this.T9.Ax(A.aaL(A.ach.T9));this.Ss.Ax(A.aaL(A.ach.Ss));this.Ac3.S(A.aaL(A.fl.
Ag));this.Xp.Au([B=A._GetAutoObject(A.Device.Device),B.ATC,B.A1r]);this.Hm.S(A.aaL(
A.fl.Ky));this.Hm.AZ(A.aaL(A.fl.HO));this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Jr._Done();this.Pd._Done();this.I5._Done();this.Gp._Done();this.AL._Done(
);this.AbI._Done();this.Ahd._Done();this.T9._Done();this.Ss._Done();this.Ac3._Done(
);this.Xp._Done();this.Hm._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.Jr._ReInit();this.Pd._ReInit();this.I5._ReInit();this.Gp.
_ReInit();this.AL._ReInit();this.AbI._ReInit();this.Ahd._ReInit();this.T9._ReInit(
);this.Ss._ReInit();this.Ac3._ReInit();this.Xp._ReInit();this.Hm._ReInit();this.
Pd.R(A.aaR(A.acf.BaW));this.Ac3.R(A.aaR(A.acf.Bat));this.Hm.R(A.aaR(A.acf.RangeTest
));this.Pd.S(A.aaL(A.fl.Ag));this.Pd.AZ(A.aaL(A.fl.Ak));this.Pd.Co(A.aaL(A.fl.Bi
));this.Ac3.S(A.aaL(A.fl.Ag));this.Hm.S(A.aaL(A.fl.Ky));this.Hm.AZ(A.aaL(A.fl.HO
));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Jr)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Pd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I5)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Gp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbI)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ahd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.T9)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Ss)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac3)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Xp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hm).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RangeTestScreen"};C.Ach={
ScreenType:0,NC:function(E){if(this.ScreenType===E)return;this.ScreenType=E;},NG:
function(G){A._GetAutoObject(C.A7).Cc(this.ScreenType);},_Init:function(aArg){C.
Cn._Init.call(this,aArg);this.__proto__=C.Ach;},_className:"Application::MenuItemScreen"
};C.Uy={Aet:null,MH:null,Am6:false,Init:function(aArg){},Aj:function(Ae){C.Cn.Aj.
call(this,Ae);if(this.Am6){this.MH.Cx(1);this.MH.L(A.jb.If);}else{this.MH.Cx(0);
if(this.KU)this.MH.L(A.jb.Bm);else if(this.Ho)this.MH.L(A.jb.Text);else this.MH.
L(A.jb.Bm);}},H4:function(G){var F,Cv;if(!!this.Aet){(Cv=this.Aet,Cv[2].call(Cv[
0],!(F=this.Aet,F[1].call(F[0]))));this.AFD((F=this.Aet,F[1].call(F[0])));A.pe([
this,this.DM],this);}},A4k:function(G){this.KU=true;this.DM(this);},AFD:function(
E){if(this.Am6===E)return;this.Am6=E;this.DM(this);this.An();},A4M:function(G){var
F;this.AFD((F=this.Aet,F[1].call(F[0])));},A1L:function(s){this.A4M(s);},DM:function(
G){var F;if(!this.N||!this.KU)return;if(this.Am6){(F=this.N,F[1].call(F[0])).CU(
A.aaR(A.acf.Off));(F=this.N,F[1].call(F[0])).GZ.S(A.aaL(A.fl.Ak));}else{(F=this.
N,F[1].call(F[0])).CU(A.aaR(A.acf.A9j));(F=this.N,F[1].call(F[0])).GZ.S(A.aaL(A.
fl.Ak));}(F=this.N,F[1].call(F[0])).An();},ATS:function(E){if(A.aaZ(this.Aet,E))
return;if(!!this.Aet)A.z$([this,this.A1L],this.Aet,0);this.Aet=E;if(!!E)A.zX([this
,this.A1L],E,0);if(!!E)A.pe([this,this.A1L],this);},_Init:function(aArg){C.Cn._Init.
call(this,aArg);A.acg.Ap._Init.call(this.MH={I:this},0);this.__proto__=C.Uy;this.
V.L(A.jb.If);this.MH.H(AIv);this.MH.Cx(0);this.J(this.MH,0);this.MH.Ax(A.aaL(A.ach.
Aru));this.Init(aArg);},_Done:function(){this.__proto__=C.Cn;this.MH._Done();C.Cn.
_Done.call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.MH._ReInit();
},_Mark:function(D){var B;C.Cn._Mark.call(this,D);if((B=this.Aet)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.MH)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MenuItemCheckBox"};C.AOp={Ib:null,IZ:null,_Init:function(aArg){C.Ch.
_Init.call(this,aArg);C.Tb._Init.call(this.Ib={I:this},0);C.AHf._Init.call(this.
IZ={I:this},0);this.__proto__=C.AOp;var B;this.Jl(A.aaR(A.acf.AC8));this.Ib.H(Aio
);this.Ib.Af(true);this.Ib.T(A.aaR(A.acf.Date));this.Ib.Bh(true);this.IZ.H(Vj);this.
IZ.Af(true);this.IZ.T(A.aaR(A.acf.Bp));this.J(this.Ib,-1);this.J(this.IZ,-1);this.
Ib.Acp([B=this.Ib,B.F0]);this.Ib.FU([this,this.D2,this.Gv]);this.Ib.AkY(A.aaL(A.
ach.Edit));this.Ib.Acv([B=A._GetAutoObject(A.Device.Helper),B.Vl,B.Vo]);this.IZ.
Acp([B=this.IZ,B.F0]);this.IZ.FU([this,this.D2,this.Gv]);this.IZ.AkY(A.aaL(A.ach.
Edit));this.IZ.Acv([B=A._GetAutoObject(A.Device.Helper),B.Vl,B.Vo]);},_Done:function(
){this.__proto__=C.Ch;this.Ib._Done();this.IZ._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.Ib._ReInit();this.IZ._ReInit();this.Jl(A.
aaR(A.acf.AC8));this.Ib.T(A.aaR(A.acf.Date));this.IZ.T(A.aaR(A.acf.Bp));},_Mark:
function(D){var B;C.Ch._Mark.call(this,D);if((B=this.Ib)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.IZ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DateTimeSettingsScreen"
};C.AV8={Rw:null,FP:null,B1:null,O2:null,Y6:null,Abs:null,_Init:function(aArg){C.
Ch._Init.call(this,aArg);C.Rw._Init.call(this.Rw={I:this},0);C.ANi._Init.call(this.
FP={I:this},0);C.AVG._Init.call(this.B1={I:this},0);C.AVI._Init.call(this.O2={I:
this},0);C.Z6._Init.call(this.Y6={I:this},0);C.Abs._Init.call(this.Abs={I:this},
0);this.__proto__=C.AV8;var B;this.Jl(A.aaR(A.acf.Temperature));this.FP.Au(A._GetAutoObject(
A.Device.Device).AnimalType);this.B1.H(AYb);this.B1.Af(true);this.B1.T(A.aaR(A.acf.
Ar9));this.B1.Bh(false);this.O2.H(AaF);this.O2.Af(true);this.O2.T(A.aaR(A.acf.Undertemperature
));this.O2.Bh(true);this.O2.By(3800);this.O2.Gh(3000);this.O2.EZ(5000);this.O2.A$S(
A.aaR(A.acf.AHs));this.Y6.H(AYc);this.Y6.Af(true);this.Y6.Y(true);this.Y6.T(A.aaR(
A.acf.A6j));this.J(this.B1,0);this.J(this.O2,0);this.J(this.Y6,0);this.B1.Acp([B=
this.B1,B.F0]);this.B1.FU([this,this.D2,this.Gv]);this.B1.AkY(A.aaL(A.ach.Edit));
this.B1.Lz([B=this.B1,B.Azo]);this.B1.KF(A.aaL(A.ach.Aoi));this.B1.Au([B=this.FP
,B.Cb,B.Cd]);this.B1.CI(this.FP);this.B1.A$u([B=this.FP,B.ATK,B.A1y]);this.B1.A$t([
B=this.FP,B.ATJ,B.A1x]);this.O2.Lz([B=this.B1,B.Azo]);this.O2.KF(A.aaL(A.ach.Aoi
));this.O2.Au([B=A._GetAutoObject(A.Device.Device),B.A_p,B.Bcz]);this.Y6.CI(this.
Abs);this.Y6.Afu([B=A._GetAutoObject(A.Device.Device),B.A9L,B.Bci]);},_Done:function(
){this.__proto__=C.Ch;this.Rw._Done();this.FP._Done();this.B1._Done();this.O2._Done(
);this.Y6._Done();this.Abs._Done();C.Ch._Done.call(this);},_ReInit:function(){C.
Ch._ReInit.call(this);this.Rw._ReInit();this.FP._ReInit();this.B1._ReInit();this.
O2._ReInit();this.Y6._ReInit();this.Abs._ReInit();this.Jl(A.aaR(A.acf.Temperature
));this.B1.T(A.aaR(A.acf.Ar9));this.O2.T(A.aaR(A.acf.Undertemperature));this.O2.
A$S(A.aaR(A.acf.AHs));this.Y6.T(A.aaR(A.acf.A6j));},_Mark:function(D){var B;C.Ch.
_Mark.call(this,D);if((B=this.Rw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FP)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
O2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y6)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Abs)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureSettingsScreen"
};C.AOD={P6:null,P7:null,SP:null,Wp:null,SS:null,SR:null,D5:null,AcR:null,Init:function(
aArg){A.zX([this,this.Bqz],this.P7.Q,0);},Bqz:function(G){var F;A._GetAutoObject(
A.Device.Device).AxI((F=this.P7.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch.
_Init.call(this,aArg);C.IB._Init.call(this.P6={I:this},0);C.BW._Init.call(this.P7={
I:this},0);C.Z6._Init.call(this.SP={I:this},0);C.IB._Init.call(this.Wp={I:this},
0);C.Z6._Init.call(this.SS={I:this},0);C.Z6._Init.call(this.SR={I:this},0);C.D5.
_Init.call(this.D5={I:this},0);C.AcR._Init.call(this.AcR={I:this},0);this.__proto__=
C.AOD;var B;this.N.H(Vi);this.Jl(A.aaR(A.acf.Device));this.P6.H(Aio);this.P6.Af(
true);this.P6.T(A.aaR(A.acf.BaE));this.P6.Bh(false);this.P6.Gh(2);this.P6.EZ(60);
this.P6.I2(A.aaR(A.acf.AHI));this.P6.Jm(A.aaR(A.acf.AHI));this.P7.H(AYd);this.P7.
Af(true);this.P7.T(A.aaR(A.acf.BaL));this.P7.Bh(true);this.P7.By(0);this.P7.Gh(-
1);this.P7.EZ(1);this.SP.H(AaF);this.SP.Af(true);this.SP.T(A.aaR(A.acf.HK));this.
SP.Bh(false);this.SP.By(0);this.SP.Gh(-1);this.SP.EZ(1);this.Wp.H(AlJ);this.Wp.Af(
true);this.Wp.T(A.aaR(A.acf.A6H));this.Wp.Bh(true);this.Wp.I2(Af6);this.Wp.Jm(Af6
);this.SS.H(Adc);this.SS.Af(true);this.SS.T(A.aaR(A.acf.Atw));this.SS.Bh(false);
this.SS.By(1);this.SS.Gh(-1);this.SS.EZ(1);this.SR.H(Ao3);this.SR.Af(true);this.
SR.T(A.aaR(A.acf.As_));this.SR.Bh(true);this.SR.By(0);this.SR.Gh(-1);this.SR.EZ(
1);this.AcR.Au(A._GetAutoObject(A.Device.Device).Ayk);this.J(this.P6,0);this.J(this.
P7,0);this.J(this.SP,0);this.J(this.Wp,0);this.J(this.SS,0);this.J(this.SR,0);this.
P6.Au([B=A._GetAutoObject(A.Device.Device),B.A_h,B.Bcv]);this.P7.Au([B=this.AcR,
B.Cb,B.Cd]);this.P7.CI(this.AcR);this.SP.CI(this.D5);this.SP.Afu([B=A._GetAutoObject(
A.Device.Device),B.AFc,B.AJv]);this.Wp.Au([B=A._GetAutoObject(A.Device.Device),B.
A9H,B.Bcf]);this.SS.CI(this.D5);this.SS.Afu([B=A._GetAutoObject(A.Device.Device)
,B.A_q,B.BcA]);this.SR.CI(this.D5);this.SR.Afu([B=A._GetAutoObject(A.Device.Device
),B.ATr,B.A1j]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.P6._Done(
);this.P7._Done();this.SP._Done();this.Wp._Done();this.SS._Done();this.SR._Done(
);this.D5._Done();this.AcR._Done();C.Ch._Done.call(this);},_ReInit:function(){C.
Ch._ReInit.call(this);this.P6._ReInit();this.P7._ReInit();this.SP._ReInit();this.
Wp._ReInit();this.SS._ReInit();this.SR._ReInit();this.D5._ReInit();this.AcR._ReInit(
);this.Jl(A.aaR(A.acf.Device));this.P6.T(A.aaR(A.acf.BaE));this.P6.I2(A.aaR(A.acf.
AHI));this.P6.Jm(A.aaR(A.acf.AHI));this.P7.T(A.aaR(A.acf.BaL));this.SP.T(A.aaR(A.
acf.HK));this.Wp.T(A.aaR(A.acf.A6H));this.SS.T(A.aaR(A.acf.Atw));this.SR.T(A.aaR(
A.acf.As_));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.P6)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.P7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
SP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Wp)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.SS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SR)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcR)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::DeviceSettingsScreen"};C.AVj={Wt:null,Ws:
null,Q6:null,EartagNrAssignmentMode:null,Init:function(aArg){A.zX([this,this.BjM
],this.Q6.Q,0);},BjM:function(G){var F;A._GetAutoObject(A.Device.Device).AkT((F=
this.Q6.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch._Init.call(this,aArg);C.
NA._Init.call(this.Wt={I:this},0);C.NA._Init.call(this.Ws={I:this},0);C.AVC._Init.
call(this.Q6={I:this},0);C.EartagNrAssignmentMode._Init.call(this.EartagNrAssignmentMode={
I:this},0);this.__proto__=C.AVj;var B;this.Jl(A.aaR(A.acf.As4));this.Wt.H(HD);this.
Wt.Af(true);this.Wt.T(A.aaR(A.acf.Aj4));this.Wt.Bh(false);this.Wt.NC(87);this.Ws.
H(AYe);this.Ws.Af(true);this.Ws.T(A.aaR(A.acf.Aq2));this.Ws.Bh(true);this.Ws.NC(
88);this.Q6.H(Vj);this.Q6.Af(true);this.Q6.T(A.aaR(A.acf.A6o));this.Q6.Bh(false);
this.Q6.Gh(-1);this.Q6.EZ(1);this.EartagNrAssignmentMode.Au(A._GetAutoObject(A.Device.
Device).EartagNrAssignmentMode);this.J(this.Wt,0);this.J(this.Ws,0);this.J(this.
Q6,0);this.Wt.AQ=[B=this.Wt,B.NG];this.Ws.AQ=[B=this.Ws,B.NG];this.Q6.Au([B=this.
EartagNrAssignmentMode,B.Cb,B.Cd]);this.Q6.CI(this.EartagNrAssignmentMode);this.
Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.Wt._Done();this.Ws._Done(
);this.Q6._Done();this.EartagNrAssignmentMode._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.Wt._ReInit();this.Ws._ReInit();this.Q6._ReInit(
);this.EartagNrAssignmentMode._ReInit();this.Jl(A.aaR(A.acf.As4));this.Wt.T(A.aaR(
A.acf.Aj4));this.Ws.T(A.aaR(A.acf.Aq2));this.Q6.T(A.aaR(A.acf.A6o));},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.Wt)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ws)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q6)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EartagNrAssignmentMode)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RegistrationSettingsScreen"};C.Xp={Q:null,TransponderProtocolToString:
null,Ap5:null,Background:null,Z:null,SJ:null,GS:null,P$:null,O4:null,PP:null,BH:
null,EI:null,S8:null,Om:null,CountryToString:null,Au:function(E){if(A.aaZ(this.Q
,E))return;if(!!this.Q)A.z$([this,this.Hi],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.Hi],E,0);if(!!E)A.pe([this,this.Hi],this);},Hi:function(G){var B;var F;if(!
!this.Q&&((F=this.Q,F[1].call(F[0])).Id>0)){this.GS.R((F=this.Q,F[1].call(F[0])).
Id.toFixed());var BG=(F=this.Q,F[1].call(F[0])).Bkn();if(BG<900){var IJ=A._GetAutoObject(
A.Device.Converter).AOf(BG);if(!!IJ)this.BH.R(((this.CountryToString.LJ(IJ)+AaB)+
BG.toFixed())+Ps);else this.BH.R(BG.toFixed());if(IJ===10){var AKW=this.A8c((F=this.
Q,F[1].call(F[0])).Id);this.BH.R(this.BH.String+((((AIw+this.Ap5.Brm(AKW))+AaB)+
A.abl(this.Ap5.Brl(AKW),2,10))+Ps));}this.BH.Y(true);this.PP.Y(true);this.O4.Y(false
);this.P$.Y(false);}else{this.O4.R(((A._GetAutoObject(A.Device.Converter).Bi3(BG
)+AaB)+BG.toFixed())+Ps);this.O4.Y(true);this.P$.Y(true);this.BH.Y(false);this.PP.
Y(false);}if(BG===276){this.EI.R(this.Ap5.BU(this.A8c((F=this.Q,F[1].call(F[0])).
Id)));this.EI.Y(true);}else this.EI.Y(false);this.Om.R(this.TransponderProtocolToString.
BU((F=this.Q,F[1].call(F[0])).TransponderProtocol));}else{this.GS.R(A.jV);this.O4.
R(A.jV);this.EI.R(A.jV);this.BH.R(A.jV);this.Om.R(A.jV);}},A8c:function(IG){var QR=
0;var IJ=A._GetAutoObject(A.Device.Converter).Tm(IG);switch(IJ){case 10:{var Gm=
A._GetAutoObject(A.Device.Converter).AWn(IG);QR=A._GetAutoObject(A.Device.Converter
).ADw(Gm);}break;default:;}return QR;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Device.TransponderProtocolToString._Init.call(this.TransponderProtocolToString={
I:this},0);A.Device.GermanStateToString._Init.call(this.Ap5={I:this},0);A.acg.AL.
_Init.call(this.Background={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.
CG._Init.call(this.SJ={I:this},0);C.CG._Init.call(this.GS={I:this},0);C.CG._Init.
call(this.P$={I:this},0);C.CG._Init.call(this.O4={I:this},0);C.CG._Init.call(this.
PP={I:this},0);C.CG._Init.call(this.BH={I:this},0);C.CG._Init.call(this.EI={I:this
},0);C.CG._Init.call(this.S8={I:this},0);C.CG._Init.call(this.Om={I:this},0);A.Device.
CountryToString._Init.call(this.CountryToString={I:this},0);this.__proto__=C.Xp;
this.H(AaD);this.Background.A1(0x3F);this.Background.H(AaD);this.Background.L(A.
jb.CX);this.Z.A1(0x3F);this.Z.H(AaD);this.Z.J6(9);this.SJ.H(AIx);this.SJ.Af(true
);this.SJ.R(A.aaR(A.acf.GS)+A.aaR(A.acf.Colon));this.SJ.A6(0x11);this.SJ.L(A.jb.
Text);this.GS.H(AYf);this.GS.Af(true);this.GS.R(AIy);this.GS.A6(0x14);this.GS.L(
A.jb.Text);this.P$.H(AIz);this.P$.Af(true);this.P$.R(A.aaR(A.acf.A$9)+A.aaR(A.acf.
Colon));this.P$.A6(0x11);this.P$.L(A.jb.Text);this.O4.H(AIA);this.O4.Af(true);this.
O4.R(AYg);this.O4.A6(0x14);this.O4.L(A.jb.Text);this.PP.H(AIz);this.PP.Af(true);
this.PP.R(A.aaR(A.acf.BH)+A.aaR(A.acf.Colon));this.PP.A6(0x11);this.PP.L(A.jb.Text
);this.BH.H(AIA);this.BH.Af(true);this.BH.R(AYh);this.BH.A6(0x14);this.BH.L(A.jb.
Text);this.EI.H(AYi);this.EI.Af(true);this.EI.R(AYj);this.EI.A6(0x14);this.EI.L(
A.jb.Text);this.S8.H(AYk);this.S8.Af(true);this.S8.R(A.aaR(A.acf.Om)+A.aaR(A.acf.
Colon));this.S8.A6(0x11);this.S8.L(A.jb.Text);this.Om.H(AYl);this.Om.Af(true);this.
Om.R(AYm);this.Om.A6(0x14);this.Om.L(A.jb.Text);this.J(this.Background,0);this.J(
this.Z,0);this.J(this.SJ,0);this.J(this.GS,0);this.J(this.P$,0);this.J(this.O4,0
);this.J(this.PP,0);this.J(this.BH,0);this.J(this.EI,0);this.J(this.S8,0);this.J(
this.Om,0);this.SJ.S(A.aaL(A.fl.Ak));this.SJ.AZ(A.aaL(A.fl.Bi));this.GS.S(A.aaL(
A.fl.Ak));this.GS.AZ(A.aaL(A.fl.Bi));this.P$.S(A.aaL(A.fl.Ak));this.P$.AZ(A.aaL(
A.fl.Bi));this.O4.S(A.aaL(A.fl.Ak));this.O4.AZ(A.aaL(A.fl.Bi));this.PP.S(A.aaL(A.
fl.Ak));this.PP.AZ(A.aaL(A.fl.Bi));this.BH.S(A.aaL(A.fl.Ak));this.BH.AZ(A.aaL(A.
fl.Bi));this.EI.S(A.aaL(A.fl.Ak));this.EI.AZ(A.aaL(A.fl.Bi));this.S8.S(A.aaL(A.fl.
Ak));this.S8.AZ(A.aaL(A.fl.Bi));this.Om.S(A.aaL(A.fl.Ak));this.Om.AZ(A.aaL(A.fl.
Bi));},_Done:function(){this.__proto__=A.Core.P;this.TransponderProtocolToString.
_Done();this.Ap5._Done();this.Background._Done();this.Z._Done();this.SJ._Done();
this.GS._Done();this.P$._Done();this.O4._Done();this.PP._Done();this.BH._Done();
this.EI._Done();this.S8._Done();this.Om._Done();this.CountryToString._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.TransponderProtocolToString.
_ReInit();this.Ap5._ReInit();this.Background._ReInit();this.Z._ReInit();this.SJ.
_ReInit();this.GS._ReInit();this.P$._ReInit();this.O4._ReInit();this.PP._ReInit(
);this.BH._ReInit();this.EI._ReInit();this.S8._ReInit();this.Om._ReInit();this.CountryToString.
_ReInit();this.SJ.R(A.aaR(A.acf.GS)+A.aaR(A.acf.Colon));this.P$.R(A.aaR(A.acf.A$9
)+A.aaR(A.acf.Colon));this.PP.R(A.aaR(A.acf.BH)+A.aaR(A.acf.Colon));this.S8.R(A.
aaR(A.acf.Om)+A.aaR(A.acf.Colon));this.SJ.S(A.aaL(A.fl.Ak));this.SJ.AZ(A.aaL(A.fl.
Bi));this.GS.S(A.aaL(A.fl.Ak));this.GS.AZ(A.aaL(A.fl.Bi));this.P$.S(A.aaL(A.fl.Ak
));this.P$.AZ(A.aaL(A.fl.Bi));this.O4.S(A.aaL(A.fl.Ak));this.O4.AZ(A.aaL(A.fl.Bi
));this.PP.S(A.aaL(A.fl.Ak));this.PP.AZ(A.aaL(A.fl.Bi));this.BH.S(A.aaL(A.fl.Ak)
);this.BH.AZ(A.aaL(A.fl.Bi));this.EI.S(A.aaL(A.fl.Ak));this.EI.AZ(A.aaL(A.fl.Bi)
);this.S8.S(A.aaL(A.fl.Ak));this.S8.AZ(A.aaL(A.fl.Bi));this.Om.S(A.aaL(A.fl.Ak));
this.Om.AZ(A.aaL(A.fl.Bi));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);
if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.TransponderProtocolToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap5)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.SJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GS)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.P$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.O4
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.BH)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EI)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.S8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Om)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::TransponderInfo"};C.Rc={D4:null,Bam:A.jV,Aj:function(Ae){C.Fs.Aj.call(
this,Ae);if(this.MM.Ft())this.D4.CY(A.jb.AW);else this.D4.CY(this.Background.AR);
this.D4.ZM(this.Ha.AR);},ZR:function(E){if(this.Bam===E)return;this.Bam=E;this.D4.
Text.R(E);this.D4.Y(E!==A.jV);},_Init:function(aArg){C.Fs._Init.call(this,aArg);
C.D4._Init.call(this.D4={I:this},0);this.__proto__=C.Rc;this.Background.H(AYn);this.
MM.H(Xu);this.OX.H(AIB);this.Ri.H(AIB);this.D4.H(AYo);this.D4.Y(false);this.J(this.
D4,0);this.Ha.S(A.aaL(A.fl.Ag));this.Ha.AZ(A.aaL(A.fl.Ak));this.Ha.Co(A.aaL(A.fl.
Bi));},_Done:function(){this.__proto__=C.Fs;this.D4._Done();C.Fs._Done.call(this
);},_ReInit:function(){C.Fs._ReInit.call(this);this.D4._ReInit();this.Ha.S(A.aaL(
A.fl.Ag));this.Ha.AZ(A.aaL(A.fl.Ak));this.Ha.Co(A.aaL(A.fl.Bi));},_Mark:function(
D){var B;C.Fs._Mark.call(this,D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::ListsMenuItem"};C.D4={B_:null,Ae1:null,Ap:null,Text:null
,DN:A.jV,Ani:0,Nk:0,Jn:0,A6L:0x14,Init:function(aArg){},T:function(E){if(this.DN===
E)return;this.DN=E;this.Text.R(E);},BD4:function(G){this.Ap.H(this.Text.M);this.
Ae1.H(this.Text.M);},ZM:function(E){if(this.Ani===E)return;this.Ani=E;this.Ae1.L(
E);this.Text.L(E);},CY:function(E){if(this.Nk===E)return;this.Nk=E;this.Ap.L(E);
},S:function(E){if(this.B_===E)return;this.B_=E;this.Text.S(E);},Hq:function(E){
if(this.Jn===E)return;this.Jn=E;this.Text.Hq(E);},Bnh:function(E){if(this.A6L===
E)return;this.A6L=E;this.Text.A6(E);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.N$._Init.call(this.Ae1={I:this},0);A.acg.N$._Init.call(this.Ap={I:this
},0);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.D4;this.H(AIC);
this.Ae1.A1(0x8);this.Ae1.L(A.jb.Text);this.Ap.A1(0x8);this.Ap.L(A.jb.CX);this.Text.
A1(0xD);this.Text.H(AIC);this.Text.Hq(5);this.Text.Jk(true);this.Text.A6(0x14);this.
Text.L(A.jb.Text);this.J(this.Ae1,0);this.J(this.Ap,0);this.J(this.Text,0);this.
Ae1.Ax(A.aaL(A.ach.AQE));this.Ap.Ax(A.aaL(A.ach.AQD));this.Text.Rm([this,this.BD4
]);this.Text.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.Ae1._Done();this.Ap._Done();this.Text._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Ae1._ReInit();this.Ap.
_ReInit();this.Text._ReInit();this.Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Ae1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RowsCountInfo"
};C.Uu={DZ:null,Z:null,Ay:null,DG:function(G){var B;C.AB.DG.call(this,G);if(!!this.
AW&&((this.AW.U&0x400)===0x400))this.Z.HN(this.AW,true,null,null);},CD:function(
G){C.AB.CD.call(this,G);this.AL3(this);A._GetAutoObject(A.Device.Device).Am.Bk(null
);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(A.Device.Helper
).Alc();A._GetAutoObject(A.Device.Helper).As7();},Ip:function(G){},Adg:function(
s){this.Ip(s);},A4B:function(G){A._GetAutoObject(C.A7).FD();},Fo:function(G){var
B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.
MT(-this.Z.Bs[1]);},AL3:function(G){},BId:function(s){this.AL3(s);},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.
Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.Uu;this.Background.L(A.jb.CX);this.N.Y(true);this.N.CU(A.jV);this.Du(C.ArG);this.
DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(Fi);this.Z.J6(9);this.Ay.H(
ID);this.J(this.DZ,0);this.J(this.Z,0);this.J(this.Ay,0);this.N.CF=[this,this.A4B
];this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo];},_Done:function(){this.__proto__=
C.AB;this.DZ._Done();this.Z._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.DZ._ReInit();this.Z._ReInit();this.Ay._ReInit(
);},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::ListsScreen"};C.AWG={W0:function(
G){this.AgU();this.Jb(A.aaR(A.acf.AWd),[this,this.AUC],7);this.Jb(A.aaR(A.acf.BpT
),[this,this.Bnk],6);this.Jb(A.aaR(A.acf.AGS),[this,this.AUo],3);this.Jb(A.aaR(A.
acf.Aos),[this,this.Axw],2);this.Jb(A.aaR(A.acf.Aee),[this,this.AFv],1);this.Jb(
A.aaR(A.acf.Ave),[this,this.AFp],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).N0(A.aaR(A.acf.Ar7)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dr(6);},DG:function(G){},AbT:function(){return C.ANS;},AbU:function(){return C.AQk;
},Rp:function(G){var Bc=A._GetAutoObject(A.Device.Helper).L_();var AB8=A._NewObject(
A.Device.BoolFilterCriterion,0);AB8.Initialize(12,0,true,true);Bc.CR(AB8);A._GetAutoObject(
A.Device.Device).Am.Bk(Bc);},HV:function(G){var F;C.GM.HV.call(this,G);if(this.AkF(
)===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjP((F=this.Fr,F[1].call(
F[0]))));this.N.Cf=[this,this.AaH];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false
);},AgG:function(){A._GetAutoObject(C.A7).Cc(41);},_Init:function(aArg){C.GM._Init.
call(this,aArg);this.__proto__=C.AWG;var B;this.Du(C.AQg);this.Dm(A.aaR(A.acf.A88
));this.Axr([B=A._GetAutoObject(A.Device.Device),B.A_u,B.BcB]);},_ReInit:function(
){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A88));},_className:"Application::WatchListScreen"
};C.AMZ={DG:function(G){var B;var JN=(A.Core.BI.isPrototypeOf(G)?G:null);if(((JN.
CS===4)||(JN.CS===5))===false){C.AyE.DG.call(this,G);return;}if(A._GetAutoObject(
A.Device.Device).MeasureState!==1)return;var Bd5=A._GetAutoObject(A.Device.Device
).K9;var TD;if(JN.CS===5)TD=5;else TD=4;var ABM=A._GetAutoObject(A.acj.DV).BeI(Bd5
,TD);var FO=(((Bd5+((ABM/2)|0))/ABM)|0)*ABM;if(JN.CS===4)FO+=ABM;else if(JN.CS===
5)FO-=ABM;if(FO>999900)FO=999900;if(FO<100)FO=100;A._GetAutoObject(A.Device.Device
).UpdateWeightValue(FO);},Atk:function(G){var B;if(A._GetAutoObject(A.Device.Device
).MeasureState===3)A.pe([B=this.Pn,B.CF],this);else A._GetAutoObject(C.A7).FD();
},Xf:function(G){if(A._GetAutoObject(A.Device.Device).MeasureState===1){A._GetAutoObject(
A.Device.Device).Atm();A._GetAutoObject(A.Device.Device).UpdateMeasureState(3);if(
this.BaC()===false){this.Ie.OnSetBodyWeight(A._GetAutoObject(A.Device.Device).K9
);this.Ie.Cj(A._GetAutoObject(A.Device.Device).Bt);A._GetAutoObject(C.A7).FD();}
}else if(A._GetAutoObject(A.Device.Device).MeasureState===3){this.Ie.OnSetBodyWeight(
A._GetAutoObject(A.Device.Device).K9);this.Ie.Cj(A._GetAutoObject(A.Device.Device
).Bt);A._GetAutoObject(C.A7).FD();}},Alk:function(G){var B;if(A._GetAutoObject(A.
Device.Device).MeasureState===3)A.pe([B=this.Pn,B.Ce],this);},BeH:function(){var
AMf=A._GetAutoObject(A.Device.Helper).W.Aie(1);if(AMf>=100000)AMf=(Math.round(AMf
/1000)|0)*1000;return AMf;},_Init:function(aArg){C.AyE._Init.call(this,aArg);this.
__proto__=C.AMZ;},_className:"Application::AnimalActionWeighingScreen"};C.AWr={Wx:
null,Y8:null,Rw:null,Afa:null,_Init:function(aArg){C.Ch._Init.call(this,aArg);C.
BW._Init.call(this.Wx={I:this},0);C.BW._Init.call(this.Y8={I:this},0);C.Rw._Init.
call(this.Rw={I:this},0);C.Afa._Init.call(this.Afa={I:this},0);this.__proto__=C.
AWr;var B;this.Jl(A.aaR(A.acf.AHJ));this.Wx.H(Aio);this.Wx.Af(true);this.Wx.T(A.
aaR(A.acf.Ba5));this.Wx.Bh(true);this.Wx.By(0);this.Y8.H(Vj);this.Y8.Af(true);this.
Y8.T(A.aaR(A.acf.Ba4));this.Y8.Bh(false);this.J(this.Wx,0);this.J(this.Y8,0);this.
Wx.Au([B=this.Rw,B.Cb,B.Cd]);this.Wx.CI(this.Rw);this.Y8.Au([B=this.Afa,B.Cb,B.Cd
]);this.Y8.CI(this.Afa);},_Done:function(){this.__proto__=C.Ch;this.Wx._Done();this.
Y8._Done();this.Rw._Done();this.Afa._Done();C.Ch._Done.call(this);},_ReInit:function(
){C.Ch._ReInit.call(this);this.Wx._ReInit();this.Y8._ReInit();this.Rw._ReInit();
this.Afa._ReInit();this.Jl(A.aaR(A.acf.AHJ));this.Wx.T(A.aaR(A.acf.Ba5));this.Y8.
T(A.aaR(A.acf.Ba4));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.
Wx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y8)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Rw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Afa)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::UnitsSettingsScreen"};C.Afa={MassUnitToString:null
,Dx:function(){return 2;},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-
1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.
MassUnitToString.BU(aIndex);},D0:function(A8){return A8;},H$:function(){return 1;
},Au:function(E){C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axs(E);}
,Init:function(aArg){var B;A.zX([this,this.Bfm],[B=A._GetAutoObject(A.Device.Device
),B.ATq,B.A1i],0);A.pe([this,this.Bfm],this);},Bfm:function(G){this.Q=A._GetAutoObject(
A.Device.Device).MassUnit;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){
C.AC._Init.call(this,aArg);A.Device.MassUnitToString._Init.call(this.MassUnitToString={
I:this},0);this.__proto__=C.Afa;this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.MassUnitToString._Done();C.AC._Done.call(this);},_ReInit:function(){C.
AC._ReInit.call(this);this.MassUnitToString._ReInit();},_Mark:function(D){var B;
C.AC._Mark.call(this,D);if((B=this.MassUnitToString)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::MassUnits"};C.AyE={Ie:null,AjV:null,MassUnit:null,
K9:null,VY:null,Aoe:null,Ac5:null,Aaj:null,Pn:null,YY:null,Init:function(aArg){var
B;this.MassUnit.R(A._GetAutoObject(A.acj.DV).Agr());A.zX([this,this.ALi],[B=A._GetAutoObject(
A.Device.Device),B.AFf,B.AJy],0);A.zX([this,this.BCS],[B=A._GetAutoObject(A.Device.
Device),B.AFl,B.AJC],0);A.zX([this,this.BCT],[B=this.Pn,B.Asg,B.JH],0);},Aj:function(
Ae){C.AB.Aj.call(this,Ae);this.Ayx();this.Aal();},H4:function(G){this.Xf(this);}
,CD:function(G){C.AB.CD.call(this,G);if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode
)A._GetAutoObject(A.Device.Device).Atm();else A._GetAutoObject(A.Device.Device).
UpdateMeasureState(0);if(A._GetAutoObject(A.Device.Device).Bt.Lr())A._GetAutoObject(
A.Device.Device).AV(50,true,A._GetAutoObject(A.Device.Device).Bt.HP().toFixed(),
0,null);this.Ie.Gu();this.Ie.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id
);if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode)A._GetAutoObject(A.Device.
Device).AHo();else{var BEh=this.BeH();this.Aaj.Y(true);this.Ac5.Y(true);A._GetAutoObject(
A.Device.Device).UpdateWeightValue(BEh);A._GetAutoObject(A.Device.Device).UpdateMeasureState(
1);}},E7:function(G){if(!A._GetAutoObject(A.Device.Device).WeightRecordingMode)A.
_GetAutoObject(A.Device.Device).Atm();else A._GetAutoObject(A.Device.Device).Ah9(
);},Ayx:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
break;case 1:this.Bh_();break;case 3:{this.Bh_();this.Aaj.Y(false);this.Ac5.Y(false
);if(this.BaC()){this.VY.Y(false);this.K9.H(A.abO(this.K9.M,42));this.MassUnit.H(
A.abO(this.MassUnit.M,55));this.Pn.Aq(true);this.Pn.Y(true);this.Bb(this.Pn);}}break;
case 4:this.K9.R(A.aaR(A.acu.AkI));break;default:A.ab5("%s%e",AID,A._GetAutoObject(
A.Device.Device).MeasureState);}},Aal:function(){switch(A._GetAutoObject(A.Device.
Device).MeasureState){case 0:case 1:{this.N.C5(A.aaL(A.ach.AeW));this.N.Cu(null);
this.YY.Y(false);this.N.C6(A.aaL(A.ach.Anv));this.N.CU(A.jV);}break;case 3:{if(this.
Pn.A0<=1){this.N.C5(null);this.N.Cu(null);this.YY.Y(false);this.N.C6(null);}else{
this.N.C5(A.aaL(A.ach.Anu));this.N.Cu(A.aaL(A.ach.AeX));this.YY.Y(true);this.N.C6(
null);}this.N.CU(A.aaR(A.acf.Ok));}break;case 4:{this.N.C6(A.aaL(A.ach.Awl));this.
N.Ce=[this,this.Bm9];this.N.Cu(null);this.YY.Y(false);this.N.CU(A.jV);}break;default:;
}},Atk:function(G){},Bx1:function(s){this.Atk(s);},Xf:function(G){},A1B:function(
s){this.Xf(s);},Bm9:function(G){this.CD(this);},BCS:function(G){this.An();},ALi:
function(G){this.An();},BaC:function(){var Au7=A._GetAutoObject(A.Device.Helper).
W.TimestampFirstWeighing;return(Au7>0)&&!A._GetAutoObject(A.Device.Helper).Brj(Au7
,this.Ie.Timestamp);},Alk:function(G){},A1A:function(s){this.Alk(s);},BCT:function(
G){this.An();},Bh_:function(){this.K9.R(A._GetAutoObject(A.Device.Converter).Alw(
A._GetAutoObject(A.Device.Device).K9));},BeH:function(){return A._GetAutoObject(
A.Device.Helper).W.Aie(1);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.acg.
AL._Init.call(this.AjV={I:this},0);A.acg.Text._Init.call(this.MassUnit={I:this},
0);A.acg.Text._Init.call(this.K9={I:this},0);A.acg.Text._Init.call(this.VY={I:this
},0);C.Ayw._Init.call(this.Aoe={I:this},0);A.acg.AeL._Init.call(this.Ac5={I:this
},0);A.acg.AeL._Init.call(this.Aaj={I:this},0);C.AWL._Init.call(this.Pn={I:this}
,0);A.acg.Ap._Init.call(this.YY={I:this},0);this.__proto__=C.AyE;this.Background.
L(A.jb.CM);this.N.Y(true);this.Du(C.IV);this.AjV.A1(0x3F);this.AjV.H(AyS);this.AjV.
L(A.jb.CM);this.MassUnit.H(AYp);this.MassUnit.A6(0x9);this.MassUnit.R(A.aaR(A.acf.
AAG));this.MassUnit.L(A.jb.Text);this.K9.H(AYq);this.K9.A6(0x14);this.K9.R(A.aaR(
A.acu.AkI));this.K9.L(A.jb.Text);this.VY.H(AYr);this.VY.R(A.aaR(A.acf.Bbe));this.
VY.L(A.jb.Text);this.VY.Y(true);this.Aoe.H(AYs);this.Ac5.H(AYt);this.Ac5.L(A.jb.
Aew);this.Ac5.Y(false);this.Aaj.H(AYu);this.Aaj.L(A.jb.Aew);this.Aaj.BnW(true);this.
Aaj.Y(false);this.Pn.A1(0x3F);this.Pn.H(AyS);this.Pn.Aq(false);this.Pn.Y(false);
this.YY.H(AYv);this.YY.L(A.jb.Bm);this.J(this.AjV,0);this.J(this.MassUnit,0);this.
J(this.K9,0);this.J(this.VY,0);this.J(this.Ac5,0);this.J(this.Aaj,0);this.J(this.
Pn,0);this.J(this.YY,0);this.N.CF=[this,this.Bx1];this.N.Cf=[this,this.A1A];this.
N.Ce=[this,this.A1B];this.MassUnit.S(A.aaL(A.fl.EN));this.K9.S(A.aaL(A.fl.AeP));
this.VY.S(A.aaL(A.fl.EN));this.Ac5.ZQ(this.Aoe);this.Aaj.ZQ(this.Aoe);this.Ie=A.
_NewObject(A.Device.Rating,0);this.Pn.Me(A._GetAutoObject(A.Device.Helper).W);this.
Pn.Ak1(this.Ie);this.YY.Ax(A.aaL(A.ach.ARA));this.Init(aArg);},_Done:function(){
this.__proto__=C.AB;this.AjV._Done();this.MassUnit._Done();this.K9._Done();this.
VY._Done();this.Aoe._Done();this.Ac5._Done();this.Aaj._Done();this.Pn._Done();this.
YY._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.
AjV._ReInit();this.MassUnit._ReInit();this.K9._ReInit();this.VY._ReInit();this.Aoe.
_ReInit();this.Ac5._ReInit();this.Aaj._ReInit();this.Pn._ReInit();this.YY._ReInit(
);this.MassUnit.R(A.aaR(A.acf.AAG));this.K9.R(A.aaR(A.acu.AkI));this.VY.R(A.aaR(
A.acf.Bbe));this.MassUnit.S(A.aaL(A.fl.EN));this.K9.S(A.aaL(A.fl.AeP));this.VY.S(
A.aaL(A.fl.EN));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Ie)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AjV)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.MassUnit)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K9)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.VY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aoe)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ac5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aaj
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pn)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.YY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeighingScreen"
};C.AWP={FP:null,O5:null,Nx:null,Da:null,Mb:null,Ur:null,Init:function(aArg){var
B;A.zX([this,this.GK],[B=this.FP,B.Cb,B.Cd],0);A.pe([this,this.GK],this);},CD:function(
G){C.Ch.CD.call(this,G);A.pe([this,this.GK],this);},BlU:function(G){var F;this.Mb.
BX.L(this.Mb.V.AR);if(!!this.Mb.Q)this.Mb.BX.R((A._GetAutoObject(A.Device.Converter
).Tq((F=this.Mb.Q,F[1].call(F[0])),2,true)+CK)+A._GetAutoObject(A.acj.DV).AaV());
},GK:function(G){var AKd=true;if(this.FP.Q===1)AKd=false;this.Da.Af(AKd);this.Da.
Aq(AKd);this.Da.Y(AKd);A._GetAutoObject(A.Device.Helper).AN$(this.Z);},_Init:function(
aArg){C.Ch._Init.call(this,aArg);C.ANj._Init.call(this.FP={I:this},0);C.AHV._Init.
call(this.O5={I:this},0);C.AVH._Init.call(this.Nx={I:this},0);C.Ali._Init.call(this.
Da={I:this},0);C.IB._Init.call(this.Mb={I:this},0);C.BW._Init.call(this.Ur={I:this
},0);this.__proto__=C.AWP;var B;this.Jl(A.aaR(A.acf.Settings));this.Hm.R(A.aaR(A.
acf.Atz));this.FP.Au(A._GetAutoObject(A.Device.Device).AnimalType);this.O5.Au(A.
_GetAutoObject(A.Device.Device).O5);this.Nx.H(AYw);this.Nx.Af(true);this.Da.H(Ao4
);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KX));this.Da.Bh(true);this.Da.Gh(1000);
this.Da.EZ(99000);this.Mb.H(AtH);this.Mb.Af(true);this.Mb.T(A.aaR(A.acf.A6s));this.
Mb.Gh(50);this.Mb.EZ(2000);this.Mb.AT6(A._GetAutoObject(A.acj.DV).AAm());this.Ur.
H(Adc);this.Ur.Af(true);this.Ur.T(A.aaR(A.acf.A8Q));this.Ur.Gh(-1);this.Ur.EZ(1);
this.IA(this.Z,-1);this.IA(this.Ay,-1);this.J(this.Nx,0);this.J(this.Da,0);this.
J(this.Mb,0);this.J(this.Ur,0);this.Nx.Acp([B=this.Nx,B.F0]);this.Nx.FU([this,this.
D2,this.Gv]);this.Nx.AkY(A.aaL(A.ach.Edit));this.Nx.Lz([B=this.Nx,B.Azo]);this.Nx.
KF(A.aaL(A.ach.Aoi));this.Nx.Au([B=this.FP,B.Cb,B.Cd]);this.Nx.CI(this.FP);this.
Nx.A$u([B=this.FP,B.ATK,B.A1y]);this.Nx.A$t([B=this.FP,B.ATJ,B.A1x]);this.Da.FU([
this,this.D2,this.Gv]);this.Da.Lz([B=this.Nx,B.Azo]);this.Da.KF(A.aaL(A.ach.Aoi)
);this.Da.Au([B=this.FP,B.A9F,B.ATR]);this.Mb.FU([this,this.D2,this.Gv]);this.Mb.
Lz([B=this.Nx,B.Azo]);this.Mb.KF(A.aaL(A.ach.Aoi));this.Mb.Au([B=this.FP,B.A9D,B.
ATP]);this.Mb.A$H([this,this.BlU]);this.Ur.FU([this,this.D2,this.Gv]);this.Ur.Au([
B=this.O5,B.Cb,B.Cd]);this.Ur.CI(this.O5);this.Init(aArg);},_Done:function(){this.
__proto__=C.Ch;this.FP._Done();this.O5._Done();this.Nx._Done();this.Da._Done();this.
Mb._Done();this.Ur._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.
call(this);this.FP._ReInit();this.O5._ReInit();this.Nx._ReInit();this.Da._ReInit(
);this.Mb._ReInit();this.Ur._ReInit();this.Jl(A.aaR(A.acf.Settings));this.Hm.R(A.
aaR(A.acf.Atz));this.Da.T(A.aaR(A.acf.KX));this.Mb.T(A.aaR(A.acf.A6s));this.Ur.T(
A.aaR(A.acf.A8Q));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.FP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.O5)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Nx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Da)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Mb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ur)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::WeightRecordingSettingsScreen"};C.AVH={Zi:
null,Init:function(aArg){var B;A.zX([this,this.Af7],[B=A._GetAutoObject(A.Device.
Device),B.ATq,B.A1i],0);A.pe([this,this.Af7],this);},A45:function(G){A._GetAutoObject(
A.Device.Device).AV(37,true,A.jV,0,[this,this.BcQ]);},A2Q:function(G){var F;if(this.
A_===1){var BR=this.D_;this.D_=this.D_-A._GetAutoObject(A.acj.DV).AAm();if(this.
D_<this.Amj)this.D_=this.Amj;if(this.DX!==BR){if(!!this.J_)(F=this.J_,F[2].call(
F[0],this.D_));A.abo(this.J_,0);}}if(this.A_===2){var BR=this.DX;this.DX=this.DX-
A._GetAutoObject(A.acj.DV).AAm();if(this.DX<this.D_)this.DX=this.D_;if(this.DX!==
BR){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.DX));A.abo(this.J9,0);}}this.DM(
this);this.An();},A3s:function(G){var F;if(this.A_===1){var BR=this.D_;this.D_=this.
D_+A._GetAutoObject(A.acj.DV).AAm();if(this.D_>this.DX)this.D_=this.DX;if(this.D_
!==BR){if(!!this.J_)(F=this.J_,F[2].call(F[0],this.D_));A.abo(this.J_,0);}}if(this.
A_===2){var BR=this.DX;this.DX=this.DX+A._GetAutoObject(A.acj.DV).AAm();if(this.
DX>this.Ame)this.DX=this.Ame;if(this.DX!==BR){if(!!this.J9)(F=this.J9,F[2].call(
F[0],this.DX));A.abo(this.J9,0);}}this.DM(this);this.An();},GK:function(G){this.
P9.R(AIE+A._GetAutoObject(A.Device.Converter).Tq(this.D_,2,true));this.P8.R(AIE+
A._GetAutoObject(A.Device.Converter).Tq(this.DX,2,true));this.SU.R(A._GetAutoObject(
A.acj.DV).AaV());this.Zi.R(this.SU.String);},A4E:function(G){var B;var At=(A.Device.
PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))A._GetAutoObject(
A.Device.Device).As9(this);},A3l:function(At3){if(At3===1)return this.P9;else if(
At3===2)return this.P8;else return null;},_Init:function(aArg){C.AcP._Init.call(
this,aArg);A.acg.Text._Init.call(this.Zi={I:this},0);this.__proto__=C.AVH;this.T(
A.aaR(A.acf.AC3));this.Ame=2000;this.Amj=20;this.Background.H(KN);this.V.H(BC);this.
V.R(A.aaR(A.acf.AC3)+A.aaR(A.acf.Colon));this.V.A6(0x12);this.Ak$.H(AYx);this.Ala.
H(AYy);this.Rn.H(AYz);this.QX.H(AYA);this.P8.H(AYB);this.P9.H(AIF);this.SU.H(AYC
);this.Zi.H(AYD);this.Zi.Jk(false);this.Zi.A6(0x12);this.Zi.L(0xFF000000);this.IA(
this.Ia,-8);this.J(this.Zi,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));
this.Zi.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.AcP;
this.Zi._Done();C.AcP._Done.call(this);},_ReInit:function(){C.AcP._ReInit.call(this
);this.Zi._ReInit();this.T(A.aaR(A.acf.AC3));this.V.R(A.aaR(A.acf.AC3)+A.aaR(A.acf.
Colon));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.Zi.S(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.AcP._Mark.call(this,D);if((B=this.Zi)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::SettingsItemThresholdsWeightGain"
};C.ACb={M:Pp,A8p:function(){},H:function(E){if(A.aaY(this.M,E))return;this.M=E;
this.A8p();},_Init:function(aArg){A.Graphics.HC._Init.call(this,aArg);this.__proto__=
C.ACb;},_className:"Application::AbstractPath"};C.AqV={DR:null,DZ:null,RA:null,Aea:
null,Qn:null,Ad$:null,Avd:1,A5Z:0,BdM:false,AAi:true,CT:function(){this.Bh6(this
);},Init:function(aArg){var B;this.Bb(this.Aea);A.zX([this,this.Bh6],[B=this.Aea
,B.A9M,B.Bcj],0);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.Ad$.R(String.fromCharCode(
A._GetAutoObject(A.Device.Converter).Bjm(this.Avd+this.A5Z)));if(this.Avd===1)this.
Qn.R(A.aaR(A.acf.ANZ));else this.Qn.R(A.aaR(A.acf.BiW));},CD:function(G){if(this.
AAi)this.AAi=false;else if(this.DR.BdW()===false)A.pe([this,this.A4c],this);else
if(this.DR.AAy())this.DR.Adu();A.zV([this,this.Aa5],A._GetAutoObject(A.Device.Device
).Am,0);},E7:function(G){A.z9([this,this.Aa5],A._GetAutoObject(A.Device.Device).
Am,0);},A4c:function(G){this.BdM=true;A._GetAutoObject(C.A7).FD();},Bh6:function(
G){var B;var Ben=(C.WK.isPrototypeOf(B=this.Aea.AW)?B:null);if(!!Ben){var AzD=A.
_NewObject(A.Device.ActionToString,0);this.RA.R(AzD.LJ(Ben.Action));}},Ip:function(
G){var CA=(C.WK.isPrototypeOf(G)?G:null);if(!CA)return;this.DR.QH(CA.Action);this.
Bna(this.Avd+1);},BCk:function(G){if(A._GetAutoObject(C.PH).MO(2048))A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(8);else A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(
3);},Bna:function(E){if(this.Avd===E)return;this.Avd=E;this.An();},Aa5:function(
G){if((this.BdM===false)&&(this.DR.BdW()===false))A.pe([this,this.A4c],this);},_Init:
function(aArg){C.AB._Init.call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0
);C.CG._Init.call(this.RA={I:this},0);C.ASv._Init.call(this.Aea={I:this},0);C.CG.
_Init.call(this.Qn={I:this},0);A.acg.Text._Init.call(this.Ad$={I:this},0);this.__proto__=
C.AqV;this.Background.L(A.jb.CX);this.N.H(Vi);this.N.Y(true);this.Du(C.IV);this.
DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.RA.H(AYE);this.RA.L(A.jb.Text);
this.Aea.H(AYF);this.Qn.H(AYG);this.Qn.R(A.aaR(A.acf.ANZ));this.Qn.L(A.jb.Text);
this.Ad$.H(AYH);this.Ad$.R(AYI);this.Ad$.L(A.jb.Text);this.J(this.DZ,0);this.J(this.
RA,0);this.J(this.Aea,0);this.J(this.Qn,0);this.J(this.Ad$,0);this.N.CF=[this,this.
A4c];this.N.Cf=[this,this.BCk];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.
AeZ));this.RA.S(A.aaL(A.fl.EN));this.RA.AZ(A.aaL(A.fl.Ag));this.RA.Co(A.aaL(A.fl.
Ak));this.Aea.A4C=[this,this.Ip];this.Qn.S(A.aaL(A.fl.EN));this.Qn.AZ(A.aaL(A.fl.
Ag));this.Qn.Co(A.aaL(A.fl.Ak));this.Ad$.S(A.aaL(A.fl.H9));this.DR=A._GetAutoObject(
C.DR);this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.
RA._Done();this.Aea._Done();this.Qn._Done();this.Ad$._Done();C.AB._Done.call(this
);},_ReInit:function(){C.AB._ReInit.call(this);this.DZ._ReInit();this.RA._ReInit(
);this.Aea._ReInit();this.Qn._ReInit();this.Ad$._ReInit();this.Qn.R(A.aaR(A.acf.
ANZ));this.RA.S(A.aaL(A.fl.EN));this.RA.AZ(A.aaL(A.fl.Ag));this.RA.Co(A.aaL(A.fl.
Ak));this.Qn.S(A.aaL(A.fl.EN));this.Qn.AZ(A.aaL(A.fl.Ag));this.Qn.Co(A.aaL(A.fl.
Ak));this.CT();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.DR)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.RA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aea)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Qn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad$)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::ActionScreen"};C.ASv={Ij:null,A4C:null,Cs:
null,Z:null,Ay:null,A5i:0,Init:function(aArg){A.zV([this,this.AB2],this.Ij,0);A.
zV([this,this.Bh3],A._GetAutoObject(A.Device.Helper).W,0);A.zV([this,this.Ava],A.
_GetAutoObject(A.Device.Helper).W,0);A.pe([this,this.AB2],this);},Bb:function(E){
var A3$=this.AW;A.Core.P.Bb.call(this,E);if(this.AW!==A3$)A.abo([this,this.A9M,this.
Bcj],0);},DG:function(G){var B;var Fm=0;var X=this.AW;switch(this.Cs.CS){case 6:
Fm=2;break;case 7:Fm=7;break;case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.
Q0(X,Fm,0x415);if((Fm===5)&&!X){var ALU=this.AW;while(!X){ALU=this.Q0(ALU,2,0x415
);if(!!ALU)X=this.Q0(ALU,Fm,0x415);else break;}}if(!!X)this.Bb(X);var G3=(C.WK.isPrototypeOf(
B=this.AW)?B:null);if(!!G3)this.A5i=(C.WK.isPrototypeOf(B=this.AW)?B:null).Action;
else this.A5i=0;A.pe([this,this.Na],this);},A2J:function(Ek){var EU=A._GetAutoObject(
C.DR).Bd4(Ek,this.A4C);this.J(EU,0);},ApG:function(){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){var Ad7=X;X=X.Ai;if(((Ad7.U&0x400)===0x400))this.HU(
Ad7);}},AB2:function(G){this.ApG();var O;var CC=A._GetAutoObject(C.PH).Ns();for(
O=0;O<CC;O=O+1){var TA=A._GetAutoObject(C.PH).OY(O);this.A2J(TA);}A.pe([this,this.
Bh3],this);A.pe([this,this.BrG],this);A.pe([this,this.Ava],this);},BrG:function(
G){var B;var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400
)){var Aa=(C.WK.isPrototypeOf(X)?X:null);if(!!Aa&&(Aa.Action!==1))Aa.Aq(!!A._GetAutoObject(
A.Device.Helper).W.Id);}X=X.Ai;}},Ava:function(G){var B;var X=this.Z.Ai;while(!!
X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WK.isPrototypeOf(
X)?X:null);if(!!Aa){if(Aa.Action===8)Aa.AUx(A._GetAutoObject(A.Device.Helper).W.
IsWatch);else if(Aa.Action===4)Aa.AUx(A._GetAutoObject(A.Device.Helper).W.IsAlarm
);else if(Aa.Action===8192)Aa.AUx(A._GetAutoObject(A.Device.Helper).W.IsDry);}}X=
X.Ai;}},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((
B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},Bh3:function(G){var B;var X=this.
Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WK.isPrototypeOf(
X)?X:null);if(!!Aa){if(A._GetAutoObject(C.PH).MO(Aa.Action)&&A._GetAutoObject(C.
DR).A5Y(A._GetAutoObject(A.Device.Helper).W,Aa.Action)){Aa.Aq(true);Aa.Y(true);if(
this.A5i===Aa.Action)this.Bb(Aa);}else{Aa.Aq(false);Aa.Y(false);}}}X=X.Ai;}A.pe([
this,this.Na],this);},Na:function(G){var B;this.Z.VV(null,null);if(!!this.AW&&((
this.AW.U&0x400)===0x400))this.Z.HN(this.AW,true,null,null);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.Core.BI._Init.call(this.Cs={I:this},0);A.Core.
Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.ASv;this.H(AYJ);this.Cs.Filter=147;this.Z.A1(0xB);this.Z.H(AIG);this.Z.J6(9);this.
Ay.A1(0xA);this.Ay.H(AYK);this.J(this.Z,0);this.J(this.Ay,0);this.Cs.BJ=[this,this.
DG];this.Cs.D3=[this,this.DG];this.Z.Eq=[this,this.Fo];this.Ij=A._GetAutoObject(
C.PH);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.Cs._Done();
this.Z._Done();this.Ay._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Cs._ReInit();this.Z._ReInit();this.Ay._ReInit();}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ij)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.A4C)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ManualActionScreenGrid"
};C.Fv={Eo:null,AL:null,Text:null,Ap:null,_Init:function(aArg){C.OverlayMenu._Init.
call(this,aArg);C.Eo._Init.call(this.Eo={I:this},0);A.acg.AL._Init.call(this.AL={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.Ap._Init.call(this.
Ap={I:this},0);this.__proto__=C.Fv;this.N.Aq(false);this.Eo.H(BC);this.Eo.Aq(false
);this.AL.H(Fi);this.AL.L(A.jb.Aew);this.Text.H(BC);this.Text.R(AYL);this.Text.L(
0xFF000000);this.Ap.H(Pp);this.Ap.L(A.jb.Text);this.J(this.Eo,0);this.J(this.AL,
0);this.J(this.Text,0);this.J(this.Ap,0);this.N.Cu(A.aaL(A.ach.AeZ));this.Text.S(
A.aaL(A.fl.Ak));this.Ap.Ax(A.aaL(A.ach.ADR));},_Done:function(){this.__proto__=C.
OverlayMenu;this.Eo._Done();this.AL._Done();this.Text._Done();this.Ap._Done();C.
OverlayMenu._Done.call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this
);this.Eo._ReInit();this.AL._ReInit();this.Text._ReInit();this.Ap._ReInit();this.
Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D
);if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AL)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::ScreenOverlayMenu"};C.Abi={Init:
function(aArg){this.V.S(A.aaL(A.fl.Ak));},H4:function(G){},Aj:function(Ae){C.BW.
Aj.call(this,Ae);var FX=A.jb.Aew;var G1=A.jb.CX;if(this.Ho){FX=A.jb.Text;G1=A.jb.
Bm;}if(!this.LX){this.Background.L(A.jb.CX);this.V.L(A.jb.CM);}else if(this.QN){
this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(this.KU){this.Background.L(
A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.HA.L(A.
jb.CX);this.Ia.L(A.jb.CX);},Hp:function(G){var B;var Gk=this.DC.G9;var CB=(C.CG.
isPrototypeOf(B=this.DC.Ck)?B:null);if(!CB)return;CB.S(A.aaL(A.fl.Ak));CB.AZ(A.aaL(
A.fl.Bi));CB.L(this.V.AR);if(!!this.AC)CB.R(this.AC.Ge(Gk));else CB.R(XC);CB.H(A.
abK(CB.M,[this.DC.Wz,(B=this.DC.M)[3]-B[1]]));},_Init:function(aArg){C.BW._Init.
call(this,aArg);this.__proto__=C.Abi;this.DC.AFW(170);this.DC.Oi(C.CG);this.Init(
aArg);},_className:"Application::ActionSettingsItemGroup"};C.AjI={C$:null,Init:function(
aArg){this.V.Text.A6(0x11);this.V.Text.Hq(10);this.V.S(A.aaL(A.fl.Ak));},Aj:function(
Ae){C.Cn.Aj.call(this,Ae);var FX=A.jb.Aew;var G1=A.jb.CX;if(this.Ho){FX=A.jb.Text;
G1=A.jb.Bm;}if(!this.LX){this.Background.L(A.jb.CX);this.V.L(A.jb.CM);}else if(this.
QN){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(this.KU){this.Background.
L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}},_Init:function(
aArg){C.Cn._Init.call(this,aArg);A.acg.Ap._Init.call(this.C$={I:this},0);this.__proto__=
C.AjI;this.C$.H(AYM);this.C$.Cx(1);this.J(this.C$,0);this.C$.Ax(A.aaL(A.ach.AjS)
);this.Init(aArg);},_Done:function(){this.__proto__=C.Cn;this.C$._Done();C.Cn._Done.
call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.C$._ReInit();},_Mark:
function(D){var B;C.Cn._Mark.call(this,D);if((B=this.C$)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::ActionsSettingsItem"};C.AMG={Z:null,R6:null,TQ:null
,TR:null,TS:null,Ad_:null,X9:null,VO:null,VP:null,Abh:null,Ay:null,Init:function(
aArg){this.Bb(this.R6);},DG:function(G){C.Fv.DG.call(this,G);this.Na(this);},H4:
function(G){this.Bhi(this);},Lx:function(){if(!this.BS){this.BS=A._NewObject(C.N
,0);this.BS.CF=[this,this.Bhi];this.BS.Cf=null;this.BS.Ce=null;this.BS.CU(A.jV);
this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YU));}return this.BS;},ABF:function(){A.
_GetAutoObject(C.AutoActions).Clear();if(!!this.X9.Q&&!A._GetAutoObject(C.AutoActions
).Contains(this.X9.Q))A._GetAutoObject(C.AutoActions).J(this.X9.Q);if(!!this.VO.
Q&&!A._GetAutoObject(C.AutoActions).Contains(this.VO.Q))A._GetAutoObject(C.AutoActions
).J(this.VO.Q);if(!!this.VP.Q&&!A._GetAutoObject(C.AutoActions).Contains(this.VP.
Q))A._GetAutoObject(C.AutoActions).J(this.VP.Q);if(!!this.Abh.Q&&!A._GetAutoObject(
C.AutoActions).Contains(this.Abh.Q))A._GetAutoObject(C.AutoActions).J(this.Abh.Q
);A._GetAutoObject(C.AutoActions).Cj();},Bhi:function(G){if(this.BBs()===true){this.
ABF();this.Aa7(this);}else A._GetAutoObject(A.Device.Device).AV(27,true,A.jV,0,null
);},BBs:function(){return(!!this.X9.C9(this.X9.Q)||!!this.VO.C9(this.VO.Q))||!!this.
VP.C9(this.VP.Q);},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.
Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},Na:function(G){var B;this.
Z.VV(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HN(this.AW,true
,null,null);},BCy:function(G){var B;A._GetAutoObject(A.Device.Device).ResetAutoActions(
this);this.X9.At_(this);this.VO.At_(this);this.VP.At_(this);this.Abh.At_(this);}
,_Init:function(aArg){C.Fv._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this
},0);C.Abi._Init.call(this.R6={I:this},0);C.Abi._Init.call(this.TQ={I:this},0);C.
Abi._Init.call(this.TR={I:this},0);C.Abi._Init.call(this.TS={I:this},0);C.AvI._Init.
call(this.Ad_={I:this},0);C.AutoAction._Init.call(this.X9={I:this},0);C.AutoAction.
_Init.call(this.VO={I:this},0);C.AutoAction._Init.call(this.VP={I:this},0);C.AutoAction.
_Init.call(this.Abh={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=
C.AMG;var B;this.H(Qv);this.Text.R(A.aaR(A.acf.TT));this.Z.H(LL);this.Z.J6(1);this.
R6.H(Aio);this.R6.Aq(true);this.R6.Af(true);this.R6.T(A._GetAutoObject(A.Device.
Helper).M1(A.aaR(A.acf.AjH),NK,AIH));this.TQ.H(Vj);this.TQ.Aq(true);this.TQ.Af(true
);this.TQ.T(A._GetAutoObject(A.Device.Helper).M1(A.aaR(A.acf.AjH),NK,AII));this.
TR.H(AaF);this.TR.Aq(true);this.TR.Af(true);this.TR.T(A._GetAutoObject(A.Device.
Helper).M1(A.aaR(A.acf.AjH),NK,AIJ));this.TS.H(AlJ);this.TS.Aq(true);this.TS.Af(
true);this.TS.T(A._GetAutoObject(A.Device.Helper).M1(A.aaR(A.acf.AjH),NK,AIK));this.
Ad_.H(AyT);this.Ad_.Af(true);this.Ad_.T(A.aaR(A.acf.Baj));this.VO.Index=1;this.VP.
Index=2;this.Abh.Index=3;this.Ay.H(ID);this.J(this.Z,0);this.J(this.R6,0);this.J(
this.TQ,0);this.J(this.TR,0);this.J(this.TS,0);this.J(this.Ad_,0);this.J(this.Ay
,0);this.Z.Eq=[this,this.Fo];this.R6.ZN(A.aaL(A.fl.H9));this.R6.ZO(A.aaL(A.fl.H9
));this.R6.Au([B=this.X9,B.Cb,B.Cd]);this.R6.CI(this.X9);this.TQ.ZN(A.aaL(A.fl.H9
));this.TQ.ZO(A.aaL(A.fl.H9));this.TQ.Au([B=this.VO,B.Cb,B.Cd]);this.TQ.CI(this.
VO);this.TR.ZN(A.aaL(A.fl.H9));this.TR.ZO(A.aaL(A.fl.H9));this.TR.Au([B=this.VP,
B.Cb,B.Cd]);this.TR.CI(this.VP);this.TS.ZN(A.aaL(A.fl.H9));this.TS.ZO(A.aaL(A.fl.
H9));this.TS.Au([B=this.Abh,B.Cb,B.Cd]);this.TS.CI(this.Abh);this.Ad_.AQ=[this,this.
BCy];this.Init(aArg);},_Done:function(){this.__proto__=C.Fv;this.Z._Done();this.
R6._Done();this.TQ._Done();this.TR._Done();this.TS._Done();this.Ad_._Done();this.
X9._Done();this.VO._Done();this.VP._Done();this.Abh._Done();this.Ay._Done();C.Fv.
_Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.Z._ReInit();this.
R6._ReInit();this.TQ._ReInit();this.TR._ReInit();this.TS._ReInit();this.Ad_._ReInit(
);this.X9._ReInit();this.VO._ReInit();this.VP._ReInit();this.Abh._ReInit();this.
Ay._ReInit();this.Text.R(A.aaR(A.acf.TT));this.R6.T(A._GetAutoObject(A.Device.Helper
).M1(A.aaR(A.acf.AjH),NK,AIH));this.TQ.T(A._GetAutoObject(A.Device.Helper).M1(A.
aaR(A.acf.AjH),NK,AII));this.TR.T(A._GetAutoObject(A.Device.Helper).M1(A.aaR(A.acf.
AjH),NK,AIJ));this.TS.T(A._GetAutoObject(A.Device.Helper).M1(A.aaR(A.acf.AjH),NK
,AIK));this.Ad_.T(A.aaR(A.acf.Baj));},_Mark:function(D){var B;C.Fv._Mark.call(this
,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.R6)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.TQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TR)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.TS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad_
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X9)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.VO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.VP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Abh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::ActionChainSettingsOverlayMenu"};C.Cp={BL:
A.abi(27,0,null),Dx:function(){return 16;},C9:function(aIndex){if(aIndex>=27)return-
1;return this.BL.Get(aIndex);},D0:function(A8){var O=0;while(O<27){if(this.BL.Get(
O)===A8)return O;O=O+1;}return-1;},H$:function(){var O=0;var max=-1;while(O<27){
if(this.BL.Get(O)>max)max=this.BL.Get(O);O=O+1;}return max;},_Init:function(aArg
){C.AC._Init.call(this,aArg);(this.BL=[]).__proto__=C.Cp.BL;this.__proto__=C.Cp;
},_className:"Application::ArraySelection"};C.AutoAction={Ij:null,Adu:null,ActionToString:
null,Index:0,Init:function(aArg){A.zV([this,this.At_],this.Adu,0);A.pe([this,this.
At_],this);},Dx:function(){return this.Ij.Ns();},C9:function(aIndex){if(aIndex>=
this.Dx())return-1;return this.Ij.OY(aIndex);},Ge:function(aIndex){return this.ActionToString.
BU(this.C9(aIndex));},D0:function(A8){var O=0;while(O<this.Dx()){if(this.Ij.OY(O
)===A8)return O;O=O+1;}return-1;},H$:function(){var O=0;var max=-1;while(O<this.
Dx()){if(this.Ij.OY(O)>max)max=this.Ij.OY(O);O=O+1;}return max;},At_:function(G){
this.Q=this.Adu.OY(this.Index);A.abo([this,this.Cb,this.Cd],0);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.ActionToString._Init.call(this.ActionToString={
I:this},0);this.__proto__=C.AutoAction;this.Ij=A._GetAutoObject(C.Avt);this.Adu=
A._GetAutoObject(C.AutoActions);this.Init(aArg);},_Done:function(){this.__proto__=
C.AC;this.ActionToString._Done();C.AC._Done.call(this);},_ReInit:function(){C.AC.
_ReInit.call(this);this.ActionToString._ReInit();},_Mark:function(D){var B;C.AC.
_Mark.call(this,D);if((B=this.Ij)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Adu)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ActionToString)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AutoAction"};C.AMM={At7:0,Init:function(aArg
){var B;A.zX([this,this.BfP],[B=A._GetAutoObject(A.Device.Device),B.A9r,B.Bb6],0
);A.zX([this,this.BfM],[B=A._GetAutoObject(A.Device.Device),B.ATc,B.A1c],0);A.pe([
this,this.BfP],this);A.pe([this,this.BfM],this);},Clear:function(){C.VU.Clear.call(
this);this.At7=0;},Cj:function(){A._GetAutoObject(A.Device.Device).Asl(this.At7);
A._GetAutoObject(A.Device.Device).Asm(this.toString());},BfP:function(G){this.At7=
A._GetAutoObject(A.Device.Device).PH;A.we(this,0);},BfM:function(G){this.EP(A._GetAutoObject(
A.Device.Device).Avf);A.we(this,0);},MO:function(Ek){if((this.At7&(((B=Ek)<0)?B+
0x100000000:B))===(((B=Ek)<0)?B+0x100000000:B))return true;return false;},AVx:function(
Ek){this.At7=this.At7|(((B=Ek)<0)?B+0x100000000:B);},_Init:function(aArg){C.VU._Init.
call(this,aArg);this.__proto__=C.AMM;this.Init(aArg);},_className:"Application::ActiveActionsClass"
};C.PH={_Init:function(){C.AMM._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AMN={VS:null,Ay:null,Z:null,J2:null,CT:function(
){this.Ai8(this);},Init:function(aArg){A.zV([this,this.Ai8],this.VS,0);A.pe([this
,this.Ai8],this);},DG:function(G){C.Fv.DG.call(this,G);this.Na(this);},Lx:function(
){if(!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.Ez];this.BS.Cf=[
this,this.A4j];this.BS.Ce=[this,this.A4O];this.BS.C6(A.aaL(A.ach.ArV));this.BS.Cu(
A.aaL(A.ach.ArN));this.BS.C5(A.aaL(A.ach.YU));}return this.BS;},Ez:function(G){if(
this.BAa()>0){this.ABF();this.Aa7(this);}else A._GetAutoObject(A.Device.Device).
AV(28,true,A.jV,0,null);},Ai8:function(G){this.ApG();var O;for(O=0;O<this.VS.Ns(
);O=O+1){var TA=A._GetAutoObject(C.PH).OY(O);this.A2m(TA);}this.J(this.J2,0);A.aaS([
this,this.Na],this);},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]
);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},Na:function(G){var
B;this.Z.VV(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HN(this.
AW,true,null,null);},A2m:function(Hc){var AzD=A._NewObject(A.Device.ActionToString
,0);var Aa=A._NewObject(C.Sz,0);Aa.T(AzD.BU(Hc));Aa.Af(true);Aa.G9=Hc;Aa.A$g(this.
VS.MO(Hc));this.J(Aa,0);this.ZY(Aa);},ApG:function(){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){var Ad7=X;X=X.Ai;if(((Ad7.U&0x400)===0x400))this.HU(
Ad7);}},ABF:function(){var B;this.VS.Clear();var X=this.Z.Ai;while(!!X&&!((X.U&0x200
)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.J2)){var Aa=(C.Sz.isPrototypeOf(
X)?X:null);if(!!Aa){this.VS.J(Aa.G9);if(Aa.ATo())this.VS.AVx(Aa.G9);}else A.ab5(
"%s",AyU);}X=X.Ai;}this.VS.Cj();},BAa:function(){var B;var A5j=0;var X=this.Z.Ai;
while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.J2)){var
Aa=(C.Sz.isPrototypeOf(X)?X:null);if(!!Aa){if(Aa.ATo())A5j=A5j+1;}else A.ab5("%s"
,AyU);}X=X.Ai;}return A5j;},A4j:function(G){var B;var Aa=(C.Sz.isPrototypeOf(B=this.
AW)?B:null);if(!!Aa){var AAV=(C.Sz.isPrototypeOf(B=Aa.Ai)?B:null);if(!!AAV){this.
AhZ(AAV,Aa);A.pe([this,this.Na],this);}}},A4O:function(G){var B;var Aa=(C.Sz.isPrototypeOf(
B=this.AW)?B:null);if(!!Aa){var ABr=(C.Sz.isPrototypeOf(B=Aa.AJ)?B:null);if(!!ABr
){this.AhZ(Aa,ABr);A.pe([this,this.Na],this);}}},Arp:function(G){var B;A._GetAutoObject(
A.Device.Device).ResetActiveActions(this);A.pe([this,this.Ai8],this);},_Init:function(
aArg){C.Fv._Init.call(this,aArg);C.Ay._Init.call(this.Ay={I:this},0);A.Core.Z._Init.
call(this.Z={I:this},0);C.AvI._Init.call(this.J2={I:this},0);this.__proto__=C.AMN;
this.H(Qv);this.Text.R(A.aaR(A.acf.AES));this.Ay.H(ID);this.Z.H(LL);this.Z.J6(1);
this.J2.H(AyV);this.J2.Af(true);this.J2.T(A.aaR(A.acf.Arp));this.J(this.Ay,0);this.
J(this.Z,0);this.J(this.J2,0);this.Z.Eq=[this,this.Fo];this.J2.AQ=[this,this.Arp
];this.VS=A._GetAutoObject(C.PH);this.Init(aArg);},_Done:function(){this.__proto__=
C.Fv;this.Ay._Done();this.Z._Done();this.J2._Done();C.Fv._Done.call(this);},_ReInit:
function(){C.Fv._ReInit.call(this);this.Ay._ReInit();this.Z._ReInit();this.J2._ReInit(
);this.Text.R(A.aaR(A.acf.AES));this.J2.T(A.aaR(A.acf.Arp));this.CT();},_Mark:function(
D){var B;C.Fv._Mark.call(this,D);if((B=this.VS)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.J2)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActiveActionsSettingsMenu"
};C.Sz={G9:0,Init:function(aArg){this.V.S(A.aaL(A.fl.Ak));this.V.Text.A6(0x11);this.
V.Text.Hq(10);},Bl:function(aSize){C.Uy.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,this.MH.M[0]));},Aj:function(Ae){var B;C.Uy.Aj.call(this,Ae);var Hh=((Ae&0x10
)===0x10);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;var FX=A.jb.Aew;var G1=A.jb.
Bm;if(this.Ho){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hh){this.Background.L(FX);this.V.L(A.
jb.CM);}else if(GH){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(Fz){this.
Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);
}this.LX=Hh;this.KU=Fz;this.QN=GH;},H4:function(G){this.A4M(this);},A4M:function(
G){this.AFD(!this.Am6);},A$g:function(E){this.AFD(E);},ATo:function(){return this.
Am6;},_Init:function(aArg){C.Uy._Init.call(this,aArg);this.__proto__=C.Sz;this.MH.
H(AYN);this.Init(aArg);},_className:"Application::EnumItemCheckBox"};C.VU={CC:0,
Ij:A.abi(17,0,null),OY:function(HF){return this.Ij.Get(HF);},Ns:function(){return this.
CC;},Clear:function(){var O;for(O=0;O<17;O=O+1)this.Ij.Set(O,0);this.CC=0;},J:function(
Ek){if(this.CC>=17)A.ab5("%s",AtI);else{this.Ij.Set(this.CC,Ek);this.CC=this.CC+
1;}},Cj:function(){},EP:function(Adi){var AJ2=Adi.indexOf(String.fromCharCode(0x2C
),0);var A2K=A.jV;var O=0;this.CC=0;while(O<17)if(Adi===A.jV){this.Ij.Set(O,0);O++;
}else{if(AJ2===-1){A2K=Adi;Adi=A.jV;}else{A2K=A.abV(Adi,AJ2);Adi=A.ab1(Adi,0,AJ2+
1);}var TA=A.abZ(A2K,0,10)|0;if(this.AEv(TA)){this.Ij.Set(this.CC,TA);this.CC=this.
CC+1;O++;}AJ2=Adi.indexOf(String.fromCharCode(0x2C),0);}if(Adi!==A.jV)A.ab5("%s"
,AIL);},toString:function(){var A32=(((B=this.Ij.Get(0))<0)?B+0x100000000:B).toFixed(
);var O;for(O=1;O<this.CC;O=O+1)A32=(A32+AIM)+(((B=this.Ij.Get(O))<0)?B+0x100000000:
B).toFixed();return A32;},Ax_:function(HF,Ek){if(HF>=this.CC){A.ab5("%s",((((AYO+
HF.toFixed())+AYP)+this.CC.toFixed())+AYQ)+AYR);return;}this.Ij.Set(HF,Ek);},Contains:
function(Ek){var O;for(O=0;O<this.CC;O=O+1)if(this.Ij.Get(O)===Ek)return true;return false;
},AEv:function(Ek){return true;},D0:function(Ek){var O;for(O=0;O<this.CC;O=O+1)if(
this.Ij.Get(O)===Ek)return O;return-1;},_Init:function(aArg){(this.Ij=[]).__proto__=
C.VU.Ij;this.__proto__=C.VU;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::ActionsList"
};C.ANt={Init:function(aArg){var B;A.zX([this,this.BfZ],[B=A._GetAutoObject(A.Device.
Device),B.A9C,B.Bcc],0);A.pe([this,this.BfZ],this);},Cj:function(){A._GetAutoObject(
A.Device.Device).AkR(this.toString());},AEv:function(Ek){switch(Ek){case 2048:case
8192:case 1024:case 16384:case 131072:return false;default:return true;}},BfZ:function(
G){this.EP(A._GetAutoObject(A.Device.Device).AutoActions);A.we(this,0);},_Init:function(
aArg){C.VU._Init.call(this,aArg);this.__proto__=C.ANt;this.Init(aArg);},_className:
"Application::AutoActionsClass"};C.AutoActions={_Init:function(){C.ANt._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.
WK={VQ:null,KJ:null,A8o:A.jV,Action:0,A50:false,A$6:false,BaP:false,Bl:function(
aSize){C.Fs.Bl.call(this,aSize);this.Ri.H(this.MM.M);this.OX.H(this.Ri.M);},Aj:function(
Ae){C.Fs.Aj.call(this,Ae);if(!this.LX){this.KJ.Uj.L(A.jb.Anw);this.KJ.Q2.Y(true);
this.KJ.Q2.L(A.jb.ARR);}else if(this.QN){this.KJ.Uj.L(A.jb.Bm);this.KJ.Q2.Y(false
);}else if(this.KU){this.KJ.Uj.L(A.jb.Bm);this.KJ.Q2.Y(false);}else{this.KJ.Uj.L(
A.jb.Text);this.KJ.Q2.Y(true);this.KJ.Q2.L(A.jb.CX);}},Bm$:function(E){if(this.Action===
E)return;this.Action=E;},Bof:function(E){if(this.A8o===E)return;this.A8o=E;this.
VQ.Text.R(E);},AUx:function(E){if(this.BaP===E)return;this.BaP=E;this.KJ.Bo2(!this.
KJ.AVX);},AGb:function(E){if(this.A$6===E)return;this.A$6=E;this.KJ.Y(!this.KJ.Ft(
));},A_H:function(E){if(this.A50===E)return;this.A50=E;this.VQ.Y(E);},_Init:function(
aArg){C.Fs._Init.call(this,aArg);C.VQ._Init.call(this.VQ={I:this},0);C.KJ._Init.
call(this.KJ={I:this},0);this.__proto__=C.WK;this.H(AYS);this.Background.H(AYT);
this.Ha.Aq(false);this.Ha.Y(false);this.VQ.H(AYU);this.VQ.Y(false);this.KJ.H(AYV
);this.KJ.Y(false);this.J(this.VQ,0);this.J(this.KJ,0);this.MM.Ax(A.aaL(A.ach.AN0
));},_Done:function(){this.__proto__=C.Fs;this.VQ._Done();this.KJ._Done();C.Fs._Done.
call(this);},_ReInit:function(){C.Fs._ReInit.call(this);this.VQ._ReInit();this.KJ.
_ReInit();},_Mark:function(D){var B;C.Fs._Mark.call(this,D);if((B=this.VQ)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.KJ)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MenuItemActionScreen"};C.VQ={AL:null,Text:null,BY:null,Init:function(
aArg){this.Text.H(this.M);this.BY.H(this.M);this.AL.H(this.M);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);A.acg.Text.
_Init.call(this.Text={I:this},0);A.acg.BY._Init.call(this.BY={I:this},0);this.__proto__=
C.VQ;this.AL.H(AYW);this.AL.L(A.jb.BkT);this.H(AYX);this.Text.H(AYY);this.Text.L(
A.jb.Text);this.BY.H(AYZ);this.BY.NF(1);this.BY.L(A.jb.Text);this.J(this.AL,0);this.
J(this.Text,0);this.J(this.BY,0);this.Text.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:
function(){this.__proto__=A.Core.P;this.AL._Done();this.Text._Done();this.BY._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
AL._ReInit();this.Text._ReInit();this.BY._ReInit();this.Text.S(A.aaL(A.fl.Ak));}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AL)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionInfo"};C.KJ={Q2:null
,Uj:null,AVX:false,Bo2:function(E){if(this.AVX===E)return;this.AVX=E;if(E){this.
Uj.Ax(A.aaL(A.ach.AC_));this.Q2.Ax(A.aaL(A.ach.AC_));}else{this.Uj.Ax(A.aaL(A.ach.
Arj));this.Q2.Ax(A.aaL(A.ach.Arj));}},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.Ap._Init.call(this.Q2={I:this},0);A.acg.Ap._Init.call(this.Uj={I:this
},0);this.__proto__=C.KJ;this.H(AyW);this.Q2.H(AyW);this.Q2.Cx(1);this.Uj.H(AyW);
this.Uj.Cx(0);this.J(this.Q2,0);this.J(this.Uj,0);this.Q2.Ax(A.aaL(A.ach.Arj));this.
Uj.Ax(A.aaL(A.ach.Arj));},_Done:function(){this.__proto__=A.Core.P;this.Q2._Done(
);this.Uj._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Q2._ReInit();this.Uj._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Q2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Uj).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PlusMinusAction"};C.AST={
FI:null,Bx:null,Ds:null,Dk:null,KC:null,ZE:10,ArJ:0,AE3:0,AS7:0,AzC:false,Ma:false
,BdV:false,Init:function(aArg){var B;if(A._GetAutoObject(A.Device.Device).Am.Lr(
))A._GetAutoObject(A.Device.Device).AV(41,true,A._GetAutoObject(A.Device.Device).
Am.HP().toFixed(),0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(
A.Device.Helper).AqY(A._GetAutoObject(A.Device.Helper).W);A.zX([this,this.AA9],this.
Dc.Q,0);A.zX([this,this.BCh],this.Ds.Q,0);A.zX([this,this.AB0],this.Dk.Q,0);A.zX([
this,this.AB0],this.Dk.HM.Q,0);A.zX([this,this.AB0],[this,this.ATv,this.AF$],0);
A.zX([this,this.GK],[B=A._GetAutoObject(A.Device.Device),B.A_z,B.BcG],0);A.zX([this
,this.Bgw],this.Bx.Q,0);A.pe([this,this.AA9],this);A.pe([this,this.GK],this);A.pe([
this,this.AB0],this);A.pe([this,this.Bgw],this);},CD:function(G){if(!this.AzC){this.
AzC=true;A.pe([this,this.Adf],this);}else C.H6.CD.call(this,G);},AgE:function(G){
this.AS7=this.ZE;this.Bd3(this);},Ez:function(G){A._GetAutoObject(A.Device.Helper
).W.E9();A._GetAutoObject(C.A7).FD();},AuY:function(){this.N.CU(A.jV);this.N.C6(
A.aaL(A.ach.AEe));this.N.Ce=[this,this.Azn];},Amt:function(G){A._GetAutoObject(C.
A7).Cc(55);},AF$:function(E){if(this.ZE===E)return;this.ZE=E;A.abo([this,this.ATv
,this.AF$],0);},Bd3:function(G){var F;if(!this.ZE||(this.BdV===true)){A._GetAutoObject(
A.Device.Device).AV(24,false,CK,0,null);if(this.AE3===1)A._GetAutoObject(A.Device.
Device).AV(26,true,A.jV,2000,null);else A._GetAutoObject(A.Device.Device).AV(23,
true,this.AE3.toFixed(),2000,null);this.Ez(this);return;}this.FI.Gu();this.FI.EG(
A._GetAutoObject(A.Device.Helper).W.AnimalType);this.FI.Oh(A._GetAutoObject(A.Device.
Helper).W.Breed);this.FI.Rl(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);this.
FI.J7(A._GetAutoObject(A.Device.Helper).W.Gender);this.FI.O7(A._GetAutoObject(A.
Device.Helper).W.IsRegistrationNoticePending);this.FI.NB(A._GetAutoObject(A.Device.
Helper).W.NaisId);this.FI.ND(A._GetAutoObject(A.Device.Helper).W.TransponderId);
this.FI.S5(A._GetAutoObject(A.Device.Helper).W.VisualId);var AlV=A._GetAutoObject(
A.Device.Helper).A2E(this.FI,(F=this.Dk.H7.Hx,F[1].call(F[0])),A._GetAutoObject(
A.Device.Device).Am);if(!AlV)this.Ajn();else{A._GetAutoObject(A.Device.Helper).AK2(
this.FI,AlV,(F=this.Dk.H7.Hx,F[1].call(F[0])),this.ZE-1,[this,this.Aqk]);A._GetAutoObject(
A.Device.Device).AV(24,false,CK,0,null);}},GK:function(G){var B;if(A._GetAutoObject(
A.Device.Helper).Anx())this.Da.Y(true);else this.Da.Y(false);if(this.Ma){this.Ds.
Y(false);this.Bx.T(A.aaR(A.acf.ADf));this.Bx.AFF(A.aaL(A.ach.AcC));}else{this.Ds.
Y(true);this.Bx.T(A.aaR(A.acf.Ac2));this.Bx.AFF(null);}if((this.Z.Bks(this.AW)>=
0)&&(((this.AW.U&0x1)===0x1)===false))this.JT(this.Z.Ua(this.AW,0x1));this.An();
},AT3:function(E){if(this.ArJ===E)return;this.ArJ=E;A.abo([this,this.A9Q,this.AT3
],0);},AB0:function(G){var F;var AKO=(F=this.Dk.Q,F[1].call(F[0]));var AAM=-1;switch((
F=this.Dk.H7.Hx,F[1].call(F[0]))){case 0:AAM=AKO+((F=A._GetAutoObject(A.Device.Helper
).BeE(A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,A._GetAutoObject(
A.Device.Helper).W.Gender),F[1].call(F[0]))*(this.ZE-1));break;case 1:AAM=(AKO+this.
ZE)-1;break;case 3:case 2:case 5:case 4:switch(this.Dk.HM.AC.Q){case 0:AAM=(AKO+
this.ZE)-1;break;case 1:AAM=(AKO-this.ZE)+1;break;default:throw new Error(AY0+this.
Dk.HM.AC.Q.toFixed());}break;default:throw new Error(AY1+this.Dk.HM.AC.Q.toFixed(
));}this.AT3(AAM);},BCh:function(G){A.pe([this,this.GK],this);A.pe([this,this.AuH
],this);},AA9:function(G){A._GetAutoObject(A.Device.Helper).AWt(A._GetAutoObject(
A.Device.Helper).W,A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,this.
Ma);A.pe([this,this.AB0],this);},Aqk:function(G){var F;var At=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!At)return;switch(At.Id){case 22:case 21:case 48:if((
At.Id===48)&&(At.PopupState===7))this.Aqe();else switch((F=this.Dk.H7.Hx,F[1].call(
F[0]))){case 3:case 2:case 5:case 4:this.JT(this.Dk);break;case 0:this.JT(this.Ds
);break;case 1:this.JT(this.Bx);break;default:throw new Error(AyX+(F=this.Dk.H7.
Hx,F[1].call(F[0])).toFixed());}break;case 25:this.JT(this.Bx);break;case 47:if(
At.PopupState===7)this.Aqe();else{this.JT(this.Dk);this.JT(this.Bx);}break;case 43:{
this.JT(this.Dk);this.JT(this.Ds);}break;case 42:{this.JT(this.Dk);this.JT(this.
Bx);}break;case 41:break;default:A.ab5("%s%e",AtJ,At.Id);}},Ajn:function(){this.
FI.Cj(A._GetAutoObject(A.Device.Device).Am);this.AE3=this.AE3+1;if(A._GetAutoObject(
A.Device.Helper).Anx()){if(A._GetAutoObject(A.Device.Device).Bt.Lr()){A._GetAutoObject(
A.Device.Device).AV(24,false,Vk,0,null);A._GetAutoObject(A.Device.Device).AV(50,
true,A._GetAutoObject(A.Device.Device).Bt.HP().toFixed(),0,null);}else{var Mp=A.
_GetAutoObject(A.Device.Device).Am.L9(0,this.FI.Id);A._GetAutoObject(A.Device.Device
).Ta(Mp);var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(this.FI.
Id);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(this.FI.DateOfBirth);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}this.Aqe();},Aqe:function(){var B;var F,Cv;if(!!(F=this.Bx.
Q,F[1].call(F[0]))){(F=this.Bx.Q,F[2].call(F[0],F[1].call(F[0])+1));if(this.Ma)(
Cv=this.Ds.Q,Cv[2].call(Cv[0],(F=this.Bx.Q,F[1].call(F[0]))));}if(!this.Ma)(Cv=this.
Ds.Q,Cv[2].call(Cv[0],A._GetAutoObject(A.Device.Helper).Ba7(A._GetAutoObject(A.Device.
Device).EartagNrAssignmentMode,this.Gender.Animal.Gender,(F=this.Ds.Q,F[1].call(
F[0])),this.Ds.Aj$(),this.Ds.Akb())));var I8=null;switch((F=this.Dk.H7.Hx,F[1].call(
F[0]))){case 3:I8=[B=A._GetAutoObject(A.Device.Device),B.AwO,B.Azf];break;case 2:
I8=[B=A._GetAutoObject(A.Device.Device),B.AwP,B.Azg];break;case 4:case 5:I8=[B=A.
_GetAutoObject(A.Device.Device),B.AnV,B.Apc];break;default:;}if(!!I8){switch((F=
this.Dk.Kw.Wd,F[1].call(F[0]))){case 1:I8[2].call(I8[0],A._GetAutoObject(A.Device.
Helper).W.VisualId-1);break;case 0:I8[2].call(I8[0],A._GetAutoObject(A.Device.Helper
).W.VisualId+1);break;default:;}(F=this.Dk.Q,F[2].call(F[0],I8[1].call(I8[0])));
}var X5=100-((this.ZE/this.AS7)*100);A._GetAutoObject(A.Device.Device).AV(24,true
,(((this.AS7.toFixed()+AtK)+(X5|0).toFixed())+AtK)+(F=this.Dk.Q,F[1].call(F[0])).
toFixed(),0,[this,this.BCr]);this.AF$(this.ZE-1);A.aaS([this,this.Bd3],null);},BCr:
function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.
PopupState===5))this.BdV=true;},Aql:function(G){var F;C.H6.Aql.call(this,G);var Apy=
0;switch((F=this.B1.Q,F[1].call(F[0]))){case 0:case 2:Apy=A._GetAutoObject(A.Device.
Device).Aec;break;case 1:Apy=730;break;default:A.ab5("%s%e",AlF,(F=this.B1.Q,F[1
].call(F[0])));}A._GetAutoObject(A.Device.Helper).W.Rl(A._GetAutoObject(A.Device.
Helper).Dq()-A._GetAutoObject(A.Device.Helper).Ana(Apy));(F=this.Da.Q,F[2].call(
F[0],this.Da.Aop));switch(this.B1.AC.Q){case 0:{this.KC.Jm(A.aaR(A.acf.ANV));this.
KC.I2(A.aaR(A.acf.ANW));}break;case 1:{this.KC.Jm(A.aaR(A.acf.Bi6));this.KC.I2(A.
aaR(A.acf.Bi7));}break;case 2:{this.KC.Jm(A.aaR(A.acf.Blf));this.KC.I2(A.aaR(A.acf.
Blg));}break;default:throw new Error(AlF);}},Afo:function(E){if(this.Ma===E)return;
this.Ma=E;A.abo([this,this.AwR,this.Afo],0);},AuH:function(G){var F,Cv,Tw;this.Afo(((
F=this.Bx.Q,F[1].call(F[0]))===(Cv=this.Ds.Q,Cv[1].call(Cv[0])))&&!!(Tw=this.Bx.
Q,Tw[1].call(Tw[0])));A.pe([this,this.GK],this);},Bgw:function(G){A.pe([this,this.
AuH],this);},ATv:function(){return this.ZE;},A9Q:function(){return this.ArJ;},AwR:
function(){return this.Ma;},_Init:function(aArg){C.H6._Init.call(this,aArg);C.Ar_.
_Init.call(this.Bx={I:this},0);C.Rs._Init.call(this.Ds={I:this},0);C.AHe._Init.call(
this.Dk={I:this},0);C.AVJ._Init.call(this.KC={I:this},0);this.__proto__=C.AST;var
B;this.Du(C.ADT);this.Bx.H(Ao0);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.Ac2));this.
Bx.AkV(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ale));this.Bx.AkW(A.
aaR(A.acf.Afg));this.Ds.H(AY2);this.Ds.Af(true);this.Ds.T(A.aaR(A.acf.UE));this.
Ds.AsH(false);this.Dk.H(AY3);this.Dk.Af(true);this.Dk.T(A.aaR(A.acf.A8b));this.Dk.
By(0);this.KC.H(AY4);this.KC.Af(true);this.KC.T(A.aaR(A.acf.A9i));this.KC.Gh(1);
this.KC.EZ(500);this.KC.I2(A.aaR(A.acf.ANW));this.KC.Jm(A.aaR(A.acf.ANV));this.KC.
A_9(A.aaR(A.acf.ArJ)+A.aaR(A.acf.Colon));this.IA(this.Ay,-1);this.J(this.Bx,-1);
this.J(this.Ds,-1);this.J(this.Dk,-1);this.J(this.KC,-1);this.FI=A._NewObject(A.
Device.Animal,0);this.Bx.AQ=[this,this.Adf];this.Bx.Lz([this,this.Adf]);this.Bx.
KF(A.aaL(A.ach.AcC));this.Bx.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnY,B.ND
]);this.Bx.O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm]);this.Bx.Qd([B=A._GetAutoObject(
A.Device.Device),B.UH,B.Vn]);this.Bx.UJ([B=A._GetAutoObject(A.Device.Device),B.AnS
,B.Apb]);this.Bx.Afo([this,this.AwR,this.Afo]);this.Ds.FU([this,this.D2,this.Gv]
);this.Ds.Lz([this,this.Adf]);this.Ds.KF(A.aaL(A.ach.AcC));this.Ds.UL([B=this.Gender.
Animal,B.WZ,B.J7]);this.Ds.O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm]);this.
Ds.Qd([B=A._GetAutoObject(A.Device.Device),B.UH,B.Vn]);this.Ds.UJ([B=A._GetAutoObject(
A.Device.Device),B.AnS,B.Apb]);this.Ds.Au([B=A._GetAutoObject(A.Device.Helper).W
,B.AnW,B.NB]);this.Ds.AnZ([B=this.AnimalType.Animal,B.Qc,B.EG]);this.Dk.FU([this
,this.D2,this.Gv]);this.Dk.Lz([B=this.Dk,B.F0]);this.Dk.KF(A.aaL(A.ach.Edit));this.
Dk.Au([B=A._GetAutoObject(A.Device.Helper).W,B.Asj,B.S5]);this.Dk.A_I(A._GetAutoObject(
A.Device.Helper).W);this.KC.Au([this,this.ATv,this.AF$]);this.KC.BnD([this,this.
A9Q,this.AT3]);this.Init(aArg);},_Done:function(){this.__proto__=C.H6;this.Bx._Done(
);this.Ds._Done();this.Dk._Done();this.KC._Done();C.H6._Done.call(this);},_ReInit:
function(){C.H6._ReInit.call(this);this.Bx._ReInit();this.Ds._ReInit();this.Dk._ReInit(
);this.KC._ReInit();this.Bx.T(A.aaR(A.acf.Ac2));this.Bx.AkV(((A.aaR(A.acf.Ok)+A.
aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ale));this.Bx.AkW(A.aaR(A.acf.Afg));this.Ds.T(
A.aaR(A.acf.UE));this.Dk.T(A.aaR(A.acf.A8b));this.KC.T(A.aaR(A.acf.A9i));this.KC.
I2(A.aaR(A.acf.ANW));this.KC.Jm(A.aaR(A.acf.ANV));this.KC.A_9(A.aaR(A.acf.ArJ)+A.
aaR(A.acf.Colon));},_Mark:function(D){var B;C.H6._Mark.call(this,D);if((B=this.FI
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Ds)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dk)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.KC)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalsScreen"
};C.AVa={BW:null,RatingMode:null,Lx:function(){if(!this.BS){this.BS=A._NewObject(
C.N,0);this.BS.Ce=null;this.BS.Cf=null;this.BS.CF=[this,this.Aa7];this.BS.CU(A.jV
);this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YU));}return this.BS;},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);C.BW._Init.call(this.BW={I:this},0);C.
RatingMode._Init.call(this.RatingMode={I:this},0);this.__proto__=C.AVa;var B;this.
H(Qv);this.BW.H(Ao4);this.BW.T(A.aaR(A.acf.BaZ));this.J(this.BW,0);this.BW.Au([B=
this.RatingMode,B.Cb,B.Cd]);this.BW.CI(this.RatingMode);},_Done:function(){this.
__proto__=C.OverlayMenu;this.BW._Done();this.RatingMode._Done();C.OverlayMenu._Done.
call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.BW._ReInit(
);this.RatingMode._ReInit();this.BW.T(A.aaR(A.acf.BaZ));},_Mark:function(D){var B;
C.OverlayMenu._Mark.call(this,D);if((B=this.BW)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.RatingMode)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingOverlay"
};C.RatingMode={RatingModeToString:null,Init:function(aArg){var B;A.zX([this,this.
Bg8],[B=A._GetAutoObject(A.Device.Device),B.ATA,B.A1p],0);A.pe([this,this.Bg8],this
);},Dx:function(){return 2;},Ge:function(aIndex){return this.RatingModeToString.
BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).AxF(E);},Bg8:function(G){this.Q=A._GetAutoObject(A.Device.Device).RatingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.RatingModeToString._Init.call(this.RatingModeToString={I:this},0);this.
__proto__=C.RatingMode;this.BL.Set(0,0);this.BL.Set(1,1);this.Init(aArg);},_Done:
function(){this.__proto__=C.Cp;this.RatingModeToString._Done();C.Cp._Done.call(this
);},_ReInit:function(){C.Cp._ReInit.call(this);this.RatingModeToString._ReInit();
},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=this.RatingModeToString).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingMode"};C.AOd={Xf:
function(G){C.AmY.Xf.call(this,G);if(A._GetAutoObject(A.Device.Helper).W.ArE()){
A._GetAutoObject(A.Device.Helper).W.Ak0(false);A._GetAutoObject(A.Device.Helper).
W.Cj(A._GetAutoObject(A.Device.Device).Am);}},_Init:function(aArg){C.AmY._Init.call(
this,aArg);this.__proto__=C.AOd;},_className:"Application::ControlMeasureTemperatureScreen"
};C.Hl={DN:A.jV,T:function(E){if(this.DN===E)return;this.DN=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);this.__proto__=C.Hl;},_className:"Application::BaseItem"
};C.AWI={BW:null,WeightRecordingMode:null,Lx:function(){if(!this.BS){this.BS=A._NewObject(
C.N,0);this.BS.Ce=null;this.BS.Cf=null;this.BS.CF=[this,this.Aa7];this.BS.CU(A.jV
);this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YU));}return this.BS;},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);C.BW._Init.call(this.BW={I:this},0);C.
WeightRecordingMode._Init.call(this.WeightRecordingMode={I:this},0);this.__proto__=
C.AWI;var B;this.H(Qv);this.BW.H(Ao4);this.BW.T(A.aaR(A.acf.Atz));this.BW.EZ(1);
this.J(this.BW,0);this.BW.Au([B=this.WeightRecordingMode,B.Cb,B.Cd]);this.BW.CI(
this.WeightRecordingMode);},_Done:function(){this.__proto__=C.OverlayMenu;this.BW.
_Done();this.WeightRecordingMode._Done();C.OverlayMenu._Done.call(this);},_ReInit:
function(){C.OverlayMenu._ReInit.call(this);this.BW._ReInit();this.WeightRecordingMode.
_ReInit();this.BW.T(A.aaR(A.acf.Atz));},_Mark:function(D){var B;C.OverlayMenu._Mark.
call(this,D);if((B=this.BW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WeightRecordingMode
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeighingOverlay"};C.WeightRecordingMode={
WeightRecordingModeToString:null,Dx:function(){return 2;},Ge:function(aIndex){return this.
WeightRecordingModeToString.BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this
,E);A._GetAutoObject(A.Device.Device).AxS(E);},Init:function(aArg){var B;A.zX([this
,this.Bid],[B=A._GetAutoObject(A.Device.Device),B.A_y,B.BcF],0);A.pe([this,this.
Bid],this);},Bid:function(G){this.Q=A._GetAutoObject(A.Device.Device).WeightRecordingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.WeightRecordingModeToString._Init.call(this.WeightRecordingModeToString={
I:this},0);this.__proto__=C.WeightRecordingMode;this.BL.Set(0,0);this.BL.Set(1,1
);this.Init(aArg);},_Done:function(){this.__proto__=C.Cp;this.WeightRecordingModeToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
WeightRecordingModeToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(
this,D);if((B=this.WeightRecordingModeToString)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::WeightRecordingMode"};C.Abs={BooleanToAutoOnOff:null,Ge:
function(aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.BooleanToAutoOnOff.
BU(aIndex);},_Init:function(aArg){C.D5._Init.call(this,aArg);A.Device.BooleanToAutoOnOff.
_Init.call(this.BooleanToAutoOnOff={I:this},0);this.__proto__=C.Abs;},_Done:function(
){this.__proto__=C.D5;this.BooleanToAutoOnOff._Done();C.D5._Done.call(this);},_ReInit:
function(){C.D5._ReInit.call(this);this.BooleanToAutoOnOff._ReInit();},_Mark:function(
D){var B;C.D5._Mark.call(this,D);if((B=this.BooleanToAutoOnOff)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AutoOnOff"};C.Ayw={A8p:function(){var B;this.
Ax$(1);this.JD(0,3);this.V3(0,0,(B=this.M)[3]-B[1]);this.A54(0,(((B=this.M)[2]-B[
0])/2)|0,0);this.A54(0,(B=this.M)[2]-B[0],(B=this.M)[3]-B[1]);this.V$(0);},_Init:
function(aArg){C.ACb._Init.call(this,aArg);this.__proto__=C.Ayw;},_className:"Application::Triangle"
};C.AUM={Z:null,Init:function(aArg){this.Bzx(this);},Bzw:function(Qw){var Aa=A._NewObject(
C.AOl,0);Aa.H(BC);Aa.T(Qw);Aa.Af(true);Aa.Aq(false);Aa.Bh(true);this.J(Aa,0);this.
At9(this);},At9:function(G){var B;var Al3=1;var A3R=0;var X=this.Z.Ai;var CA=null;
var Lf=null;while(!!X&&!((X.U&0x200)===0x200)){CA=(C.Pe.isPrototypeOf(X)?X:null);
if(((X.U&0x400)===0x400)&&!!CA){var ALX=(B=CA.V.B_.A74(CA.V.String,0,-1))[2]-B[0
];if(!!(C.KZ.isPrototypeOf(X)?X:null))ALX=ALX+20;if(A3R<ALX)A3R=ALX;CA.H(A.abL(CA.
M,120));CA.H(A.abI(CA.M,28));CA.H(A.abM(CA.M,this.M[0]));CA.H(A.abO(CA.M,((B=this.
M)[3]-B[1])-(Al3*28)));Al3=Al3+1;}else{Lf=(A.acg.C_.isPrototypeOf(X)?X:null);if(((
X.U&0x400)===0x400)&&!!Lf){var Dj=((B=this.M)[3]-B[1])-((Al3-1)*28);Lf.DO([this.
M[0],Lf.Ew[1]]);Lf.DO([Lf.Ew[0],Dj]);Lf.DE([this.M[0]+120,Lf.EH[1]]);Lf.DE([Lf.EH[
0],Dj]);}}X=X.Ai;}this.BC$(A3R,28);},BC$:function(aWidth,ByG){var B;var X=this.Z.
Ai;var CA=null;var Lf=null;aWidth=aWidth+20;if(aWidth>(C.Atc[0]-10))aWidth=C.Atc[
0]-10;while(!!X&&!((X.U&0x200)===0x200)){CA=(C.Pe.isPrototypeOf(X)?X:null);if(((
X.U&0x400)===0x400)&&!!CA){CA.V.Text.A6(0x14);CA.V.Text.Hq(10);CA.H(A.abL(CA.M,aWidth
));CA.H(A.abI(CA.M,ByG));CA.H(A.abM(CA.M,this.M[2]-((B=CA.M)[2]-B[0])));}else{Lf=(
A.acg.C_.isPrototypeOf(X)?X:null);if(((X.U&0x400)===0x400)&&!!Lf){Lf.DO([this.M[
2]-aWidth,Lf.Ew[1]]);Lf.DE([this.M[2],Lf.EH[1]]);}}X=X.Ai;}},Bzx:function(G){var
Aa=A._GetAutoObject(C.B4).Art;while(!!Aa){if(!!(C.AxZ.isPrototypeOf(Aa)?Aa:null)
){var EJ=(C.AxZ.isPrototypeOf(Aa)?Aa:null);this.Bzv(EJ.DN,EJ.AQ,EJ.Bw,EJ.ARZ);}else
if(!!(C.Ax1.isPrototypeOf(Aa)?Aa:null)){var EJ=(C.Ax1.isPrototypeOf(Aa)?Aa:null);
this.BzC(EJ.DN,EJ.AQ,EJ.Bw,EJ.WY,EJ.Xh);}else if(!!(C.ZU.isPrototypeOf(Aa)?Aa:null
)){var EJ=(C.ZU.isPrototypeOf(Aa)?Aa:null);this.Bzu(EJ.DN,EJ.AQ,EJ.Bw);}else if(
!!(C.Ak5.isPrototypeOf(Aa)?Aa:null)){var EJ=(C.Ak5.isPrototypeOf(Aa)?Aa:null);this.
Bzw(EJ.DN);}else if(!!(C.AGI.isPrototypeOf(Aa)?Aa:null))this.BzD();Aa=Aa.MP;}A._GetAutoObject(
C.B4).Clear();A.pe([this,this.At9],this);},Bzu:function(Qw,Adp,Ais){var Aa=A._NewObject(
C.KZ,0);Aa.H(BC);Aa.T(Qw);Aa.AQ=Adp;Aa.Af(true);Aa.Aq(Ais);Aa.Bh(true);this.J(Aa
,0);this.At9(this);},BzD:function(){var Lf=A._NewObject(A.acg.C_,0);Lf.L(A.jb.Bm
);Lf.Af(true);Lf.NF(3);this.J(Lf,0);this.At9(this);},Bzv:function(Qw,Adp,Ais,A1Z
){var Aa=A._NewObject(C.Am_,0);Aa.H(BC);Aa.T(Qw);Aa.AQ=Adp;Aa.Af(true);Aa.Aq(Ais
);Aa.Bh(true);Aa.Au(A1Z);this.J(Aa,0);this.At9(this);},BzC:function(Qw,Adp,Ais,A3_
,AgO){var Aa=A._NewObject(C.AOk,0);Aa.H(BC);Aa.T(Qw);Aa.AQ=Adp;Aa.Af(true);Aa.Aq(
Ais);Aa.Bh(true);Aa.BoC(A3_);Aa.AGn(AgO);this.J(Aa,0);this.At9(this);},_Init:function(
aArg){C.OverlayMenu._Init.call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);
this.__proto__=C.AUM;this.H(Qv);this.Z.H(Qv);this.J(this.Z,0);this.Init(aArg);},
_Done:function(){this.__proto__=C.OverlayMenu;this.Z._Done();C.OverlayMenu._Done.
call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Z._ReInit(
);},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Z)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayMenu"};C.AfF={_Init:
function(){A.acl.AfF._Init.call(this,0);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.A$2={Art:null,AhJ:null,N0:function(Qw){var EJ=A._NewObject(
C.Ak5,0);EJ.DN=Qw;this.J(EJ);},Clear:function(){this.Art=null;this.AhJ=null;},F$:
function(){var Lf=A._NewObject(C.AGI,0);this.J(Lf);},J:function(Bdh){if(!this.Art
){this.Art=Bdh;this.AhJ=this.Art;}else{this.AhJ.MP=Bdh;this.AhJ=this.AhJ.MP;}},TU:
function(Qw,Adp){var EJ=A._NewObject(C.ZU,0);EJ.DN=Qw;EJ.AQ=Adp;this.J(EJ);},Bim:
function(Qw,Adp,A1Z){var EJ=A._NewObject(C.AxZ,0);EJ.DN=Qw;EJ.AQ=Adp;EJ.ARZ=A1Z;
this.J(EJ);},Abj:function(Qw){var EJ=A._NewObject(C.ZU,0);EJ.DN=Qw;EJ.Bw=false;this.
J(EJ);},ACf:function(Qw,Adp,A3_,AgO){var EJ=A._NewObject(C.Ax1,0);EJ.DN=Qw;EJ.AQ=
Adp;EJ.WY=A3_;EJ.Xh=AgO;this.J(EJ);},_Init:function(aArg){this.__proto__=C.A$2;A.
h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.Art)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AhJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Application::OptionsOverlayManagerClass"
};C.B4={_Init:function(){C.A$2._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.Ax0={MP:null,_Init:function(aArg){this.__proto__=
C.Ax0;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.MP)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::OptionsOverlayItem"};C.APi={AmW:null,Asn:function(E){if(this.AmW===
E)return;if(!!this.Ab)this.Ab.ZY(this);if(!!this.AmW)this.Arl(this.AmW,A._GetAutoObject(
C.Atg),null,null,null,null,false);this.AmW=E;if(!!this.AmW)this.Ak_(this.AmW,A._GetAutoObject(
C.Atg),null,null,null,null,null,null,null,false);},_Init:function(aArg){A.Core.P.
_Init.call(this,aArg);this.__proto__=C.APi;this.H(BC);},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.AmW)&&(B._cycle!=D))B._Mark(B._cycle=D);}
,_className:"Application::FooterContainer"};C.W6={_Init:function(){C.APi._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.
Ol={Init:function(aArg){var C4=A._NewObject(C.AUN,0);C4.H(this.M);this.Ak_(C4,A.
_GetAutoObject(C.Aon),null,A._GetAutoObject(C.Aon),A._GetAutoObject(C.Aon),null,
null,null,null,false);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.
__proto__=C.Ol;this.H(Qv);this.Init(aArg);},_className:"Application::OverlayContainer"
};C.Atg={_Init:function(){C.AVL._Init.call(this,0);this.ADd=200;},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.AUN={AL:null,_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);this.
__proto__=C.AUN;this.H(AIN);this.C1(0);this.AL.A1(0x3F);this.AL.H(AIN);this.AL.L(
0xAAFFFFFF);this.J(this.AL,0);},_Done:function(){this.__proto__=A.Core.P;this.AL.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.AL._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AL)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::OverlayShade"};
C.AVK={Su:function(){var B;var Ao=(A.acl.Afy.isPrototypeOf(B=A.acl.AeI.Su.call(this
))?B:null);if(!Ao)throw new Error(AtF);Ao.Cr.Cy=255;Ao.Cr.B5=0;return Ao;},St:function(
){var B;var Ao=(A.acl.AxY.isPrototypeOf(B=A.acl.AeI.St.call(this))?B:null);if(!Ao
)throw new Error(AtF);Ao.E4.Cy=0;Ao.E4.B5=255;Ao.Dw=true;return Ao;},_Init:function(
aArg){A.acl.AeI._Init.call(this,aArg);this.__proto__=C.AVK;},_className:"Application::ShadeOverlayTransition"
};C.Aon={_Init:function(){C.AVK._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.Ali={Aop:0,A2_:false,Init:function(aArg){
},Aj:function(Ae){var F;C.IB.Aj.call(this,Ae);this.BX.L(this.V.AR);if(!!this.Q){
var BEi=(F=this.Q,F[1].call(F[0]));if((F=this.Q,F[1].call(F[0]))>0)this.BX.R((A.
_GetAutoObject(A.Device.Converter).Alw(BEi)+CK)+A._GetAutoObject(A.acj.DV).Agr()
);else this.BX.R(A.aaR(A.acf.Afg));}},Km:function(G){var B;var Bia=(this.A2_===false
)&&(this.AM<=this.Gt);if(Bia)this.By(this.Aop);this.A5I(this.AM,4);if(Bia){this.
By(this.AM-this.Akq);this.A2_=true;}C.IB.Km.call(this,G);},Kh:function(G){this.A5I(
this.AM,5);C.IB.Kh.call(this,G);},By:function(E){this.A5I(E,4);E=(((E+((this.Akq
/2)|0))/this.Akq)|0)*this.Akq;if(!E)this.A2_=false;C.IB.By.call(this,E);},AhR:function(
E){if(this.Aop===E)return;this.Aop=E;},A5I:function(Byn,GD){this.AT6(A._GetAutoObject(
A.acj.DV).BeI(Byn,GD));},_Init:function(aArg){C.IB._Init.call(this,aArg);this.__proto__=
C.Ali;this.H(KN);this.Aop=this.Gt;this.IA(this.Ia,-1);this.Init(aArg);},_className:
"Application::SettingsItemWeight"};C.BFK={None:0,Left:1,BGi:2,Right:3};C.Am0={XM:
null,FG:null,Eo:null,Background:null,AnK:null,Gj:null,K1:A.jV,AEL:null,Init:function(
aArg){var B;A.zV([this,this.Aa5],A._GetAutoObject(A.Device.Device).Am,0);A.zX([this
,this.A4P],[B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj],0);A.pe([this,this.
L4],this);A.pe([this,this.A4P],this);this.Bb(this.Eo);},Aj:function(Ae){C.OverlayMenu.
Aj.call(this,Ae);this.DM(this);},Lx:function(){if(!this.BS)this.BS=A._NewObject(
C.N,0);return this.BS;},E7:function(G){C.OverlayMenu.E7.call(this,G);A._GetAutoObject(
A.Device.Device).Am.Bk(this.XM);},CD:function(G){C.OverlayMenu.CD.call(this,G);this.
ALx();},AgD:function(G){var Aa=(C.ACK.isPrototypeOf(G)?G:null);var Hv;if(!!Aa)Hv=
Aa.Hv;else Hv=this.Gj.FS();if(Hv>=A._GetAutoObject(A.Device.Device).Am.B8())return;
A._GetAutoObject(A.Device.Helper).GW(Hv);A.pe([this,this.Aa7],this);},ALx:function(
){},Aa5:function(G){this.An();},A4G:function(G){if(this.Gj.FS()<(A._GetAutoObject(
A.Device.Device).Am.B8()-1))this.Gj.GX(this.Gj.FS()+1);},A4H:function(G){if(this.
Gj.FS()>0)this.Gj.GX(this.Gj.FS()-1);},DM:function(G){var Gl=A._GetAutoObject(A.
Device.Device).Am.B8();var Nc=this.BS;if(!Nc)return;Nc.C5(A.aaL(A.ach.AeW));Nc.CF=[
this,this.Aa7];if(Gl<=0){Nc.Cu(null);Nc.C6(null);Nc.Cf=null;Nc.Ce=null;Nc.W9=false;
Nc.ZX=false;}else if(Gl===1){Nc.Cu(null);Nc.C6(A.aaL(A.ach.AeX));Nc.Cf=null;Nc.Ce=[
this,this.AgD];Nc.W9=false;Nc.ZX=false;}else{Nc.Cu(A.aaL(A.ach.ArN));Nc.C6(A.aaL(
A.ach.ArV));Nc.Cf=[this,this.A4G];Nc.Ce=[this,this.A4H];Nc.W9=true;Nc.ZX=true;}}
,L4:function(G){this.Bhw(this);this.XM=A._GetAutoObject(A.Device.Device).Am.Filter;
this.ALx();},Bou:function(E){if(this.AEL===E)return;this.AEL=E;A.pe([this,this.BCe
],this);},BCe:function(G){this.Bhw(this);},Bhw:function(G){var B;if(!!this.FG)this.
HU(this.FG);this.FG=(C.EF.isPrototypeOf(B=A._NewObject(this.AEL,0))?B:null);if(!
!this.FG){this.FG.H(AY5);this.J(this.FG,0);}},A4P:function(G){if(!!A._GetAutoObject(
A.Device.Device).Am.Filter&&!!A._GetAutoObject(A.Device.Device).Am.Filter.DH(1,4
))this.Gj.Dm(A.aaR(A.acf.AS1));else this.Gj.Dm(this.K1);},Dm:function(E){if(this.
K1===E)return;this.K1=E;A.pe([this,this.A4P],this);},_Init:function(aArg){C.OverlayMenu.
_Init.call(this,aArg);C.Eo._Init.call(this.Eo={I:this},0);A.acg.AL._Init.call(this.
Background={I:this},0);A.acg.AL._Init.call(this.AnK={I:this},0);C.Gj._Init.call(
this.Gj={I:this},0);this.__proto__=C.Am0;this.H(Qv);this.Eo.H(BC);this.Eo.A$a(A.
jb.CX);this.Eo.A$b(A.jb.Text);this.Background.H(Fi);this.Background.L(A.jb.Bp$);
this.AnK.H(AIO);this.AnK.L(A.jb.CX);this.Gj.H(AIO);this.Gj.Oi(C.ACK);this.AEL=C.
AQo;this.K1=A.aaR(A.acf.AwC);this.J(this.Eo,0);this.J(this.Background,0);this.J(
this.AnK,0);this.J(this.Gj,0);this.Eo.AQ=[this,this.AgD];this.Eo.Acr(A._NewObject(
C.YP,0));this.Gj.ZL(A._GetAutoObject(A.Device.Device).Am);this.Gj.ZP([this,this.
AgD]);this.Init(aArg);},_Done:function(){this.__proto__=C.OverlayMenu;this.Eo._Done(
);this.Background._Done();this.AnK._Done();this.Gj._Done();C.OverlayMenu._Done.call(
this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Eo._ReInit();this.
Background._ReInit();this.AnK._ReInit();this.Gj._ReInit();this.Dm(A.aaR(A.acf.AwC
));},_Mark:function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.XM)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.FG)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Eo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.AnK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gj)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalSearchOverlay"};C.ACK={
AP:null,DT:null,Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,((aSize[0]*65)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);
this.DT.H([this.V.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this
,Ae);this.DT.Dh(this.V.AR);},Init:function(aArg){},Ci:function(Ad){if(!this.AY)return;
this.Hv=Ad;if(!!this.AY){this.T(this.AY.CH(Ad,1).toFixed());this.DT.EG(this.AY.Ano(
Ad,14));this.DT.AFG(this.AY.Jf(Ad,13));this.DT.Afn(this.AY.H_(Ad,8));this.DT.UN(
this.AY.H_(Ad,11));this.DT.Afq(this.AY.H_(Ad,12));this.DT.Afs(this.AY.CH(Ad,5));
this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.AP={I:this},0);C.DT._Init.call(this.DT={I:this},0);this.__proto__=C.ACK;this.
H(Ov);this.AP.L(A.jb.Bd);this.DT.H(AY6);this.J(this.AP,0);this.J(this.DT,0);this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.DT._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit(
);this.DT._ReInit();},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.
AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::CalfListSmallItem"};C.YP={Q:null,Init:function(aArg){var
B;this.ABz(this);this.Au([B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj]);},AFn:
function(G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q&&!!(F=this.Q,
F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(A.Device.
Int32FilterCriterion.isPrototypeOf(B=Filter.DH(1,4))?B:null);}else{Filter=A._NewObject(
A.Device.Filter,0);FilterCriterion=null;}if(!!FilterCriterion)Filter.MZ(FilterCriterion
);var Ajr=this.AkM();if(Ajr>0){FilterCriterion=A._NewObject(A.Device.Int32FilterCriterion
,0);FilterCriterion.Initialize(1,4,Ajr,false);Filter.CR(FilterCriterion);}if(!!this.
Q)(F=this.Q,F[2].call(F[0],Filter));this.AX.Afj(false);},BxM:function(s){this.AFn(
s);},ABz:function(G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q&&!!(
F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(
A.Device.Int32FilterCriterion.isPrototypeOf(B=Filter.DH(1,4))?B:null);if(!!FilterCriterion
)Filter.MZ(FilterCriterion);(F=this.Q,F[2].call(F[0],Filter));}},BIa:function(s){
this.ABz(s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.
Adh],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Adh],E,0);if(!!E)A.pe([this,this.
Adh],this);},C7:function(G){var B;var F;if(!(F=this.Q,F[1].call(F[0]))){this.AX.
Axn(-1);return;}var Azy=(A.Device.Int32FilterCriterion.isPrototypeOf(B=(F=this.Q
,F[1].call(F[0])).DH(1,4))?B:null);if(!Azy){this.AX.Axn(0);this.AX.Afj(true);}else
this.AX.Axn(Azy.A4);},Adh:function(s){this.C7(s);},_Init:function(aArg){C.Ake._Init.
call(this,aArg);this.__proto__=C.YP;this.AX.Axn(0);this.AX.Dl=[this,this.BxM];this.
Init(aArg);},_Mark:function(D){var B;C.Ake._Mark.call(this,D);if((B=this.Q)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::HeaderSearchAnimal"
};C.Aro={BirthType:null,EaseOfDelivery:null,Bx:null,Ei:null,Ab8:null,G_:null,Cq:
null,Ab6:null,AND:false,Init:function(aArg){this.AND=A._GetAutoObject(A.Device.Helper
).W.ArY();if(this.AND)this.Afi(A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight
);else this.Afi(0);if(!A._GetAutoObject(A.Device.Helper).W.TransponderId){this.Bx.
Lz([this,this.Adf]);this.Bx.KF(A.aaL(A.ach.AcC));this.Bx.AQ=[this,this.Adf];}this.
Ei.AsH(!!A._GetAutoObject(A.Device.Helper).W.NaisId);A.zX([this,this.GK],this.Ei.
Q,0);A.zX([this,this.GK],this.Bx.Q,0);A.pe([this,this.GK],this);},AgE:function(G
){if(((this.Ei.As2===false)&&!!A._GetAutoObject(A.Device.Helper).W.NaisId)&&A._GetAutoObject(
A.Device.Helper).AR3(A._GetAutoObject(A.Device.Helper).W.NaisId)){A._GetAutoObject(
A.Device.Device).AV(21,true,A._GetAutoObject(A.Device.Converter).Acj(A._GetAutoObject(
A.Device.Helper).W.NaisId),0,null);return;}A._GetAutoObject(A.Device.Helper).W.Cj(
A._GetAutoObject(A.Device.Device).Am);if(this.KX>0){if(this.AND){var Ad=A._GetAutoObject(
A.Device.Device).Bt.L9(0,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeightId);
if(Ad>=0){var B3=A._NewObject(A.Device.Rating,0);B3.EP(Ad,A._GetAutoObject(A.Device.
Device).Bt);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(A._GetAutoObject(A.Device.
Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}else A.ab5("%s%i"
,AY7,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeightId);}else if(A._GetAutoObject(
A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HP().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.KX);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);B3.Cj(
A._GetAutoObject(A.Device.Device).Bt);}}A._GetAutoObject(C.A7).FD();},Ez:function(
G){A._GetAutoObject(A.Device.Helper).W.EP(A._GetAutoObject(A.Device.Helper).W.CN
,A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(C.A7).FD();},AuY:function(
){this.N.CU(A.jV);this.N.C6(A.aaL(A.ach.Anv));this.N.Ce=[this,this.Azn];},Amt:function(
G){A._GetAutoObject(C.A7).Cc(32);},GK:function(G){var F;var Kn=(F=this.Ei.Q,F[1].
call(F[0]));var ABX=(F=this.Bx.Q,F[1].call(F[0]));var A5C=true;if(!!Kn&&(ABX===Kn
))A5C=false;A._GetAutoObject(A.Device.Helper).JI(this.Bx,A5C);this.Ei.Bnv(!A5C);
},_Init:function(aArg){C.H6._Init.call(this,aArg);C.BirthType._Init.call(this.BirthType={
I:this},0);C.EaseOfDelivery._Init.call(this.EaseOfDelivery={I:this},0);C.Ar_._Init.
call(this.Bx={I:this},0);C.Rs._Init.call(this.Ei={I:this},0);C.AcO._Init.call(this.
Ab8={I:this},0);C.BW._Init.call(this.G_={I:this},0);C.Tb._Init.call(this.Cq={I:this
},0);C.BW._Init.call(this.Ab6={I:this},0);this.__proto__=C.Aro;var B;this.Bx.H(Ain
);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.Ac2));this.Bx.AkV(((A.aaR(A.acf.Ok)+A.aaR(
A.acf.Colon))+CK)+A.aaR(A.acf.Ale));this.Bx.AkW(A.aaR(A.acf.Afg));this.Ei.H(Ain);
this.Ei.Af(true);this.Ei.T(A.aaR(A.acf.UE));this.Ab8.H(AIj);this.Ab8.Af(true);this.
Ab8.T(A.aaR(A.acf.GS));this.G_.H(Ain);this.G_.Af(true);this.G_.T(A.aaR(A.acf.Ar$
));this.Cq.H(Ain);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.AeB));this.Cq.AGf(true);
this.Ab6.H(Ain);this.Ab6.Af(true);this.Ab6.T(A.aaR(A.acf.Ag7));this.IA(this.Ay,-
1);this.J(this.Bx,-1);this.J(this.Ei,-1);this.J(this.Ab8,-1);this.J(this.G_,-1);
this.J(this.Cq,-1);this.J(this.Ab6,-1);this.BirthType.Me(A._GetAutoObject(A.Device.
Helper).W);this.EaseOfDelivery.Me(A._GetAutoObject(A.Device.Helper).W);this.Bx.Au([
B=A._GetAutoObject(A.Device.Helper).W,B.AnY,B.ND]);this.Ei.FU([this,this.D2,this.
Gv]);this.Ei.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnW,B.NB]);this.Ab8.FU([
this,this.D2,this.Gv]);this.Ab8.Au([B=A._GetAutoObject(A.Device.Helper).W,B.Asj,
B.S5]);this.G_.Au([B=this.BirthType,B.Cb,B.Cd]);this.G_.CI(this.BirthType);this.
Cq.FU([this,this.D2,this.Gv]);this.Cq.Lz([B=this.Cq,B.F0]);this.Cq.KF(A.aaL(A.ach.
Edit));this.Cq.Acv([B=A._GetAutoObject(A.Device.Helper).W,B.AwL,B.Rl]);this.Ab6.
Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.Ab6.CI(this.EaseOfDelivery);this.Init(
aArg);},_Done:function(){this.__proto__=C.H6;this.BirthType._Done();this.EaseOfDelivery.
_Done();this.Bx._Done();this.Ei._Done();this.Ab8._Done();this.G_._Done();this.Cq.
_Done();this.Ab6._Done();C.H6._Done.call(this);},_ReInit:function(){C.H6._ReInit.
call(this);this.BirthType._ReInit();this.EaseOfDelivery._ReInit();this.Bx._ReInit(
);this.Ei._ReInit();this.Ab8._ReInit();this.G_._ReInit();this.Cq._ReInit();this.
Ab6._ReInit();this.Bx.T(A.aaR(A.acf.Ac2));this.Bx.AkV(((A.aaR(A.acf.Ok)+A.aaR(A.
acf.Colon))+CK)+A.aaR(A.acf.Ale));this.Bx.AkW(A.aaR(A.acf.Afg));this.Ei.T(A.aaR(
A.acf.UE));this.Ab8.T(A.aaR(A.acf.GS));this.G_.T(A.aaR(A.acf.Ar$));this.Cq.T(A.aaR(
A.acf.AeB));this.Ab6.T(A.aaR(A.acf.Ag7));},_Mark:function(D){var B;C.H6._Mark.call(
this,D);if((B=this.BirthType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EaseOfDelivery
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ei)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab8)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.G_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cq)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ab6)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EditAnimalDataScreen"
};C.AcO={FQ:null,AX:null,A_:0,H4:function(G){C.Dv.H4.call(this,G);if(!this.A_)this.
F0(this);else this.Hg(this);},Aj:function(Ae){C.Dv.Aj.call(this,Ae);this.HA.Y(false
);this.Ia.Y(false);if(this.A_===1){this.Bb(this.AX);if(this.Ho){this.AX.FT(A.jb.
CM);this.Background.L(A.jb.CX);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CX);this.
Background.L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Ho)this.AX.FT(A.jb.CM);
else this.AX.FT(A.jb.CX);this.Bb(null);}},By:function(E){var F;var BR=this.AM;C.
Dv.By.call(this,E);if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM
));A.abo(this.Q,0);}A.abo([this,this.UF,this.Bcg],0);},DM:function(G){var F;if(!
this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.
E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.
Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Ald((F=
this.N,F[1].call(F[0])));}},F0:function(G){this.EA(1);},Hg:function(G){this.EA(0
);},EA:function(ES){var F;if(!this.A_)this.FQ.AjZ((F=this.N,F[1].call(F[0])));this.
A_=ES;if(this.A_<0)this.A_=0;else if(this.A_>1)this.A_=1;if(this.A_===1)this.AX.
S$(7);this.DM(this);this.An();},_Init:function(aArg){C.Dv._Init.call(this,aArg);
C.ARX._Init.call(this.AX={I:this},0);this.__proto__=C.AcO;this.H(Vh);this.EZ(999999
);this.V.R(AtL);this.V.L(A.jb.Bm);this.HA.Y(false);this.Ia.Y(false);this.AX.H(AY8
);this.AX.AUc(6);this.J(this.AX,0);this.AX.Au([this,this.UF,this.Bcg]);this.FQ=A.
_NewObject(C.AeQ,0);},_Done:function(){this.__proto__=C.Dv;this.AX._Done();C.Dv.
_Done.call(this);},_ReInit:function(){C.Dv._ReInit.call(this);this.AX._ReInit();
},_Mark:function(D){var B;C.Dv._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))
B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemID"
};C.WeightRecordingScope={WeightRecordingScopeToString:null,Dx:function(){return 4;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=4))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=4))return A.jV;return this.WeightRecordingScopeToString.
BU(aIndex);},D0:function(A8){return A8;},H$:function(){return 3;},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.WeightRecordingScopeToString._Init.call(
this.WeightRecordingScopeToString={I:this},0);this.__proto__=C.WeightRecordingScope;
},_Done:function(){this.__proto__=C.AC;this.WeightRecordingScopeToString._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.WeightRecordingScopeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.WeightRecordingScopeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightRecordingScope"
};C.Avl={Z:null,Q8:null,Oe:null,Eh:null,P5:null,P2:null,P3:null,Ay:null,D5:null,
ReasonOfLeaving:null,AhX:null,Nn:0,Anc:false,ACO:true,APb:false,AsX:false,Init:function(
aArg){A.zX([this,this.A_F],[this,this.A98,this.AUf],0);this.AhO(A._GetAutoObject(
A.Device.Helper).W.Aie(2));this.ReasonOfLeaving.Au(this.ReasonOfLeaving.D0(A._GetAutoObject(
A.Device.Helper).W.ReasonOfLeaving));A.pe([this,this.A_F],this);},DG:function(G){
var B;var Fm=0;var X=this.AW;switch(this.Cs.CS){case 6:Fm=2;break;case 7:Fm=7;break;
case 4:Fm=4;break;case 5:Fm=5;break;default:;}X=this.Q0(X,Fm,0x414);if(!!X)this.
Bb(X);if(!!X&&((X.U&0x400)===0x400))this.Z.HN(X,true,null,null);},Amv:function(G
){A._GetAutoObject(C.A7).FD();},Aqp:function(G){var F;if(A._GetAutoObject(A.Device.
Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(A.
Device.Device).Bt.HP().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.Nn);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).Dq());B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}if(this.Anc){A._GetAutoObject(A.Device.Helper).W.Afp(false
);if(!A._GetAutoObject(A.Device.Helper).W.AnimalType)A._GetAutoObject(A.Device.Helper
).A76(A._GetAutoObject(A.Device.Helper).Dq(),this.AsX);}A._GetAutoObject(A.Device.
Helper).W.AGe(this.ReasonOfLeaving.C9((F=this.Oe.Q,F[1].call(F[0]))));if(this.ACO
)A._GetAutoObject(A.Device.Helper).W.ND(0);if(this.AsX)A._GetAutoObject(A.Device.
Helper).W.Axp(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);this.BaB();},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[
1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},AhO:function(E){
if(this.Nn===E)return;this.Nn=E;},AnT:function(){return this.Nn;},Bgy:function(G
){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!At)return;if((At.PopupState===
4)||(At.PopupState===3)){A._GetAutoObject(C.A7).FD();A._GetAutoObject(A.Device.Helper
).As7();}},A_F:function(G){switch(this.AsX){case false:this.Eh.T(A.aaR(A.acf.AWK
));break;case true:this.Eh.T(A.aaR(A.acf.Bse));break;default:;}},AUf:function(E){
if(this.AsX===E)return;this.AsX=E;},A98:function(){return this.AsX;},BaB:function(
){A._GetAutoObject(A.Device.Device).AV(15,true,A._GetAutoObject(A.Device.Helper).
W.VisualId.toFixed(),2000,[this,this.Bgy]);},BnV:function(E){if(this.APb===E)return;
this.APb=E;},Bmg:function(){return this.APb;},Bnl:function(E){if(this.ACO===E)return;
this.ACO=E;},Bl7:function(){return this.ACO;},Bnt:function(E){if(this.Anc===E)return;
this.Anc=E;},Bmc:function(){return this.Anc;},_Init:function(aArg){C.AB._Init.call(
this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Z6._Init.call(this.Q8={I:this
},0);C.Atf._Init.call(this.Oe={I:this},0);C.Ali._Init.call(this.Eh={I:this},0);C.
Z6._Init.call(this.P5={I:this},0);C.Z6._Init.call(this.P2={I:this},0);C.Z6._Init.
call(this.P3={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.D5._Init.call(this.
D5={I:this},0);C.ReasonOfLeaving._Init.call(this.ReasonOfLeaving={I:this},0);A.Device.
AhX._Init.call(this.AhX={I:this},0);this.__proto__=C.Avl;var B;this.N.Y(true);this.
N.CU(A.aaR(A.acf.Unregister));this.Du(C.IV);this.Z.H(Fi);this.Z.J6(1);this.Q8.H(
AaF);this.Q8.Af(true);this.Q8.T(A.aaR(A.acf.Anc));this.Q8.Bh(true);this.Q8.ZS(false
);this.Q8.Gh(-1);this.Q8.EZ(1);this.Oe.H(Vj);this.Oe.Af(true);this.Oe.T(A.aaR(A.
acf.ReasonOfLeaving));this.Oe.Bh(true);this.Oe.ZS(false);this.Eh.H(AlH);this.Eh.
Af(true);this.Eh.T(A.aaR(A.acf.AWK));this.Eh.Bh(false);this.Eh.Gh(1000);this.Eh.
EZ(999000);this.P5.H(Vj);this.P5.Af(true);this.P5.T(A.aaR(A.acf.A6f));this.P5.Bh(
true);this.P5.ZS(false);this.P5.By(1);this.P5.Gh(-1);this.P5.EZ(1);this.P2.H(AaF
);this.P2.Af(true);this.P2.T(A.aaR(A.acf.A6g));this.P2.Bh(true);this.P2.ZS(false
);this.P2.By(1);this.P2.Gh(-1);this.P2.EZ(1);this.P3.H(Vj);this.P3.Af(true);this.
P3.T(A.aaR(A.acf.A6T));this.P3.Bh(true);this.P3.ZS(false);this.P3.By(1);this.P3.
Gh(-1);this.P3.EZ(1);this.Ay.H(AyP);this.D5.Au(0);this.J(this.Z,0);this.J(this.Q8
,0);this.J(this.Oe,0);this.J(this.Eh,0);this.J(this.P5,0);this.J(this.P2,0);this.
J(this.P3,0);this.J(this.Ay,0);this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo
];this.Q8.Au([B=this.D5,B.Cb,B.Cd]);this.Q8.CI(this.D5);this.Q8.Afu([this,this.Bmc
,this.Bnt]);this.Oe.FU([this,this.D2,this.Gv]);this.Oe.Lz([B=this.Oe,B.F0]);this.
Oe.KF(A.aaL(A.ach.Edit));this.Oe.Au([B=this.ReasonOfLeaving,B.Cb,B.Cd]);this.Oe.
CI(this.ReasonOfLeaving);this.Oe.An2(this.AhX);this.Eh.Au([this,this.AnT,this.AhO
]);this.P5.Au([B=this.D5,B.Cb,B.Cd]);this.P5.CI(this.D5);this.P5.Afu([this,this.
Bmg,this.BnV]);this.P2.Au([B=this.D5,B.Cb,B.Cd]);this.P2.CI(this.D5);this.P2.Afu([
this,this.A98,this.AUf]);this.P3.Au([B=this.D5,B.Cb,B.Cd]);this.P3.CI(this.D5);this.
P3.Afu([this,this.Bl7,this.Bnl]);this.Init(aArg);},_Done:function(){this.__proto__=
C.AB;this.Z._Done();this.Q8._Done();this.Oe._Done();this.Eh._Done();this.P5._Done(
);this.P2._Done();this.P3._Done();this.Ay._Done();this.D5._Done();this.ReasonOfLeaving.
_Done();this.AhX._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.Z._ReInit();this.Q8._ReInit();this.Oe._ReInit();this.Eh._ReInit(
);this.P5._ReInit();this.P2._ReInit();this.P3._ReInit();this.Ay._ReInit();this.D5.
_ReInit();this.ReasonOfLeaving._ReInit();this.AhX._ReInit();this.N.CU(A.aaR(A.acf.
Unregister));this.Q8.T(A.aaR(A.acf.Anc));this.Oe.T(A.aaR(A.acf.ReasonOfLeaving));
this.Eh.T(A.aaR(A.acf.AWK));this.P5.T(A.aaR(A.acf.A6f));this.P2.T(A.aaR(A.acf.A6g
));this.P3.T(A.aaR(A.acf.A6T));},_Mark:function(D){var B;C.AB._Mark.call(this,D);
if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q8)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Oe)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.P5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P2)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.P3)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.ReasonOfLeaving)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhX)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::AnimalActionUnregisterScreen"};C.
AVJ={Aj9:null,PV:null,AvJ:AY9,Bl:function(aSize){C.IB.Bl.call(this,aSize);this.V.
H([0,0,aSize[0],40]);this.BX.H([0,40,aSize[0],80]);this.HA.H([0,this.BX.M[1],40,
this.BX.M[3]]);this.Ia.H([aSize[0]-40,this.BX.M[1],aSize[0],this.BX.M[3]]);},Aj:
function(Ae){var F;C.IB.Aj.call(this,Ae);this.PV.L(this.V.AR);if(!!this.Aj9){if((
F=this.Aj9,F[1].call(F[0]))===-1)this.PV.R(this.AvJ+AIP);else this.PV.R((this.AvJ+
CK)+(F=this.Aj9,F[1].call(F[0])).toFixed());}else this.PV.R(this.AvJ);},A4n:function(
G){this.An();},BnD:function(E){if(A.aaZ(this.Aj9,E))return;if(!!this.Aj9)A.z$([this
,this.A4n],this.Aj9,0);this.Aj9=E;if(!!E)A.zX([this,this.A4n],E,0);if(!!E)A.pe([
this,this.A4n],this);},A_9:function(E){if(this.AvJ===E)return;this.AvJ=E;this.An(
);},_Init:function(aArg){C.IB._Init.call(this,aArg);C.CG._Init.call(this.PV={I:this
},0);this.__proto__=C.AVJ;this.H(AY_);this.V.H(AY$);this.V.A6(0x12);this.PV.H(AZa
);this.PV.A6(0x12);this.PV.L(A.jb.Bm);this.J(this.PV,0);this.PV.S(A.aaL(A.fl.Ag)
);this.PV.AZ(A.aaL(A.fl.Ak));this.PV.Co(null);},_Done:function(){this.__proto__=
C.IB;this.PV._Done();C.IB._Done.call(this);},_ReInit:function(){C.IB._ReInit.call(
this);this.PV._ReInit();this.PV.S(A.aaL(A.fl.Ag));this.PV.AZ(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.IB._Mark.call(this,D);if((B=this.Aj9)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);if((B=this.PV)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemValueExtra"
};C.AMW={Z:null,J1:null,SO:null,Ay:null,Arc:2500,AOa:24,DG:function(G){var B;var
Fm=0;var X=this.AW;switch(this.Cs.CS){case 6:Fm=2;break;case 7:Fm=7;break;case 4:
Fm=4;break;case 5:Fm=5;break;default:;}X=this.Q0(X,Fm,0x414);if(!!X)this.Bb(X);if(
!!X&&((X.U&0x400)===0x400))this.Z.HN(X,true,null,null);},Amv:function(G){A._GetAutoObject(
C.A7).FD();},Aqp:function(G){},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1)
)[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},Bno:function(
E){if(this.Arc===E)return;this.Arc=E;},Bl9:function(){return this.Arc;},Bnp:function(
E){if(this.AOa===E)return;this.AOa=E;},Bl_:function(){return this.AOa;},BlX:function(
G){var F,Cv;this.J1.BX.L(this.J1.V.AR);if(!!this.J1.Q)this.J1.BX.R((((String.fromCharCode(((
F=this.J1.Q,F[1].call(F[0]))+10000).toFixed().charCodeAt(1)||0)+Af0)+String.fromCharCode(((
Cv=this.J1.Q,Cv[1].call(Cv[0]))+10000).toFixed().charCodeAt(2)||0))+CK)+this.J1.
AHH);},_Init:function(aArg){C.AB._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);C.IB._Init.call(this.J1={I:this},0);C.IB._Init.call(this.SO={I:this
},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.AMW;this.N.Y(true);this.
Du(C.IV);this.Z.H(Fi);this.Z.J6(1);this.J1.H(AlH);this.J1.Af(true);this.J1.T(A.aaR(
A.acf.Arc));this.J1.Bh(false);this.J1.Gh(0);this.J1.EZ(5000);this.J1.I2(A.aaR(A.
acf.Agu));this.J1.Jm(A.aaR(A.acf.Agu));this.J1.AT6(100);this.SO.H(Vj);this.SO.Af(
true);this.SO.T(A.aaR(A.acf.Baa));this.SO.Bh(true);this.SO.By(24);this.SO.Gh(10);
this.SO.EZ(33);this.SO.I2(AZb);this.Ay.H(AyP);this.J(this.Z,0);this.J(this.J1,0);
this.J(this.SO,0);this.J(this.Ay,0);this.N.C5(A.aaL(A.ach.YU));this.Z.Eq=[this,this.
Fo];this.J1.Au([this,this.Bl9,this.Bno]);this.J1.A$H([this,this.BlX]);this.SO.Au([
this,this.Bl_,this.Bnp]);},_Done:function(){this.__proto__=C.AB;this.Z._Done();this.
J1._Done();this.SO._Done();this.Ay._Done();C.AB._Done.call(this);},_ReInit:function(
){C.AB._ReInit.call(this);this.Z._ReInit();this.J1._ReInit();this.SO._ReInit();this.
Ay._ReInit();this.J1.T(A.aaR(A.acf.Arc));this.J1.I2(A.aaR(A.acf.Agu));this.J1.Jm(
A.aaR(A.acf.Agu));this.SO.T(A.aaR(A.acf.Baa));},_Mark:function(D){var B;C.AB._Mark.
call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.J1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.SO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalActionNewbornCareScreen"
};C.Asb={EaseOfDelivery:null,BirthType:null,Bx:null,Ds:null,Dk:null,Cq:null,Eh:null
,G_:null,Ls:null,Nn:0,Ma:false,Init:function(aArg){A.zX([this,this.GK],this.Bx.Q
,0);A.zX([this,this.GK],this.Ds.Q,0);A.zX([this,this.AA9],this.Dc.Q,0);A.zX([this
,this.Bf8],this.Cq.Dn,0);A.zX([this,this.Bf1],this.Da.Q,0);A.zX([this,this.AuH],
this.Bx.Q,0);A.zX([this,this.AuH],this.Ds.Q,0);A.pe([this,this.AA9],this);A.pe([
this,this.GK],this);A.pe([this,this.Bf8],this);A.pe([this,this.Bf1],this);A.pe([
this,this.AuH],this);},Ez:function(G){A._GetAutoObject(A.Device.Helper).W.E9();A.
_GetAutoObject(C.A7).FD();},AgE:function(G){var F;A._GetAutoObject(A.Device.Helper
).W.EG((F=this.B1.Q,F[1].call(F[0])));if(!!A._GetAutoObject(A.Device.Helper).Ah2
){var Amd=A._GetAutoObject(A.Device.Helper).Ah2.APA();A._GetAutoObject(A.Device.
Helper).W.Acs(Amd);A._GetAutoObject(A.Device.Helper).W.An7(Amd);}var AlV=A._GetAutoObject(
A.Device.Helper).A2E(A._GetAutoObject(A.Device.Helper).W,(F=this.Dk.H7.Hx,F[1].call(
F[0])),A._GetAutoObject(A.Device.Device).Am);if(!AlV){this.Ajn();A.pe([this,this.
Bx$],this);}else A._GetAutoObject(A.Device.Helper).AK2(A._GetAutoObject(A.Device.
Helper).W,AlV,(F=this.Dk.H7.Hx,F[1].call(F[0])),0,[this,this.Aqk]);},AuY:function(
){this.N.CU(A.jV);this.N.C6(A.aaL(A.ach.AEo));this.N.Ce=[this,this.Azn];},Amt:function(
G){A._GetAutoObject(C.A7).Cc(49);},Ajn:function(){var B;var F;A._GetAutoObject(A.
Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var Mp=A._GetAutoObject(
A.Device.Device).Am.L9(0,A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(
A.Device.Device).Ta(Mp);var BeZ=false;if(A._GetAutoObject(A.Device.Helper).Anx()
){if(A._GetAutoObject(A.Device.Device).Bt.Lr()){BeZ=true;A._GetAutoObject(A.Device.
Device).AV(50,true,A._GetAutoObject(A.Device.Device).Bt.HP().toFixed(),0,null);}
else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.Id);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(A._GetAutoObject(
A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}if(
A._GetAutoObject(A.Device.Helper).A8v()&&(BeZ===false)){if(A._GetAutoObject(A.Device.
Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(A.
Device.Device).Bt.HP().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
this.Nn);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}var I8=null;switch((F=this.
Dk.H7.Hx,F[1].call(F[0]))){case 3:I8=[B=A._GetAutoObject(A.Device.Device),B.AwO,
B.Azf];break;case 2:I8=[B=A._GetAutoObject(A.Device.Device),B.AwP,B.Azg];break;case
4:case 5:I8=[B=A._GetAutoObject(A.Device.Device),B.AnV,B.Apc];break;default:;}if(
!!I8)switch((F=this.Dk.Kw.Wd,F[1].call(F[0]))){case 1:I8[2].call(I8[0],A._GetAutoObject(
A.Device.Helper).W.VisualId-1);break;case 0:I8[2].call(I8[0],A._GetAutoObject(A.
Device.Helper).W.VisualId+1);break;default:;}A._GetAutoObject(A.Device.Helper).Ba7(
A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,this.Gender.Animal.Gender
,(F=this.Ds.Q,F[1].call(F[0])),this.Ds.Aj$(),this.Ds.Akb());},AqI:function(G){A.
_GetAutoObject(C.A7).FD();},Bx$:function(s){this.AqI(s);},AhO:function(E){if(this.
Nn===E)return;this.Nn=E;A.abo([this,this.AnT,this.AhO],0);},GK:function(G){if(A.
_GetAutoObject(A.Device.Helper).Anx())this.Da.Y(true);else this.Da.Y(false);if(A.
_GetAutoObject(A.Device.Helper).A8v())this.Eh.Y(true);else this.Eh.Y(false);if(this.
Ma){this.Ds.Y(false);this.Bx.T(A.aaR(A.acf.ADf));this.Bx.AFF(A.aaL(A.ach.AcC));}
else{this.Ds.Y(true);this.Bx.T(A.aaR(A.acf.Ac2));this.Bx.AFF(null);}},AA9:function(
G){A._GetAutoObject(A.Device.Helper).AWt(A._GetAutoObject(A.Device.Helper).W,A._GetAutoObject(
A.Device.Device).EartagNrAssignmentMode,this.Ma);},Bf8:function(G){A.pe([this,this.
Bh1],this);},Bf1:function(G){A.pe([this,this.Bh1],this);},Bh1:function(G){var F,
Cv,Tw;switch(A._GetAutoObject(A.Device.Device).WeightRecordingScope){case 0:this.
Eh.AhR(A._GetAutoObject(A.Device.Helper).Aie(A._GetAutoObject(A.Device.Helper).AbR((
F=this.B1.Q,F[1].call(F[0]))),(Cv=this.Cq.Dn,Cv[1].call(Cv[0])),2,(Tw=this.B1.Q,
Tw[1].call(Tw[0]))));break;case 2:this.Eh.AhR(A._GetAutoObject(A.Device.Helper).
Aie(this.KX,(F=this.Cq.Dn,F[1].call(F[0])),2,(Cv=this.B1.Q,Cv[1].call(Cv[0]))));
break;default:;}},Aqk:function(G){var F;var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!At)return;switch(At.Id){case 22:case 21:switch((F=this.Dk.H7.Hx,F[
1].call(F[0]))){case 3:case 2:case 5:case 4:this.JT(this.Dk);break;case 0:this.JT(
this.Ds);break;case 1:this.JT(this.Bx);break;default:throw new Error(AyX+(F=this.
Dk.H7.Hx,F[1].call(F[0])).toFixed());}break;case 43:{this.JT(this.Dk);this.JT(this.
Ds);}break;case 25:case 42:{this.JT(this.Dk);this.JT(this.Bx);}break;case 41:break;
default:A.ab5("%s%e",AtJ,At.Id);}},Aql:function(G){var F;C.H6.Aql.call(this,G);var
Apy=0;switch((F=this.B1.Q,F[1].call(F[0]))){case 0:case 2:Apy=A._GetAutoObject(A.
Device.Device).Aec;break;case 1:Apy=730;break;default:A.ab5("%s%e",AlF,(F=this.B1.
Q,F[1].call(F[0])));}(F=this.Cq.Dn,F[2].call(F[0],A._GetAutoObject(A.Device.Helper
).Dq()-A._GetAutoObject(A.Device.Helper).Ana(Apy)));(F=this.Da.Q,F[2].call(F[0],
this.Da.Aop));this.Eh.AhR(A._GetAutoObject(A.Device.Helper).W.Aie(1));},Afo:function(
E){if(this.Ma===E)return;this.Ma=E;A.abo([this,this.AwR,this.Afo],0);},AuH:function(
G){var F,Cv,Tw;this.Afo(((F=this.Bx.Q,F[1].call(F[0]))===(Cv=this.Ds.Q,Cv[1].call(
Cv[0])))&&!!(Tw=this.Bx.Q,Tw[1].call(Tw[0])));A.pe([this,this.GK],this);},AnT:function(
){return this.Nn;},AwR:function(){return this.Ma;},_Init:function(aArg){C.H6._Init.
call(this,aArg);C.EaseOfDelivery._Init.call(this.EaseOfDelivery={I:this},0);C.BirthType.
_Init.call(this.BirthType={I:this},0);C.Ar_._Init.call(this.Bx={I:this},0);C.Rs.
_Init.call(this.Ds={I:this},0);C.AHe._Init.call(this.Dk={I:this},0);C.Tb._Init.call(
this.Cq={I:this},0);C.Ali._Init.call(this.Eh={I:this},0);C.BW._Init.call(this.G_={
I:this},0);C.BW._Init.call(this.Ls={I:this},0);this.__proto__=C.Asb;var B;this.Du(
C.ADS);this.CJ.H(Add);this.Bx.H(Ao0);this.Bx.Af(true);this.Bx.T(A.aaR(A.acf.Ac2)
);this.Bx.AkV(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ale));this.Bx.
AkW(A.aaR(A.acf.Afg));this.Ds.H(Ao0);this.Ds.Af(true);this.Ds.T(A.aaR(A.acf.UE));
this.Ds.AsH(false);this.Dk.H(AZc);this.Dk.Af(true);this.Dk.T(A.aaR(A.acf.GS));this.
Dk.By(0);this.Cq.H(Add);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.AeB));this.Cq.AGf(
true);this.Eh.H(Add);this.Eh.Af(true);this.Eh.T(A.aaR(A.acf.Nn));this.Eh.Gh(1000
);this.Eh.EZ(999000);this.G_.H(Add);this.G_.Af(true);this.G_.T(A.aaR(A.acf.Ar$));
this.Ls.H(Add);this.Ls.Af(true);this.Ls.T(A.aaR(A.acf.Ag7));this.J(this.Bx,-2);this.
J(this.Ds,-2);this.J(this.Dk,-2);this.J(this.Cq,-2);this.J(this.Eh,-2);this.IA(this.
Ay,-1);this.J(this.G_,-1);this.J(this.Ls,-1);this.EaseOfDelivery.Me(A._GetAutoObject(
A.Device.Helper).W);this.BirthType.Me(A._GetAutoObject(A.Device.Helper).W);this.
Bx.AQ=[this,this.Adf];this.Bx.Lz([this,this.Adf]);this.Bx.KF(A.aaL(A.ach.AcC));this.
Bx.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnY,B.ND]);this.Bx.O6([B=A._GetAutoObject(
A.Device.Device),B.UG,B.Vm]);this.Bx.Qd([B=A._GetAutoObject(A.Device.Device),B.UH
,B.Vn]);this.Bx.UJ([B=A._GetAutoObject(A.Device.Device),B.AnS,B.Apb]);this.Bx.Afo([
this,this.AwR,this.Afo]);this.Ds.FU([this,this.D2,this.Gv]);this.Ds.Lz([this,this.
Adf]);this.Ds.KF(A.aaL(A.ach.AcC));this.Ds.UL([B=this.Gender.Animal,B.WZ,B.J7]);
this.Ds.O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm]);this.Ds.Qd([B=A._GetAutoObject(
A.Device.Device),B.UH,B.Vn]);this.Ds.UJ([B=A._GetAutoObject(A.Device.Device),B.AnS
,B.Apb]);this.Ds.Au([B=A._GetAutoObject(A.Device.Helper).W,B.AnW,B.NB]);this.Ds.
AnZ([B=this.AnimalType.Animal,B.Qc,B.EG]);this.Dk.FU([this,this.D2,this.Gv]);this.
Dk.Lz([B=this.Dk,B.F0]);this.Dk.KF(A.aaL(A.ach.Edit));this.Dk.Au([B=A._GetAutoObject(
A.Device.Helper).W,B.Asj,B.S5]);this.Dk.A_I(A._GetAutoObject(A.Device.Helper).W);
this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Lz([B=this.Cq,B.F0]);this.Cq.KF(A.aaL(
A.ach.Edit));this.Cq.Acv([B=A._GetAutoObject(A.Device.Helper).W,B.AwL,B.Rl]);this.
Eh.Au([this,this.AnT,this.AhO]);this.G_.Au([B=this.BirthType,B.Cb,B.Cd]);this.G_.
CI(this.BirthType);this.Ls.Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.Ls.CI(this.
EaseOfDelivery);this.Init(aArg);},_Done:function(){this.__proto__=C.H6;this.EaseOfDelivery.
_Done();this.BirthType._Done();this.Bx._Done();this.Ds._Done();this.Dk._Done();this.
Cq._Done();this.Eh._Done();this.G_._Done();this.Ls._Done();C.H6._Done.call(this);
},_ReInit:function(){C.H6._ReInit.call(this);this.EaseOfDelivery._ReInit();this.
BirthType._ReInit();this.Bx._ReInit();this.Ds._ReInit();this.Dk._ReInit();this.Cq.
_ReInit();this.Eh._ReInit();this.G_._ReInit();this.Ls._ReInit();this.Bx.T(A.aaR(
A.acf.Ac2));this.Bx.AkV(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ale
));this.Bx.AkW(A.aaR(A.acf.Afg));this.Ds.T(A.aaR(A.acf.UE));this.Dk.T(A.aaR(A.acf.
GS));this.Cq.T(A.aaR(A.acf.AeB));this.Eh.T(A.aaR(A.acf.Nn));this.G_.T(A.aaR(A.acf.
Ar$));this.Ls.T(A.aaR(A.acf.Ag7));},_Mark:function(D){var B;C.H6._Mark.call(this
,D);if((B=this.EaseOfDelivery)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BirthType
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bx)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ds)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dk)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Cq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eh)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.G_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ls)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalTransponderDataScreen"
};C.AHQ={Ie:null,Ah7:null,Ahg:null,Ah8:null,Ahh:null,AnimalType:null,Background:
null,Of:null,RB:null,V:null,Ue:null,YX:null,Ab3:null,Qb:null,DN:A.jV,AHg:true,CT:
function(){this.An();},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.AoB();this.
Ayx();},AoB:function(){var F,Cv;var LU=0;var AmK=0;var Al8=0;var Ik=0;if((((!!this.
Ah7&&!!this.Ah8)&&!!this.Ahg)&&!!this.Ahh)&&!!this.AnimalType){AmK=(F=this.Ah7,F[
1].call(F[0]));Al8=(F=this.Ahg,F[1].call(F[0]));LU=A._GetAutoObject(A.Device.Helper
).Mr((F=this.Ah8,F[1].call(F[0])),(Cv=this.Ahh,Cv[1].call(Cv[0])));Ik=(F=this.AnimalType
,F[1].call(F[0]));}var Lh=A.jb.Text;var AzG=A.jb.CX;if(!!LU){var AMe=A._GetAutoObject(
A.acj.DV).Al2(LU,AmK,Al8);AzG=A._GetAutoObject(A.acj.DV).AAl(AMe,Ik);Lh=A._GetAutoObject(
A.acj.DV).AAn(AMe,Ik);}this.Background.L(AzG);this.Ue.L(Lh);this.RB.L(Lh);this.Of.
L(Lh);this.Ab3.L(Lh);if(Lh===A.jb.Bm)this.YX.L(Lh);else this.YX.L(A.jb.CM);this.
V.L(Lh);this.Qb.L(Lh);},Ayx:function(){var F,Cv;var LU=0;var AmK=0;var Al8=0;if(((
!!this.Ah7&&!!this.Ah8)&&!!this.Ahg)&&!!this.Ahh){AmK=(F=this.Ah7,F[1].call(F[0]
));Al8=(F=this.Ahg,F[1].call(F[0]));LU=A._GetAutoObject(A.Device.Helper).Mr((F=this.
Ah8,F[1].call(F[0])),(Cv=this.Ahh,Cv[1].call(Cv[0])));}if(!!LU){var AMe=A._GetAutoObject(
A.acj.DV).Al2(LU,AmK,Al8);this.RB.R(A._GetAutoObject(A.Device.Converter).Tq(AMe,
2,true));this.Of.Y(true);this.RB.Y(true);this.Qb.Y(false);}else{this.Of.Y(false);
this.RB.Y(false);this.Qb.Y(true);}this.Ue.R(this.BAP(Al8-AmK,LU));this.Ab3.Y(this.
AHg);this.YX.Y(this.AHg);this.Of.R(A._GetAutoObject(A.acj.DV).AaV());},BAP:function(
A2j,Ait){var B;if(Ait<0){A.ab5("%s",AZd);return A.jV;}var IF=(AZe+A._GetAutoObject(
A.acj.DV).Agr())+CK;var F_=A._GetAutoObject(A.Device.Converter).Alw(A2j);if(!A2j
)F_=A.abU(F_,AZf,0);else if(A2j>0)F_=A.abU(F_,AIQ,0);IF=this.Bhe(IF,AZg,F_);if(Ait===
1)IF=IF+A.aaR(A.acf.BkP);else{IF=IF+A.aaR(A.acf.BkQ);IF=this.Bhe(IF,AZh,Ait.toFixed(
));}return IF;},Bhe:function(aString,Bdn,By$){if(aString===A.jV){A.ab5("%s",AZi);
return A.jV;}var A38=aString.indexOf(Bdn,0);if(A38>=0){aString=A.ab1(aString,A38
,Bdn.length);aString=A.abU(aString,By$,A38);}return aString;},AUv:function(E){if(
A.aaZ(this.Ah7,E))return;if(!!this.Ah7)A.z$([this,this.C7],this.Ah7,0);this.Ah7=
E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},BnA:function(
E){if(A.aaZ(this.Ahg,E))return;if(!!this.Ahg)A.z$([this,this.C7],this.Ahg,0);this.
Ahg=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},AUw:function(
E){if(A.aaZ(this.Ah8,E))return;if(!!this.Ah8)A.z$([this,this.C7],this.Ah8,0);this.
Ah8=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},BnB:function(
E){if(A.aaZ(this.Ahh,E))return;if(!!this.Ahh)A.z$([this,this.C7],this.Ahh,0);this.
Ahh=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},C7:function(
G){this.An();},T:function(E){if(this.DN===E)return;this.DN=E;this.V.R(E);},A$G:function(
E){if(this.AHg===E)return;this.AHg=E;this.An();},EG:function(E){if(A.aaZ(this.AnimalType
,E))return;if(!!this.AnimalType)A.z$([this,this.C7],this.AnimalType,0);this.AnimalType=
E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this
},0);C.CG._Init.call(this.Of={I:this},0);A.acg.Text._Init.call(this.RB={I:this},
0);C.CG._Init.call(this.V={I:this},0);C.CG._Init.call(this.Ue={I:this},0);A.acg.
Ap._Init.call(this.YX={I:this},0);A.acg.Ap._Init.call(this.Ab3={I:this},0);C.CG.
_Init.call(this.Qb={I:this},0);this.__proto__=C.AHQ;this.H(Af4);this.Background.
A1(0x3F);this.Background.H(Af4);this.Of.H(AZj);this.Of.R(A._GetAutoObject(A.acj.
DV).AaV());this.Of.A6(0x9);this.Of.L(A.jb.Text);this.RB.H(AZk);this.RB.A6(0x14);
this.RB.R(A.aaR(A.acu.AkI));this.RB.L(A.jb.Text);this.V.A1(0x1D);this.V.H(AZl);this.
V.R(A.aaR(A.acf.Avb));this.V.A6(0x12);this.V.L(A.jb.Text);this.Ue.H(AaE);this.YX.
A1(0x14);this.YX.H(AIR);this.YX.Cx(1);this.Ab3.A1(0x14);this.Ab3.H(AIR);this.Ab3.
Cx(0);this.Qb.H(AZm);this.Qb.R(A.aaR(A.acf.A5X));this.J(this.Background,0);this.
J(this.Of,0);this.J(this.RB,0);this.J(this.V,0);this.J(this.Ue,0);this.J(this.YX
,0);this.J(this.Ab3,0);this.J(this.Qb,0);this.Of.S(A.aaL(A.fl.EN));this.Of.AZ(A.
aaL(A.fl.Ag));this.Of.Co(A.aaL(A.fl.HO));this.RB.S(A.aaL(A.fl.AeP));this.V.S(A.aaL(
A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.fl.Bi));this.Ue.S(A.aaL(A.
fl.Ag));this.Ue.AZ(A.aaL(A.fl.Ak));this.Ue.Co(A.aaL(A.fl.Bi));this.YX.Ax(A.aaL(A.
ach.ACn));this.Ab3.Ax(A.aaL(A.ach.ACn));this.Ie=A._NewObject(A.Device.Rating,0);
this.Qb.S(A.aaL(A.fl.Ag));this.Qb.AZ(A.aaL(A.fl.Ak));this.Qb.Co(A.aaL(A.fl.Bi));
},_Done:function(){this.__proto__=A.Core.P;this.Background._Done();this.Of._Done(
);this.RB._Done();this.V._Done();this.Ue._Done();this.YX._Done();this.Ab3._Done(
);this.Qb._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Background._ReInit();this.Of._ReInit();this.RB._ReInit();this.V.
_ReInit();this.Ue._ReInit();this.YX._ReInit();this.Ab3._ReInit();this.Qb._ReInit(
);this.RB.R(A.aaR(A.acu.AkI));this.V.R(A.aaR(A.acf.Avb));this.Qb.R(A.aaR(A.acf.A5X
));this.Of.S(A.aaL(A.fl.EN));this.Of.AZ(A.aaL(A.fl.Ag));this.Of.Co(A.aaL(A.fl.HO
));this.RB.S(A.aaL(A.fl.AeP));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));
this.V.Co(A.aaL(A.fl.Bi));this.Ue.S(A.aaL(A.fl.Ag));this.Ue.AZ(A.aaL(A.fl.Ak));this.
Ue.Co(A.aaL(A.fl.Bi));this.Qb.S(A.aaL(A.fl.Ag));this.Qb.AZ(A.aaL(A.fl.Ak));this.
Qb.Co(A.aaL(A.fl.Bi));this.CT();},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Ie)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ah7)&&((B=B[0]).
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahg)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ah8)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahh)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AnimalType)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Of)._cycle!=D)B._Mark(B._cycle=D);if((B=this.RB)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ue)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.YX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab3)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Qb)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::WeightGainItem"};C.AWL={Animal:null,Rating:null,Cs:null,AD:null,A0:
0,Hp:function(G){var B;if(!this.Animal||!this.Rating)return;var Gk=this.AD.G9;var
CB=(C.AHQ.isPrototypeOf(B=this.AD.Ck)?B:null);if(!CB)return;CB.EG([B=this.Animal
,B.Qc,B.EG]);CB.BnA([B=A._GetAutoObject(A.Device.Device),B.AFl,B.AJC]);CB.BnB([B=
this.Rating,B.A_m,B.OnSetTimestamp]);switch(Gk%this.A0){case 1:{CB.AUv([B=this.Animal
,B.A9Y,B.AFX]);CB.AUw([B=this.Animal,B.A_n,B.AGp]);CB.T(A.aaR(A.acf.Avb));}break;
default:if(this.Animal.ArY()){CB.AUv([B=this.Animal,B.ATm,B.Axk]);CB.AUw([B=this.
Animal,B.ATE,B.AxM]);CB.T(A.aaR(A.acf.AMC));}else{CB.AUv([B=this.Animal,B.ATm,B.
Axk]);CB.AUw([B=this.Animal,B.ATE,B.AxM]);CB.T(A.aaR(A.acf.Bih));}}if(this.A0>1)
CB.A$G(true);else CB.A$G(false);CB.H(A.abK(CB.M,[(B=this.AD.M)[2]-B[0],this.AD.GT
]));},DG:function(G){if(this.A0>0)switch(this.Cs.CS){case 6:this.CF(this);break;
case 7:this.Ce(this);break;default:this.Cs.MJ=true;}},Me:function(E){if(this.Animal===
E)return;this.Animal=E;if(!this.Animal)this.JH(0);else if(this.Animal.TimestampLastWeighing===
this.Animal.TimestampFirstWeighing)this.JH(1);else{this.JH(2);this.AD.GX(1);this.
AD.HN(this.AD.Gw,true,null,null);}if(this.A0>0)this.AD.Ab5(0,this.A0-1);},Ak1:function(
E){if(this.Rating===E)return;this.Rating=E;if(this.A0>0)this.AD.Ab5(0,this.A0-1);
},CF:function(G){if(this.AD.Gw>0)this.AD.GX(this.AD.Gw-1);else this.AD.GX(this.A0-
1);this.AD.HN(this.AD.Gw,true,null,null);},Ce:function(G){if(this.AD.Gw<(this.A0-
1))this.AD.GX(this.AD.Gw+1);else this.AD.GX(0);this.AD.HN(this.AD.Gw,true,null,null
);},JH:function(E){if(this.A0===E)return;this.A0=E;this.AD.JH(this.A0);A.abo([this
,this.Asg,this.JH],0);},Asg:function(){return this.A0;},_Init:function(aArg){A.Core.
P._Init.call(this,aArg);A.Core.BI._Init.call(this.Cs={I:this},0);A.Core.CO._Init.
call(this.AD={I:this},0);this.__proto__=C.AWL;this.H(Af4);this.Cs.Filter=147;this.
AD.A1(0x3F);this.AD.H(Af4);this.AD.Oi(C.AHQ);this.AD.Afr(160);this.AD.GX(0);this.
AD.JH(2);this.J(this.AD,0);this.Cs.BJ=[this,this.DG];this.Cs.D3=[this,this.DG];this.
AD.Hp=[this,this.Hp];},_Done:function(){this.__proto__=A.Core.P;this.Cs._Done();
this.AD._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Cs._ReInit();this.AD._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Rating)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AD)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightGainScrollList"
};C.Ej={Init:function(aArg){},Bl:function(aSize){C.Cn.Bl.call(this,aSize);this.Background.
H(A.abK(this.Background.M,aSize));this.V.H([0,aSize[1]-80,aSize[0],aSize[1]-40]);
},Aj:function(Ae){var B;C.Cn.Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10);var Fz=((
Ae&0x20)===0x20);var GH=this.Bo.Bw;var FX=A.jb.CM;var G1=A.jb.Text;if(this.Ho){FX=
A.jb.CX;G1=A.jb.Text;}if(!Hh){this.Background.L(A.jb.CX);this.V.L(A.jb.CM);}else
if(GH){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(Fz){this.Background.
L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.LX=Hh;
this.KU=Fz;this.QN=GH;},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=
C.Ej;this.H(KN);this.V.H(BC);this.ZS(true);this.Init(aArg);},_className:"Application::MenuItemDoubleRow"
};C.Afc={KY:null,GN:A.jV,Bl:function(aSize){C.Ej.Bl.call(this,aSize);this.KY.H([
0,aSize[1]-40,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);this.KY.
L(this.V.AR);},Init:function(aArg){},Acr:function(E){if(this.GN===E)return;this.
GN=E;this.KY.R(E);},_Init:function(aArg){C.Ej._Init.call(this,aArg);C.CG._Init.call(
this.KY={I:this},0);this.__proto__=C.Afc;this.H(KN);this.Background.H(KN);this.V.
H(Ada);this.V.R(LM);this.KY.H(HD);this.KY.R(AZn);this.J(this.KY,0);this.V.S(A.aaL(
A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(null);this.KY.S(A.aaL(A.fl.Ag));this.
KY.AZ(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.
KY._Done();C.Ej._Done.call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.
KY._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.KY.S(A.aaL(
A.fl.Ag));this.KY.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ej._Mark.call(this
,D);if((B=this.KY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemDoubleCaption"
};C.Ar_={ACS:null,Q:null,A3:null,AF:null,Is:null,Ma:null,Ap:null,ER:null,AOQ:A.jV
,AOR:A.jV,Bl:function(aSize){C.Afc.Bl.call(this,aSize);if(!this.ACS)this.KY.H([].
concat(0,this.KY.M.slice(1,4)));else this.KY.H([].concat(this.Ap.M[2],this.KY.M.
slice(1,4)));},Aj:function(Ae){var F,Cv,Tw;C.Afc.Aj.call(this,Ae);var BdR=false;
if(!!this.Q){if(!(F=this.Q,F[1].call(F[0]))){if(this.ApW)this.Acr(this.AOQ);else
this.Acr(this.AOR);}else{this.Acr(A._GetAutoObject(A.Device.Converter).Ayv((F=this.
Q,F[1].call(F[0]))));if((((!!this.Is&&!!this.A3)&&!!this.AF)&&!!this.Ma)&&(((F=this.
Is,F[1].call(F[0]))===1)||(!(Cv=this.Is,Cv[1].call(Cv[0]))&&(Tw=this.Ma,Tw[1].call(
Tw[0])))))BdR=true;}}this.ER.Y(BdR);this.Ap.L(this.V.AR);A.pe([this,this.Agz],this
);},C7:function(G){this.An();},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)
A.pe([this,this.C7],this);},AFF:function(E){if(this.ACS===E)return;this.ACS=E;this.
Ap.Ax(E);this.BkW();},O6:function(E){if(A.aaZ(this.A3,E))return;if(!!this.A3)A.z$([
this,this.Aa6],this.A3,0);this.A3=E;if(!!E)A.zX([this,this.Aa6],E,0);if(!!E)A.pe([
this,this.Aa6],this);},Qd:function(E){if(A.aaZ(this.AF,E))return;if(!!this.AF)A.
z$([this,this.Aa8],this.AF,0);this.AF=E;if(!!E)A.zX([this,this.Aa8],E,0);if(!!E)
A.pe([this,this.Aa8],this);},Aa8:function(G){this.An();},Aa6:function(G){this.An(
);},UJ:function(E){if(A.aaZ(this.Is,E))return;if(!!this.Is)A.z$([this,this.Amu],
this.Is,0);this.Is=E;if(!!E)A.zX([this,this.Amu],E,0);if(!!E)A.pe([this,this.Amu
],this);},Amu:function(G){this.An();},Agz:function(G){var F,Cv;if((!this.Is||!this.
A3)||!this.AF)return;var A3N=this.KY.AfD([(this.KY.String.length-(F=this.AF,F[1].
call(F[0])))-(Cv=this.A3,Cv[1].call(Cv[0])),0]);var A49=this.KY.AfD([this.KY.String.
length-(F=this.AF,F[1].call(F[0])),0]);var ABQ=this.KY.De(0x0);this.ER.H([A3N[0]-
1,ABQ[1],A49[0]+1,ABQ[3]]);},AkV:function(E){if(this.AOQ===E)return;this.AOQ=E;this.
An();},AkW:function(E){if(this.AOR===E)return;this.AOR=E;this.An();},Afo:function(
E){if(A.aaZ(this.Ma,E))return;if(!!this.Ma)A.z$([this,this.A4u],this.Ma,0);this.
Ma=E;if(!!E)A.zX([this,this.A4u],E,0);if(!!E)A.pe([this,this.A4u],this);},A4u:function(
G){this.An();},_Init:function(aArg){C.Afc._Init.call(this,aArg);A.acg.Ap._Init.call(
this.Ap={I:this},0);A.acg.BY._Init.call(this.ER={I:this},0);this.__proto__=C.Ar_;
this.Ap.H(Aif);this.ER.H(AZo);this.ER.NF(2);this.ER.L(A.jb.E5);this.J(this.Ap,0);
this.J(this.ER,0);this.KY.Rm([this,this.Agz]);},_Done:function(){this.__proto__=
C.Afc;this.Ap._Done();this.ER._Done();C.Afc._Done.call(this);},_ReInit:function(
){C.Afc._ReInit.call(this);this.Ap._ReInit();this.ER._ReInit();},_Mark:function(
D){var B;C.Afc._Mark.call(this,D);if((B=this.ACS)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Is)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ma)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.ER)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemTransponderId"
};C.SetTransponderScreen={Iq:0,Aa4:4,Be3:false,Be$:true,Be_:false,BdY:true,Be2:false
,Amy:function(G){C.Rr.Amy.call(this,G);if(A._GetAutoObject(A.Device.Helper).Be1(
)){this.Iq=A._GetAutoObject(A.Device.Helper).W$.Id;var AiX=A._GetAutoObject(A.Device.
Helper).AR6(this.Iq);if(AiX)A._GetAutoObject(A.Device.Device).AV(107,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),0,[this,this.A4z]);else{this.Aa4=A._GetAutoObject(
A.Device.Helper).AR7(this.Iq);var Bfv=false;if((this.Aa4===3)||(this.Aa4===2))Bfv=
A._GetAutoObject(A.Device.Helper).A8w(this.Iq,A._GetAutoObject(A.Device.Helper).
W);if(Bfv)A._GetAutoObject(A.Device.Device).AV(21,true,A._GetAutoObject(A.Device.
Converter).Ayv(this.Iq),0,null);else switch(this.Aa4){case 2:{var BG=A._GetAutoObject(
A.Device.Converter).Aox(this.Iq);A._GetAutoObject(A.Device.Device).AV(46,true,BG.
toFixed(),0,[this,this.A4z]);}break;case 3:case 1:case 0:case 4:this.A5n();break;
default:throw new Error(AIS+this.Aa4.toFixed());}}}},Ez:function(G){A._GetAutoObject(
C.A7).FD();},AJD:function(s){this.Ez(s);},A5n:function(){if((this.Aa4===3)||(this.
Aa4===2)){if((this.BdY&&(A._GetAutoObject(A.Device.Helper).W.NaisId>0))&&(A._GetAutoObject(
A.Device.Helper).W.NaisId!==this.Iq)){A._GetAutoObject(A.Device.Device).AV(69,true
,A.jV,0,[this,this.A4z]);return;}else this.BDp();}if(this.Be3)A._GetAutoObject(A.
Device.Helper).BpU(this.Iq);A._GetAutoObject(A.Device.Helper).W.ND(this.Iq);this.
Be2=true;this.BDr();this.Ez(this);},A4z:function(G){var At=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!!At)switch(At.Id){case 46:if(At.PopupState===4)this.
A5n();break;case 107:switch(At.PopupState){case 7:{this.Be3=true;this.A5n();}break;
case 8:this.Ez(this);break;default:;}break;case 69:if(At.PopupState===4)this.Ez(
this);break;default:A.ab5("%s%e",AIT,At.Id);}},BDp:function(){A._GetAutoObject(A.
Device.Helper).W.NB(this.Iq);if(this.Be_&&(A._GetAutoObject(A.Device.Converter).
Tm(this.Iq)===10)){var BdC=Math.trunc((this.Iq%1000000000000)/10000000000);if(!BdC&&(
A._GetAutoObject(A.Device.Helper).W.AnimalType===2))A._GetAutoObject(A.Device.Helper
).W.EG(0);else if((BdC===1)&&(A._GetAutoObject(A.Device.Helper).W.AnimalType!==2
))A._GetAutoObject(A.Device.Helper).W.EG(2);}},BDr:function(){if(this.Be$){A._GetAutoObject(
A.Device.Helper).W.S5(A._GetAutoObject(A.Device.Helper).A6e(A._GetAutoObject(A.Device.
Device).Als,A._GetAutoObject(A.Device.Helper).W));if(A._GetAutoObject(A.Device.Device
).Als===1)A._GetAutoObject(A.Device.Helper).Ba8();}},_Init:function(aArg){C.Rr._Init.
call(this,aArg);this.__proto__=C.SetTransponderScreen;this.N.Y(true);this.Du(C.IV
);this.Number.R(A.aaR(A.acf.Pa));this.Jr.H(AZp);this.I5.H(Vd);this.Ak3(1);this.N.
CF=[this,this.AJD];this.N.C5(A.aaL(A.ach.E6));},_ReInit:function(){C.Rr._ReInit.
call(this);this.Number.R(A.aaR(A.acf.Pa));},_className:"Application::SetTransponderScreen"
};C.AD4={Gr:null,Lw:null,KD:null,CT:function(){this.An();},Init:function(aArg){this.
An();},Aj:function(Ae){C.EF.Aj.call(this,Ae);this.Lw.R(A._GetAutoObject(A.acj.DV
).Agr());this.KD.R(A._GetAutoObject(A.acj.DV).AaV());},_Init:function(aArg){C.EF.
_Init.call(this,aArg);A.acg.Text._Init.call(this.Gr={I:this},0);A.acg.Text._Init.
call(this.Lw={I:this},0);A.acg.Text._Init.call(this.KD={I:this},0);this.__proto__=
C.AD4;this.Background.L(A.jb.Text);this.Gr.H(AZq);this.Gr.A6(0x11);this.Gr.R(A.aaR(
A.acf.Date));this.Gr.L(A.jb.Bm);this.Lw.H(AZr);this.Lw.A6(0x11);this.Lw.L(A.jb.Bm
);this.KD.H(AZs);this.KD.L(A.jb.Bm);this.J(this.Gr,0);this.J(this.Lw,0);this.J(this.
KD,0);this.Gr.S(A.aaL(A.fl.Ag));this.Lw.S(A.aaL(A.fl.Ag));this.KD.S(A.aaL(A.fl.Ag
));this.Init(aArg);},_Done:function(){this.__proto__=C.EF;this.Gr._Done();this.Lw.
_Done();this.KD._Done();C.EF._Done.call(this);},_ReInit:function(){C.EF._ReInit.
call(this);this.Gr._ReInit();this.Lw._ReInit();this.KD._ReInit();this.Gr.R(A.aaR(
A.acf.Date));this.Gr.S(A.aaL(A.fl.Ag));this.Lw.S(A.aaL(A.fl.Ag));this.KD.S(A.aaL(
A.fl.Ag));this.CT();},_Mark:function(D){var B;C.EF._Mark.call(this,D);if((B=this.
Gr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Lw)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.KD)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineWeights"
};C.AHU={MF:null,Ht:null,Ii:null,AP:null,A$:null,F_:0,Ik:0,Ai$:false,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.
Background.M,((aSize[0]*65)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|
0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Ht.H([this.V.M[2],0
,((aSize[0]*65)/100)|0,aSize[1]]);this.A$.H([this.Ht.M[2]-1,0,this.Ht.M[2]+1,aSize[
1]]);this.MF.H([this.Background.M[2],0,aSize[0],aSize[1]]);this.Ii.H(this.MF.M);
},Aj:function(Ae){C.Ba.Aj.call(this,Ae);if(this.Ai$){this.Ii.R(RH);this.Ii.L(A.jb.
Text);this.MF.L(this.Background.AR);}else{this.Ii.R(A._GetAutoObject(A.Device.Converter
).Tq(this.F_,2,true));this.Ii.L(A._GetAutoObject(A.acj.DV).AAn(this.F_,this.Ik));
this.MF.L(A._GetAutoObject(A.acj.DV).AAl(this.F_,this.Ik));}this.Ht.L(this.V.AR);
},Ci:function(Ad){if(!this.AY)return;this.Hv=Ad;if(!!this.AY){var Al5=this.AY.Hy(
Ad,6);var AmD=this.AY.CH(Ad,8);if(this.Hv>0){var BAk=this.AY.Hy(this.Hv-1,6);var
BC6=this.AY.CH(this.Hv-1,8);var LU=A._GetAutoObject(A.Device.Helper).Mr(BAk,Al5);
if(!!LU){this.Ai$=false;this.F_=A._GetAutoObject(A.acj.DV).Al2(LU,BC6,AmD);}else{
this.Ai$=true;this.F_=0;}}else{this.Ai$=true;this.F_=0;}this.T(A._GetAutoObject(
A.acj.K0).ADu(Al5));this.Ht.R(A._GetAutoObject(A.Device.Converter).Alw(AmD));this.
Ik=A._GetAutoObject(A.Device.Helper).W.AnimalType;this.An();}},_Init:function(aArg
){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.MF={I:this},0);A.acg.Text.
_Init.call(this.Ht={I:this},0);A.acg.Text._Init.call(this.Ii={I:this},0);A.acg.AL.
_Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=
C.AHU;this.V.H(Mh);this.MF.H(AtM);this.Ht.H(AIU);this.Ht.A6(0x12);this.Ht.R(Pq);
this.Ht.L(A.jb.Text);this.Ii.H(AIV);this.Ii.R(Pq);this.Ii.L(A.jb.Text);this.AP.H(
Ao5);this.AP.L(A.jb.Bd);this.A$.H(Ao6);this.A$.L(A.jb.Bd);this.J(this.MF,0);this.
J(this.Ht,0);this.J(this.Ii,0);this.J(this.AP,0);this.J(this.A$,0);this.Ht.S(A.aaL(
A.fl.Ag));this.Ii.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.MF._Done();this.Ht._Done();this.Ii._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.MF._ReInit(
);this.Ht._ReInit();this.Ii._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ht.
S(A.aaL(A.fl.Ag));this.Ii.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.MF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ht)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ii)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::WeightListItem"};C.WeightListScreen={Bg:null,Wl:null,Aic:null,Tk:null
,K1:A.jV,CT:function(){this.An();},Aj:function(Ae){C.AB.Aj.call(this,Ae);var LU=
A._GetAutoObject(A.Device.Helper).Mr(A._GetAutoObject(A.Device.Helper).W.TimestampFirstWeighing
,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing);if(!!LU){var F_=A._GetAutoObject(
A.acj.DV).Al2(LU,A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(
A.Device.Helper).W.LastBodyWeight);var Ad9=A.aaR(A.acf.BiC);Ad9=A._GetAutoObject(
A.Device.Helper).M1(Ad9,NK,A._GetAutoObject(A.Device.Converter).Tq(F_,2,true));Ad9=
A._GetAutoObject(A.Device.Helper).M1(Ad9,AoY,A._GetAutoObject(A.acj.DV).AaV());this.
Tk.R(Ad9);this.Aic.L(A._GetAutoObject(A.acj.DV).AAl(F_,A._GetAutoObject(A.Device.
Helper).W.AnimalType));this.Tk.L(A._GetAutoObject(A.acj.DV).AAn(F_,A._GetAutoObject(
A.Device.Helper).W.AnimalType));}else{this.Tk.R(A.aaR(A.acf.AWJ));this.Aic.L(A.jb.
ARR);this.Tk.L(A.jb.Text);}},CD:function(G){var FB=A._NewObject(A.Device.Filter,
0);var H2=A._NewObject(A.Device.Int32FilterCriterion,0);H2.Initialize(1,0,A._GetAutoObject(
A.Device.Helper).W.Id,true);FB.CR(H2);var Adv=A._NewObject(A.Device.Int32FilterCriterion
,0);Adv.Initialize(8,2,0,true);FB.CR(Adv);A._GetAutoObject(A.Device.Device).Bt.Bk(
FB);this.Ayb(this);},E7:function(G){A._GetAutoObject(A.Device.Device).Bt.Bk(null
);},Ayb:function(G){this.Bg=A._NewObject(C.Gj,0);this.Bg.Oi(C.AHU);this.Bg.H(AyS
);this.Bg.ZL(A._GetAutoObject(A.Device.Device).Bt);this.Bg.Dm(this.K1);this.J(this.
Bg,0);this.Bb(this.Bg);},AnR:function(G){A._GetAutoObject(C.A7).FD();},Dm:function(
E){if(this.K1===E)return;this.K1=E;if(!!this.Bg)this.Bg.Dm(E);},_Init:function(aArg
){C.AB._Init.call(this,aArg);C.AD4._Init.call(this.Wl={I:this},0);A.acg.AL._Init.
call(this.Aic={I:this},0);A.acg.Text._Init.call(this.Tk={I:this},0);this.__proto__=
C.WeightListScreen;this.Background.H(Cg);this.N.Y(true);this.Du(C.IV);this.Wl.H(
Pr);this.K1=A.aaR(A.acf.AkJ);this.Aic.A1(0x1D);this.Aic.H(HD);this.Tk.A1(0x1D);this.
Tk.H(HD);this.Tk.A6(0x12);this.Tk.R(Pq);this.J(this.Wl,0);this.J(this.Aic,0);this.
J(this.Tk,0);this.N.CF=[this,this.AnR];this.N.C5(A.aaL(A.ach.E6));this.Tk.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.AB;this.Wl._Done();this.Aic._Done(
);this.Tk._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this
);this.Wl._ReInit();this.Aic._ReInit();this.Tk._ReInit();this.Dm(A.aaR(A.acf.AkJ
));this.Tk.S(A.aaL(A.fl.Ag));this.CT();},_Mark:function(D){var B;C.AB._Mark.call(
this,D);if((B=this.Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wl)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Aic)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Tk
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightListScreen"};C.
MC={DR:null,AcY:null,ASw:11,EI:0,A6c:true,ACu:false,H4:function(G){if(A._GetAutoObject(
A.Device.Device).Am.B8()>0)this.EQ(4);else A._GetAutoObject(A.Device.Device).AV(
30,true,A.jV,0,null);},CD:function(G){if(this.DR.AAy())this.DR.Adu();else if((this.
EI===2)&&A._GetAutoObject(A.Device.Helper).W.ArE())this.EQ(5);else this.EQ(1);},
E7:function(G){if(this.EI===1)this.EQ(0);},Ez:function(G){this.EQ(0);A._GetAutoObject(
C.A7).FD();},BDH:function(){A._GetAutoObject(A.Device.Device).Ah6();},A5t:function(
){A._GetAutoObject(A.Device.Device).Aor();},A_L:function(E){if(this.ACu===E)return;
this.ACu=E;A.abo([this,this.Bl2,this.A_L],0);},EQ:function(E){var B;if(this.EI===
E)return;this.EI=E;switch(E){case 1:{A._GetAutoObject(A.Device.Helper).Alc();A.zX([
this,this.ALf],[B=A._GetAutoObject(A.Device.Helper),B.Ash,B.Ak2],0);A.z$([this,this.
AA0],[B=this.DR,B.S0,B.EQ],0);this.BDH();}break;case 3:{A.z$([this,this.ALf],[B=
A._GetAutoObject(A.Device.Helper),B.Ash,B.Ak2],0);this.A5t();this.BBD();}break;case
2:{A._GetAutoObject(A.Device.Helper).As7();if(!A._GetAutoObject(A.Device.Device).
AutoRegistrationMode&&this.A6c)this.BDs();else this.BDv();}break;case 4:{A.z$([this
,this.ALf],[B=A._GetAutoObject(A.Device.Helper),B.Ash,B.Ak2],0);this.A5t();A._GetAutoObject(
A.Device.Helper).As7();A.zX([this,this.Bgg],[B=A._GetAutoObject(A.Device.Device)
,B.AwX,B.Azk],0);A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(this.ASw);}
break;case 5:this.BhA();break;case 6:{A.zX([this,this.AA0],[B=this.DR,B.S0,B.EQ]
,0);this.DR.Adu();}break;case 0:{A.z$([this,this.ALf],[B=A._GetAutoObject(A.Device.
Helper),B.Ash,B.Ak2],0);this.A5t();}break;default:throw new Error(AyY);}A.abo([this
,this.S0,this.BxY],0);},BxY:function(Ar){this.EQ(Ar);},ALf:function(G){if(!!A._GetAutoObject(
A.Device.Helper).W$){if(this.EI===1)this.EQ(3);else A.ab5("%s%e",AZt,this.EI);}else
A.ab5("%s",AIW);},BDs:function(){A._GetAutoObject(A.Device.Device).AV(13,true,A.
jV,0,[this,this.BBS]);},BBS:function(G){var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!!At&&((At.PopupState===4)||(At.PopupState===3))){if(this.Bd2(false
))A._GetAutoObject(C.A7).Cc(31);else{A._GetAutoObject(A.Device.Helper).Alc();this.
EQ(1);}}else if(!!At&&(At.PopupState===5)){A._GetAutoObject(A.Device.Helper).Alc(
);this.EQ(1);}},Bd2:function(Ajn){if(A._GetAutoObject(A.Device.Device).Am.Lr()){
A._GetAutoObject(A.Device.Device).AV(41,true,A._GetAutoObject(A.Device.Device).Am.
HP().toFixed(),0,null);return false;}A._GetAutoObject(A.Device.Helper).W.Gu();A.
_GetAutoObject(A.Device.Helper).AqY(A._GetAutoObject(A.Device.Helper).W);A._GetAutoObject(
A.Device.Helper).W.ND(A._GetAutoObject(A.Device.Helper).W$.Id);if(!!A._GetAutoObject(
A.Device.Helper).Ah2){var Amd=A._GetAutoObject(A.Device.Helper).Ah2.APA();A._GetAutoObject(
A.Device.Helper).W.Acs(Amd);A._GetAutoObject(A.Device.Helper).W.An7(Amd);}if(A._GetAutoObject(
A.Device.Helper).AR7(A._GetAutoObject(A.Device.Helper).W.TransponderId)===3)A._GetAutoObject(
A.Device.Helper).W.NB(A._GetAutoObject(A.Device.Helper).W.TransponderId);A._GetAutoObject(
A.Device.Helper).W.S5(A._GetAutoObject(A.Device.Helper).Bir(A._GetAutoObject(A.Device.
Device).AgX,A._GetAutoObject(A.Device.Helper).W));if(Ajn){A._GetAutoObject(A.Device.
Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var Mp=A._GetAutoObject(A.Device.
Device).Am.L9(0,A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.
Device).Ta(Mp);if(A._GetAutoObject(A.Device.Helper).Anx()){if(A._GetAutoObject(A.
Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HP().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);B3.OnSetBodyWeight(
A._GetAutoObject(A.Device.Helper).AbR(A._GetAutoObject(A.Device.Helper).W.AnimalType
));B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}if(!A._GetAutoObject(A.Device.Device).AgX)A._GetAutoObject(
A.Device.Helper).Ba8();}return true;},BBD:function(){if(!!A._GetAutoObject(A.Device.
Helper).W$){var AJ7=true;if(A._GetAutoObject(A.Device.Helper).W$.Id!==A._GetAutoObject(
A.Device.Helper).W.TransponderId){AJ7=A._GetAutoObject(A.Device.Helper).A8I(A._GetAutoObject(
A.Device.Helper).W$.Id);if(!AJ7&&(A._GetAutoObject(A.Device.Device).AutoRegistrationMode===
1)){this.Bd2(true);AJ7=A._GetAutoObject(A.Device.Helper).A8I(A._GetAutoObject(A.
Device.Helper).W$.Id);}}if(AJ7)this.EQ(5);else this.EQ(2);}else{A.ab5("%s",AIW);
return;}},Bgg:function(G){var B;if(A._GetAutoObject(A.Device.Device).OverlayMenu
!==this.ASw){A.z$([this,this.Bgg],[B=A._GetAutoObject(A.Device.Device),B.AwX,B.Azk
],0);if(A._GetAutoObject(A.Device.Helper).W.ArE())this.EQ(5);else this.EQ(1);}},
BhA:function(){if(this.ACu===true)this.EQ(6);else A._GetAutoObject(C.A7).Cc(24);
},BDv:function(){A._GetAutoObject(A.Device.Device).AV(36,true,A.jV,0,[this,this.
BCL]);},BCL:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(
!!At&&((At.PopupState===4)||(At.PopupState===3))){A._GetAutoObject(A.Device.Helper
).Alc();this.EQ(1);}},AA0:function(G){if(!this.DR.EI)this.EQ(1);},A4m:function(G
){},Bx9:function(s){this.A4m(s);},Bl2:function(){return this.ACu;},S0:function(){
return this.EI;},_Init:function(aArg){C.Rr._Init.call(this,aArg);A.acg.Text._Init.
call(this.AcY={I:this},0);this.__proto__=C.MC;this.N.Y(true);this.Du(C.ArF);this.
Number.H(AZu);this.Number.R(A.aaR(A.acf.Bau));this.Jr.H(AZv);this.I5.H(AZw);this.
AcY.H(AZx);this.AcY.R(AZy);this.AcY.L(A.jb.Text);this.J(this.AcY,0);this.N.CF=[this
,this.Ez];this.N.Cf=[this,this.Bx9];this.N.C5(A.aaL(A.ach.E6));this.Number.S(A.aaL(
A.fl.Ag));this.AcY.S(A.aaL(A.fl.H9));this.DR=A._GetAutoObject(C.DR);},_Done:function(
){this.__proto__=C.Rr;this.AcY._Done();C.Rr._Done.call(this);},_ReInit:function(
){C.Rr._ReInit.call(this);this.AcY._ReInit();this.Number.R(A.aaR(A.acf.Bau));this.
Number.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Rr._Mark.call(this,D);if((B=
this.DR)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AcY)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::ActionScanScreen"};C.A51={AutoActions:null,
ActionToString:null,AnimalTypeToString:null,ApR:-1,EI:0,Bzy:function(){var Bhf=false;
var OD=A._GetAutoObject(A.Device.Helper).W.IsAlarm;if(A._GetAutoObject(A.Device.
Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(A.
Device.Device).Bt.HP().toFixed(),0,null);else if(OD){Bhf=true;var B3=A._NewObject(
A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.
Id);A._GetAutoObject(A.Device.Helper).Ax9(B3,5);B3.OnSetAppearance(3);B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(
A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.Helper).Ax9(B3
,5);B3.OnSetAppearance(1);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}A._GetAutoObject(
A.Device.Helper).W.EP(A._GetAutoObject(A.Device.Helper).W.CN,A._GetAutoObject(A.
Device.Device).Am);if(Bhf)A._GetAutoObject(A.Device.Helper).W.UN(false);if(OD)A.
_GetAutoObject(A.Device.Helper).W.Aom(false);else A._GetAutoObject(A.Device.Helper
).W.Aom(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);if(A._GetAutoObject(A.Device.Helper).W.IsAlarm)A._GetAutoObject(A.Device.Device
).AV(17,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Ne]);else A._GetAutoObject(A.Device.Device).AV(18,true,A._GetAutoObject(A.Device.
Helper).W.VisualId.toFixed(),2000,[this,this.Ne]);},BzA:function(){A._GetAutoObject(
A.Device.Helper).W.AHc(!A._GetAutoObject(A.Device.Helper).W.IsWatch);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);if(A._GetAutoObject(
A.Device.Helper).W.IsWatch)A._GetAutoObject(A.Device.Device).AV(19,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Ne]);else A._GetAutoObject(
A.Device.Device).AV(20,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),2000,[this,this.Ne]);},QH:function(Ek){switch(Ek){case 4:this.Bzy();break;case
128:A._GetAutoObject(C.A7).Cc(7);break;case 16:A._GetAutoObject(C.A7).Cc(36);break;
case 1:A._GetAutoObject(C.A7).Cc(10);break;case 2:A._GetAutoObject(C.A7).Cc(11);
break;case 8:this.BzA();break;case 64:A._GetAutoObject(C.A7).Cc(29);break;case 32:
A._GetAutoObject(C.A7).Cc(48);break;case 256:A._GetAutoObject(C.A7).Cc(21);break;
case 512:A._GetAutoObject(C.A7).Cc(30);break;case 1024:this.BBA();break;case 262144:
this.BDX();break;case 2048:this.Adu();break;case 4096:this.BdU(false);break;case
8192:this.Bzz();break;case 16384:this.BBz();break;case 32768:this.BzZ();break;case
524288:this.Bz0();break;case 65536:this.BAo();break;case 131072:this.BDk();break;
case 0:break;default:throw new Error(AZz);}},Bd4:function(Ek,By5){var EU=A._NewObject(
C.WK,0);EU.Acq(false);EU.Af(true);EU.AQ=By5;EU.Bm$(Ek);switch(Ek){case 1:{EU.T(A.
aaR(A.acf.Aos));EU.DD(A.aaL(A.ach.AMs));}break;case 2:{EU.T(A.aaR(A.acf.Bae));EU.
DD(A.aaL(A.ach.AMt));}break;case 4:{EU.T(A.aaR(A.acf.Alarm));EU.DD(A.aaL(A.ach.AMu
));EU.AGb(true);}break;case 8:{EU.T(A.aaR(A.acf.AsU));EU.DD(A.aaL(A.ach.AMv));EU.
AGb(true);}break;case 16:{EU.T(A.aaR(A.acf.AM3));EU.DD(A.aaL(A.ach.AMw));}break;
case 32:{EU.T(A.aaR(A.acf.AnimalLoss));EU.DD(A.aaL(A.ach.AMx));}break;case 64:{EU.
T(A.aaR(A.acf.Unregister));EU.DD(A.aaL(A.ach.AMy));}break;case 128:{EU.T(A.aaR(A.
acf.Edit));EU.DD(A.aaL(A.ach.AMz));}break;case 256:{EU.T(A.aaR(A.acf.Weighing));
EU.DD(A._GetAutoObject(A.acj.DV).BA8());}break;case 512:{EU.T(A.aaR(A.acf.ASV));
EU.DD(A.aaL(A.ach.AMk));}break;case 1024:{EU.T(A.aaR(A.acf.LinkTransponder));EU.
DD(A.aaL(A.ach.AMl));}break;case 262144:{EU.T(A.aaR(A.acf.UnlinkTransponder));EU.
DD(A.aaL(A.ach.AMr));}break;case 2048:{EU.T(A.aaR(A.acf.TT));EU.DD(A.aaL(A.ach.AMm
));}break;case 4096:{EU.T(A.aaR(A.acf.Calving));EU.DD(A.aaL(A.ach.AMn));}break;case
8192:{EU.T(A.aaR(A.acf.DryOff));EU.DD(A.aaL(A.ach.AMo));EU.AGb(true);}break;case
16384:{EU.T(A.aaR(A.acf.BjP));EU.DD(A.aaL(A.ach.AMp));}break;case 131072:{EU.T(A.
aaR(A.acf.Bp7));EU.DD(A.aaL(A.ach.AMq));}break;default:A.ab5("%s",(AZA+Ek.toFixed(
))+AZB);}return EU;},BAB:function(){this.ApR=this.ApR+1;if(this.ApR>=this.AutoActions.
Ns())this.EQ(0);else this.EQ(2);},BC_:function(){this.ApR=-1;},AAy:function(){return(
this.ApR>-1)&&!this.BBt();},BBt:function(){return this.ApR>=this.AutoActions.Ns(
);},EQ:function(E){if(this.EI===E)return;this.EI=E;switch(E){case 1:this.BAB();break;
case 2:{var TA=this.AutoActions.OY(this.ApR);if(this.A5Y(A._GetAutoObject(A.Device.
Helper).W,TA))this.QH(TA);else A._GetAutoObject(A.Device.Device).AV(64,true,(this.
ActionToString.LJ(TA)+AtK)+this.AnimalTypeToString.LJ(A._GetAutoObject(A.Device.
Helper).W.AnimalType),0,[this,this.Ne]);}break;case 0:this.BC_();break;default:throw new
Error(AyY);}A.abo([this,this.S0,this.EQ],0);},Ne:function(G){var At=(A.Device.PopupContext.
isPrototypeOf(G)?G:null);if(!At)return;if((At.Id===63)&&(At.PopupState===7))this.
BdU(true);if((At.Id===32)&&(At.PopupState===7))A._GetAutoObject(C.A7).Cc(45);if((((
At.PopupState===4)||(At.PopupState===3))||(At.PopupState===8))&&this.AAy())this.
EQ(1);},BdW:function(){return!!A._GetAutoObject(A.Device.Helper).W&&(A._GetAutoObject(
A.Device.Device).Am.L9(0,A._GetAutoObject(A.Device.Helper).W.Id)>=0);},BBA:function(
){if(!A._GetAutoObject(A.Device.Helper).W.TransponderId)A._GetAutoObject(C.A7).Cc(
45);else A._GetAutoObject(A.Device.Device).AV(32,true,A.jV,0,[this,this.Ne]);},Adu:
function(){this.EQ(1);},BC8:function(){var OD=A._GetAutoObject(A.Device.Helper).
W.IsAlarm;if(OD&&(!!A._GetAutoObject(A.Device.Helper).W.WorstAssessment&&(A._GetAutoObject(
A.Device.Helper).W.WorstAssessment!==5))){if(A._GetAutoObject(A.Device.Device).Bt.
Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(A.Device.Device
).Bt.HP().toFixed(),0,null);else{var B3=A._NewObject(A.Device.Rating,0);B3.Gu();
B3.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.Id);A._GetAutoObject(A.Device.
Helper).Ax9(B3,5);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}A._GetAutoObject(
A.Device.Helper).W.EP(A._GetAutoObject(A.Device.Helper).W.CN,A._GetAutoObject(A.
Device.Device).Am);A._GetAutoObject(A.Device.Helper).W.UN(false);if(OD)A._GetAutoObject(
A.Device.Helper).W.Aom(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AV(18,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Ne]);},BC9:function(){A._GetAutoObject(
A.Device.Helper).W.AHc(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AV(20,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Ne]);},BdU:function(BAF){if(
!A._GetAutoObject(A.Device.Helper).W.NaisId&&(BAF===false))A._GetAutoObject(A.Device.
Device).AV(63,true,A.jV,0,[this,this.Ne]);else A._GetAutoObject(C.A7).Cc(54);},Bzz:
function(){A._GetAutoObject(A.Device.Helper).W.AsA(!A._GetAutoObject(A.Device.Helper
).W.IsDry);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);if(A._GetAutoObject(A.Device.Helper).W.IsDry)A._GetAutoObject(A.Device.Device
).AV(54,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Ne]);else A._GetAutoObject(A.Device.Device).AV(55,true,A._GetAutoObject(A.Device.
Helper).W.VisualId.toFixed(),2000,[this,this.Ne]);},BBz:function(){if(!A._GetAutoObject(
A.Device.Helper).W.NaisId)A._GetAutoObject(C.A7).Cc(81);else A._GetAutoObject(A.
Device.Device).AV(69,true,A.jV,0,[this,this.Ne]);},BzZ:function(){if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){if(A._GetAutoObject(A.Device.Helper
).Aks(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)){A._GetAutoObject(A.Device.
Helper).W.Afp(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);A._GetAutoObject(A.Device.Device).AV(65,true,A.jV,2000,[this,this.Ne
]);}else{A._GetAutoObject(A.Device.Helper).W.O7(false);A._GetAutoObject(A.Device.
Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(A.Device.Device
).AV(60,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.
Ne]);}}},BAo:function(){A._GetAutoObject(A.Device.Helper).W.Afp(false);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){if(A._GetAutoObject(A.Device.Helper
).Aks(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)){A._GetAutoObject(A.Device.
Helper).W.Afp(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.
Device).Am);A._GetAutoObject(A.Device.Device).AV(65,true,A.jV,2000,[this,this.Ne
]);}else if(!A._GetAutoObject(A.Device.Helper).W.NaisIdMother)A._GetAutoObject(A.
Device.Device).AV(104,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),2000,[this,this.Ne]);else A._GetAutoObject(A.Device.Device).AV(61,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,[this,this.Ne]);}},A5Y:function(CW,Ek
){var QR=false;switch(Ek){case 32768:QR=CW.IsRegistrationNoticePending&&!!CW.NaisIdMother;
break;case 524288:QR=CW.IsRegistrationNoticePending&&!CW.NaisIdMother;break;case
4096:case 8192:switch(CW.AnimalType){case 1:QR=true;break;default:;}break;case 512:
switch(CW.AnimalType){case 0:QR=true;break;default:;}break;case 0:break;case 4:case
32:case 2048:case 65536:case 128:case 16:case 16384:case 1024:case 262144:case 2:
case 1:case 8:case 64:case 256:case 131072:QR=true;break;default:A.ab5("%s",AZC+
Ek.toFixed());}return QR;},BDk:function(){if(!A._GetAutoObject(A.Device.Helper).
W.NaisId)A._GetAutoObject(C.A7).Cc(80);else A._GetAutoObject(A.Device.Device).AV(
69,true,A.jV,0,[this,this.Ne]);},BDX:function(){if(!A._GetAutoObject(A.Device.Helper
).W.TransponderId)A._GetAutoObject(A.Device.Device).AV(85,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),0,[this,this.Ne]);else{A._GetAutoObject(A.
Device.Helper).W.ND(0);A._GetAutoObject(A.Device.Helper).W.S5(A._GetAutoObject(A.
Device.Helper).A6e(A._GetAutoObject(A.Device.Device).Aoy,A._GetAutoObject(A.Device.
Helper).W));A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);A._GetAutoObject(A.Device.Device).AV(86,true,A._GetAutoObject(A.Device.Helper
).W.VisualId.toFixed(),2000,[this,this.Ne]);}},Bz0:function(){if(A._GetAutoObject(
A.Device.Helper).W.IsRegistrationNoticePending){A._GetAutoObject(A.Device.Helper
).W.O7(false);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device
).Am);A._GetAutoObject(A.Device.Device).AV(98,true,A._GetAutoObject(A.Device.Helper
).W.VisualId.toFixed(),2000,[this,this.Ne]);}},S0:function(){return this.EI;},_Init:
function(aArg){A.Device.ActionToString._Init.call(this.ActionToString={I:this},0
);A.Device.AnimalTypeToString._Init.call(this.AnimalTypeToString={I:this},0);this.
__proto__=C.A51;this.AutoActions=A._GetAutoObject(C.AutoActions);A.h7++;},_Done:
function(){this.__proto__=null;this.ActionToString._Done();this.AnimalTypeToString.
_Done();A.h7--;},_ReInit:function(){this.ActionToString._ReInit();this.AnimalTypeToString.
_ReInit();},_Mark:function(D){var B;if((B=this.AutoActions)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ActionToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AnimalTypeToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B.
_Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::ActionsHelperClass"
};C.AME={Sg:null,Aq0:null,EQ:function(E){if(this.EI===E)return;C.MC.EQ.call(this
,E);switch(E){case 1:this.Du(C.ArF);break;case 5:case 6:this.Du(C.IV);break;case
3:case 4:case 2:case 0:break;default:throw new Error(AyY);}},A4m:function(G){A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(2);},_Init:function(aArg){C.MC._Init.call(this
,aArg);C.CG._Init.call(this.Sg={I:this},0);C.AMF._Init.call(this.Aq0={I:this},0);
this.__proto__=C.AME;this.A_L(true);this.Sg.H(AZD);this.Sg.R(A.aaR(A.acf.TT));this.
Sg.L(A.jb.Text);this.Aq0.H(AZE);this.J(this.Sg,0);this.J(this.Aq0,0);this.N.Cu(A.
aaL(A.ach.AeZ));this.Sg.S(A.aaL(A.fl.Ag));this.Sg.AZ(A.aaL(A.fl.HO));this.Sg.Co(
A.aaL(A.fl.Bi));},_Done:function(){this.__proto__=C.MC;this.Sg._Done();this.Aq0.
_Done();C.MC._Done.call(this);},_ReInit:function(){C.MC._ReInit.call(this);this.
Sg._ReInit();this.Aq0._ReInit();this.Sg.R(A.aaR(A.acf.TT));this.Sg.S(A.aaL(A.fl.
Ag));this.Sg.AZ(A.aaL(A.fl.HO));this.Sg.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var
B;C.MC._Mark.call(this,D);if((B=this.Sg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Aq0)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionChainScanScreen"
};C.ManualActionScanScreen={Ij:null,Kb:null,A4m:function(G){if(this.Ij.MO(2048))
A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(8);else A._GetAutoObject(A.Device.
Device).UpdateOverlayMenu(3);},_Init:function(aArg){C.MC._Init.call(this,aArg);A.
acg.Text._Init.call(this.Kb={I:this},0);this.__proto__=C.ManualActionScanScreen;
this.Kb.H(AZF);this.Kb.LC(true);this.Kb.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+
CK)+A.aaR(A.acf.ACi));this.Kb.L(A.jb.Text);this.J(this.Kb,0);this.N.Cu(A.aaL(A.ach.
AeZ));this.Kb.S(A.aaL(A.fl.Ag));this.Ij=A._GetAutoObject(C.PH);},_Done:function(
){this.__proto__=C.MC;this.Kb._Done();C.MC._Done.call(this);},_ReInit:function(){
C.MC._ReInit.call(this);this.Kb._ReInit();this.Kb.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.
Colon))+CK)+A.aaR(A.acf.ACi));this.Kb.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.MC._Mark.call(this,D);if((B=this.Ij)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Kb)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ManualActionScanScreen"
};C.AMF={Z:null,Init:function(aArg){var B;A.zV([this,this.AB2],A._GetAutoObject(
C.AutoActions),0);A.zV([this,this.Ava],A._GetAutoObject(A.Device.Helper).W,0);A.
pe([this,this.AB2],this);A.pe([this,this.Ava],this);this.H(A.abK(this.M,AZG));this.
Z.H(A.abK(this.Z.M,A.abe([(B=this.M)[2]-B[0],B[3]-B[1]],AZH)));},BdJ:function(G){
var B;var Al3=0;var Az0=0;var Bd0;var X=this.Z.Ai;var CA=null;Bd0=((((B=this.M)[
2]-B[0])-(A._GetAutoObject(C.AutoActions).Ns()*58))/2)|0;while(!!X&&!((X.U&0x200
)===0x200)){CA=(C.WK.isPrototypeOf(X)?X:null);if(((X.U&0x400)===0x400)&&!!CA){CA.
H(A.abK(CA.M,AZI));CA.H(A.abM(CA.M,(Az0*58)+Bd0));CA.H(A.abO(CA.M,Al3*58));if(Az0>=
3){Al3=Al3+1;Az0=0;}else Az0=Az0+1;}X=X.Ai;}this.Bb(null);},A2J:function(Ek){var
EU=A._GetAutoObject(C.DR).Bd4(Ek,null);this.J(EU,0);this.BdJ(this);},ApG:function(
){var B;var X=this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var Ad7=X;X=X.Ai;if(((
Ad7.U&0x400)===0x400))this.HU(Ad7);}},AB2:function(G){this.ApG();var O;var CC=A.
_GetAutoObject(C.AutoActions).Ns();for(O=0;O<CC;O=O+1){var TA=A._GetAutoObject(C.
AutoActions).OY(O);this.A2J(TA);}A.pe([this,this.BdJ],this);A.pe([this,this.Ava]
,this);A.pe([this,this.BD7],this);},Ava:function(G){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WK.isPrototypeOf(
X)?X:null);Aa.AGb(false);}X=X.Ai;}},BD7:function(G){var B;var X=this.Z.Ai;while(
!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var Aa=(C.WK.isPrototypeOf(
X)?X:null);var BzP=A._GetAutoObject(C.AutoActions).Ns();if(!!Aa){var O;Aa.A_H(false
);for(O=0;O<BzP;O=O+1)if(Aa.Action===A._GetAutoObject(C.AutoActions).OY(O)){Aa.A_H(
true);Aa.Bof(AZJ+(O+1).toFixed());}}}X=X.Ai;}},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);this.__proto__=C.AMF;this.
Z.J6(0);this.J(this.Z,0);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.
P;this.Z._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.Z._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D
);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionChainScreenGrid"
};C.DR={_Init:function(){C.A51._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AQj={Lv:null,Us:null,Init:function(aArg){
this.Lv.R(A._GetAutoObject(A.acj.Temperature).Amc());},_Init:function(aArg){C.Df.
_Init.call(this,aArg);A.acg.Text._Init.call(this.Lv={I:this},0);C.CG._Init.call(
this.Us={I:this},0);this.__proto__=C.AQj;this.Lv.H(AZK);this.Lv.A6(0x12);this.Lv.
L(A.jb.Text);this.Us.H(Ao7);this.Us.R((A.aaR(A.acf.AhJ)+AIX)+A.aaR(A.acf.Kv));this.
Us.A6(0x12);this.Us.L(A.jb.Text);this.J(this.Lv,0);this.J(this.Us,0);this.Lv.S(A.
aaL(A.fl.Ag));this.Us.S(A.aaL(A.fl.Ak));this.Us.AZ(A.aaL(A.fl.Bi));this.Init(aArg
);},_Done:function(){this.__proto__=C.Df;this.Lv._Done();this.Us._Done();C.Df._Done.
call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Lv._ReInit();this.Us.
_ReInit();this.Us.R((A.aaR(A.acf.AhJ)+AIX)+A.aaR(A.acf.Kv));this.Lv.S(A.aaL(A.fl.
Ag));this.Us.S(A.aaL(A.fl.Ak));this.Us.AZ(A.aaL(A.fl.Bi));},_Mark:function(D){var
B;C.Df._Mark.call(this,D);if((B=this.Lv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Us)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdTemperatures"
};C.AD2={JG:null,D1:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text.
_Init.call(this.JG={I:this},0);A.acg.Text._Init.call(this.D1={I:this},0);this.__proto__=
C.AD2;this.JG.H(AZL);this.JG.LC(true);this.JG.A6(0x14);this.JG.R(A.aaR(A.acf.Aib
)+AIY);this.JG.L(A.jb.Text);this.D1.H(Ao7);this.D1.LC(true);this.D1.R(A.aaR(A.acf.
AGJ));this.D1.L(A.jb.Text);this.J(this.JG,0);this.J(this.D1,0);this.JG.S(A.aaL(A.
fl.Ak));this.D1.S(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=C.Df;this.JG.
_Done();this.D1._Done();C.Df._Done.call(this);},_ReInit:function(){C.Df._ReInit.
call(this);this.JG._ReInit();this.D1._ReInit();this.JG.R(A.aaR(A.acf.Aib)+AIY);this.
D1.R(A.aaR(A.acf.AGJ));this.JG.S(A.aaL(A.fl.Ak));this.D1.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.Df._Mark.call(this,D);if((B=this.JG)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdRatings"
};C.Uh={Jj:null,_Init:function(aArg){C.Df._Init.call(this,aArg);C.CG._Init.call(
this.Jj={I:this},0);this.__proto__=C.Uh;this.Jj.H(AIZ);this.Jj.R((((A.aaR(A.acf.
R8)+Ade)+AI0)+A.aaR(A.acf.Bbl))+Ps);this.Jj.A6(0x12);this.Jj.L(A.jb.Text);this.J(
this.Jj,0);this.Jj.S(A.aaL(A.fl.Ag));this.Jj.AZ(A.aaL(A.fl.Ak));this.Jj.Co(A.aaL(
A.fl.Bi));},_Done:function(){this.__proto__=C.Df;this.Jj._Done();C.Df._Done.call(
this);},_ReInit:function(){C.Df._ReInit.call(this);this.Jj._ReInit();this.Jj.R((((
A.aaR(A.acf.R8)+Ade)+AI0)+A.aaR(A.acf.Bbl))+Ps);this.Jj.S(A.aaL(A.fl.Ag));this.Jj.
AZ(A.aaL(A.fl.Ak));this.Jj.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Df._Mark.
call(this,D);if((B=this.Jj)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdAnimalInfos"
};C.AQl={Lw:null,KD:null,CT:function(){this.Baw();},Init:function(aArg){this.Baw(
);},Baw:function(){this.Lw.R(A._GetAutoObject(A.acj.DV).Agr());this.KD.R(A._GetAutoObject(
A.acj.DV).AaV());},_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text._Init.
call(this.Lw={I:this},0);C.CG._Init.call(this.KD={I:this},0);this.__proto__=C.AQl;
this.Lw.H(AZM);this.Lw.A6(0x12);this.Lw.L(A.jb.Text);this.KD.H(Ao7);this.KD.L(A.
jb.Text);this.J(this.Lw,0);this.J(this.KD,0);this.Lw.S(A.aaL(A.fl.Ag));this.KD.S(
A.aaL(A.fl.Ag));this.KD.AZ(A.aaL(A.fl.Ak));this.KD.Co(A.aaL(A.fl.Bi));this.Init(
aArg);},_Done:function(){this.__proto__=C.Df;this.Lw._Done();this.KD._Done();C.Df.
_Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Lw._ReInit();
this.KD._ReInit();this.Lw.S(A.aaL(A.fl.Ag));this.KD.S(A.aaL(A.fl.Ag));this.KD.AZ(
A.aaL(A.fl.Ak));this.KD.Co(A.aaL(A.fl.Bi));this.CT();},_Mark:function(D){var B;C.
Df._Mark.call(this,D);if((B=this.Lw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KD
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdWeights"};C.
ANT={MF:null,Ht:null,Ii:null,AP:null,A$:null,F_:0,Aa1:0,Ik:0,Ai$:false,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.
Background.M,((aSize[0]*65)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|
0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Ht.H([this.V.M[2],0
,((aSize[0]*65)/100)|0,aSize[1]]);this.A$.H([this.Ht.M[2]-1,0,this.Ht.M[2]+1,aSize[
1]]);this.MF.H([this.Background.M[2],0,aSize[0],aSize[1]]);this.Ii.H(this.MF.M);
},Aj:function(Ae){C.Ba.Aj.call(this,Ae);if(this.Ai$){this.Ii.R(RH);this.Ii.L(A.jb.
Text);this.MF.L(this.Background.AR);}else{this.Ii.R(A._GetAutoObject(A.Device.Converter
).Tq(this.F_,2,true));this.Ii.L(A._GetAutoObject(A.acj.DV).AAn(this.F_,this.Ik));
this.MF.L(A._GetAutoObject(A.acj.DV).AAl(this.F_,this.Ik));}if(this.Aa1>0)this.Ht.
R(A._GetAutoObject(A.Device.Converter).Alw(this.Aa1));else this.Ht.R(RH);this.Ht.
L(this.V.AR);},Ci:function(Ad){if(!this.AY)return;this.Hv=Ad;if(!!this.AY){var Mz=
this.AY.CH(Ad,1);var Au7=this.AY.Hy(Ad,24);var AKQ=this.AY.CH(Ad,23);var Au8=this.
AY.Hy(Ad,19);this.Aa1=this.AY.CH(Ad,18);if((Au7>0)&&(Au7!==Au8)){var LU=A._GetAutoObject(
A.Device.Helper).Mr(Au7,Au8);if(!!LU){this.Ai$=false;this.F_=A._GetAutoObject(A.
acj.DV).Al2(LU,AKQ,this.Aa1);}else{this.Ai$=true;this.F_=0;}}else{this.Ai$=true;
this.F_=0;}this.T(Mz.toFixed());this.Ik=this.AY.Ano(Ad,14);this.An();}},_Init:function(
aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.MF={I:this},0);A.acg.Text.
_Init.call(this.Ht={I:this},0);A.acg.Text._Init.call(this.Ii={I:this},0);A.acg.AL.
_Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=
C.ANT;this.V.H(Mh);this.MF.H(AtM);this.Ht.H(AIU);this.Ht.A6(0x12);this.Ht.R(Pq);
this.Ht.L(A.jb.Text);this.Ii.H(AIV);this.Ii.R(Pq);this.Ii.L(A.jb.Text);this.AP.H(
Ao5);this.AP.L(A.jb.Bd);this.A$.H(Ao6);this.A$.L(A.jb.Bd);this.J(this.MF,0);this.
J(this.Ht,0);this.J(this.Ii,0);this.J(this.AP,0);this.J(this.A$,0);this.Ht.S(A.aaL(
A.fl.Ag));this.Ii.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.MF._Done();this.Ht._Done();this.Ii._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.MF._ReInit(
);this.Ht._ReInit();this.Ii._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ht.
S(A.aaL(A.fl.Ag));this.Ii.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.MF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ht)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ii)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::CalfListWeightItem"};C.Nm={ME:null,AP:null,A$:null,GC:null,XL:0,Init:
function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.ME.H([0,0,((aSize[
0]*30)/100)|0,aSize[1]]);this.V.H(this.ME.M);this.Background.H([].concat(this.ME.
M[2],this.Background.M.slice(1,4)));this.Background.H(A.abN(this.Background.M,aSize[
0]));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.GC.H([this.V.M[2],
0,this.V.M[2]+(((aSize[0]*30)/100)|0),aSize[1]]);this.A$.H([this.GC.M[2]-1,0,this.
GC.M[2]+1,aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.GC.L(this.V.AR
);if(!!this.XL&&(this.XL!==5)){this.ME.L(A._GetAutoObject(A.acj.Assessment).QJ(this.
XL));this.V.L(A._GetAutoObject(A.acj.Assessment).XU(this.XL));}else this.ME.L(this.
Background.AR);},Ci:function(Ad){if(!this.AY)return;this.Hv=Ad;if(!!this.AY){var
Mz=this.AY.CH(Ad,1);var L6=this.AY.Jf(Ad,13);var Al9=this.AY.Jf(Ad,17);var Amg=this.
AY.H_(Ad,11);var AzH=this.AY.Hy(Ad,4);var Agf=A._GetAutoObject(A.Device.Helper).
Mr(AzH,A._GetAutoObject(A.Device.Helper).Dq());this.XL=A._GetAutoObject(A.Device.
Helper).AM0(L6,Amg,Al9);this.T(Mz.toFixed());if(Agf<100)this.GC.R((Agf.toFixed()+
CK)+A.aaR(A.acf.AMD));else this.GC.R(A._GetAutoObject(A.acj.K0).ADv(AzH,A._GetAutoObject(
A.Device.Helper).Dq(),AI1));this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.ME={I:this},0);A.acg.AL._Init.call(this.AP={I:this
},0);A.acg.AL._Init.call(this.A$={I:this},0);A.acg.Text._Init.call(this.GC={I:this
},0);this.__proto__=C.Nm;this.ME.H(AtM);this.Background.H(AZN);this.V.H(Mh);this.
AP.H(Ao5);this.AP.L(A.jb.Bd);this.A$.H(Ao6);this.A$.L(A.jb.Bd);this.GC.H(AyZ);this.
J(this.ME,-3);this.J(this.AP,0);this.J(this.A$,0);this.J(this.GC,0);this.GC.S(A.
aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.ME._Done(
);this.AP._Done();this.A$._Done();this.GC._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.ME._ReInit();this.AP._ReInit();this.A$._ReInit(
);this.GC._ReInit();this.GC.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.ME)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GC
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListAnimalInfosItem"
};C.ANR={AjY:null,Ot:null,AP:null,A$:null,JB:null,AK8:0,A3M:0,Init:function(aArg
){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.
M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-
1,0,this.V.M[2]+1,aSize[1]]);this.Ot.H([this.V.M[2],0,((aSize[0]*65)/100)|0,aSize[
1]]);this.AjY.H(this.Ot.M);this.A$.H([this.Ot.M[2]-1,0,this.Ot.M[2]+1,aSize[1]]);
this.JB.H([this.Ot.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this
,Ae);this.JB.Dh(this.V.AR);if(this.AK8>0){this.AjY.L(A._GetAutoObject(A.acj.Assessment
).QJ(this.A3M));this.Ot.L(A._GetAutoObject(A.acj.Assessment).XU(this.A3M));}else{
this.AjY.L(this.Background.AR);this.Ot.L(this.V.AR);}},Ci:function(Ad){if(!this.
AY)return;this.Hv=Ad;if(!!this.AY){var G2=this.AY.CH(Ad,0);var Mz=this.AY.CH(Ad,
1);this.AK8=this.AY.CH(Ad,5);this.A3M=this.AY.Jf(Ad,17);this.T(Mz.toFixed());if(
this.AK8>0)this.Ot.R(A._GetAutoObject(A.Device.Converter).Alp(this.AK8));else this.
Ot.R(RH);var XJ=A._GetAutoObject(A.Device.Helper).Aaa(6);A._GetAutoObject(A.Device.
Device).Ta(Ad);var A1T=A._GetAutoObject(A.Device.Helper).Bkh(A._GetAutoObject(A.
Device.Device).Bt,9,G2,XJ,0);this.JB.A_0(A1T.Get(3));this.JB.A_2(A1T.Get(2));this.
JB.A_1(A1T.Get(1));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AjY={I:this},0);A.acg.Text._Init.call(this.Ot={I:this},
0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},
0);C.JB._Init.call(this.JB={I:this},0);this.__proto__=C.ANR;this.Ot.A6(0x12);this.
Ot.R(Pq);this.Ot.L(A.jb.Text);this.AP.H(Ao5);this.AP.L(A.jb.Bd);this.A$.H(Ao6);this.
A$.L(A.jb.Bd);this.JB.H(AZO);this.J(this.AjY,0);this.J(this.Ot,0);this.J(this.AP
,0);this.J(this.A$,0);this.J(this.JB,0);this.Ot.S(A.aaL(A.fl.Ag));this.Init(aArg
);},_Done:function(){this.__proto__=C.Ba;this.AjY._Done();this.Ot._Done();this.AP.
_Done();this.A$._Done();this.JB._Done();C.Ba._Done.call(this);},_ReInit:function(
){C.Ba._ReInit.call(this);this.AjY._ReInit();this.Ot._ReInit();this.AP._ReInit();
this.A$._ReInit();this.JB._ReInit();this.Ot.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.Ba._Mark.call(this,D);if((B=this.AjY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ot)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JB)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListTemperatureItem"};C.JB={AfN:null,
ColoredCounterAttrSet:null,ACX:0,ACY:0,ACW:0,K6:0,Aj:function(Ae){var B;A.Core.P.
Aj.call(this,Ae);var AK1;var AMj;var ALv;var Amq=0;if(this.ACW>0){AK1=this.ACW.toFixed(
);Amq+=AK1.length;}else{AK1=AZP;Amq++;}if(this.ACY>0){AMj=this.ACY.toFixed();Amq+=
AMj.length;}else{AMj=Ay0;Amq++;}if(this.ACX>0){ALv=this.ACX.toFixed();Amq+=ALv.length;
}else{ALv=AIP;Amq++;}if(Amq<=4)this.ColoredCounterAttrSet.AhP(A.aaL(A.fl.Ag));else
if(Amq<=5)this.ColoredCounterAttrSet.AhP(A.aaL(A.fl.Ak));else this.ColoredCounterAttrSet.
AhP(A.aaL(A.fl.Bi));this.AfN.R(((((AZQ+AK1)+AZR)+AMj)+AZS)+ALv);},A_1:function(E
){if(this.ACX===E)return;this.ACX=E;this.An();},A_2:function(E){if(this.ACY===E)
return;this.ACY=E;this.An();},A_0:function(E){if(this.ACW===E)return;this.ACW=E;
this.An();},Dh:function(E){if(this.K6===E)return;this.K6=E;this.ColoredCounterAttrSet.
AhM(E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Avs._Init.call(
this.AfN={I:this},0);A.Graphics.AttrSet._Init.call(this.ColoredCounterAttrSet={I:
this},0);this.__proto__=C.JB;this.H(AI2);this.AfN.A1(0x3F);this.AfN.H(AI2);this.
AfN.R(Pq);this.ColoredCounterAttrSet.Bnm(A.jb.E5);this.ColoredCounterAttrSet.A_Q(
A.jb.If);this.ColoredCounterAttrSet.A_P(A.jb.Gn);this.ColoredCounterAttrSet.AhM(
A.jb.Text);this.K6=A.jb.Text;this.J(this.AfN,0);this.AfN.A_K(this.ColoredCounterAttrSet
);this.ColoredCounterAttrSet.AhP(A.aaL(A.fl.Ag));this.ColoredCounterAttrSet.A_M(
null);},_Done:function(){this.__proto__=A.Core.P;this.AfN._Done();this.ColoredCounterAttrSet.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.AfN._ReInit();this.ColoredCounterAttrSet._ReInit();this.ColoredCounterAttrSet.
AhP(A.aaL(A.fl.Ag));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AfN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ColoredCounterAttrSet)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::ColoredCounter"};C.ANQ={Auf:null
,AcD:null,AcE:null,AcF:null,JB:null,AP:null,A$:null,Ec:null,LF:null,Ac0:null,K7:
null,K8:null,AKb:0,AKa:0,AJ$:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(
this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[
1]]);this.AcD.H([this.V.M[2],0,((aSize[0]*42)/100)|0,aSize[1]]);this.Ac0.H(this.
AcD.M);this.A$.H([this.AcD.M[2]-1,0,this.AcD.M[2]+1,aSize[1]]);this.AcE.H([this.
AcD.M[2],0,((aSize[0]*54)/100)|0,aSize[1]]);this.K7.H(this.AcE.M);this.Ec.H([this.
AcE.M[2]-1,0,this.AcE.M[2]+1,aSize[1]]);this.AcF.H([this.AcE.M[2],0,((aSize[0]*65
)/100)|0,aSize[1]]);this.K8.H(this.AcF.M);this.LF.H([this.AcF.M[2]-1,0,this.AcF.
M[2]+1,aSize[1]]);this.JB.H([this.AcF.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae
){C.Ba.Aj.call(this,Ae);this.JB.Dh(this.V.AR);this.AcD.L(A._GetAutoObject(A.acj.
Assessment).QJ(this.AJ$));this.AcE.L(A._GetAutoObject(A.acj.Assessment).QJ(this.
AKa));this.AcF.L(A._GetAutoObject(A.acj.Assessment).QJ(this.AKb));this.Ac0.L(A._GetAutoObject(
A.acj.Assessment).XU(this.AJ$));this.K7.L(A._GetAutoObject(A.acj.Assessment).XU(
this.AKa));this.K8.L(A._GetAutoObject(A.acj.Assessment).XU(this.AKb));this.Ac0.Y(
!this.AJ$);this.K7.Y(!this.AKa);this.K8.Y(!this.AKb);this.JB.A_0(this.Auf.Get(3)
);this.JB.A_2(this.Auf.Get(2));this.JB.A_1(this.Auf.Get(1));},Ci:function(Ad){if(
!this.AY)return;this.Hv=Ad;if(!!this.AY){var G2=this.AY.CH(Ad,0);var Mz=this.AY.
CH(Ad,1);this.T(Mz.toFixed());A._GetAutoObject(A.Device.Device).Ta(Ad);this.AJ$=
A._GetAutoObject(A.Device.Helper).A3m(A._GetAutoObject(A.Device.Device).Bt,G2,0);
this.AKa=A._GetAutoObject(A.Device.Helper).A3m(A._GetAutoObject(A.Device.Device).
Bt,G2,-1);this.AKb=A._GetAutoObject(A.Device.Helper).A3m(A._GetAutoObject(A.Device.
Device).Bt,G2,-2);this.Auf=A._GetAutoObject(A.Device.Helper).A7P(A._GetAutoObject(
A.Device.Device).Bt,G2,0,0);this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.AcD={I:this},0);A.acg.AL._Init.call(this.AcE={I:
this},0);A.acg.AL._Init.call(this.AcF={I:this},0);C.JB._Init.call(this.JB={I:this
},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this
},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.AL._Init.call(this.LF={I:this
},0);A.acg.Text._Init.call(this.Ac0={I:this},0);A.acg.Text._Init.call(this.K7={I:
this},0);A.acg.Text._Init.call(this.K8={I:this},0);this.__proto__=C.ANQ;this.AP.
L(A.jb.Bd);this.A$.L(A.jb.Bd);this.Ec.L(A.jb.Bd);this.LF.L(A.jb.Bd);this.Ac0.R(Ao8
);this.K7.R(Ao8);this.K8.R(Ao8);this.J(this.AcD,0);this.J(this.AcE,0);this.J(this.
AcF,0);this.J(this.JB,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.
J(this.LF,0);this.J(this.Ac0,0);this.J(this.K7,0);this.J(this.K8,0);this.Ac0.S(A.
aaL(A.fl.Ag));this.K7.S(A.aaL(A.fl.Ag));this.K8.S(A.aaL(A.fl.Ag));this.Auf=A._NewObject(
A.Device.Int32ArrayWrapper,0);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ba;this.AcD._Done();this.AcE._Done();this.AcF._Done();this.JB._Done();this.AP.
_Done();this.A$._Done();this.Ec._Done();this.LF._Done();this.Ac0._Done();this.K7.
_Done();this.K8._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.
call(this);this.AcD._ReInit();this.AcE._ReInit();this.AcF._ReInit();this.JB._ReInit(
);this.AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.LF._ReInit();this.Ac0.
_ReInit();this.K7._ReInit();this.K8._ReInit();this.Ac0.S(A.aaL(A.fl.Ag));this.K7.
S(A.aaL(A.fl.Ag));this.K8.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.
call(this,D);if((B=this.Auf)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AcD).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.AcE)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AcF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JB)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LF)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ac0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K7
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K8)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::CalfListRatingItem"};C.Anr={Ic:null,XX:false,Bl:function(aSize){var
B;this.Ic.H([(aSize[0]-((B=this.Ic.M)[2]-B[0]))-10,0,aSize[0]-10,40]);this.V.H([
10,0,this.Ic.M[0]-10,40]);C.T5.Bl.call(this,aSize);},Aj:function(Ae){C.T5.Aj.call(
this,Ae);if(this.XX)this.Ic.Cx(1);else this.Ic.Cx(0);},Km:function(G){if(this.XX
)C.T5.Km.call(this,G);},Kh:function(G){if(this.XX)C.T5.Kh.call(this,G);},TO:function(
AI){C.T5.TO.call(this,AI);if(!!AI){this.H(A.abI(this.M,80));this.XX=true;this.ZS(
true);}else{this.H(A.abI(this.M,40));this.XX=false;this.ZS(false);}},_Init:function(
aArg){C.T5._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ic={I:this},0);this.__proto__=
C.Anr;this.V.A6(0x11);this.Ic.H(AIn);this.Ic.Cx(0);this.J(this.Ic,0);this.V.Co(A.
aaL(A.fl.Bi));this.Ic.Ax(A.aaL(A.ach.Aru));},_Done:function(){this.__proto__=C.T5;
this.Ic._Done();C.T5._Done.call(this);},_ReInit:function(){C.T5._ReInit.call(this
);this.Ic._ReInit();this.V.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.T5._Mark.
call(this,D);if((B=this.Ic)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::GroupFilterItem"
};C.AGI={_Init:function(aArg){C.Ax0._Init.call(this,aArg);this.__proto__=C.AGI;}
,_className:"Application::OptionsOverlaySeparator"};C.Ak5={DN:A.jV,Bw:true,_Init:
function(aArg){C.Ax0._Init.call(this,aArg);this.__proto__=C.Ak5;},_className:"Application::OptionsOverlayNode"
};C.ZU={AQ:null,_Init:function(aArg){C.Ak5._Init.call(this,aArg);this.__proto__=
C.ZU;},_Mark:function(D){var B;C.Ak5._Mark.call(this,D);if((B=this.AQ)&&((B=B[0]
)._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayActivabaleNode"
};C.AOl={Aj:function(Ae){C.Pe.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(
this.Ho){FX=A.jb.Text;G1=A.jb.Bm;}this.Background.L(FX);this.V.L(G1);},_Init:function(
aArg){C.Pe._Init.call(this,aArg);this.__proto__=C.AOl;},_className:"Application::DarkThemeTextItem"
};C.Pe={Background:null,BY:null,V:null,Arb:0,Ho:false,Init:function(aArg){},Bl:function(
aSize){C.Hl.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize)
);this.BY.H(A.abK(this.BY.M,aSize));this.V.H(A.abK(this.V.M,aSize));},Aj:function(
Ae){C.Hl.Aj.call(this,Ae);this.BY.L(this.Arb);},T:function(E){if(this.DN===E)return;
this.DN=E;this.V.R(E);},Bh:function(E){if(this.Ho===E)return;this.Ho=E;this.An();
},An1:function(E){if(this.Arb===E)return;this.Arb=E;this.An();},_Init:function(aArg
){C.Hl._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);A.acg.
BY._Init.call(this.BY={I:this},0);C.CG._Init.call(this.V={I:this},0);this.__proto__=
C.Pe;this.H(BC);this.Background.H(AI3);this.BY.H(BC);this.BY.NF(2);this.BY.L(A.jb.
Rz);this.V.H(AZT);this.Arb=A.jb.Rz;this.J(this.Background,0);this.J(this.BY,0);this.
J(this.V,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.
fl.Bi));this.Init(aArg);},_Done:function(){this.__proto__=C.Hl;this.Background._Done(
);this.BY._Done();this.V._Done();C.Hl._Done.call(this);},_ReInit:function(){C.Hl.
_ReInit.call(this);this.Background._ReInit();this.BY._ReInit();this.V._ReInit();
this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.aaL(A.fl.Bi));},_Mark:
function(D){var B;C.Hl._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::TextItem"};C.AQo={Ev:null,I0:null
,_Init:function(aArg){C.EF._Init.call(this,aArg);A.acg.Text._Init.call(this.Ev={
I:this},0);A.acg.Text._Init.call(this.I0={I:this},0);this.__proto__=C.AQo;this.H(
Ov);this.Background.H(Ov);this.Ev.H(AI4);this.Ev.R(A.aaR(A.acf.GS));this.Ev.A6(0x11
);this.Ev.L(A.jb.Text);this.I0.A1(0x3F);this.I0.H(AI5);this.I0.Hq(5);this.I0.A6(
0x14);this.I0.R(A.aaR(A.acf.AHp));this.I0.L(A.jb.Text);this.J(this.Ev,0);this.J(
this.I0,0);this.Ev.S(A.aaL(A.fl.Ag));this.I0.S(A.aaL(A.fl.Ag));},_Done:function(
){this.__proto__=C.EF;this.Ev._Done();this.I0._Done();C.EF._Done.call(this);},_ReInit:
function(){C.EF._ReInit.call(this);this.Ev._ReInit();this.I0._ReInit();this.Ev.R(
A.aaR(A.acf.GS));this.I0.R(A.aaR(A.acf.AHp));this.Ev.S(A.aaL(A.fl.Ag));this.I0.S(
A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.EF._Mark.call(this,D);if((B=this.Ev).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.I0)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineStatusSmall"};C.DT={SK:null,SL:null,Ae0:null,Ahs:null,Q3:null
,K6:0,LastTemperature:0,Arh:0,AnimalType:0,IsAlarm:false,IsFever:false,IsWatch:false
,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);switch(this.AnimalType){case 1:{this.
SK.Ax(A.aaL(A.ach.Awe));this.SL.Ax(A.aaL(A.ach.Awe));}break;case 2:{this.SK.Ax(A.
aaL(A.ach.Awh));this.SL.Ax(A.aaL(A.ach.Awh));}break;default:{this.SK.Ax(A.aaL(A.
ach.AeV));this.SL.Ax(A.aaL(A.ach.AeV));}}this.SK.L(A._GetAutoObject(A.acj.Assessment
).QJ(this.Arh));var Aqr;if(this.IsWatch)Aqr=A.aaL(A.ach.ARs);else if(this.IsFever
){Aqr=A.aaL(A.ach.ARr);switch(A._GetAutoObject(A.Device.Converter).AjL(this.LastTemperature
,this.AnimalType)){case 3:this.Q3.L(A.jb.Gn);break;case 2:this.Q3.L(A.jb.If);break;
case 1:this.Q3.L(A.jb.E5);break;case 0:this.Q3.L(A.jb.AfR);break;default:;}}else
if(this.IsAlarm){Aqr=A.aaL(A.ach.ARq);if(!this.Arh||(this.Arh===5))this.Q3.L(A.jb.
Gn);else this.Q3.L(0xFF000000);}else Aqr=null;this.Ae0.Ax(Aqr);this.Ahs.Ax(Aqr);
this.Q3.Ax(Aqr);if(A._GetAutoObject(A.acj.Assessment).QJ(this.Arh)===A.jb.E5)this.
SL.L(this.K6);},EG:function(E){if(this.AnimalType===E)return;this.AnimalType=E;this.
An();},AFG:function(E){if(this.Arh===E)return;this.Arh=E;this.An();},Dh:function(
E){if(this.K6===E)return;this.K6=E;this.An();},Afq:function(E){if(this.IsWatch===
E)return;this.IsWatch=E;this.An();},UN:function(E){if(this.IsFever===E)return;this.
IsFever=E;this.An();},Afn:function(E){if(this.IsAlarm===E)return;this.IsAlarm=E;
this.An();},Afs:function(E){if(this.LastTemperature===E)return;this.LastTemperature=
E;this.An();},E9:function(){this.EG(0);this.AFG(0);this.Afn(false);this.UN(false
);this.Afq(false);this.Afs(0);this.Dh(A.jb.Text);},_Init:function(aArg){A.Core.P.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.SK={I:this},0);A.acg.Ap._Init.call(
this.SL={I:this},0);A.acg.Ap._Init.call(this.Ae0={I:this},0);A.acg.Ap._Init.call(
this.Ahs={I:this},0);A.acg.Ap._Init.call(this.Q3={I:this},0);this.__proto__=C.DT;
this.H(AlK);this.SK.A1(0x3F);this.SK.H(AlK);this.SK.L(A.jb.CM);this.SK.A6(0x12);
this.SK.Cx(0);this.SL.A1(0x3F);this.SL.H(AlK);this.SL.L(0xFF000000);this.SL.A6(0x12
);this.SL.Cx(1);this.Ae0.A1(0x3F);this.Ae0.H(AlK);this.Ae0.L(0xFF000000);this.Ae0.
Cx(0);this.Ahs.A1(0x3F);this.Ahs.H(AlK);this.Ahs.Cx(1);this.Q3.A1(0x3F);this.Q3.
H(AlK);this.Q3.L(A.jb.CX);this.Q3.Cx(2);this.K6=A.jb.Text;this.J(this.SK,0);this.
J(this.SL,0);this.J(this.Ae0,0);this.J(this.Ahs,0);this.J(this.Q3,0);this.SK.Ax(
A.aaL(A.ach.AeV));this.SL.Ax(A.aaL(A.ach.AeV));},_Done:function(){this.__proto__=
A.Core.P;this.SK._Done();this.SL._Done();this.Ae0._Done();this.Ahs._Done();this.
Q3._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(
this);this.SK._ReInit();this.SL._ReInit();this.Ae0._ReInit();this.Ahs._ReInit();
this.Q3._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.
SK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SL)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ae0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahs)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Q3)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalHeadIcon"
};C.ANN={Ci:function(Ad){C.Aj0.Ci.call(this,Ad);if(!!this.AY){var BBx=this.AY.H_(
Ad,12);var BzH=this.AY.SF(Ad,15);this.AbG.R(A._GetAutoObject(A.Device.Helper).Mr(
BzH,A._GetAutoObject(A.Device.Helper).Dq()).toFixed());this.SM.Y(BBx);this.An();
}},_Init:function(aArg){C.Aj0._Init.call(this,aArg);this.__proto__=C.ANN;},_className:
"Application::CalfListAlarmItem"};C.ADY={D1:null,MN:null,_Init:function(aArg){C.
Ui._Init.call(this,aArg);A.acg.Text._Init.call(this.D1={I:this},0);A.acg.Ap._Init.
call(this.MN={I:this},0);this.__proto__=C.ADY;this.D1.H(Ao7);this.D1.LC(true);this.
D1.R(A.aaR(A.acf.A67));this.D1.L(A.jb.Text);this.MN.H(AZU);this.MN.Jk(false);this.
MN.L(A.jb.Text);this.MN.A6(0x12);this.J(this.D1,-2);this.J(this.MN,0);this.D1.S(
A.aaL(A.fl.Ak));this.MN.Ax(A.aaL(A.ach.AEl));},_Done:function(){this.__proto__=C.
Ui;this.D1._Done();this.MN._Done();C.Ui._Done.call(this);},_ReInit:function(){C.
Ui._ReInit.call(this);this.D1._ReInit();this.MN._ReInit();this.D1.R(A.aaR(A.acf.
A67));this.D1.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Ui._Mark.call(this,D
);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.MN)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeadlineIdAlarm"};C.Ku={Background:null,BY:
null,ADn:0,ACB:0,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Background.L(this.
ADn);this.BY.L(this.ACB);},Axj:function(E){if(this.ADn===E)return;this.ADn=E;this.
An();},AFz:function(E){if(this.ACB===E)return;this.ACB=E;this.An();},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.Ap._Init.call(this.Background={I:this
},0);A.acg.Ap._Init.call(this.BY={I:this},0);this.__proto__=C.Ku;this.H(Ao9);this.
Background.A1(0x3C);this.Background.H(Ao9);this.Background.Cx(1);this.BY.A1(0x3C
);this.BY.H(Ao9);this.ADn=A.jb.E5;this.ACB=A.jb.Text;this.J(this.Background,0);this.
J(this.BY,0);this.Background.Ax(A.aaL(A.ach.Ku));this.BY.Ax(A.aaL(A.ach.Ku));},_Done:
function(){this.__proto__=A.Core.P;this.Background._Done();this.BY._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background.
_ReInit();this.BY._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::ColoredCircle"};C.Am_={Q:null,PO:
null,A8t:false,Bl:function(aSize){C.KZ.Bl.call(this,aSize);this.V.H([].concat(this.
PO.M[2]-this.V.Text.Jn,this.V.M.slice(1,4)));},Aj:function(Ae){C.KZ.Aj.call(this
,Ae);this.PO.L(this.V.AR);},Axo:function(E){if(this.A8t===E)return;this.A8t=E;if(
E)this.PO.R(AZV);else this.PO.R(AI6);},Hi:function(G){var F;if(!!this.Q)this.Axo((
F=this.Q,F[1].call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.Hi],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Hi],E,0);if(!!E)
A.pe([this,this.Hi],this);},_Init:function(aArg){C.KZ._Init.call(this,aArg);A.acg.
Text._Init.call(this.PO={I:this},0);this.__proto__=C.Am_;this.PO.A1(0x34);this.PO.
H(Tt);this.PO.R(AI6);this.J(this.PO,0);this.PO.S(A.aaL(A.fl.APg));},_Done:function(
){this.__proto__=C.KZ;this.PO._Done();C.KZ._Done.call(this);},_ReInit:function(){
C.KZ._ReInit.call(this);this.PO._ReInit();},_Mark:function(D){var B;C.KZ._Mark.call(
this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.PO)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::DarkThemeCheckedMenuItem"};C.
APG={DY:function(G){C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aej(4));},_Init:function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.APG;
},_className:"Application::HeaderAlarmListFilter"};C.AutoRegistrationMode={AutoRegistrationModeToString:
null,Dx:function(){return 3;},C9:function(aIndex){if((aIndex<0)||(aIndex>=3))return-
1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=3))return A.jV;return this.
AutoRegistrationModeToString.BU(aIndex);},D0:function(A8){return A8;},H$:function(
){return 2;},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.AutoRegistrationModeToString.
_Init.call(this.AutoRegistrationModeToString={I:this},0);this.__proto__=C.AutoRegistrationMode;
},_Done:function(){this.__proto__=C.AC;this.AutoRegistrationModeToString._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.AutoRegistrationModeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.AutoRegistrationModeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AutoRegistrationMode"
};C.AQp={Gr:null,Lv:null,Zb:null,Init:function(aArg){this.Lv.R(A._GetAutoObject(
A.acj.Temperature).Amc());},_Init:function(aArg){C.EF._Init.call(this,aArg);A.acg.
Text._Init.call(this.Gr={I:this},0);A.acg.Text._Init.call(this.Lv={I:this},0);A.
acg.Text._Init.call(this.Zb={I:this},0);this.__proto__=C.AQp;this.Background.L(A.
jb.Text);this.Gr.H(AI7);this.Gr.A6(0x11);this.Gr.R(A.aaR(A.acf.Date));this.Gr.L(
A.jb.Bm);this.Lv.H(AZW);this.Lv.A6(0x12);this.Lv.L(A.jb.Bm);this.Zb.H(AZX);this.
Zb.A6(0x12);this.Zb.R(A.aaR(A.acf.Bp));this.Zb.L(A.jb.Bm);this.J(this.Gr,0);this.
J(this.Lv,0);this.J(this.Zb,0);this.Gr.S(A.aaL(A.fl.Ag));this.Lv.S(A.aaL(A.fl.Ag
));this.Zb.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.
EF;this.Gr._Done();this.Lv._Done();this.Zb._Done();C.EF._Done.call(this);},_ReInit:
function(){C.EF._ReInit.call(this);this.Gr._ReInit();this.Lv._ReInit();this.Zb._ReInit(
);this.Gr.R(A.aaR(A.acf.Date));this.Zb.R(A.aaR(A.acf.Bp));this.Gr.S(A.aaL(A.fl.Ag
));this.Lv.S(A.aaL(A.fl.Ag));this.Zb.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;
C.EF._Mark.call(this,D);if((B=this.Gr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Lv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zb)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeadlineTemperatures"};C.TY={Lp:null,Akc:false,Init:function(
aArg){var B;A.zX([this,this.BcJ],[B=A._GetAutoObject(A.Device.Device),B.AE_,B.AJs
],0);this.AHi(this);A.pe([this,this.Apd],this);},DG:function(G){var D8=(A.Core.BI.
isPrototypeOf(G)?G:null);switch(D8.CS){case 6:this.OG(this);break;case 7:this.Nf(
this);break;default:D8.MJ=true;}},CD:function(G){var B;if(!!this.Lp)this.Lp.CD(this
);C.AB.CD.call(this,G);},E7:function(G){var B;if(!!this.Lp)this.Lp.E7(this);C.AB.
E7.call(this,G);},AnR:function(G){A._GetAutoObject(C.A7).FD();},AHi:function(G){
var B;if(!!this.Lp){this.Lp.E7(this);this.HU(this.Lp);}if(this.Akc)switch(A._GetAutoObject(
A.Device.Device).Ea){case 0:this.Lp=A._NewObject(C.AM7,0);break;case 1:this.Lp=A.
_NewObject(C.AM8,0);break;case 3:this.Lp=A._NewObject(C.AM6,0);break;case 2:this.
Lp=A._NewObject(C.AM9,0);break;default:throw new Error(AI8);}else switch(A._GetAutoObject(
A.Device.Device).Ea){case 0:this.Lp=A._NewObject(C.AM_,0);break;case 1:this.Lp=A.
_NewObject(C.ANh,0);break;case 3:this.Lp=A._NewObject(C.ANb,0);break;case 2:this.
Lp=A._NewObject(C.ANm,0);break;default:throw new Error(AI8);}this.HV(this);this.
J(this.Lp,0);this.Lp.H(Fi);this.Lp.ZP([this,this.A1F]);this.Lp.CD(this);this.Bb(
this.Lp);},BcJ:function(s){this.AHi(s);},Bpd:function(G){A._GetAutoObject(A.Device.
Device).Afh(0);},AUK:function(G){A._GetAutoObject(A.Device.Device).Afh(1);},AUJ:
function(G){A._GetAutoObject(A.Device.Device).Afh(3);},AUL:function(G){A._GetAutoObject(
A.Device.Device).Afh(2);},HV:function(G){this.N.C5(A.aaL(A.ach.E6));this.N.HB(A.
jV);this.N.CF=[this,this.AnR];this.N.AFM(A.aaL(A.fl.Ak));},Apd:function(s){this.
HV(s);},Bn0:function(E){if(this.Akc===E)return;this.Akc=E;A.pe([this,this.BcJ],this
);},A$1:function(G){this.Bn0(!this.Akc);},Bpg:function(G){A._GetAutoObject(A.Device.
Device).AV(31,true,A.jV,0,null);},Nf:function(G){},BH$:function(s){this.Nf(s);},
OG:function(G){},BH_:function(s){this.OG(s);},Bge:function(G){var FW=A._GetAutoObject(
A.Device.Device).Ea;FW=FW+1;if(FW>=4)FW=0;A._GetAutoObject(A.Device.Device).Afh(
FW);},BCq:function(G){var FW=A._GetAutoObject(A.Device.Device).Ea;FW=FW-1;if(FW<
0)FW=3;A._GetAutoObject(A.Device.Device).Afh(FW);},Agx:function(G){},A1F:function(
s){this.Agx(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);this.__proto__=
C.TY;this.Background.H(Cg);this.N.Y(true);this.N.O8(true);this.N.O9(true);this.Du(
C.AQe);this.Init(aArg);},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Lp)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::AnimalInfoScreen"
};C.Ea={AQ:null,AttrSet:null,Dp:null,CD:function(G){},AJr:function(s){this.CD(s);
},E7:function(G){A._GetAutoObject(A.Device.Device).Bt.Bk(null);},Azb:function(s){
this.E7(s);},ZP:function(E){if(A.aa0(this.AQ,E))return;this.AQ=E;this.Dp.BJ=E;},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Graphics.AttrSet._Init.call(
this.AttrSet={I:this},0);A.Core.BI._Init.call(this.Dp={I:this},0);this.__proto__=
C.Ea;this.H(RG);this.AttrSet.A_Q(A.jb.Gn);this.AttrSet.A_P(A.jb.If);this.AttrSet.
AhM(A.jb.Text);this.Dp.Filter=1;this.AttrSet.AhP(A.aaL(A.fl.Ak));this.AttrSet.A_M(
null);},_Done:function(){this.__proto__=A.Core.P;this.AttrSet._Done();this.Dp._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
AttrSet._ReInit();this.Dp._ReInit();this.AttrSet.AhP(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AttrSet)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoContent"};C.AM_={R$:
null,Abn:null,TX:null,TW:null,Sd:null,QV:null,Se:null,Sb:null,Sc:null,Sa:null,CT:
function(){var B;this.R$.Ci(this);this.Abn.Ci(this);this.TX.Ci(this);this.TW.Ci(
this);this.Sd.Ci(this);this.QV.Ci(this);this.Se.Ci(this);this.Sb.Ci(this);this.Sc.
Ci(this);this.Sa.Ci(this);},GK:function(G){C.Sf.GK.call(this,G);switch(A._GetAutoObject(
A.Device.Helper).W.AnimalType){case 0:case 2:{this.R$.Y(true);this.Abn.Y(false);
this.Sb.Y(false);this.Sc.Y(false);this.Sa.Y(false);this.Sd.Y(true);this.QV.Y(true
);this.Se.Y(true);}break;case 1:{this.R$.Y(false);this.Abn.Y(true);this.Sb.Y(true
);this.Sc.Y(true);this.Sa.Y(true);this.Sd.Y(false);this.QV.Y(false);this.Se.Y(false
);}break;default:A.ab5("%s%e",AlF,A._GetAutoObject(A.Device.Helper).W.AnimalType
);}A.pe([this,this.Na],this);},_Init:function(aArg){C.Sf._Init.call(this,aArg);C.
R$._Init.call(this.R$={I:this},0);C.AM5._Init.call(this.Abn={I:this},0);C.TX._Init.
call(this.TX={I:this},0);C.TW._Init.call(this.TW={I:this},0);C.Sd._Init.call(this.
Sd={I:this},0);C.QV._Init.call(this.QV={I:this},0);C.Se._Init.call(this.Se={I:this
},0);C.Sb._Init.call(this.Sb={I:this},0);C.Sc._Init.call(this.Sc={I:this},0);C.Sa.
_Init.call(this.Sa={I:this},0);this.__proto__=C.AM_;this.R$.H(BC);this.R$.Af(true
);this.R$.Bh(false);this.Abn.H(HD);this.Abn.Af(true);this.Abn.Bh(false);this.TX.
H(Pr);this.TX.Af(true);this.TX.Bh(true);this.TW.H(AaE);this.TW.Af(true);this.TW.
Bh(false);this.Sd.H(AlI);this.Sd.Af(true);this.Sd.Bh(true);this.QV.H(Ao1);this.QV.
Af(true);this.QV.Bh(false);this.Se.H(Ao2);this.Se.Af(true);this.Se.Bh(true);this.
Sb.H(Vi);this.Sb.Af(true);this.Sb.Bh(true);this.Sc.H(AZY);this.Sc.Af(true);this.
Sc.Bh(false);this.Sa.H(AZZ);this.Sa.Af(true);this.Sa.Bh(true);this.J(this.R$,0);
this.J(this.Abn,0);this.J(this.TX,0);this.J(this.TW,0);this.J(this.Sd,0);this.J(
this.QV,0);this.J(this.Se,0);this.J(this.Sb,0);this.J(this.Sc,0);this.J(this.Sa,
0);},_Done:function(){this.__proto__=C.Sf;this.R$._Done();this.Abn._Done();this.
TX._Done();this.TW._Done();this.Sd._Done();this.QV._Done();this.Se._Done();this.
Sb._Done();this.Sc._Done();this.Sa._Done();C.Sf._Done.call(this);},_ReInit:function(
){C.Sf._ReInit.call(this);this.R$._ReInit();this.Abn._ReInit();this.TX._ReInit();
this.TW._ReInit();this.Sd._ReInit();this.QV._ReInit();this.Se._ReInit();this.Sb.
_ReInit();this.Sc._ReInit();this.Sa._ReInit();this.CT();},_Mark:function(D){var B;
C.Sf._Mark.call(this,D);if((B=this.R$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Abn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TX)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.TW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sd)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.QV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Se)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Sb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sc).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Sa)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfos"};C.ANm={Alh:function(Mi){if(!Mi)return;var FB=A._NewObject(
A.Device.Filter,0);var H2=A._NewObject(A.Device.Int32FilterCriterion,0);H2.Initialize(
1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CR(H2);var Adv=A._NewObject(
A.Device.Int32FilterCriterion,0);Adv.Initialize(8,2,0,true);FB.CR(Adv);Mi.Bk(FB);
},AEA:function(){if(!A._GetAutoObject(A.Device.Device).Bt)return false;var PE=A.
_GetAutoObject(A.Device.Device).Bt.B8();if(PE<2)return false;var BDR=A._GetAutoObject(
A.Device.Device).Bt.Hy(0,6);var BDS=A._GetAutoObject(A.Device.Device).Bt.Hy(PE-1
,6);var A2$=A._NewObject(A.Core.Bp,0);A2$.Initialize(BDR);var A5h=A._NewObject(A.
Core.Bp,0);A5h.Initialize(BDS);if((A2$.Aco()!==A5h.Aco())||(A2$.Year!==A5h.Year)
)return true;else return false;},_Init:function(aArg){C.Abp._Init.call(this,aArg
);this.__proto__=C.ANm;this.AUa(C.AHU);this.AUb(C.AD4);this.AT2(C.QV);this.Asw(A.
aaR(A.acf.AWJ));this.Dm(A.aaR(A.acf.AkJ));},_ReInit:function(){C.Abp._ReInit.call(
this);this.Asw(A.aaR(A.acf.AWJ));this.Dm(A.aaR(A.acf.AkJ));},_className:"Application::AnimalWeights"
};C.ANh={Alh:function(Mi){if(!Mi)return;var FB=A._NewObject(A.Device.Filter,0);var
H2=A._NewObject(A.Device.Int32FilterCriterion,0);H2.Initialize(1,0,A._GetAutoObject(
A.Device.Helper).W.Id,true);FB.CR(H2);var ABP=A._NewObject(A.Device.Int32FilterCriterion
,0);ABP.Initialize(7,2,0,true);FB.CR(ABP);Mi.Bk(FB);},AEA:function(){return A._GetAutoObject(
A.Device.Device).Bt.B8()>0;},_Init:function(aArg){C.Abp._Init.call(this,aArg);this.
__proto__=C.ANh;this.AUa(C.AV6);this.AUb(C.AQp);this.AT2(C.TX);this.Asw(A.aaR(A.
acf.A8R));this.Dm(A.aaR(A.acf.Asc));},_ReInit:function(){C.Abp._ReInit.call(this
);this.Asw(A.aaR(A.acf.A8R));this.Dm(A.aaR(A.acf.Asc));},_className:"Application::AnimalTemperatures"
};C.AU$={V1:null,V2:null,Yi:null,Ag5:null,KL:null,AP:null,A$:null,Ec:null,LF:null
,Aol:null,K7:null,K8:null,Z9:null,Z_:null,Init:function(aArg){},Bl:function(aSize
){C.Ba.Bl.call(this,aSize);this.Background.H(A.abN(this.Background.M,((aSize[0]*
60)/100)|0));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([this.V.M[
2]-1,0,this.V.M[2]+1,aSize[1]]);this.KL.H([this.V.M[2],0,this.Background.M[2],aSize[
1]]);this.A$.H([this.Background.M[2]-1,0,this.Background.M[2]+1,aSize[1]]);this.
V1.H([this.Background.M[2],0,this.Background.M[2]+22,aSize[1]]);this.Ec.H([this.
V1.M[2]-1,0,this.V1.M[2]+1,aSize[1]]);this.V2.H([this.V1.M[2],0,this.V1.M[2]+22,
aSize[1]]);this.LF.H([this.V2.M[2]-1,0,this.V2.M[2]+1,aSize[1]]);this.Yi.H([this.
V2.M[2],0,this.V2.M[2]+22,aSize[1]]);this.Aol.H([this.Yi.M[2]-1,0,this.Yi.M[2]+1
,aSize[1]]);this.Ag5.H([this.Yi.M[2],0,aSize[0],aSize[1]]);this.K7.H(this.V1.M);
this.K8.H(this.V2.M);this.Z9.H(this.Yi.M);this.Z_.H(this.Ag5.M);},Aj:function(Ae
){C.Ba.Aj.call(this,Ae);this.KL.L(this.V.AR);},Ci:function(Ad){if(!this.AY)return;
this.Hv=Ad;if(!!this.AY){var Al5=this.AY.Hy(Ad,6);var A2r=this.AY.Jf(Ad,3);var A27=
this.AY.Jf(Ad,2);var A26=this.AY.Jf(Ad,5);var A47=this.AY.Jf(Ad,4);this.T(A._GetAutoObject(
A.acj.K0).ADu(Al5));this.KL.R(A._GetAutoObject(A.acj.K0).A7K(Al5));this.V1.L(A._GetAutoObject(
A.acj.Assessment).QJ(A2r));this.V2.L(A._GetAutoObject(A.acj.Assessment).QJ(A27));
this.Yi.L(A._GetAutoObject(A.acj.Assessment).QJ(A26));this.Ag5.L(A._GetAutoObject(
A.acj.Assessment).QJ(A47));this.K7.L(A._GetAutoObject(A.acj.Assessment).XU(A2r));
this.K8.L(A._GetAutoObject(A.acj.Assessment).XU(A27));this.Z9.L(A._GetAutoObject(
A.acj.Assessment).XU(A26));this.Z_.L(A._GetAutoObject(A.acj.Assessment).XU(A47));
this.K7.Y(A2r===5);this.K8.Y(A27===5);this.Z9.Y(A26===5);this.Z_.Y(A47===5);this.
An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(this.
V1={I:this},0);A.acg.AL._Init.call(this.V2={I:this},0);A.acg.AL._Init.call(this.
Yi={I:this},0);A.acg.AL._Init.call(this.Ag5={I:this},0);A.acg.Text._Init.call(this.
KL={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.
A$={I:this},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.AL._Init.call(this.
LF={I:this},0);A.acg.AL._Init.call(this.Aol={I:this},0);A.acg.Text._Init.call(this.
K7={I:this},0);A.acg.Text._Init.call(this.K8={I:this},0);A.acg.Text._Init.call(this.
Z9={I:this},0);A.acg.Text._Init.call(this.Z_={I:this},0);this.__proto__=C.AU$;this.
V.H(Mh);this.V1.H(AZ0);this.V2.H(AZ1);this.Yi.H(AZ2);this.Ag5.H(AZ3);this.KL.R(Pq
);this.KL.L(A.jb.Text);this.AP.L(A.jb.Bd);this.A$.L(A.jb.Bd);this.Ec.L(A.jb.Bd);
this.LF.L(A.jb.Bd);this.Aol.L(A.jb.Bd);this.K7.H(AZ4);this.K7.R(RH);this.K8.H(AZ5
);this.K8.R(RH);this.Z9.H(AZ6);this.Z9.R(RH);this.Z_.H(AZ7);this.Z_.R(RH);this.J(
this.V1,0);this.J(this.V2,0);this.J(this.Yi,0);this.J(this.Ag5,0);this.J(this.KL
,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.LF,0);this.
J(this.Aol,0);this.J(this.K7,0);this.J(this.K8,0);this.J(this.Z9,0);this.J(this.
Z_,0);this.KL.S(A.aaL(A.fl.Ag));this.K7.S(A.aaL(A.fl.Ag));this.K8.S(A.aaL(A.fl.Ag
));this.Z9.S(A.aaL(A.fl.Ag));this.Z_.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.V1._Done();this.V2._Done();this.Yi._Done();this.Ag5._Done(
);this.KL._Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.LF._Done(
);this.Aol._Done();this.K7._Done();this.K8._Done();this.Z9._Done();this.Z_._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.V1._ReInit(
);this.V2._ReInit();this.Yi._ReInit();this.Ag5._ReInit();this.KL._ReInit();this.
AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.LF._ReInit();this.Aol._ReInit(
);this.K7._ReInit();this.K8._ReInit();this.Z9._ReInit();this.Z_._ReInit();this.KL.
S(A.aaL(A.fl.Ag));this.K7.S(A.aaL(A.fl.Ag));this.K8.S(A.aaL(A.fl.Ag));this.Z9.S(
A.aaL(A.fl.Ag));this.Z_.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(
this,D);if((B=this.V1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V2)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Yi)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ag5)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.KL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LF)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aol)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K7)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.K8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z9)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Z_)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::RatingListItem"};C.AQn={Gr:null,Zh:null,Zd:null,Ze:null,Zf:null,Zg:
null,_Init:function(aArg){C.EF._Init.call(this,aArg);A.acg.Text._Init.call(this.
Gr={I:this},0);A.acg.Text._Init.call(this.Zh={I:this},0);A.acg.Text._Init.call(this.
Zd={I:this},0);A.acg.Text._Init.call(this.Ze={I:this},0);A.acg.Text._Init.call(this.
Zf={I:this},0);A.acg.Text._Init.call(this.Zg={I:this},0);this.__proto__=C.AQn;this.
Background.L(A.jb.Text);this.Gr.H(AI7);this.Gr.A6(0x11);this.Gr.R(A.aaR(A.acf.Date
));this.Gr.L(A.jb.Bm);this.Zh.H(AIZ);this.Zh.A6(0x12);this.Zh.R(A.aaR(A.acf.Bp));
this.Zh.L(A.jb.Bm);this.Zd.H(AZ8);this.Zd.A6(0x12);this.Zd.R(A.aaR(A.acf.AVb));this.
Zd.L(A.jb.Bm);this.Ze.H(AZ9);this.Ze.A6(0x12);this.Ze.R(A.aaR(A.acf.AVc));this.Ze.
L(A.jb.Bm);this.Zf.H(AZ_);this.Zf.A6(0x12);this.Zf.R(A.aaR(A.acf.APc));this.Zf.L(
A.jb.Bm);this.Zg.H(AZ$);this.Zg.A6(0x12);this.Zg.R(A.aaR(A.acf.AOb));this.Zg.L(A.
jb.Bm);this.J(this.Gr,0);this.J(this.Zh,0);this.J(this.Zd,0);this.J(this.Ze,0);this.
J(this.Zf,0);this.J(this.Zg,0);this.Gr.S(A.aaL(A.fl.Ag));this.Zh.S(A.aaL(A.fl.Ag
));this.Zd.S(A.aaL(A.fl.Ag));this.Ze.S(A.aaL(A.fl.Ag));this.Zf.S(A.aaL(A.fl.Ag));
this.Zg.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.EF;this.Gr._Done();
this.Zh._Done();this.Zd._Done();this.Ze._Done();this.Zf._Done();this.Zg._Done();
C.EF._Done.call(this);},_ReInit:function(){C.EF._ReInit.call(this);this.Gr._ReInit(
);this.Zh._ReInit();this.Zd._ReInit();this.Ze._ReInit();this.Zf._ReInit();this.Zg.
_ReInit();this.Gr.R(A.aaR(A.acf.Date));this.Zh.R(A.aaR(A.acf.Bp));this.Zd.R(A.aaR(
A.acf.AVb));this.Ze.R(A.aaR(A.acf.AVc));this.Zf.R(A.aaR(A.acf.APc));this.Zg.R(A.
aaR(A.acf.AOb));this.Gr.S(A.aaL(A.fl.Ag));this.Zh.S(A.aaL(A.fl.Ag));this.Zd.S(A.
aaL(A.fl.Ag));this.Ze.S(A.aaL(A.fl.Ag));this.Zf.S(A.aaL(A.fl.Ag));this.Zg.S(A.aaL(
A.fl.Ag));},_Mark:function(D){var B;C.EF._Mark.call(this,D);if((B=this.Gr)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Zh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Zd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ze)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Zf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zg)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeadlineRatings"};C.ANb={Alh:function(Mi){if(!Mi)return;
var FB=A._NewObject(A.Device.Filter,0);var H2=A._NewObject(A.Device.Int32FilterCriterion
,0);H2.Initialize(1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CR(H2);var
ABw=A._NewObject(A.Device.AssessmentFilterCriterion,0);ABw.Initialize(3,5,0,true
);FB.CR(ABw);Mi.Bk(FB);},AEA:function(){if(!A._GetAutoObject(A.Device.Device).Bt
)return false;return A._GetAutoObject(A.Device.Device).Bt.B8()>0;},_Init:function(
aArg){C.Abp._Init.call(this,aArg);this.__proto__=C.ANb;this.AUa(C.AU$);this.AUb(
C.AQn);this.AT2(C.TW);this.Asw(A.aaR(A.acf.Ax5));this.Dm(A.aaR(A.acf.AnQ));},_ReInit:
function(){C.Abp._ReInit.call(this);this.Asw(A.aaR(A.acf.Ax5));this.Dm(A.aaR(A.acf.
AnQ));},_className:"Application::AnimalRatings"};C.IQ={B_:null,Z:null,V:null,UR:
5,T:function(E){C.Jc.T.call(this,E);this.V.R(E);},Dh:function(E){C.Jc.Dh.call(this
,E);this.V.L(E);},S:function(E){if(this.B_===E)return;this.B_=E;this.V.S(this.B_
);},Avv:function(G){var B;var NW=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NW)return;
if(((B=NW.De(0x1))[2]-B[0])>((B=NW.M)[2]-B[0]))this.S(A.aaL(A.fl.HO));},KG:function(
E){if(this.UR===E)return;this.UR=E;this.Z.H([].concat(E,this.Z.M.slice(1,4)));},
ABq:function(G){A.pe([this,this.Avv],this);},_Init:function(aArg){C.Jc._Init.call(
this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);A.acg.Text._Init.call(this.V={
I:this},0);this.__proto__=C.IQ;this.Z.A1(0x3F);this.Z.H(AI9);this.Z.A$I(5);this.
Z.J6(3);this.V.A1(0x34);this.V.H(AaG);this.V.Jk(true);this.V.A6(0x11);this.V.L(A.
jb.Text);this.V.Af(true);this.J(this.Z,0);this.J(this.V,0);this.Z.Eq=[this,this.
ABq];this.V.S(A.aaL(A.fl.Ky));},_Done:function(){this.__proto__=C.Jc;this.Z._Done(
);this.V._Done();C.Jc._Done.call(this);},_ReInit:function(){C.Jc._ReInit.call(this
);this.Z._ReInit();this.V._ReInit();this.V.S(A.aaL(A.fl.Ky));},_Mark:function(D){
var B;C.Jc._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoItem"};C.R$={Agf:0,Aj:function(Ae){C.FC.
Aj.call(this,Ae);this.T(A.aaR(A.acf.R8));if(this.Agf>=0)this.KI((this.Agf.toFixed(
)+CK)+A.aaR(A.acf.Kv));else this.KI(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.
Ci.call(this,G);if(!A._GetAutoObject(A.Device.Helper).W.DateOfBirth)this.Agf=-1;
else this.Agf=A._GetAutoObject(A.Device.Helper).W.R8();this.An();},_Init:function(
aArg){C.FC._Init.call(this,aArg);this.__proto__=C.R$;},_className:"Application::AnimalInfoItemAge"
};C.Sd={A5O:0,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.AfS));if(
this.A5O>0)this.KI((A._GetAutoObject(A.Device.Converter).Alw(this.A5O)+CK)+A._GetAutoObject(
A.acj.DV).Agr());else this.KI(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.Ci.call(
this,G);this.A5O=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight;this.An();},
_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Sd;},_className:
"Application::AnimalInfoItemWeight"};C.TX={Z:null,Em:null,EB:null,Fh:null,Qi:null
,Fg:null,Qj:null,AjG:0,PD:0,CT:function(){this.An();},Aj:function(Ae){C.JW.Aj.call(
this,Ae);this.T(A.aaR(A.acf.Bjd));this.Fh.R(this.AjG.toFixed());this.Fg.R(this.PD.
toFixed());if(!!this.AjG||!!this.PD)this.Qj.R(A0a+(this.AjG+this.PD).toFixed());
else this.Qj.R(A.aaR(A.acf.AS6));},Ci:function(G){C.JW.Ci.call(this,G);var Alo;Alo=
A._GetAutoObject(A.Device.Helper).Bki(A._GetAutoObject(A.Device.Device).Bt,9,A._GetAutoObject(
A.Device.Helper).W.Id,0,0);this.AjG=Alo.Get(2);this.PD=Alo.Get(1);this.An();},Dh:
function(E){C.JW.Dh.call(this,E);this.Qi.L(E);this.Qj.L(E);},Atu:function(G){if(
!!this.AjG||!!this.PD){this.Fh.Y(true);this.Qi.Y(true);this.Fg.Y(true);}else{this.
Fh.Y(false);this.Qi.Y(false);this.Fg.Y(false);}this.Em.H(this.Fh.M);this.Em.Y(this.
Fh.Ft());this.EB.H(this.Fg.M);this.EB.Y(this.Fg.Ft());},Avv:function(G){var B;var
NW=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NW)return;if(((B=NW.De(0x1))[2]-B[0])>((
B=NW.M)[2]-B[0])){this.Fg.S(A.aaL(A.fl.Ak));this.Qi.S(A.aaL(A.fl.Ak));this.Fh.S(
A.aaL(A.fl.Ak));this.Qj.S(A.aaL(A.fl.Ak));}},ABq:function(G){A.pe([this,this.Avv
],this);},_Init:function(aArg){C.JW._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.acg.AL._Init.call(this.EB={
I:this},0);A.acg.Text._Init.call(this.Fh={I:this},0);A.acg.Text._Init.call(this.
Qi={I:this},0);A.acg.Text._Init.call(this.Fg={I:this},0);A.acg.Text._Init.call(this.
Qj={I:this},0);this.__proto__=C.TX;this.Z.H(Ay1);this.Z.BoX(0);this.Z.J6(3);this.
Em.H(A0b);this.Em.L(A.jb.If);this.EB.H(AyZ);this.EB.L(A.jb.Gn);this.Fh.A1(0x34);
this.Fh.H(AaG);this.Fh.Hq(2);this.Fh.Jk(true);this.Fh.R(Vk);this.Fh.L(A.jb.Text);
this.Fh.Af(true);this.Qi.A1(0x34);this.Qi.H(AaG);this.Qi.Jk(true);this.Qi.R(AIQ);
this.Qi.L(A.jb.Text);this.Qi.Af(true);this.Fg.A1(0x34);this.Fg.H(AaG);this.Fg.Hq(
2);this.Fg.Jk(true);this.Fg.R(Vk);this.Fg.L(A.jb.Bm);this.Fg.Af(true);this.Qj.A1(
0x34);this.Qj.H(AaG);this.Qj.Jk(true);this.Qj.R(Pq);this.Qj.L(A.jb.Text);this.Qj.
Af(true);this.J(this.Z,0);this.J(this.Em,0);this.J(this.EB,0);this.J(this.Fh,0);
this.J(this.Qi,0);this.J(this.Fg,0);this.J(this.Qj,0);this.Z.Eq=[this,this.ABq];
this.Fh.Rm([this,this.Atu]);this.Fh.S(A.aaL(A.fl.Ag));this.Qi.S(A.aaL(A.fl.Ag));
this.Fg.Rm([this,this.Atu]);this.Fg.S(A.aaL(A.fl.Ag));this.Qj.S(A.aaL(A.fl.Ag));
},_Done:function(){this.__proto__=C.JW;this.Z._Done();this.Em._Done();this.EB._Done(
);this.Fh._Done();this.Qi._Done();this.Fg._Done();this.Qj._Done();C.JW._Done.call(
this);},_ReInit:function(){C.JW._ReInit.call(this);this.Z._ReInit();this.Em._ReInit(
);this.EB._ReInit();this.Fh._ReInit();this.Qi._ReInit();this.Fg._ReInit();this.Qj.
_ReInit();this.Fh.S(A.aaL(A.fl.Ag));this.Qi.S(A.aaL(A.fl.Ag));this.Fg.S(A.aaL(A.
fl.Ag));this.Qj.S(A.aaL(A.fl.Ag));this.CT();},_Mark:function(D){var B;C.JW._Mark.
call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.EB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fh
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Qi)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Fg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Qj)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoItemTemperatureRatings"};C.QV={F_:0,Ik:0
,A3B:false,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A0c+A.aaR(A.acf.AHP));if(
this.A3B){this.KI((A._GetAutoObject(A.Device.Converter).Tq(this.F_,2,true)+CK)+A.
_GetAutoObject(A.acj.DV).AaV());this.Background.L(A._GetAutoObject(A.acj.DV).AAl(
this.F_,this.Ik));this.Dh(A._GetAutoObject(A.acj.DV).AAn(this.F_,this.Ik));}else{
this.KI(A.aaR(A.acf.Unknown));this.Background.L(A.jb.CM);this.Dh(A.jb.Text);}},Ci:
function(G){C.FC.Ci.call(this,G);var LU=A._GetAutoObject(A.Device.Helper).Mr(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing
);if(!!LU){this.A3B=true;this.F_=A._GetAutoObject(A.acj.DV).Al2(LU,A._GetAutoObject(
A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(A.Device.Helper).W.LastBodyWeight
);}else{this.A3B=false;this.F_=0;}this.Ik=A._GetAutoObject(A.Device.Helper).W.AnimalType;
this.An();},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.QV;
},_className:"Application::AnimalInfoItemAvgWeightGain"};C.TW={Z:null,Ga:null,Em:
null,EB:null,M3:null,Fh:null,Fg:null,Pg:null,AaX:0,AjG:0,PD:0,CT:function(){this.
An();},Aj:function(Ae){C.JW.Aj.call(this,Ae);this.T(A.aaR(A.acf.Ax5));this.M3.R(
this.AaX.toFixed());this.Fh.R(this.AjG.toFixed());this.Fg.R(this.PD.toFixed());}
,Ci:function(G){C.JW.Ci.call(this,G);var Alo;Alo=A._GetAutoObject(A.Device.Helper
).A7P(A._GetAutoObject(A.Device.Device).Bt,A._GetAutoObject(A.Device.Helper).W.Id
,0,0);this.AaX=Alo.Get(3);this.AjG=Alo.Get(2);this.PD=Alo.Get(1);this.An();},Atu:
function(G){if((!!this.AaX||!!this.AjG)||!!this.PD){this.M3.Y(true);this.Fh.Y(true
);this.Fg.Y(true);this.Pg.Y(false);}else{this.M3.Y(false);this.Fh.Y(false);this.
Fg.Y(false);this.Pg.Y(true);}this.Ga.H(this.M3.M);this.Ga.Y(this.M3.Ft());this.Em.
H(this.Fh.M);this.Em.Y(this.Fh.Ft());this.EB.H(this.Fg.M);this.EB.Y(this.Fg.Ft()
);},Avv:function(G){var B;var NW=(A.Core.Z.isPrototypeOf(G)?G:null);if(!NW)return;
if(((B=NW.De(0x1))[2]-B[0])>((B=NW.M)[2]-B[0])){this.Fg.S(A.aaL(A.fl.Ak));this.Fh.
S(A.aaL(A.fl.Ak));this.M3.S(A.aaL(A.fl.Ak));}},ABq:function(G){A.pe([this,this.Avv
],this);},_Init:function(aArg){C.JW._Init.call(this,aArg);A.Core.Z._Init.call(this.
Z={I:this},0);A.acg.AL._Init.call(this.Ga={I:this},0);A.acg.AL._Init.call(this.Em={
I:this},0);A.acg.AL._Init.call(this.EB={I:this},0);A.acg.Text._Init.call(this.M3={
I:this},0);A.acg.Text._Init.call(this.Fh={I:this},0);A.acg.Text._Init.call(this.
Fg={I:this},0);A.acg.Text._Init.call(this.Pg={I:this},0);this.__proto__=C.TW;this.
Z.A1(0x3F);this.Z.H(Ay1);this.Z.A$I(5);this.Z.J6(3);this.Ga.H(A0d);this.Ga.L(A.jb.
E5);this.Em.H(AI_);this.Em.L(A.jb.If);this.EB.H(A0e);this.EB.L(A.jb.Gn);this.M3.
A1(0x3C);this.M3.H(AaG);this.M3.Hq(2);this.M3.Jk(true);this.M3.R(Vk);this.M3.L(A.
jb.Text);this.M3.Af(true);this.Fh.A1(0x3C);this.Fh.H(AaG);this.Fh.Hq(2);this.Fh.
Jk(true);this.Fh.R(Vk);this.Fh.L(A.jb.Text);this.Fh.Af(true);this.Fg.A1(0x3C);this.
Fg.H(AaG);this.Fg.Hq(2);this.Fg.Jk(true);this.Fg.R(Vk);this.Fg.L(A.jb.Bm);this.Fg.
Af(true);this.Pg.A1(0x34);this.Pg.H(AaG);this.Pg.Jk(true);this.Pg.A6(0x11);this.
Pg.R(A.aaR(A.acf.AS6));this.Pg.L(A.jb.Text);this.Pg.Af(true);this.Pg.Y(false);this.
J(this.Z,0);this.J(this.Ga,0);this.J(this.Em,0);this.J(this.EB,0);this.J(this.M3
,0);this.J(this.Fh,0);this.J(this.Fg,0);this.J(this.Pg,0);this.Z.Eq=[this,this.ABq
];this.M3.Rm([this,this.Atu]);this.M3.S(A.aaL(A.fl.Ag));this.Fh.Rm([this,this.Atu
]);this.Fh.S(A.aaL(A.fl.Ag));this.Fg.Rm([this,this.Atu]);this.Fg.S(A.aaL(A.fl.Ag
));this.Pg.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.JW;this.Z._Done(
);this.Ga._Done();this.Em._Done();this.EB._Done();this.M3._Done();this.Fh._Done(
);this.Fg._Done();this.Pg._Done();C.JW._Done.call(this);},_ReInit:function(){C.JW.
_ReInit.call(this);this.Z._ReInit();this.Ga._ReInit();this.Em._ReInit();this.EB.
_ReInit();this.M3._ReInit();this.Fh._ReInit();this.Fg._ReInit();this.Pg._ReInit(
);this.Pg.R(A.aaR(A.acf.AS6));this.M3.S(A.aaL(A.fl.Ag));this.Fh.S(A.aaL(A.fl.Ag)
);this.Fg.S(A.aaL(A.fl.Ag));this.Pg.S(A.aaL(A.fl.Ag));this.CT();},_Mark:function(
D){var B;C.JW._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ga)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Em)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.M3)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Fh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fg)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Pg)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoItemRatings"};C.AMV={_Init:function(aArg){C.AqV._Init.call(
this,aArg);this.__proto__=C.AMV;this.A5Z=1;this.RA.Co(A.aaL(A.fl.Ak));},_ReInit:
function(){C.AqV._ReInit.call(this);this.RA.Co(A.aaL(A.fl.Ak));},_className:"Application::AnimalActionActionsScreen"
};C.ARS={O3:null,I1:null,Ib:null,IZ:null,Gz:null,Amv:function(G){A.pe([this,this.
BBX],this);},BBX:function(G){A._GetAutoObject(C.A7).Cc(3);},_Init:function(aArg){
C.Ch._Init.call(this,aArg);C.O3._Init.call(this.O3={I:this},0);C.BW._Init.call(this.
I1={I:this},0);C.Tb._Init.call(this.Ib={I:this},0);C.AHf._Init.call(this.IZ={I:this
},0);C.Rs._Init.call(this.Gz={I:this},0);this.__proto__=C.ARS;var B;this.Jl(A.aaR(
A.acf.BaK));this.I1.H(Aio);this.I1.Af(true);this.I1.T(A.aaR(A.acf.Language));this.
I1.A$q(100);this.Ib.H(Vj);this.Ib.Af(true);this.Ib.T(A.aaR(A.acf.Date));this.Ib.
Bh(true);this.IZ.H(AaF);this.IZ.Af(true);this.IZ.T(A.aaR(A.acf.Bp));this.Gz.H(Ain
);this.Gz.Af(true);this.Gz.Y(true);this.Gz.T(A.aaR(A.acf.AGO));this.Gz.Bh(true);
this.Gz.AsH(false);this.Gz.A$y(true);this.IA(this.Z,-1);this.IA(this.Ay,-1);this.
J(this.I1,0);this.J(this.Ib,0);this.J(this.IZ,0);this.J(this.Gz,0);this.I1.ZN(A.
aaL(A.fl.H9));this.I1.ZO(A.aaL(A.fl.H9));this.I1.Au([B=this.O3,B.Cb,B.Cd]);this.
I1.CI(this.O3);this.Ib.Acp([B=this.Ib,B.F0]);this.Ib.FU([this,this.D2,this.Gv]);
this.Ib.AkY(A.aaL(A.ach.Edit));this.Ib.Acv([B=A._GetAutoObject(A.Device.Helper),
B.Vl,B.Vo]);this.IZ.Acp([B=this.IZ,B.F0]);this.IZ.FU([this,this.D2,this.Gv]);this.
IZ.AkY(A.aaL(A.ach.Edit));this.IZ.Acv([B=A._GetAutoObject(A.Device.Helper),B.Vl,
B.Vo]);this.Gz.Acp([B=this.Gz,B.F0]);this.Gz.FU([this,this.D2,this.Gv]);this.Gz.
AkY(A.aaL(A.ach.Edit));this.Gz.Au([B=A._GetAutoObject(A.Device.Device),B.ATx,B.A1n
]);},_Done:function(){this.__proto__=C.Ch;this.O3._Done();this.I1._Done();this.Ib.
_Done();this.IZ._Done();this.Gz._Done();C.Ch._Done.call(this);},_ReInit:function(
){C.Ch._ReInit.call(this);this.O3._ReInit();this.I1._ReInit();this.Ib._ReInit();
this.IZ._ReInit();this.Gz._ReInit();this.Jl(A.aaR(A.acf.BaK));this.I1.T(A.aaR(A.
acf.Language));this.Ib.T(A.aaR(A.acf.Date));this.IZ.T(A.aaR(A.acf.Bp));this.Gz.T(
A.aaR(A.acf.AGO));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.O3
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I1)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ib)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IZ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gz)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InitializationSettingsScreen"
};C.Abp={Bg:null,FG:null,Ant:null,Anb:null,Sx:null,A7_:A.jV,K1:A.jV,ASl:null,ASm:
null,ADX:null,CD:function(G){var B;C.Ea.CD.call(this,G);A.zX([this,this.A4a],[B=
A._GetAutoObject(A.Device.Helper).W,B.Rj,B.OnSetId],0);this.A4a(this);},E7:function(
G){var B;A.z$([this,this.A4a],[B=A._GetAutoObject(A.Device.Helper).W,B.Rj,B.OnSetId
],0);C.Ea.E7.call(this,G);},ZP:function(E){C.Ea.ZP.call(this,E);if(A.aa0(this.AQ
,E))return;if(!!this.Bg)this.Bg.ZP(E);},AUa:function(E){if(this.ASl===E)return;this.
ASl=E;if(!!this.Bg)this.Bg.Oi(E);},AUb:function(E){if(this.ASm===E)return;this.ASm=
E;this.Bqs(this);},AT2:function(E){if(this.ADX===E)return;this.ADX=E;A.pe([this,
this.Bqr],this);},Asw:function(E){if(this.A7_===E)return;this.A7_=E;this.Sx.R(E);
},Dm:function(E){if(this.K1===E)return;this.K1=E;if(!!this.Bg)this.Bg.Dm(E);},Alh:
function(Mi){A.ab5("%s",AI$);},AEA:function(){A.ab5("%s",AlG);return false;},Ayb:
function(G){if(!!this.Bg)this.HU(this.Bg);this.Bg=A._NewObject(C.Gj,0);this.Bg.H(
AtN);this.Bg.ZL(A._GetAutoObject(A.Device.Device).Bt);this.Bg.Dm(this.K1);this.Bg.
Oi(this.ASl);this.Bg.ZP(this.AQ);this.J(this.Bg,0);this.Bb(this.Bg);},Bqs:function(
G){var B;if(!!this.FG)this.HU(this.FG);this.FG=(C.EF.isPrototypeOf(B=A._NewObject(
this.ASm,0))?B:null);this.FG.H(HD);this.J(this.FG,0);},Bqr:function(G){var B;if(
!!this.Ant)this.HU(this.Ant);if(!!this.ADX&&this.AEA()){this.Ant=(C.Jc.isPrototypeOf(
B=A._NewObject(this.ADX,0))?B:null);this.Ant.H(BC);this.Ant.Bh(false);this.J(this.
Ant,0);this.Sx.Y(false);}else this.Sx.Y(true);},A4a:function(G){this.Alh(A._GetAutoObject(
A.Device.Device).Bt);this.Ayb(this);},_Init:function(aArg){C.Ea._Init.call(this,
aArg);A.acg.AL._Init.call(this.Anb={I:this},0);C.CG._Init.call(this.Sx={I:this},
0);this.__proto__=C.Abp;this.Anb.H(BC);this.Anb.L(A.jb.CM);this.Sx.H(AIm);this.Sx.
A6(0x11);this.Sx.L(A.jb.Text);this.J(this.Anb,0);this.J(this.Sx,0);this.Sx.S(A.aaL(
A.fl.Ky));this.Sx.AZ(A.aaL(A.fl.HO));},_Done:function(){this.__proto__=C.Ea;this.
Anb._Done();this.Sx._Done();C.Ea._Done.call(this);},_ReInit:function(){C.Ea._ReInit.
call(this);this.Anb._ReInit();this.Sx._ReInit();this.Sx.S(A.aaL(A.fl.Ky));this.Sx.
AZ(A.aaL(A.fl.HO));},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.
Bg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.FG)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ant)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Anb)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Sx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoTable"
};C.Kt={AnimalListContentToString:null,Init:function(aArg){var B;A.zX([this,this.
BdG],[B=A._GetAutoObject(A.Device.Device),B.AE$,B.AJt],0);A.pe([this,this.BdG],this
);},Dx:function(){return 5;},Ge:function(aIndex){return this.AnimalListContentToString.
BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).ZJ(E);},BdG:function(G){this.Q=A._GetAutoObject(A.Device.Device).WeightRecordingMode;
A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg
);A.Device.AnimalListContentToString._Init.call(this.AnimalListContentToString={
I:this},0);this.__proto__=C.Kt;this.BL.Set(0,0);this.BL.Set(1,14);this.BL.Set(2,
1);this.BL.Set(3,2);this.BL.Set(4,3);this.Init(aArg);},_Done:function(){this.__proto__=
C.Cp;this.AnimalListContentToString._Done();C.Cp._Done.call(this);},_ReInit:function(
){C.Cp._ReInit.call(this);this.AnimalListContentToString._ReInit();},_Mark:function(
D){var B;C.Cp._Mark.call(this,D);if((B=this.AnimalListContentToString)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalListContent"};C.ASr={I1:null
,Zs:null,ZB:null,Zy:null,ZC:null,Zt:null,Zw:null,Zz:null,ZA:null,Zv:null,O3:null
,_Init:function(aArg){C.Ch._Init.call(this,aArg);C.BW._Init.call(this.I1={I:this
},0);C.NA._Init.call(this.Zs={I:this},0);C.NA._Init.call(this.ZB={I:this},0);C.NA.
_Init.call(this.Zy={I:this},0);C.NA._Init.call(this.ZC={I:this},0);C.NA._Init.call(
this.Zt={I:this},0);C.NA._Init.call(this.Zw={I:this},0);C.NA._Init.call(this.Zz={
I:this},0);C.NA._Init.call(this.ZA={I:this},0);C.NA._Init.call(this.Zv={I:this},
0);C.O3._Init.call(this.O3={I:this},0);this.__proto__=C.ASr;var B;this.Jl(A.aaR(
A.acf.Settings));this.I1.H(Aio);this.I1.Af(true);this.I1.T(A.aaR(A.acf.Language)
);this.I1.A$q(100);this.Zs.H(AtO);this.Zs.Af(true);this.Zs.T(A.aaR(A.acf.AC8));this.
Zs.NC(16);this.ZB.H(AtP);this.ZB.Af(true);this.ZB.T(A.aaR(A.acf.AHJ));this.ZB.NC(
22);this.Zy.H(AtQ);this.Zy.Af(true);this.Zy.T(A.aaR(A.acf.Temperature));this.Zy.
NC(17);this.ZC.H(Ay2);this.ZC.Af(true);this.ZC.T(A.aaR(A.acf.AC5));this.ZC.NC(42
);this.Zt.H(Ao_);this.Zt.Af(true);this.Zt.T(A.aaR(A.acf.Device));this.Zt.NC(18);
this.Zw.H(Ao_);this.Zw.Af(true);this.Zw.T(A.aaR(A.acf.As4));this.Zw.NC(19);this.
Zz.H(A0f);this.Zz.Af(true);this.Zz.T(A.aaR(A.acf.LinkTransponder));this.Zz.NC(89
);this.ZA.H(A0g);this.ZA.Af(true);this.ZA.T(A.aaR(A.acf.UnlinkTransponder));this.
ZA.NC(95);this.Zv.H(AyT);this.Zv.Af(true);this.Zv.T(A.aaR(A.acf.ADl));this.Zv.NC(
76);this.J(this.I1,0);this.J(this.Zs,0);this.J(this.ZB,0);this.J(this.Zy,0);this.
J(this.ZC,0);this.J(this.Zt,0);this.J(this.Zw,0);this.J(this.Zz,0);this.J(this.ZA
,0);this.J(this.Zv,0);this.I1.ZN(A.aaL(A.fl.H9));this.I1.ZO(A.aaL(A.fl.H9));this.
I1.Au([B=this.O3,B.Cb,B.Cd]);this.I1.CI(this.O3);this.Zs.AQ=[B=this.Zs,B.NG];this.
ZB.AQ=[B=this.ZB,B.NG];this.Zy.AQ=[B=this.Zy,B.NG];this.ZC.AQ=[B=this.ZC,B.NG];this.
Zt.AQ=[B=this.Zt,B.NG];this.Zw.AQ=[B=this.Zw,B.NG];this.Zz.AQ=[B=this.Zz,B.NG];this.
ZA.AQ=[B=this.ZA,B.NG];this.Zv.AQ=[B=this.Zv,B.NG];},_Done:function(){this.__proto__=
C.Ch;this.I1._Done();this.Zs._Done();this.ZB._Done();this.Zy._Done();this.ZC._Done(
);this.Zt._Done();this.Zw._Done();this.Zz._Done();this.ZA._Done();this.Zv._Done(
);this.O3._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this
);this.I1._ReInit();this.Zs._ReInit();this.ZB._ReInit();this.Zy._ReInit();this.ZC.
_ReInit();this.Zt._ReInit();this.Zw._ReInit();this.Zz._ReInit();this.ZA._ReInit(
);this.Zv._ReInit();this.O3._ReInit();this.Jl(A.aaR(A.acf.Settings));this.I1.T(A.
aaR(A.acf.Language));this.Zs.T(A.aaR(A.acf.AC8));this.ZB.T(A.aaR(A.acf.AHJ));this.
Zy.T(A.aaR(A.acf.Temperature));this.ZC.T(A.aaR(A.acf.AC5));this.Zt.T(A.aaR(A.acf.
Device));this.Zw.T(A.aaR(A.acf.As4));this.Zz.T(A.aaR(A.acf.LinkTransponder));this.
ZA.T(A.aaR(A.acf.UnlinkTransponder));this.Zv.T(A.aaR(A.acf.ADl));},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.I1)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Zs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ZB)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Zy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ZC)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Zt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zw)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Zz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ZA
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zv)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.O3)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MainSettingsScreen"
};C.AM8={EY:null,Init:function(aArg){this.EY.AhS(A._NewObject(A.Core.Bp,0).Initialize(
A._GetAutoObject(A.Device.Helper).Dq()).Format(A.aaR(A.acf.Ahk)));},AVg:function(
){this.EY.Afk(this.APB());this.AaZ=!this.EY.E3.A0;},Ajj:function(G){this.EY.AhS(
A._NewObject(A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq()).Format(
A.aaR(A.acf.Ahk)));this.AVg();if(A._GetAutoObject(A.Device.Helper).W.TimestampLastTemperature>
0)this.Dm(A.aaR(A.acf.A9f));else this.Dm(A.aaR(A.acf.Asc));this.An();},APB:function(
){var BD=A._NewObject(C.Aq$,0);var QG=A._GetAutoObject(A.Device.Helper).AOT(A._GetAutoObject(
A.Device.Helper).Dq());var Dy=A._GetAutoObject(A.Device.Helper).Aq7(QG-(86400*this.
MQ));BD.An4(A0h);BD.Rk([].concat(0,BD.Go.slice(1,4)));BD.Rk(A.abN(BD.Go,(QG-Dy)|
0));BD.Rk(A.abP(BD.Go,3400));BD.Rk([].concat(BD.Go.slice(0,3),4200));var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();BD.Axt(Gl);BD.YD();if(Gl>0){var O=0;while(O<Gl){var Aqz=
A._GetAutoObject(A.Device.Device).Bt.CH(O,7);var AqA=A._GetAutoObject(A.Device.Device
).Bt.Hy(O,6)-Dy;if(Aqz>0)BD.AqW(AqA,Aqz);O=O+1;}}return BD;},_Init:function(aArg
){C.Lk._Init.call(this,aArg);C.ArD._Init.call(this.EY={I:this},0);this.__proto__=
C.AM8;this.EY.H(A0i);this.EY.T(A.aaR(A.acf.Temperature));this.EY.AFP(C.AHt);this.
J(this.EY,-2);this.Init(aArg);},_Done:function(){this.__proto__=C.Lk;this.EY._Done(
);C.Lk._Done.call(this);},_ReInit:function(){C.Lk._ReInit.call(this);this.EY._ReInit(
);this.EY.T(A.aaR(A.acf.Temperature));},_Mark:function(D){var B;C.Lk._Mark.call(
this,D);if((B=this.EY)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoTemperatureGraph"
};C.AM9={Aao:null,Pm:null,Ahf:null,AaZ:false,Init:function(aArg){this.Aao.AhS(A.
_NewObject(A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq()).Format(
A.aaR(A.acf.Ahk)));},Aj:function(Ae){C.Ea.Aj.call(this,Ae);this.Ahf.Y(this.AaZ);
},CD:function(G){var B;C.Ea.CD.call(this,G);A.zX([this,this.Ajj],[B=A._GetAutoObject(
A.Device.Helper),B.Vl,B.Vo],0);A.zV([this,this.Ajj],A._GetAutoObject(A.Device.Device
).Bt,0);A.zX([this,this.AmI],[B=A._GetAutoObject(A.Device.Helper).W,B.Rj,B.OnSetId
],0);A.pe([this,this.AmI],this);},E7:function(G){var B;A.z$([this,this.Ajj],[B=A.
_GetAutoObject(A.Device.Helper),B.Vl,B.Vo],0);A.z9([this,this.Ajj],A._GetAutoObject(
A.Device.Device).Bt,0);A.z$([this,this.AmI],[B=A._GetAutoObject(A.Device.Helper).
W,B.Rj,B.OnSetId],0);C.Ea.E7.call(this,G);},AmI:function(G){var FB=A._NewObject(
A.Device.Filter,0);var H2=A._NewObject(A.Device.Int32FilterCriterion,0);H2.Initialize(
1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CR(H2);A._GetAutoObject(A.Device.
Device).Bt.Bk(FB);},Ajj:function(G){this.Aao.AhS(A._NewObject(A.Core.Bp,0).Initialize(
A._GetAutoObject(A.Device.Helper).Dq()).Format(A.aaR(A.acf.Ahk)));this.BpN();this.
An();},BpN:function(){var B;var Gl=A._GetAutoObject(A.Device.Device).Bt.B8();var
Li=A._NewObject(C.Aq$,0);var VM=A._NewObject(C.Aq$,0);var QG=A._GetAutoObject(A.
Device.Helper).AOT(A._GetAutoObject(A.Device.Helper).Dq());var Dy=A._GetAutoObject(
A.Device.Helper).Aq7(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);Li.Rk([].concat(
0,Li.Go.slice(1,4)));Li.Rk(A.abN(Li.Go,(QG-Dy)|0));Li.Rk(A.abP(Li.Go,0));Li.Rk([
].concat(Li.Go.slice(0,3),150000));Li.An4(A0j);VM.Rk([].concat(0,VM.Go.slice(1,4
)));VM.Rk(A.abN(VM.Go,(QG-Dy)|0));VM.Rk(A.abP(VM.Go,0));VM.Rk([].concat(VM.Go.slice(
0,3),1500));VM.An4(A0k);Li.Axt(Gl);Li.YD();VM.Axt(Gl);VM.YD();if(Gl>0){var O=0;var
Aa1=0;var AAO=0;var AKQ=0;var A3a=0;var Bel=true;while(O<Gl){var AmD=A._GetAutoObject(
A.Device.Device).Bt.CH(O,8);var Abd=A._GetAutoObject(A.Device.Device).Bt.Hy(O,6)-
Dy;if(AmD>0){Li.AqW(Abd,AmD);if(!A3a){A3a=Abd;AKQ=AmD;}if(AAO>0){var LU=A._GetAutoObject(
A.Device.Helper).Mr(AAO,Abd);if(!!LU){var F_=A._GetAutoObject(A.acj.DV).Al2(LU,Aa1
,AmD);if(Bel){VM.AqW(AAO,F_);Bel=false;}VM.AqW(Abd,F_);}}Aa1=AmD;AAO=Abd;}O=O+1;
}var Ad9=A.acf.Big;var F_=A._GetAutoObject(A.Device.Helper).Bkk(A3a,AAO,AKQ,Aa1);
Ad9=A._GetAutoObject(A.Device.Helper).M1(Ad9,NK,F_.toFixed());Ad9=A._GetAutoObject(
A.Device.Helper).M1(Ad9,AoY,A._GetAutoObject(A.acj.DV).AaV());this.Pm.Iu.R(Ad9);
}this.AaZ=!Li.A0;if(this.AaZ)this.Pm.Iu.R(A.jV);(C.Pm.isPrototypeOf(B=this.Pm.EY
)?B:null).AnZ([B=A._GetAutoObject(A.Device.Helper).W,B.Qc,B.EG]);this.Aao.Afk(Li
);this.Pm.Afk(VM);},_Init:function(aArg){C.Ea._Init.call(this,aArg);C.ArD._Init.
call(this.Aao={I:this},0);C.ArD._Init.call(this.Pm={I:this},0);C.Alf._Init.call(
this.Ahf={I:this},0);this.__proto__=C.AM9;this.Aao.H(A0l);this.Aao.T(A.aaR(A.acf.
AfS));this.Aao.AFP(C.ANE);this.Pm.H(A0m);this.Pm.T(A.aaR(A.acf.AHP));this.Pm.AFP(
C.Pm);this.Ahf.H(RG);this.Ahf.R(A.aaR(A.acf.AkJ));this.J(this.Aao,0);this.J(this.
Pm,0);this.J(this.Ahf,0);this.Init(aArg);},_Done:function(){this.__proto__=C.Ea;
this.Aao._Done();this.Pm._Done();this.Ahf._Done();C.Ea._Done.call(this);},_ReInit:
function(){C.Ea._ReInit.call(this);this.Aao._ReInit();this.Pm._ReInit();this.Ahf.
_ReInit();this.Aao.T(A.aaR(A.acf.AfS));this.Pm.T(A.aaR(A.acf.AHP));this.Ahf.R(A.
aaR(A.acf.AkJ));},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Aao
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pm)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ahf)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoWeightsGraph"
};C.AM6={AvT:null,AvS:null,Ax7:null,Avq:null,V0:null,AbO:null,AbN:null,AcM:null,
AfE:null,Init:function(aArg){this.V0.AhS(A._NewObject(A.Core.Bp,0).Initialize(A.
_GetAutoObject(A.Device.Helper).Dq()).Format(A.aaR(A.acf.Ahk)));},A5G:function(G
){this.V0.Acw(this.Avq);this.AbO.Acw(this.AvT);this.AbN.Acw(this.AvS);this.AcM.Acw(
this.Ax7);},Ax6:function(){var Gl=A._GetAutoObject(A.Device.Device).Bt.B8();this.
Avq=A._NewObject(C.AjT,0);this.AvT=A._NewObject(C.AjT,0);this.AvS=A._NewObject(C.
AjT,0);this.Ax7=A._NewObject(C.AjT,0);if(Gl>0){var O=Gl-1;while(O>=0){var D$=A._GetAutoObject(
A.Device.Device).Bt.Hy(O,6);this.At8(this.Avq,O,3,D$);this.At8(this.AvT,O,2,D$);
this.At8(this.AvS,O,5,D$);this.At8(this.Ax7,O,4,D$);O=O-1;}}this.AaZ=!(((this.Avq.
A0+this.AvS.A0)+this.AvT.A0)+this.Ax7.A0);A.pe([this,this.A5G],this);},At8:function(
A2a,Ad,A1$,QA){var AlY=A._GetAutoObject(A.Device.Device).Bt.Jf(Ad,A1$);if(!!AlY)
A2a.OM(AlY,QA);},Acu:function(E){if(this.MQ===E)return;C.Lk.Acu.call(this,E);if(
!!this.V0)this.V0.Acu(E);if(!!this.AbO)this.AbO.Acu(E);if(!!this.AbN)this.AbN.Acu(
E);if(!!this.AcM)this.AcM.Acu(E);this.AfE.Acu(E);},Ajj:function(G){this.V0.AhS(A.
_NewObject(A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq()).Format(
A.aaR(A.acf.Ahk)));this.Ax6();if(A._GetAutoObject(A.Device.Helper).W.TimestampLastAssessment>
0)this.Dm(A.aaR(A.acf.BlJ));else this.Dm(A.aaR(A.acf.AnQ));this.An();},_Init:function(
aArg){C.Lk._Init.call(this,aArg);C.AhW._Init.call(this.V0={I:this},0);C.AhW._Init.
call(this.AbO={I:this},0);C.AhW._Init.call(this.AbN={I:this},0);C.AhW._Init.call(
this.AcM={I:this},0);C.AVd._Init.call(this.AfE={I:this},0);this.__proto__=C.AM6;
this.Dm(A.aaR(A.acf.AnQ));this.V0.H(A0n);this.V0.R(A.aaR(A.acf.AGU));this.AbO.H(
A0o);this.AbO.R(A.aaR(A.acf.Feed));this.AbN.H(A0p);this.AbN.R(A.aaR(A.acf.AGW));
this.AcM.H(A0q);this.AcM.R(A.aaR(A.acf.AGX));this.AfE.H(A0r);this.J(this.V0,-1);
this.J(this.AbO,-1);this.J(this.AbN,-1);this.J(this.AcM,-1);this.J(this.AfE,-1);
this.Init(aArg);},_Done:function(){this.__proto__=C.Lk;this.V0._Done();this.AbO.
_Done();this.AbN._Done();this.AcM._Done();this.AfE._Done();C.Lk._Done.call(this);
},_ReInit:function(){C.Lk._ReInit.call(this);this.V0._ReInit();this.AbO._ReInit(
);this.AbN._ReInit();this.AcM._ReInit();this.AfE._ReInit();this.Dm(A.aaR(A.acf.AnQ
));this.V0.R(A.aaR(A.acf.AGU));this.AbO.R(A.aaR(A.acf.Feed));this.AbN.R(A.aaR(A.
acf.AGW));this.AcM.R(A.aaR(A.acf.AGX));},_Mark:function(D){var B;C.Lk._Mark.call(
this,D);if((B=this.AvT)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvS)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ax7)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Avq)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.V0)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AbO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbN)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AcM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AfE)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoRatingsGraph"
};C.AM7={EY:null,W7:null,AeF:null,A3z:false,Init:function(aArg){this.W7.AhS(A._NewObject(
A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq()).Format(A.aaR(A.acf.
Ahk)));},Bl:function(aSize){C.Lk.Bl.call(this,aSize);this.AeF.H(this.EY.M);},Aj:
function(Ae){C.Lk.Aj.call(this,Ae);var BDt=!this.AaZ&&this.A3z;if(A._GetAutoObject(
A.Device.Helper).W.TimestampLastTemperature>0)this.AeF.R(A.aaR(A.acf.A9f));else this.
AeF.R(A.aaR(A.acf.Asc));if((A._GetAutoObject(A.Device.Helper).W.TimestampLastTemperature>
0)||(A._GetAutoObject(A.Device.Helper).W.TimestampLastAssessment>0))this.Dm(A.aaR(
A.acf.BlK));else this.Dm(A.aaR(A.acf.BlL));this.AeF.Y(BDt);},Ajj:function(G){this.
W7.AhS(A._NewObject(A.Core.Bp,0).Initialize(A._GetAutoObject(A.Device.Helper).Dq(
)).Format(A.aaR(A.acf.Ahk)));this.AaZ=true;this.A3z=true;this.Ax6();this.AVg();this.
An();},AVg:function(){this.EY.Afk(this.APB());if(!!this.EY.E3&&(this.EY.E3.A0>0)
){this.AaZ=false;this.A3z=false;}},APB:function(){var BD=A._NewObject(C.Aq$,0);var
QG=A._GetAutoObject(A.Device.Helper).AOT(A._GetAutoObject(A.Device.Helper).Dq());
var Dy=A._GetAutoObject(A.Device.Helper).Aq7(QG-(86400*this.MQ));BD.An4(A0s);BD.
Rk([].concat(0,BD.Go.slice(1,4)));BD.Rk(A.abN(BD.Go,(QG-Dy)|0));BD.Rk(A.abP(BD.Go
,3400));BD.Rk([].concat(BD.Go.slice(0,3),4200));var Gl=A._GetAutoObject(A.Device.
Device).Bt.B8();BD.Axt(Gl);BD.YD();if(Gl>0){var O=0;while(O<Gl){var Aqz=A._GetAutoObject(
A.Device.Device).Bt.CH(O,7);var AqA=A._GetAutoObject(A.Device.Device).Bt.Hy(O,6)-
Dy;if(Aqz>0)BD.AqW(AqA,Aqz);O=O+1;}}return BD;},Bkz:function(){var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();if(Gl>0){var Bg9=A._NewObject(C.AjT,0);var O=Gl-1;while(
O>=0){var D6=A._NewObject(A.Device.Rating,0);D6.EP(O,A._GetAutoObject(A.Device.Device
).Bt);var L6=A._GetAutoObject(A.Device.Helper).ADL(D6);if(!!L6)Bg9.OM(L6,D6.Timestamp
);O=O-1;}return Bg9;}else return null;},Ax6:function(){this.W7.Acw(this.Bkz());if(
!!this.W7.On&&(this.W7.On.A0>0))this.AaZ=false;},_Init:function(aArg){C.Lk._Init.
call(this,aArg);C.ArD._Init.call(this.EY={I:this},0);C.AhW._Init.call(this.W7={I:
this},0);C.Alf._Init.call(this.AeF={I:this},0);this.__proto__=C.AM7;this.EY.H(AtN
);this.EY.T(A.aaR(A.acf.Temperature));this.EY.AFP(C.AHt);this.W7.H(AJa);this.W7.
R(A.aaR(A.acf.Rating));this.AeF.H(AtN);this.J(this.EY,-2);this.J(this.W7,-2);this.
J(this.AeF,-1);this.Init(aArg);},_Done:function(){this.__proto__=C.Lk;this.EY._Done(
);this.W7._Done();this.AeF._Done();C.Lk._Done.call(this);},_ReInit:function(){C.
Lk._ReInit.call(this);this.EY._ReInit();this.W7._ReInit();this.AeF._ReInit();this.
EY.T(A.aaR(A.acf.Temperature));this.W7.R(A.aaR(A.acf.Rating));},_Mark:function(D
){var B;C.Lk._Mark.call(this,D);if((B=this.EY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.W7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeF)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoSummaryGraph"};C.Xc={Q:null,GA:null,GB:null
,Q4:null,AM:0,Gt:0,Gg:100,FM:0,Init:function(aArg){},H4:function(G){this.FM=1;C.
Ej.H4.call(this,G);},Bl:function(aSize){C.Ej.Bl.call(this,aSize);this.Q4.H([0,aSize[
1]-40,40,aSize[1]]);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);this.Q4.Y(this.Gt!==
this.Gg);this.Q4.L(this.V.AR);if((this.FM===4)||(this.FM===5))this.Q4.L(A.jb.E5);
},Amw:function(G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.Azl],this);
this.Bo.Aq(false);}this.Bo.Aq(true);},QM:function(G){if(this.FM===5)A.pe([this,this.
Azl],this);if(this.FM===4)A.pe([this,this.Azm],this);if(this.FM===1)A.pe(this.AQ
,this);this.FM=0;this.An();},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,
F[1].call(F[0])));},Adh:function(s){this.C7(s);},Au:function(E){if(A.aaZ(this.Q,
E))return;if(!!this.Q)A.z$([this,this.Adh],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.Adh],E,0);if(!!E)A.pe([this,this.Adh],this);},Amx:function(G){this.FM=4;this.
An();if(this.Bo.Bw){A.pe([this,this.Azm],this);this.Bo.Aq(false);}this.Bo.Aq(true
);},Km:function(G){this.FM=0;},Azm:function(s){this.Km(s);},Kh:function(G){this.
FM=0;},Azl:function(s){this.Kh(s);},By:function(E){if(E<this.Gt)E=this.Gt;if(E>this.
Gg)E=this.Gg;if(this.AM===E)return;this.AM=E;this.An();},Gh:function(E){if(this.
Gt===E)return;this.Gt=E;this.An();},EZ:function(E){if(this.Gg===E)return;this.Gg=
E;this.An();},_Init:function(aArg){C.Ej._Init.call(this,aArg);A.Core.BI._Init.call(
this.GA={I:this},0);A.Core.BI._Init.call(this.GB={I:this},0);A.acg.Ap._Init.call(
this.Q4={I:this},0);this.__proto__=C.Xc;this.H(KN);this.GA.Filter=5;this.GB.Filter=
4;this.Background.H(KN);this.V.H(Ada);this.V.R(LM);this.Q4.H(Ay3);this.J(this.Q4
,0);this.GA.BJ=[this,this.Amw];this.GA.D3=[this,this.Amw];this.GB.BJ=[this,this.
Amx];this.GB.D3=[this,this.Amx];this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak
));this.V.Co(null);this.Q4.Ax(A.aaL(A.ach.ANs));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ej;this.GA._Done();this.GB._Done();this.Q4._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.GA._ReInit();this.GB.
_ReInit();this.Q4._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));}
,_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
GB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Q4)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::SettingsItemBaseVertically"};C.AVE={AC:null,CO:null,HS:
null,Bl:function(aSize){C.Xc.Bl.call(this,aSize);this.CO.H([this.Q4.M[2],this.Q4.
M[1],this.M[2],this.Q4.M[3]]);},Aj:function(Ae){C.Xc.Aj.call(this,Ae);this.CO.Ab5(
0,this.CO.A0-1);if(this.Gt!==this.Gg)this.Q4.Y(true);},Init:function(aArg){},C7:
function(G){var F;if(!!this.Q&&!!this.AC)this.By(this.AC.D0((F=this.Q,F[1].call(
F[0]))));},Km:function(G){var F;var BR=this.AM;C.Xc.Km.call(this,G);this.By(this.
AM+1);if(this.AM!==BR){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[0],this.AC.C9(
this.AM)));A.abo(this.Q,0);}},Kh:function(G){var F;var BR=this.AM;C.Xc.Kh.call(this
,G);this.By(this.AM-1);if(this.AM!==BR){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(
F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(E){var QS=0;if(this.Gt
!==this.Gg){if(E<this.Gt){E=this.Gg;QS=-this.CO.GT*this.CO.A0;}if(E>this.Gg){E=this.
Gt;QS=this.CO.GT;}}C.Xc.By.call(this,E);if(!!QS)this.CO.Gi(QS);this.CO.GX(this.AM
);this.CO.HN(this.CO.Gw,true,this.HS,null);},Hp:function(G){var B;var Gk=this.CO.
G9;var CB=(C.CG.isPrototypeOf(B=this.CO.Ck)?B:null);if(!CB)return;CB.S(this.V.B_
);CB.AZ(A.aaL(A.fl.Ag));CB.L(this.V.AR);if(!!this.AC)CB.R(this.AC.Ge(Gk));else CB.
R(XC);CB.H(A.abK(CB.M,[(B=this.CO.M)[2]-B[0],this.CO.GT]));},CI:function(E){if(this.
AC===E)return;this.AC=E;if(!!this.AC){this.Gh(0);this.EZ(this.AC.Dx()-1);this.CO.
JH(this.AC.Dx());this.CO.Ab5(0,this.CO.A0-1);}},_Init:function(aArg){C.Xc._Init.
call(this,aArg);A.Core.CO._Init.call(this.CO={I:this},0);A.acl.Gp._Init.call(this.
HS={I:this},0);this.__proto__=C.AVE;this.H(KN);this.Q4.H(A0t);this.CO.Afr(40);this.
CO.Oi(C.CG);this.HS.W5(23);this.HS.HT(1);this.HS.Fu(200);this.J(this.CO,0);this.
V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.CO.Hp=[this,this.Hp];this.Init(
aArg);},_Done:function(){this.__proto__=C.Xc;this.CO._Done();this.HS._Done();C.Xc.
_Done.call(this);},_ReInit:function(){C.Xc._ReInit.call(this);this.CO._ReInit();
this.HS._ReInit();this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;C.Xc._Mark.call(this,D);if((B=this.AC)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.CO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HS)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemGroupVertically"};C.Se={AMd:0
,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.AHP));if(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing!==A._GetAutoObject(A.Device.Helper).W.
TimestampLastWeighing)this.KI((A._GetAutoObject(A.Device.Converter).Alw(this.AMd
)+CK)+A._GetAutoObject(A.acj.DV).Agr());else this.KI(A.aaR(A.acf.Unknown));},Ci:
function(G){C.FC.Ci.call(this,G);this.AMd=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight-
A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight;this.An();},_Init:function(aArg
){C.FC._Init.call(this,aArg);this.__proto__=C.Se;},_className:"Application::AnimalInfoItemWeightGain"
};C.AQe={Bd:null,Dg:null,Init:function(aArg){var B;A.zX([this,this.NL],[B=A._GetAutoObject(
A.Device.Device),B.AE_,B.AJs],0);},DY:function(G){C.IV.DY.call(this,G);this.Dg.Ax(
A._GetAutoObject(A.Device.Converter).Biu(A._GetAutoObject(A.Device.Device).Ea));
},_Init:function(aArg){C.IV._Init.call(this,aArg);A.acg.C_._Init.call(this.Bd={I:
this},0);A.acg.Ap._Init.call(this.Dg={I:this},0);this.__proto__=C.AQe;this.Bd.DE(
Ay4);this.Bd.DO(Ay5);this.Bd.L(A.jb.Bd);this.Dg.H(A0u);this.Dg.L(A.jb.Text);this.
J(this.Bd,0);this.J(this.Dg,0);this.Dg.Ax(A.aaL(A.ach.Akh));this.Init(aArg);},_Done:
function(){this.__proto__=C.IV;this.Bd._Done();this.Dg._Done();C.IV._Done.call(this
);},_ReInit:function(){C.IV._ReInit.call(this);this.Bd._ReInit();this.Dg._ReInit(
);},_Mark:function(D){var B;C.IV._Mark.call(this,D);if((B=this.Bd)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSelectedAnimalIdInfo"
};C.AOe={Z7:null,KM:null,MG:null,Timer:null,ACV:3,Aj:function(Ae){C.AB.Aj.call(this
,Ae);this.Z7.R(A._GetAutoObject(A.Device.Helper).M1(A.aaR(A.acf.Br$),NK,this.ACV.
toFixed()));},CD:function(G){this.Timer.Aq(true);},E7:function(G){this.Timer.Aq(
false);},BCI:function(G){if(this.ACV>1){this.ACV=this.ACV-1;this.An();}else{this.
Timer.Aq(false);A._GetAutoObject(A.Device.Device).Ayc();}},_Init:function(aArg){
C.AB._Init.call(this,aArg);A.acg.Text._Init.call(this.Z7={I:this},0);A.acg.Text.
_Init.call(this.KM={I:this},0);A.acg.Ap._Init.call(this.MG={I:this},0);A.Core.Timer.
_Init.call(this.Timer={I:this},0);this.__proto__=C.AOe;this.Background.L(A.jb.CX
);this.N.Y(true);this.Z7.H(A0v);this.Z7.LC(true);this.Z7.R(A.jV);this.Z7.L(A.jb.
Text);this.KM.H(A0w);this.KM.LC(true);this.KM.R(A.aaR(A.acf.A6y));this.KM.L(A.jb.
Text);this.MG.H(AJb);this.J(this.Z7,0);this.J(this.KM,0);this.J(this.MG,0);this.
Z7.S(A.aaL(A.fl.Ag));this.KM.S(A.aaL(A.fl.Ag));this.MG.Ax(A.aaL(A.ach.ACp));this.
Timer.MV=[this,this.BCI];},_Done:function(){this.__proto__=C.AB;this.Z7._Done();
this.KM._Done();this.MG._Done();this.Timer._Done();C.AB._Done.call(this);},_ReInit:
function(){C.AB._ReInit.call(this);this.Z7._ReInit();this.KM._ReInit();this.MG._ReInit(
);this.Timer._ReInit();this.KM.R(A.aaR(A.acf.A6y));this.Z7.S(A.aaL(A.fl.Ag));this.
KM.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Z7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KM)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.MG)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Timer)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::ControlledPowerOffScreen"};C.ANX={KM:null,Am4:null
,QW:null,CT:function(){this.An();},Aj:function(Ae){C.Aeu.Aj.call(this,Ae);if(A._GetAutoObject(
A.Device.Device).Abu<=10)this.KM.R(A.aaR(A.acf.BiG));else this.KM.R(A.aaR(A.acf.
A6z));},_Init:function(aArg){C.Aeu._Init.call(this,aArg);A.acg.Text._Init.call(this.
KM={I:this},0);A.acg.Ap._Init.call(this.Am4={I:this},0);C.CG._Init.call(this.QW={
I:this},0);this.__proto__=C.ANX;this.Tc.H(AJc);this.MG.H(AtR);this.KM.H(A0x);this.
KM.LC(true);this.KM.L(A.jb.Text);this.Am4.H(AJb);this.QW.H(A0y);this.QW.Y(true);
this.QW.R(A.aaR(A.acf.AVe));this.QW.L(A.jb.Text);this.J(this.KM,0);this.J(this.Am4
,0);this.J(this.QW,0);this.KM.S(A.aaL(A.fl.Ag));this.Am4.Ax(A.aaL(A.ach.ACp));this.
QW.S(A.aaL(A.fl.Ag));this.QW.AZ(A.aaL(A.fl.Ak));this.QW.Co(A.aaL(A.fl.Bi));},_Done:
function(){this.__proto__=C.Aeu;this.KM._Done();this.Am4._Done();this.QW._Done();
C.Aeu._Done.call(this);},_ReInit:function(){C.Aeu._ReInit.call(this);this.KM._ReInit(
);this.Am4._ReInit();this.QW._ReInit();this.QW.R(A.aaR(A.acf.AVe));this.KM.S(A.aaL(
A.fl.Ag));this.QW.S(A.aaL(A.fl.Ag));this.QW.AZ(A.aaL(A.fl.Ak));this.QW.Co(A.aaL(
A.fl.Bi));this.CT();},_Mark:function(D){var B;C.Aeu._Mark.call(this,D);if((B=this.
KM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Am4)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.QW)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ChargeWarningScreen"
};C.AMT={_Init:function(aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.AMT;this.
OP.Aq(false);this.OP.Af(false);this.OP.Y(false);},_className:"Application::AlarmListFilterScreen"
};C.AWF={_Init:function(aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.AWF;this.
Pl.Aq(false);this.Pl.Af(false);this.Pl.Y(false);},_className:"Application::WatchListFilterScreen"
};C.API={DY:function(G){C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.
Converter).Aej(5));},_Init:function(aArg){C.KA._Init.call(this,aArg);this.__proto__=
C.API;},_className:"Application::HeaderControlListFilter"};C.AQg={DY:function(G){
C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aej(6));},_Init:
function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.AQg;},_className:"Application::HeaderWatchListFilter"
};C.AQk={D1:null,Nt:null,_Init:function(aArg){C.Ui._Init.call(this,aArg);C.CG._Init.
call(this.D1={I:this},0);A.acg.Ap._Init.call(this.Nt={I:this},0);this.__proto__=
C.AQk;this.D1.H(Ao7);this.D1.R(A.aaR(A.acf.A68));this.D1.L(A.jb.Text);this.Nt.H(
A0z);this.Nt.L(A.jb.Text);this.Nt.A6(0x12);this.J(this.D1,-2);this.J(this.Nt,0);
this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(A.fl.Bi));this.Nt.Ax(A.aaL(A.ach.AEd)
);},_Done:function(){this.__proto__=C.Ui;this.D1._Done();this.Nt._Done();C.Ui._Done.
call(this);},_ReInit:function(){C.Ui._ReInit.call(this);this.D1._ReInit();this.Nt.
_ReInit();this.D1.R(A.aaR(A.acf.A68));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.Ui._Mark.call(this,D);if((B=this.D1)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Nt)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdWatch"};C.ANS={Ci:function(Ad){C.Aj0.Ci.call(this,Ad);if(
!!this.AY){var OD=this.AY.H_(Ad,8);var BEf=this.AY.SF(Ad,21);this.AbG.R(A._GetAutoObject(
A.Device.Helper).Mr(BEf,A._GetAutoObject(A.Device.Helper).Dq()).toFixed());this.
SM.Y(OD);this.An();}},_Init:function(aArg){C.Aj0._Init.call(this,aArg);this.__proto__=
C.ANS;},_className:"Application::CalfListWatchItem"};C.Ui={Ahv:null,Ahx:null,_Init:
function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ahv={I:this},
0);A.acg.Ap._Init.call(this.Ahx={I:this},0);this.__proto__=C.Ui;this.Ahv.H(A0A);
this.Ahv.L(A.jb.Text);this.Ahv.A6(0x12);this.Ahx.H(A0B);this.Ahx.L(A.jb.Text);this.
Ahx.A6(0x12);this.IA(this.DT,-1);this.J(this.Ahv,0);this.J(this.Ahx,0);this.Ahv.
Ax(A.aaL(A.ach.ArT));this.Ahx.Ax(A.aaL(A.ach.Ahr));},_Done:function(){this.__proto__=
C.Df;this.Ahv._Done();this.Ahx._Done();C.Df._Done.call(this);},_ReInit:function(
){C.Df._ReInit.call(this);this.Ahv._ReInit();this.Ahx._ReInit();},_Mark:function(
D){var B;C.Df._Mark.call(this,D);if((B=this.Ahv)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ahx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdFlags"
};C.Aq$={Go:A.wg,OZ:A.wf,Rk:function(E){if(A.aaY(this.Go,E))return;this.Go=E;},An4:
function(E){if(A.aaX(this.OZ,E))return;this.OZ=E;},_Init:function(aArg){A.acv.ACU.
_Init.call(this,aArg);this.__proto__=C.Aq$;},_className:"Application::BoundCoordList"
};C.Aj0={Un:null,WW:null,Uo:null,WX:null,SM:null,ZD:null,AbG:null,AP:null,A$:null
,Ec:null,LF:null,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize
);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[
0]*30)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Un.H([this.
V.M[2],0,((aSize[0]*42)/100)|0,aSize[1]]);this.WW.H(this.Un.M);this.A$.H([this.Un.
M[2]-1,0,this.Un.M[2]+1,aSize[1]]);this.Uo.H([this.Un.M[2],0,((aSize[0]*54)/100)|
0,aSize[1]]);this.WX.H(this.Uo.M);this.Ec.H([this.Uo.M[2]-1,0,this.Uo.M[2]+1,aSize[
1]]);this.SM.H([this.Uo.M[2],0,((aSize[0]*65)/100)|0,aSize[1]]);this.ZD.H(this.SM.
M);this.LF.H([this.SM.M[2]-1,0,this.SM.M[2]+1,aSize[1]]);this.AbG.H([this.SM.M[2
],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);var Lh=this.V.AR;
this.Un.AFz(Lh);this.WW.L(Lh);this.Uo.AFz(Lh);this.WX.L(Lh);this.SM.AFz(Lh);this.
ZD.L(Lh);this.AbG.L(Lh);this.ZD.Y(!this.SM.Ft());},Ci:function(Ad){if(!this.AY)return;
this.Hv=Ad;var Mz=this.AY.CH(Ad,1);var Ik=this.AY.Ano(Ad,14);var Au3=this.AY.CH(
Ad,5);var L6=this.AY.Jf(Ad,13);this.T(Mz.toFixed());if(!!L6){this.Un.Y(true);this.
Un.Axj(A._GetAutoObject(A.acj.Assessment).Bew(L6));this.WW.Y(false);}else{this.Un.
Y(false);this.WW.Y(true);}if(Au3>0){this.Uo.Y(true);this.Uo.Axj(A._GetAutoObject(
A.acj.Assessment).Bew(A._GetAutoObject(A.Device.Converter).Atn(Ik,Au3)));this.WX.
Y(false);}else{this.Uo.Y(false);this.WX.Y(true);}this.An();},_Init:function(aArg
){C.Ba._Init.call(this,aArg);C.Ku._Init.call(this.Un={I:this},0);A.acg.Text._Init.
call(this.WW={I:this},0);C.Ku._Init.call(this.Uo={I:this},0);A.acg.Text._Init.call(
this.WX={I:this},0);C.Ku._Init.call(this.SM={I:this},0);A.acg.Text._Init.call(this.
ZD={I:this},0);A.acg.Text._Init.call(this.AbG={I:this},0);A.acg.AL._Init.call(this.
AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);A.acg.AL._Init.call(this.
Ec={I:this},0);A.acg.AL._Init.call(this.LF={I:this},0);this.__proto__=C.Aj0;this.
WW.H(A0C);this.WW.R(Ao8);this.WX.H(Ao9);this.WX.R(Ao8);this.SM.Axj(A.jb.Rz);this.
ZD.H(Ao9);this.ZD.R(RH);this.AP.L(A.jb.Bd);this.A$.L(A.jb.Bd);this.Ec.L(A.jb.Bd);
this.LF.L(A.jb.Bd);this.J(this.Un,0);this.J(this.WW,0);this.J(this.Uo,0);this.J(
this.WX,0);this.J(this.SM,0);this.J(this.ZD,0);this.J(this.AbG,0);this.J(this.AP
,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.LF,0);this.WW.S(A.aaL(A.fl.Ag
));this.WX.S(A.aaL(A.fl.Ag));this.ZD.S(A.aaL(A.fl.Ag));this.AbG.S(A.aaL(A.fl.Ag)
);this.Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.Un._Done();this.WW.
_Done();this.Uo._Done();this.WX._Done();this.SM._Done();this.ZD._Done();this.AbG.
_Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.LF._Done();C.Ba._Done.
call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.Un._ReInit();this.WW.
_ReInit();this.Uo._ReInit();this.WX._ReInit();this.SM._ReInit();this.ZD._ReInit(
);this.AbG._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ec._ReInit();this.
LF._ReInit();this.WW.S(A.aaL(A.fl.Ag));this.WX.S(A.aaL(A.fl.Ag));this.ZD.S(A.aaL(
A.fl.Ag));this.AbG.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this
,D);if((B=this.Un)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WW)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Uo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WX)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.SM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ZD
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbG)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LF)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListFlagItem"};C.DS={PT:null,AnJ:null
,E3:null,DS:null,Ar5:0,Ar6:0,A8x:0,Ane:0,Arm:0,Init:function(aArg){this.ATX(6);this.
ATY(8);this.AT9(A.jb.AW);this.AT_(3);},Aj:function(Ae){var B;A.Core.P.Aj.call(this
,Ae);this.DS.Bnq([this.DS.AbC[0],(B=this.DS.M)[3]-B[1]]);this.W8(this);},ATW:function(
E){if(this.PT===E)return;this.PT=E;this.DS.ATW(E);},AT_:function(E){if(this.Ar6===
E)return;this.Ar6=E;this.DS.AT_(E);},AT9:function(E){if(this.Ar5===E)return;this.
Ar5=E;this.DS.AT9(E);this.DS.Bnu(E);},W8:function(G){var B;while(!!this.DS.Ai)this.
HU(this.DS.Ai);if(!this.E3)return;this.DS.An4([((this.E3.OZ[0]*((B=this.M)[2]-B[
0]))/(this.E3.Go[2]-this.E3.Go[0]))|0,this.DS.OZ[1]]);this.DS.An4([this.DS.OZ[0]
,((this.E3.OZ[1]*((B=this.M)[3]-B[1]))/(this.E3.Go[3]-this.E3.Go[1]))|0]);var O;
var Dj=this.DS.OZ[1];var D$;var A5R=this.E3.Go[1];var BlI=(((B=this.DS.M)[3]-B[1
])/this.DS.OZ[1])|0;for(O=0;O<BlI;O=O+1){D$=A._NewObject(A.acg.Text,0);D$.H([0,((((
B=this.M)[3]-B[1])-(O*Dj))-(this.AnJ.Ascent+this.AnJ.Descent))+2,((B=this.M)[2]-
B[0])-this.Ar6,(((B=this.M)[3]-B[1])-(O*Dj))+2]);D$.L(this.A8x);D$.S(this.AnJ);D$.
A6(0x24);if(O>0)D$.R(this.AKr(A5R));else D$.R(this.AK0());A5R=A5R+this.E3.OZ[1];
this.J(D$,0);}},BHZ:function(s){this.W8(s);},Boj:function(E){if(this.AnJ===E)return;
this.AnJ=E;this.An();},AzV:function(A1R){var B;if(!this.E3||(this.E3.Go[3]===this.
E3.Go[1]))return 0;return(((A1R-this.E3.Go[1])*((B=this.M)[3]-B[1]))/(this.E3.Go[
3]-this.E3.Go[1]))|0;},Afk:function(E){if(this.E3===E)return;this.E3=E;if(!E)this.
DS.Afk(null);else{var BD=A._NewObject(A.acv.ACU,0);BD.Axt(this.E3.AEQ);BD.YD();var
JL=E.Ama;while(!!JL){BD.AqW(this.Bz_(JL.Qo),this.Bz$(JL.Qp));JL=JL.Ai;}this.DS.Afk(
BD);this.An();}},Bz_:function(Byl){var B;if(!this.E3||(this.E3.Go[2]===this.E3.Go[
0]))return 0;return((Byl-this.E3.Go[0])*((B=this.M)[2]-B[0]))/(this.E3.Go[2]-this.
E3.Go[0]);},Bz$:function(A1R){var B;if(!this.E3||(this.E3.Go[3]===this.E3.Go[1])
)return 0;return((A1R-this.E3.Go[1])*((B=this.M)[3]-B[1]))/(this.E3.Go[3]-this.E3.
Go[1]);},AKr:function(Apt){return Apt.toFixed();},AK0:function(){return A.jV;},ATY:
function(E){if(this.Ane===E)return;this.Ane=E;this.DS.ATY(E);},ATX:function(E){if(
this.Arm===E)return;this.Arm=E;this.DS.ATX(E);},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acv.DS._Init.call(this.DS={I:this},0);this.__proto__=C.DS;this.
H(AJd);this.A8x=A.jb.Text;this.DS.A1(0x3F);this.DS.H(AJd);this.DS.BoJ(A0D);this.
DS.Bne(A.jb.Rz);this.DS.Bn3(A.jb.Bd);this.DS.Bo6(A.jb.Rz);this.J(this.DS,0);this.
PT=A.aaL(A.acv.ADc);this.AnJ=A.aaL(A.fl.Bi);this.Init(aArg);},_Done:function(){this.
__proto__=A.Core.P;this.DS._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.DS._ReInit();this.Boj(A.aaL(A.fl.Bi));},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.PT)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AnJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.E3)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.DS)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::Graph"};C.ANE={AKr:function(Apt){return A._GetAutoObject(
A.Device.Converter).AyF(Apt,0);},AK0:function(){return A._GetAutoObject(A.acj.DV
).Agr();},_Init:function(aArg){C.DS._Init.call(this,aArg);this.__proto__=C.ANE;}
,_className:"Application::BodyWeightGraph"};C.Pm={JX:null,EB:null,Em:null,Ga:null
,IR:null,IS:null,Init:function(aArg){this.ATW(null);},W8:function(G){var B;var F;
C.DS.W8.call(this,G);var ALu=0;var AMi=0;if(!!this.JX){ALu=this.AzV(A._GetAutoObject(
A.Device.Helper).ADK((F=this.JX,F[1].call(F[0]))));AMi=this.AzV(A._GetAutoObject(
A.Device.Helper).ADJ((F=this.JX,F[1].call(F[0]))));}this.Ga.H(A.abP(this.Ga.M,0)
);this.Ga.H([].concat(this.Ga.M.slice(0,3),((B=this.M)[3]-B[1])-AMi));this.IR.H(
A.abO(this.IR.M,(this.Ga.M[3]-((((B=this.IR.M)[3]-B[1])/2)|0))-2));this.Em.H(A.abP(
this.Em.M,this.Ga.M[3]));this.Em.H([].concat(this.Em.M.slice(0,3),((B=this.M)[3]-
B[1])-ALu));this.IS.H(A.abO(this.IS.M,(this.Em.M[3]-((((B=this.IS.M)[3]-B[1])/2)|
0))+2));this.EB.H(A.abP(this.EB.M,this.Em.M[3]));this.EB.H([].concat(this.EB.M.slice(
0,3),(B=this.M)[3]-B[1]));},AKr:function(Apt){return A._GetAutoObject(A.Device.Converter
).Tq(Apt,0,true);},AK0:function(){return A._GetAutoObject(A.acj.DV).AaV();},AnZ:
function(E){if(A.aaZ(this.JX,E))return;if(!!this.JX)A.z$([this,this.Aja],this.JX
,0);this.JX=E;if(!!E)A.zX([this,this.Aja],E,0);if(!!E)A.pe([this,this.Aja],this);
},Aja:function(G){this.An();},_Init:function(aArg){C.DS._Init.call(this,aArg);A.
acg.AL._Init.call(this.EB={I:this},0);A.acg.AL._Init.call(this.Em={I:this},0);A.
acg.AL._Init.call(this.Ga={I:this},0);A.acg.AL._Init.call(this.IR={I:this},0);A.
acg.AL._Init.call(this.IS={I:this},0);this.__proto__=C.Pm;this.EB.A1(0xD);this.EB.
H(Aax);this.EB.L(A.jb.Gn);this.Em.A1(0xD);this.Em.H(Tu);this.Em.L(A.jb.If);this.
Ga.A1(0xD);this.Ga.H(Aaw);this.Ga.L(A.jb.E5);this.IR.A1(0xD);this.IR.H(Aaz);this.
IR.Aw7(A.jb.If);this.IR.Aw8(A.jb.If);this.IR.Aw_(A.jb.E5);this.IR.Aw9(A.jb.E5);this.
IS.A1(0xD);this.IS.H(XB);this.IS.Aw7(A.jb.Gn);this.IS.Aw8(A.jb.Gn);this.IS.Aw_(A.
jb.If);this.IS.Aw9(A.jb.If);this.J(this.EB,-1);this.J(this.Em,-1);this.J(this.Ga
,-1);this.J(this.IR,-1);this.J(this.IS,-1);this.Init(aArg);},_Done:function(){this.
__proto__=C.DS;this.EB._Done();this.Em._Done();this.Ga._Done();this.IR._Done();this.
IS._Done();C.DS._Done.call(this);},_ReInit:function(){C.DS._ReInit.call(this);this.
EB._ReInit();this.Em._ReInit();this.Ga._ReInit();this.IR._ReInit();this.IS._ReInit(
);},_Mark:function(D){var B;C.DS._Mark.call(this,D);if((B=this.JX)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.EB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Em)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ga)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.IR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IS)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::WeightGainGraph"};C.ArD={EY:null,E3:null,Sr:null,Iu:
null,Bd:null,Aym:A.jV,DN:A.jV,APD:null,Init:function(aArg){},Bl:function(aSize){
A.Core.P.Bl.call(this,aSize);this.Bd.H([].concat([0,aSize[1]-2],aSize));this.Sr.
H([30,0,aSize[0]-2,30]);this.Iu.H(this.Sr.M);if(!!this.EY)this.EY.H([30,this.Sr.
M[3],aSize[0],this.Bd.M[1]]);},AhS:function(E){if(this.Aym===E)return;this.Aym=E;
this.Iu.R(E);},T:function(E){if(this.DN===E)return;this.DN=E;this.Sr.R(E);},AFP:
function(E){if(this.APD===E)return;this.APD=E;this.Bqp(this);},Bqp:function(G){var
B;if(!!this.EY)this.HU(this.EY);this.EY=(C.DS.isPrototypeOf(B=A._NewObject(this.
APD,0))?B:null);if(!!this.EY){this.EY.H(A0E);this.EY.Afk(this.E3);this.J(this.EY
,0);}},Afk:function(E){if(this.E3===E)return;this.E3=E;if(!!this.EY)this.EY.Afk(
E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text._Init.call(this.
Sr={I:this},0);A.acg.Text._Init.call(this.Iu={I:this},0);A.acg.AL._Init.call(this.
Bd={I:this},0);this.__proto__=C.ArD;this.H(AaD);this.Aq(false);this.Sr.H(A0F);this.
Sr.A6(0x11);this.Sr.R(LM);this.Sr.L(A.jb.Text);this.Iu.A6(0x14);this.Iu.R(A.jV);
this.Iu.L(A.jb.Text);this.Bd.H(A0G);this.Bd.L(A.jb.Bd);this.J(this.Sr,0);this.J(
this.Iu,0);this.J(this.Bd,0);this.Sr.S(A.aaL(A.fl.Ak));this.Iu.S(A.aaL(A.fl.Ak));
this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.Sr._Done();this.
Iu._Done();this.Bd._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.
P._ReInit.call(this);this.Sr._ReInit();this.Iu._ReInit();this.Bd._ReInit();this.
Sr.S(A.aaL(A.fl.Ak));this.Iu.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.EY)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
E3)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Sr)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Iu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bd)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::GraphItem"};C.ANd={Ag0:null,GX:function(E
){var F;C.Gj.GX.call(this,E);if(!!this.Ag0)(F=this.Ag0,F[2].call(F[0],E));},A_J:
function(E){if(A.aaZ(this.Ag0,E))return;if(!!this.Ag0)A.z$([this,this.A4b],this.
Ag0,0);this.Ag0=E;if(!!E)A.zX([this,this.A4b],E,0);if(!!E)A.pe([this,this.A4b],this
);},A4b:function(G){var F;if(!this.Ag0)return;(F=this.Ag0,F[2].call(F[0],this.FS(
)));},_Init:function(aArg){C.Gj._Init.call(this,aArg);this.__proto__=C.ANd;},_Mark:
function(D){var B;C.Gj._Mark.call(this,D);if((B=this.Ag0)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);},_className:"Application::AnimalScrollList"};C.AVd={Rx:null
,Qk:null,Yg:null,Yh:null,MQ:0,CT:function(){this.An();},Bl:function(aSize){var B;
A.Core.P.Bl.call(this,aSize);this.Rx.H(A.abI(this.Rx.M,(((B=this.M)[3]-B[1])/2)|
0));this.Qk.H(A.abI(this.Qk.M,(((B=this.M)[3]-B[1])/2)|0));this.Rx.H(A.abO(this.
Rx.M,(((B=this.M)[3]-B[1])/2)|0));this.Qk.H(A.abO(this.Qk.M,(((B=this.M)[3]-B[1]
)/2)|0));},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Rx.R(A._GetAutoObject(
A.Device.Helper).M1(A.aaR(A.acf.BlC),NK,this.MQ.toFixed()));},Acu:function(E){if(
this.MQ===E)return;this.MQ=E;this.BDh(this);},BDh:function(G){var B;var AKz=(((B=
this.M)[2]-B[0])/this.MQ)|0;this.Yg.H(A.abM(this.Yg.M,(((B=this.M)[2]-B[0])-(this.
MQ*AKz))+(((AKz/2)-(((B=this.Yg.M)[2]-B[0])/2))|0)));this.Yh.H(A.abM(this.Yh.M,(((
B=this.M)[2]-B[0])-AKz)+(((AKz/2)-(((B=this.Yh.M)[2]-B[0])/2))|0)));this.An();},
_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text._Init.call(this.Rx={
I:this},0);A.acg.Text._Init.call(this.Qk={I:this},0);A.acg.Text._Init.call(this.
Yg={I:this},0);A.acg.Text._Init.call(this.Yh={I:this},0);this.__proto__=C.AVd;this.
H(BC);this.Rx.H(A0H);this.Rx.Hq(5);this.Rx.A6(0x11);this.Rx.L(A.jb.Text);this.Qk.
H(A0I);this.Qk.Hq(5);this.Qk.A6(0x14);this.Qk.R(A.aaR(A.acf.Aib));this.Qk.L(A.jb.
Text);this.Yg.H(A0J);this.Yg.R(AJe);this.Yg.L(A.jb.Text);this.Yh.H(A0K);this.Yh.
R(AJe);this.Yh.L(A.jb.Text);this.J(this.Rx,0);this.J(this.Qk,0);this.J(this.Yg,0
);this.J(this.Yh,0);this.Rx.S(A.aaL(A.fl.Ak));this.Qk.S(A.aaL(A.fl.Ak));this.Yg.
S(A.aaL(A.fl.H9));this.Yh.S(A.aaL(A.fl.H9));},_Done:function(){this.__proto__=A.
Core.P;this.Rx._Done();this.Qk._Done();this.Yg._Done();this.Yh._Done();A.Core.P.
_Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Rx._ReInit(
);this.Qk._ReInit();this.Yg._ReInit();this.Yh._ReInit();this.Qk.R(A.aaR(A.acf.Aib
));this.Rx.S(A.aaL(A.fl.Ak));this.Qk.S(A.aaL(A.fl.Ak));this.CT();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Rx)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Qk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yg)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yh)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RatingsGraphScale"
};C.Lk={Wq:null,Aj6:null,K1:A.jV,MQ:0,AaZ:false,Init:function(aArg){var A2P=A._NewObject(
C.Kv,0);var O;for(O=0;O<3;O=O+1)if(A._GetAutoObject(A.Device.Helper).W.R8()<A2P.
C9(O))A2P.AnP=O+1;this.Wq.CI(A2P);},Aj:function(Ae){C.Ea.Aj.call(this,Ae);this.Aj6.
Y(this.AaZ);if(this.AaZ)this.Bb(null);else this.Bb(this.Wq);},CD:function(G){var
B;var F;C.Ea.CD.call(this,G);if(!(F=this.Wq.Q,F[1].call(F[0])))(F=this.Wq.Q,F[2].
call(F[0],this.Wq.AC.C9(0)));A.zX([this,this.AJH],[B=A._GetAutoObject(A.Device.Helper
),B.Vl,B.Vo],0);A.zV([this,this.AJH],A._GetAutoObject(A.Device.Device).Bt,0);A.zX([
this,this.AmI],[B=A._GetAutoObject(A.Device.Helper).W,B.Rj,B.OnSetId],0);A.pe([this
,this.AmI],this);},E7:function(G){var B;A.z$([this,this.AJH],[B=A._GetAutoObject(
A.Device.Helper),B.Vl,B.Vo],0);A.z9([this,this.AJH],A._GetAutoObject(A.Device.Device
).Bt,0);A.z$([this,this.AmI],[B=A._GetAutoObject(A.Device.Helper).W,B.Rj,B.OnSetId
],0);C.Ea.E7.call(this,G);},ZP:function(E){if(A.aa0(this.AQ,E))return;C.Ea.ZP.call(
this,E);this.Wq.AQ=E;},Acu:function(E){if(this.MQ===E)return;this.MQ=E;A.pe([this
,this.AmI],this);},BxU:function(Ar){this.Acu(Ar);},Ajj:function(G){},AJH:function(
s){this.Ajj(s);},Dm:function(E){if(this.K1===E)return;this.K1=E;this.Aj6.R(E);},
AmI:function(G){var FB=A._NewObject(A.Device.Filter,0);var Az6=A._NewObject(A.Device.
UInt32FilterCriterion,0);Az6.Initialize(6,2,(A._GetAutoObject(A.Device.Converter
).Aib()-((this.MQ-1)*86400))-1,true);FB.CR(Az6);var H2=A._NewObject(A.Device.Int32FilterCriterion
,0);H2.Initialize(1,0,A._GetAutoObject(A.Device.Helper).W.Id,true);FB.CR(H2);A._GetAutoObject(
A.Device.Device).Bt.Bk(FB);},Bmy:function(){return this.MQ;},_Init:function(aArg
){C.Ea._Init.call(this,aArg);C.AVE._Init.call(this.Wq={I:this},0);C.Alf._Init.call(
this.Aj6={I:this},0);this.__proto__=C.Lk;this.Wq.H(BC);this.Aj6.H(RG);this.J(this.
Wq,0);this.J(this.Aj6,0);this.Wq.Au([this,this.Bmy,this.BxU]);this.Init(aArg);},
_Done:function(){this.__proto__=C.Ea;this.Wq._Done();this.Aj6._Done();C.Ea._Done.
call(this);},_ReInit:function(){C.Ea._ReInit.call(this);this.Wq._ReInit();this.Aj6.
_ReInit();},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Wq)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Aj6)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoGraph"};C.AOm={Wy:null,Y9:null,RatingMode:null,P4:null,_Init:
function(aArg){C.Ch._Init.call(this,aArg);C.NA._Init.call(this.Wy={I:this},0);C.
BW._Init.call(this.Y9={I:this},0);C.RatingMode._Init.call(this.RatingMode={I:this
},0);C.IB._Init.call(this.P4={I:this},0);this.__proto__=C.AOm;var B;this.Hm.R(A.
aaR(A.acf.AC5));this.Jl(A.aaR(A.acf.A62));this.Wy.H(Ao$);this.Wy.Af(true);this.Wy.
T(A.aaR(A.acf.Atz));this.Wy.Bh(true);this.Wy.NC(23);this.Y9.H(A0L);this.Y9.Af(true
);this.Y9.T(A.aaR(A.acf.Baf));this.Y9.Bh(false);this.P4.H(AJf);this.P4.Af(true);
this.P4.T(A.aaR(A.acf.A6Y));this.P4.Bh(true);this.P4.Gh(3);this.P4.EZ(14);this.P4.
I2(A.aaR(A.acf.Kv)+AtS);this.P4.Jm(A.aaR(A.acf.GO)+AtS);this.J(this.Wy,0);this.J(
this.Y9,0);this.J(this.P4,0);this.Wy.AQ=[B=this.Wy,B.NG];this.Y9.Au([B=this.RatingMode
,B.Cb,B.Cd]);this.Y9.CI(this.RatingMode);this.P4.Au([B=A._GetAutoObject(A.Device.
Device),B.A9O,B.Bcl]);},_Done:function(){this.__proto__=C.Ch;this.Wy._Done();this.
Y9._Done();this.RatingMode._Done();this.P4._Done();C.Ch._Done.call(this);},_ReInit:
function(){C.Ch._ReInit.call(this);this.Wy._ReInit();this.Y9._ReInit();this.RatingMode.
_ReInit();this.P4._ReInit();this.Hm.R(A.aaR(A.acf.AC5));this.Jl(A.aaR(A.acf.A62)
);this.Wy.T(A.aaR(A.acf.Atz));this.Y9.T(A.aaR(A.acf.Baf));this.P4.T(A.aaR(A.acf.
A6Y));this.P4.I2(A.aaR(A.acf.Kv)+AtS);this.P4.Jm(A.aaR(A.acf.GO)+AtS);},_Mark:function(
D){var B;C.Ch._Mark.call(this,D);if((B=this.Wy)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Y9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.RatingMode)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.P4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DataAcquisitionSettingsScreen"
};C.AvI={Init:function(aArg){this.V.Text.A6(0x11);this.V.Text.Hq(10);},Aj:function(
Ae){var B;C.Cn.Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20
);var GH=this.Bo.Bw;var FX=A.jb.Aew;var G1=A.jb.Bm;if(this.Ho){FX=A.jb.Bm;G1=A.jb.
Text;}if(!Hh){this.Background.L(FX);this.V.L(A.jb.CM);}else if(GH){this.Background.
L(A.jb.AW);this.V.L(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.AW);this.V.L(A.
jb.Bm);}else{this.Background.L(FX);this.V.L(G1);}this.LX=Hh;this.KU=Fz;this.QN=GH;
},_Init:function(aArg){C.Cn._Init.call(this,aArg);this.__proto__=C.AvI;this.V.S(
A.aaL(A.fl.Ak));this.Init(aArg);},_ReInit:function(){C.Cn._ReInit.call(this);this.
V.S(A.aaL(A.fl.Ak));},_className:"Application::EnumItemText"};C.ADS={Ap:null,Init:
function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,
B.Qc,B.EG],0);A.pe([this,this.DY],this);},Dh:function(E){C.BT.Dh.call(this,E);this.
Ap.L(E);},DY:function(G){switch(A._GetAutoObject(A.Device.Helper).W.AnimalType){
case 0:this.Ap.Ax(A.aaL(A.ach.ADP));break;case 1:this.Ap.Ax(A.aaL(A.ach.AP0));break;
case 2:this.Ap.Ax(A.aaL(A.ach.AP2));break;default:A.ab5("%s%e",Ay6,A._GetAutoObject(
A.Device.Helper).W.AnimalType);}},_Init:function(aArg){C.BT._Init.call(this,aArg
);A.acg.Ap._Init.call(this.Ap={I:this},0);this.__proto__=C.ADS;this.Ap.H(AtT);this.
J(this.Ap,0);this.Ap.Ax(A.aaL(A.ach.ADP));this.Init(aArg);},_Done:function(){this.
__proto__=C.BT;this.Ap._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.
call(this);this.Ap._ReInit();},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((
B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderNewAnimal"
};C.ADT={Ap:null,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Helper).W,B.Qc,B.EG],0);A.pe([this,this.DY],this);},Dh:function(E){C.BT.
Dh.call(this,E);this.Ap.L(E);},DY:function(G){switch(A._GetAutoObject(A.Device.Helper
).W.AnimalType){case 0:this.Ap.Ax(A.aaL(A.ach.ADQ));break;case 1:this.Ap.Ax(A.aaL(
A.ach.AP1));break;case 2:this.Ap.Ax(A.aaL(A.ach.AP3));break;default:A.ab5("%s%e"
,Ay6,A._GetAutoObject(A.Device.Helper).W.AnimalType);}},_Init:function(aArg){C.BT.
_Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={I:this},0);this.__proto__=C.ADT;
this.Ap.H(AtT);this.J(this.Ap,0);this.Ap.Ax(A.aaL(A.ach.ADQ));this.Init(aArg);},
_Done:function(){this.__proto__=C.BT;this.Ap._Done();C.BT._Done.call(this);},_ReInit:
function(){C.BT._ReInit.call(this);this.Ap._ReInit();},_Mark:function(D){var B;C.
BT._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeaderNewAnimals"};C.FC={BX:null,AyA:A.jV,Dh:function(E){C.JW.Dh.call(
this,E);this.BX.L(E);},KI:function(E){if(this.AyA===E)return;this.AyA=E;this.BX.
R(E);},_Init:function(aArg){C.JW._Init.call(this,aArg);C.CG._Init.call(this.BX={
I:this},0);this.__proto__=C.FC;this.BX.A1(0x34);this.BX.H(Ay1);this.BX.A6(0x11);
this.BX.L(A.jb.Text);this.J(this.BX,0);this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(
A.fl.Ak));this.BX.Co(A.aaL(A.fl.Bi));},_Done:function(){this.__proto__=C.JW;this.
BX._Done();C.JW._Done.call(this);},_ReInit:function(){C.JW._ReInit.call(this);this.
BX._ReInit();this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));this.BX.Co(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.JW._Mark.call(this,D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMonochromeInfoItem"};C.
APl={W0:function(G){var B;this.AgU();this.Avg(A.aaR(A.acf.BkL),[this,this.Bpk],[
B=A._GetAutoObject(A.Device.Device),B.A9P,B.Bcm]);A._GetAutoObject(C.B4).F$();this.
Jb(A.aaR(A.acf.AWf),[this,this.AUD],5);this.Jb(A.aaR(A.acf.AWd),[this,this.AUC],
7);this.Jb(A.aaR(A.acf.Aos),[this,this.Axw],2);this.Jb(A.aaR(A.acf.Aee),[this,this.
AFv],1);this.Jb(A.aaR(A.acf.Ave),[this,this.AFp],0);A._GetAutoObject(C.B4).F$();
A._GetAutoObject(C.B4).N0(A.aaR(A.acf.Ar7)+A.aaR(A.acf.Colon));A._GetAutoObject(
A.Device.Device).Dr(6);},DG:function(G){},AbT:function(){return C.ACG;},AbU:function(
){return C.AD0;},Rp:function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).A7V());},HV:function(G){var F;C.GM.HV.call(this,G);if(this.AkF(
)===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjP((F=this.Fr,F[1].call(
F[0]))));this.N.Cf=[this,this.AaH];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false
);},AgG:function(){A._GetAutoObject(C.A7).Cc(44);},Bpk:function(G){A._GetAutoObject(
A.Device.Device).Axm(!A._GetAutoObject(A.Device.Device).Ary);this.AoC(this);},AoC:
function(G){var Bc=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();var Aw=Bc.DH(
30,3);if(!!Aw)Bc.MZ(Aw);if(A._GetAutoObject(A.Device.Device).Ary){var AAN=A._NewObject(
A.Device.UInt32FilterCriterion,0);var A3J=A._GetAutoObject(A.Device.Helper).Dq()-
21600;AAN.Initialize(30,3,A3J,true);Bc.CR(AAN);}A._GetAutoObject(A.Device.Device
).Am.Bk(Bc);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.APl;
var B;this.Du(C.APW);this.Dm(A.aaR(A.acf.A9c));this.Axr([B=A._GetAutoObject(A.Device.
Device),B.A9N,B.Bck]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(
A.acf.A9c));},_className:"Application::FreshCowListScreen"};C.APk={_Init:function(
aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.APk;this.JZ.Aq(false);this.JZ.
Af(false);this.JZ.Y(false);this.It.Aq(false);this.It.Af(false);this.It.Y(false);
},_className:"Application::FreshCowListFilterScreen"};C.APW={DY:function(G){C.KA.
DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aej(7));},_Init:
function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.APW;},_className:"Application::HeaderFreshCowListFilter"
};C.AD0={JG:null,D1:null,_Init:function(aArg){C.Df._Init.call(this,aArg);C.CG._Init.
call(this.JG={I:this},0);C.CG._Init.call(this.D1={I:this},0);this.__proto__=C.AD0;
this.A_5(1);this.JG.H(A0M);this.JG.R((A.aaR(A.acf.Calving)+Ade)+A.aaR(A.acf.BaT)
);this.JG.L(A.jb.Text);this.D1.H(A0N);this.D1.R(A.aaR(A.acf.AEI));this.D1.L(A.jb.
Text);this.J(this.JG,0);this.J(this.D1,0);this.JG.S(A.aaL(A.fl.Ak));this.JG.AZ(A.
aaL(A.fl.Bi));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(A.aaL(A.fl.Bi));},_Done:function(
){this.__proto__=C.Df;this.JG._Done();this.D1._Done();C.Df._Done.call(this);},_ReInit:
function(){C.Df._ReInit.call(this);this.JG._ReInit();this.D1._ReInit();this.JG.R((
A.aaR(A.acf.Calving)+Ade)+A.aaR(A.acf.BaT));this.D1.R(A.aaR(A.acf.AEI));this.JG.
S(A.aaL(A.fl.Ak));this.JG.AZ(A.aaL(A.fl.Bi));this.D1.S(A.aaL(A.fl.Ak));this.D1.AZ(
A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.JG).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.D1)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdFreshCow"};C.ACG={AHu:null,K4:null,U0:null,AP:null,A$:null
,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.
H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0)
);this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.U0.H([this.V.M[2],0,((
aSize[0]*72)/100)|0,aSize[1]]);this.A$.H([this.U0.M[2]-1,0,this.U0.M[2]+1,aSize[
1]]);this.K4.H([this.U0.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(
this,Ae);this.K4.L(this.V.AR);this.U0.Dh(this.V.AR);},Ci:function(Ad){if(!this.AY
)return;this.Hv=Ad;if(!!this.AY){var G2=this.AY.CH(Ad,0);var Mz=this.AY.CH(Ad,1);
var A3I=this.AY.CH(Ad,29);var Al4=this.AY.Hy(Ad,28);this.T(Mz.toFixed());this.K4.
R(A3I.toFixed());this.U0.Acu(A._GetAutoObject(A.Device.Device).Arx+1);this.U0.BoY(
Al4);this.U0.R(A._GetAutoObject(A.acj.K0).Aj_(Al4));A._GetAutoObject(A.Device.Device
).Ta(Ad);this.AqJ(G2);this.Ax6();A._GetAutoObject(A.Device.Device).Bt.Bk(null);this.
An();}},A5G:function(G){this.U0.Acw(this.AHu);},Ax6:function(){var Gl=A._GetAutoObject(
A.Device.Device).Bt.B8();this.AHu=A._NewObject(C.AjT,0);if(Gl>0){var O=Gl-1;while(
O>=0){var D$=A._GetAutoObject(A.Device.Device).Bt.Hy(O,6);this.At8(this.AHu,O,9,
D$);O=O-1;}}A.pe([this,this.A5G],this);},At8:function(A2a,Ad,A1$,QA){var AlY=A._GetAutoObject(
A.Device.Device).Bt.Jf(Ad,A1$);if(!!AlY)A2a.OM(AlY,QA);},AqJ:function(Adt){var FB=
A._NewObject(A.Device.Filter,0);var Az6=A._NewObject(A.Device.UInt32FilterCriterion
,0);Az6.Initialize(6,2,A._GetAutoObject(A.Device.Helper).Aaa(A._GetAutoObject(A.
Device.Device).Arx)-1,true);FB.CR(Az6);var H2=A._NewObject(A.Device.Int32FilterCriterion
,0);H2.Initialize(1,0,Adt,true);FB.CR(H2);A._GetAutoObject(A.Device.Device).Bt.Bk(
FB);},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.Text._Init.call(this.
K4={I:this},0);C.AU_._Init.call(this.U0={I:this},0);A.acg.AL._Init.call(this.AP={
I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);this.__proto__=C.ACG;this.AP.
L(A.jb.Bd);this.A$.L(A.jb.Bd);this.J(this.K4,0);this.J(this.U0,0);this.J(this.AP
,0);this.J(this.A$,0);this.K4.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.K4._Done();this.U0._Done();this.AP._Done();this.A$._Done(
);C.Ba._Done.call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.K4._ReInit(
);this.U0._ReInit();this.AP._ReInit();this.A$._ReInit();this.K4.S(A.aaL(A.fl.Ag)
);},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AHu)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.K4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U0
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListFreshCowItem"
};C.AU_={AVT:0,Init:function(aArg){},APt:function(){return A._GetAutoObject(A.Device.
Helper).Aq7(this.AVT);},APv:function(){return this.APt()+(this.MQ*86400);},BoY:function(
E){if(this.AVT===E)return;this.AVT=E;A.pe([this,this.W8],this);},_Init:function(
aArg){C.AhW._Init.call(this,aArg);this.__proto__=C.AU_;this.Bd.H(A0O);this.BoV(true
);this.Init(aArg);},_className:"Application::RatingHistoryFixedItem"};C.FactoryResetScope={
FactoryResetScopeToString:null,Dx:function(){if(this.K&&this.K.Dx)return this.K.
Dx.apply(this,arguments);else return C.FactoryResetScope.BvR.apply(this,arguments
);},BvR:function(){return 3;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=3))return A.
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
BhW:false,Init:function(aArg){this.BhW=!!A._GetAutoObject(A.Device.Helper).W.TransponderId;
},Ez:function(G){if(this.Be2){A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);if(this.BhW)A._GetAutoObject(A.Device.Device).AV(106,true,A.
_GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),0,null);else A._GetAutoObject(
A.Device.Device).AV(67,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(
),0,null);}C.SetTransponderScreen.Ez.call(this,G);},_Init:function(aArg){C.SetTransponderScreen.
_Init.call(this,aArg);this.__proto__=C.SetSaveTransponderScreen;this.Init(aArg);
},_className:"Application::SetSaveTransponderScreen"};C.AS5={W0:function(G){this.
AgU();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.Settings),[this,this.A4K]);A._GetAutoObject(
C.B4).F$();this.AMP();A._GetAutoObject(C.B4).N0(A.aaR(A.acf.LinkTransponder));A.
_GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).N0(A.aaR(A.acf.ASi)+A.aaR(A.acf.
Colon));A._GetAutoObject(A.Device.Device).Dr(6);},DG:function(G){},AbT:function(
){return C.Ara;},AbU:function(){return C.ArH;},Rp:function(G){A._GetAutoObject(A.
Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).ADC());},HV:function(G){C.
MB.HV.call(this,G);if(this.AkF()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjP(A._GetAutoObject(A.Device.Converter).AMK(this.Mc.ADE())));this.N.Cf=[this,
this.AaH];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false);},AgG:function(){A.
_GetAutoObject(C.A7).Cc(47);},A4K:function(G){A._GetAutoObject(A.Device.Device).
Dr(0);A._GetAutoObject(C.A7).Cc(89);},_Init:function(aArg){C.MB._Init.call(this,
aArg);this.__proto__=C.AS5;this.Du(C.ADU);this.Dm(A.aaR(A.acf.A8_));this.AT$(A._GetAutoObject(
C.AwE));},_ReInit:function(){C.MB._ReInit.call(this);this.Dm(A.aaR(A.acf.A8_));}
,_className:"Application::NoTransponderListScreen"};C.AS4={_Init:function(aArg){
C.Jd._Init.call(this,aArg);this.__proto__=C.AS4;this.JK.Aq(false);this.JK.Af(false
);this.JK.Y(false);},_className:"Application::NoTransponderListFilterScreen"};C.
ADU={DY:function(G){C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aej(8));},_Init:function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.ADU;
},_className:"Application::HeaderNoTransponderListFilter"};C.ACo={Avu:null,Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.Avu.BU(aIndex);},_Init:
function(aArg){C.D5._Init.call(this,aArg);A.Device.BooleanToAssignedUnassignedString.
_Init.call(this.Avu={I:this},0);this.__proto__=C.ACo;},_Done:function(){this.__proto__=
C.D5;this.Avu._Done();C.D5._Done.call(this);},_ReInit:function(){C.D5._ReInit.call(
this);this.Avu._ReInit();},_Mark:function(D){var B;C.D5._Mark.call(this,D);if((B=
this.Avu)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AssignedUnassigned"
};C.AMJ={Cn:null,Aem:null,Init:function(aArg){this.Bb(this.Cn);},Lx:function(){if(
!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.Aa7];this.BS.Cf=null;
this.BS.Ce=[this,this.A4l];this.BS.CU(A.jV);this.BS.Cu(null);this.BS.C5(A.aaL(A.
ach.AeW));}return this.BS;},AA2:function(G){var Aa=(C.AjI.isPrototypeOf(G)?G:null
);if(Aa===this.Cn)A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(3);else if(
Aa===this.Aem)A._GetAutoObject(A.Device.Device).UpdateOverlayMenu(2);else throw new
Error(AJg);},_Init:function(aArg){C.Fv._Init.call(this,aArg);C.AjI._Init.call(this.
Cn={I:this},0);C.AjI._Init.call(this.Aem={I:this},0);this.__proto__=C.AMJ;this.H(
Qv);this.Text.R(A.aaR(A.acf.ActionSettings));this.Cn.H(HD);this.Cn.T(A.aaR(A.acf.
AES));this.Aem.H(Pr);this.Aem.T(A.aaR(A.acf.TT));this.J(this.Cn,0);this.J(this.Aem
,0);this.Text.S(A.aaL(A.fl.Ak));this.Cn.AQ=[this,this.AA2];this.Aem.AQ=[this,this.
AA2];this.Init(aArg);},_Done:function(){this.__proto__=C.Fv;this.Cn._Done();this.
Aem._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.
Cn._ReInit();this.Aem._ReInit();this.Text.R(A.aaR(A.acf.ActionSettings));this.Cn.
T(A.aaR(A.acf.AES));this.Aem.T(A.aaR(A.acf.TT));this.Text.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.Fv._Mark.call(this,D);if((B=this.Cn)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aem)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ActionSettingsOverlayMenu"
};C.BHj={Undefined:0,BHh:1,BHi:2,IdScanned:3,BGd:4,BFi:5,BFY:6};C.AMX={BaB:function(
){A._GetAutoObject(A.Device.Device).AV(35,true,A._GetAutoObject(A.Device.Helper).
W.VisualId.toFixed(),2000,[this,this.Bgy]);},_Init:function(aArg){C.Avl._Init.call(
this,aArg);this.__proto__=C.AMX;this.D5.Au(1);this.AUf(true);},_className:"Application::AnimalActionPerishedScreen"
};C.AeQ={Wg:null,Wh:null,Wi:null,Aho:null,Ahp:null,Ahq:null,CF:null,Cf:null,Ce:null
,Aot:A.jV,Aou:A.jV,Aov:A.jV,ArP:0,ArQ:0,ArR:0,AhI:0,ZX:false,W9:false,As5:false,
Ati:false,Ath:false,AjZ:function(Fk){this.CF=Fk.CF;this.Cf=Fk.Cf;this.Ce=Fk.Ce;this.
Aot=Fk.Aot;this.Aou=Fk.Aou;this.Aov=Fk.Aov;this.AhI=Fk.AhI;this.Wg=Fk.Wg;this.Wh=
Fk.Wh;this.Wi=Fk.Wi;this.Aho=Fk.Aho;this.Ahp=Fk.Ahp;this.Ahq=Fk.Ahq;this.Ath=Fk.
Ath;this.Ati=Fk.Ati;this.As5=Fk.As5;this.W9=Fk.W9;this.ZX=Fk.ZX;this.ArP=Fk.ArP;
this.ArQ=Fk.ArQ;this.ArR=Fk.ArR;},Ald:function(Fk){Fk.CF=this.CF;Fk.Cf=this.Cf;Fk.
Ce=this.Ce;Fk.HB(this.Aot);Fk.E8(this.Aou);Fk.CU(this.Aov);Fk.AFV(this.AhI);Fk.AFM(
this.Wg);Fk.Asu(this.Wh);Fk.An3(this.Wi);Fk.C5(this.Aho);Fk.Cu(this.Ahp);Fk.C6(this.
Ahq);Fk.O8(this.Ath);Fk.O9(this.Ati);Fk.As5=this.As5;Fk.W9=this.W9;Fk.ZX=this.ZX;
Fk.Bn5(this.ArP);Fk.AT5(this.ArQ);Fk.A$f(this.ArR);},_Init:function(aArg){this.__proto__=
C.AeQ;this.Wg=A.aaL(A.fl.Ak);this.Wh=A.aaL(A.fl.Ak);this.Wi=A.aaL(A.fl.Ak);A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){this.Wg=A.aaL(
A.fl.Ak);this.Wh=A.aaL(A.fl.Ak);this.Wi=A.aaL(A.fl.Ak);},_Mark:function(D){var B;
if((B=this.Wg)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Wh)&&(B._cycle!=D))
B._Mark(B._cycle=D);if((B=this.Wi)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Aho)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ahp)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Ahq)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.CF)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cf)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ce)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::FooterState"};C.NewAnimalSetTransponderScreen={_Init:function(aArg
){C.Ate._Init.call(this,aArg);this.__proto__=C.NewAnimalSetTransponderScreen;this.
Du(C.ADS);},_className:"Application::NewAnimalSetTransponderScreen"};C.BH={AbD:null
,CountryToString:null,Dx:function(){return 40;},C9:function(aIndex){if((aIndex<0
)||(aIndex>=40))return-1;return aIndex;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=
40))return A.jV;return this.CountryToString.LJ(aIndex);},D0:function(A8){return A8;
},H$:function(){return 39;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.
AbD)(F=this.AbD,F[2].call(F[0],E));},A2I:function(G){var F;if(!!this.AbD)this.Q=(
F=this.AbD,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb,this.Cd],0);},Axa:
function(E){if(A.aaZ(this.AbD,E))return;if(!!this.AbD)A.z$([this,this.A2I],this.
AbD,0);this.AbD=E;if(!!this.AbD)A.zX([this,this.A2I],this.AbD,0);A.pe([this,this.
A2I],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.CountryToString.
_Init.call(this.CountryToString={I:this},0);this.__proto__=C.BH;},_Done:function(
){this.__proto__=C.AC;this.CountryToString._Done();C.AC._Done.call(this);},_ReInit:
function(){C.AC._ReInit.call(this);this.CountryToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.AbD)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::Country"};C.Pi={AC:null,Q:null,Background:null,Iy:null,Ix:null,Nk:
0,AM:0,Gt:0,Gg:0,AgC:function(G){this.Km(this);},Bl:function(aSize){A.Core.P.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));},Aj:function(
Ae){var B;A.Core.P.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40);if(IM){this.Background.
L(A.jb.AW);this.C1(256);}else{this.Background.L(this.Nk);this.C1(256);}},AgB:function(
G){this.Kh(this);},CI:function(E){if(this.AC===E)return;if(!!this.AC)A.z9([this,
this.A4I],this.AC,0);this.AC=E;if(!!E)A.zV([this,this.A4I],E,0);if(!!E)A.pe([this
,this.A4I],this);},CY:function(E){if(this.Nk===E)return;this.Nk=E;this.An();},Km:
function(G){var F;var BR=this.AM;this.By(this.AM+1);if(this.AM!==BR){if(!!this.Q&&
!!this.AC)(F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},Kh:function(
G){var F;var BR=this.AM;this.By(this.AM-1);if(this.AM!==BR){if(!!this.Q&&!!this.
AC)(F=this.Q,F[2].call(F[0],this.AC.C9(this.AM)));A.abo(this.Q,0);}},By:function(
E){if(E<this.Gt)E=this.Gg;if(E>this.Gg)E=this.Gt;if(this.AM===E)return;this.AM=E;
this.An();},Gh:function(E){if(this.Gt===E)return;this.Gt=E;this.An();},EZ:function(
E){if(this.Gg===E)return;this.Gg=E;this.An();},C7:function(G){var F;if(!!this.Q)
this.By(this.AC.D0((F=this.Q,F[1].call(F[0]))));},Au:function(E){if(A.aaZ(this.Q
,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,
this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},A4I:function(G){var F;if(!!this.
AC){this.Gh(0);this.EZ(this.AC.H$());if(!!this.Q)this.By(this.AC.D0((F=this.Q,F[
1].call(F[0]))));this.An();}},_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.acg.AL._Init.call(this.Background={I:this},0);A.Core.BI._Init.call(this.Iy={
I:this},0);A.Core.BI._Init.call(this.Ix={I:this},0);this.__proto__=C.Pi;this.H(AJh
);this.Background.H(AlL);this.Iy.Filter=4;this.Ix.Filter=5;this.Nk=A.jb.CM;this.
J(this.Background,0);this.Iy.BJ=[this,this.AgC];this.Iy.D3=[this,this.AgC];this.
Ix.BJ=[this,this.AgB];this.Ix.D3=[this,this.AgB];},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Iy._Done();this.Ix._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit(
);this.Iy._ReInit();this.Ix._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(
this,D);if((B=this.AC)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Iy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ix)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::VerticalSelector"};C.Sa={A2A:A.jV,Aj:function(
Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.A6K));this.KI(this.A2A);},Ci:function(
G){C.FC.Ci.call(this,G);var Al4=A._GetAutoObject(A.Device.Helper).W.DateOfLastCalving;
if(!Al4)this.A2A=XC;else this.A2A=A._GetAutoObject(A.acj.K0).Aj_(Al4);this.An();
},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Sa;},_className:
"Application::AnimalInfoItemCalvingDate"};C.Sb={A3H:0,Aj:function(Ae){C.FC.Aj.call(
this,Ae);this.T(A.aaR(A.acf.ASg));if(this.A3H>0)this.KI(this.A3H.toFixed());else
this.KI(A.aaR(A.acf.Unknown));},Ci:function(G){C.FC.Ci.call(this,G);this.A3H=A._GetAutoObject(
A.Device.Helper).W.LactationNumber;this.An();},_Init:function(aArg){C.FC._Init.call(
this,aArg);this.__proto__=C.Sb;},_className:"Application::AnimalInfoItemLactationNumber"
};C.EaseOfDelivery={Animal:null,EaseOfDeliveryToString:null,Dx:function(){return 5;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=5))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=5))return A.jV;return this.EaseOfDeliveryToString.
BU(aIndex);},D0:function(A8){return A8;},H$:function(){return 4;},Au:function(E){
C.AC.Au.call(this,E);if(!!this.Animal)this.Animal.AkU(E);},A21:function(G){if(!!
this.Animal)this.Q=this.Animal.EaseOfDelivery;else this.Q=0;A.abo([this,this.Cb,
this.Cd],0);},Me:function(E){var B;if(this.Animal===E)return;if(!!this.Animal)A.
z$([this,this.A21],[B=this.Animal,B.ATl,B.AkU],0);this.Animal=E;if(!!this.Animal
)A.zX([this,this.A21],[B=this.Animal,B.ATl,B.AkU],0);A.pe([this,this.A21],this);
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
},H$:function(){return 98;},Au:function(E){C.AC.Au.call(this,E);if(!!this.Animal
)this.Animal.Oh(E);},A2y:function(G){if(!!this.Animal)this.Q=this.Animal.Breed;else
this.Q=0;A.abo([this,this.Cb,this.Cd],0);},Me:function(E){var B;if(this.Animal===
E)return;if(!!this.Animal)A.z$([this,this.A2y],[B=this.Animal,B.AwJ,B.Oh],0);this.
Animal=E;if(!!this.Animal)A.zX([this,this.A2y],[B=this.Animal,B.AwJ,B.Oh],0);A.pe([
this,this.A2y],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
BreedToString._Init.call(this.BreedToString={I:this},0);this.__proto__=C.Breed;}
,_Done:function(){this.__proto__=C.AC;this.BreedToString._Done();C.AC._Done.call(
this);},_ReInit:function(){C.AC._ReInit.call(this);this.BreedToString._ReInit();
},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.Animal)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.BreedToString)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::Breed"};C.ASC={Wu:null,Y7:null,Ae9:null,Init:function(
aArg){this.Bb(this.Wu);},TJ:function(G){var Aa=(C.Cn.isPrototypeOf(G)?G:null);if(
!Aa)return;if(Aa===this.Y7)this.BzE();else if(Aa===this.Wu)this.BCx(this);else throw new
Error(AtE);A._GetAutoObject(A.Device.Device).Dr(0);},BCx:function(G){var B;var F;
var VI=(C.AmY.isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null
);if(!VI){A.ab5("%s",A0P);return;}VI.ALk(this);},BzE:function(){A._GetAutoObject(
A.Device.Helper).W.AHc(true);A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(
A.Device.Device).Am);A._GetAutoObject(A.Device.Device).AV(19,true,A._GetAutoObject(
A.Device.Helper).W.VisualId.toFixed(),2000,null);},_Init:function(aArg){C.OverlayMenu.
_Init.call(this,aArg);C.KZ._Init.call(this.Wu={I:this},0);C.KZ._Init.call(this.Y7={
I:this},0);C.Wb._Init.call(this.Ae9={I:this},0);this.__proto__=C.ASC;var B;this.
H(AaD);this.Wu.H(Pr);this.Wu.Aq(true);this.Wu.T(A.aaR(A.acf.Bah));this.Wu.Bh(true
);this.Y7.H(HD);this.Y7.Aq(true);this.Y7.T(A.aaR(A.acf.A57));this.Y7.Bh(true);this.
Ae9.H(BC);this.Ae9.T(A.aaR(A.acf.ADq));this.Ae9.Bh(true);this.J(this.Wu,0);this.
J(this.Y7,0);this.J(this.Ae9,0);this.Wu.AQ=[this,this.TJ];this.Y7.AQ=[this,this.
TJ];this.Ae9.ATS([B=A._GetAutoObject(A.Device.Device),B.Asf,B.AtW]);this.Init(aArg
);},_Done:function(){this.__proto__=C.OverlayMenu;this.Wu._Done();this.Y7._Done(
);this.Ae9._Done();C.OverlayMenu._Done.call(this);},_ReInit:function(){C.OverlayMenu.
_ReInit.call(this);this.Wu._ReInit();this.Y7._ReInit();this.Ae9._ReInit();this.Wu.
T(A.aaR(A.acf.Bah));this.Y7.T(A.aaR(A.acf.A57));this.Ae9.T(A.aaR(A.acf.ADq));},_Mark:
function(D){var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Wu)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Y7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae9)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::MeasurementReadyOverlay"};C.Wb={
Aj:function(Ae){C.Uy.Aj.call(this,Ae);var FX=A.jb.CM;var G1=A.jb.Text;if(this.Ho
){FX=A.jb.Text;G1=A.jb.Bm;}if(!this.LX){this.Background.L(FX);this.V.L(A.jb.Anw);
}else if(this.QN){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else if(this.KU){
this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else{this.Background.L(FX);this.V.
L(G1);}if(this.Am6){this.MH.Cx(1);this.MH.L(A.jb.If);}else{this.MH.Cx(0);this.MH.
L(A.jb.Bm);}},_Init:function(aArg){C.Uy._Init.call(this,aArg);this.__proto__=C.Wb;
},_className:"Application::DarkThemeMenuItemCheckBox"};C.Awy={C$:null,A3:null,AF:
null,AkG:null,Rd:null,ER:null,ASU:LM,Bl:function(aSize){C.Cn.Bl.call(this,aSize);
var FX=A.jb.CM;var G1=A.jb.Text;if(this.Ho){FX=A.jb.Bm;G1=A.jb.Text;}this.Background.
L(FX);this.V.L(G1);this.Background.H(A.abK(this.Background.M,aSize));this.V.H([10
,aSize[1]-40,aSize[0]-10,aSize[1]]);},Aj:function(Ae){var F,Cv;C.Cn.Aj.call(this
,Ae);this.AkG.L(this.V.AR);this.Rd.L(this.V.AR);this.Rd.R(A0Q);this.T(((this.ASU+
A.aaR(A.acf.Colon))+CK)+A._GetAutoObject(A.Device.Helper).Aoz(840003123456789).toFixed(
));if(!!this.A3&&!!this.AF){var A3N=this.Rd.AfD([(this.Rd.String.length-(F=this.
AF,F[1].call(F[0])))-(Cv=this.A3,Cv[1].call(Cv[0])),0]);var A49=this.Rd.AfD([this.
Rd.String.length-(F=this.AF,F[1].call(F[0])),0]);var ABQ=this.Rd.De();this.ER.H([
A3N[0]-1,ABQ[1],A49[0]+1,ABQ[3]]);}else this.ER.H(this.Rd.De());},DD:function(E){
if(this.C$===E)return;this.C$=E;this.AkG.Ax(E);},O6:function(E){if(A.aaZ(this.A3
,E))return;if(!!this.A3)A.z$([this,this.Aa6],this.A3,0);this.A3=E;if(!!E)A.zX([this
,this.Aa6],E,0);if(!!E)A.pe([this,this.Aa6],this);},Qd:function(E){if(A.aaZ(this.
AF,E))return;if(!!this.AF)A.z$([this,this.Aa8],this.AF,0);this.AF=E;if(!!E)A.zX([
this,this.Aa8],E,0);if(!!E)A.pe([this,this.Aa8],this);},Aa8:function(G){this.An(
);},Aa6:function(G){this.An();},AsG:function(E){if(this.ASU===E)return;this.ASU=
E;this.An();},_Init:function(aArg){C.Cn._Init.call(this,aArg);A.acg.Ap._Init.call(
this.AkG={I:this},0);A.acg.Text._Init.call(this.Rd={I:this},0);A.acg.BY._Init.call(
this.ER={I:this},0);this.__proto__=C.Awy;this.H(KN);this.V.A6(0x11);this.AkG.H(Pp
);this.Rd.H(A0R);this.ER.H(A0S);this.ER.NF(2);this.ER.L(A.jb.E5);this.J(this.AkG
,0);this.J(this.Rd,0);this.J(this.ER,0);this.Rd.S(A.aaL(A.fl.Ag));},_Done:function(
){this.__proto__=C.Cn;this.AkG._Done();this.Rd._Done();this.ER._Done();C.Cn._Done.
call(this);},_ReInit:function(){C.Cn._ReInit.call(this);this.AkG._ReInit();this.
Rd._ReInit();this.ER._ReInit();this.Rd.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;C.Cn._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.A3)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AkG)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Rd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ER)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::MenuItemIdPreview"};C.AnimalSingleInfoScreen={AU5:0,Init:
function(aArg){var B;A.zX([this,this.BfT],[B=A._GetAutoObject(A.Device.Device),B.
AE_,B.AJs],0);A.pe([this,this.BfT],this);},HV:function(G){C.TY.HV.call(this,G);if(
this.Akc)this.N.Cu(A.aaL(A.ach.AD));else this.N.Cu(A.aaL(A.ach.ANY));this.N.C6(A.
aaL(A.ach.Options));this.N.E8(A.jV);this.N.CU(A.jV);this.N.Cf=[this,this.A$1];this.
N.Ce=[this,this.W0];this.N.Asu(A.aaL(A.fl.Ak));this.N.An3(A.aaL(A.fl.Ak));},Nf:function(
G){this.Bge(this);},OG:function(G){this.BCq(this);},Aeb:function(AiD,AiE,ByJ){A.
_GetAutoObject(C.B4).ACf(AiD,AiE,[this,this.A99,this.AUj],ByJ);},W0:function(G){
if((A._GetAutoObject(A.Device.Device).Ea===3)&&!this.Akc){A._GetAutoObject(C.B4).
TU(A.aaR(A.acf.Bjj),[this,this.Bpg]);A._GetAutoObject(C.B4).F$();}this.Aeb(A.aaR(
A.acf.Rating),[this,this.AUJ],3);this.Aeb(A.aaR(A.acf.AfS),[this,this.AUL],2);this.
Aeb(A.aaR(A.acf.Temperature),[this,this.AUK],1);this.Aeb(A.aaR(A.acf.Aee),[this,
this.Bpd],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).N0(A.aaR(A.acf.Bjn
));A._GetAutoObject(A.Device.Device).Dr(6);},AUj:function(E){if(this.AU5===E)return;
this.AU5=E;A.abo([this,this.A99,this.AUj],0);},BfT:function(G){this.AUj(A._GetAutoObject(
A.Device.Device).Ea);},A99:function(){return this.AU5;},_Init:function(aArg){C.TY.
_Init.call(this,aArg);this.__proto__=C.AnimalSingleInfoScreen;this.Init(aArg);},
_className:"Application::AnimalSingleInfoScreen"};C.AnimalMultiInfoScreen={VX:null
,Init:function(aArg){var B;A.zX([this,this.Aa5],[B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj],0);A.pe([this,this.Bh2],this);A.pe([this,this.Rp],this);},CD:function(
G){C.TY.CD.call(this,G);A.pe([this,this.Bh7],this);},AHi:function(G){C.TY.AHi.call(
this,G);if(!!this.Lp)this.AhZ(this.Lp,this.VX);},HV:function(G){C.TY.HV.call(this
,G);this.N.Cu(A.aaL(A.ach.ARP));this.N.C6(A.aaL(A.ach.ARQ));if(this.Akc)this.N.AT5(
0);else this.N.AT5(1);this.N.A$f(A._GetAutoObject(A.Device.Converter).Bit(A._GetAutoObject(
A.Device.Device).Ea));this.N.E8(A.jV);this.N.CU(A.jV);this.N.Cf=[this,this.Bm6];
this.N.Ce=[this,this.Bpi];this.N.Asu(A.aaL(A.fl.Ak));this.N.An3(A.aaL(A.fl.Ak));
if(!A._GetAutoObject(A.Device.Device).Am.Q1()){this.N.IY.C1(100);this.N.Cf=null;
}else this.N.IY.C1(255);if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.N.Lo.
C1(100);this.N.Ce=null;}else this.N.Lo.C1(255);if(A._GetAutoObject(A.Device.Device
).Am.B8()<=1){this.N.Uk.C1(100);this.N.Ul.C1(100);}else{this.N.Uk.C1(255);this.N.
Ul.C1(255);}},Nf:function(G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)return;
var LT=A._GetAutoObject(A.Device.Helper).W.CN;LT=LT+1;if(LT>=A._GetAutoObject(A.
Device.Device).Am.B8())LT=0;A._GetAutoObject(A.Device.Helper).GW(LT);},OG:function(
G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)return;var LT=A._GetAutoObject(
A.Device.Helper).W.CN;LT=LT-1;if(LT<0)LT=A._GetAutoObject(A.Device.Device).Am.B8(
)-1;A._GetAutoObject(A.Device.Helper).GW(LT);},Agx:function(G){if(A._GetAutoObject(
A.Device.Helper).W.Id>0)A._GetAutoObject(C.A7).Cc(94);},Bm6:function(G){A._GetAutoObject(
A.Device.Device).Dr(10);},Bpi:function(G){this.Bge(this);},Rp:function(G){A._GetAutoObject(
A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).L_());A.pe([this,this.Bh7
],this);},Bh2:function(G){if(!A._GetAutoObject(A.Device.Device).Am.B8()){this.VX.
Y(true);if(!A._GetAutoObject(A.Device.Device).Am.Q1()||!A._GetAutoObject(A.Device.
Device).Am.Filter)this.VX.R(A.aaR(A.acf.AE0));else if(!A._GetAutoObject(A.Device.
Device).Am.Filter.DH(1,4)){if(A._GetAutoObject(A.Device.Helper).ADD(A._GetAutoObject(
A.Device.Device).Am.Filter)===1)this.VX.R(A.aaR(A.acf.AOP));else this.VX.R(A.aaR(
A.acf.AOO));}else this.VX.R(A.aaR(A.acf.AS1));}else this.VX.Y(false);},Bh7:function(
G){var BDo=A._GetAutoObject(A.Device.Helper).W.Id;var A5a=A._GetAutoObject(A.Device.
Device).Am.L9(0,BDo);if(!A._GetAutoObject(A.Device.Device).Am.B8())A._GetAutoObject(
A.Device.Helper).GW(-1);else if(A5a<0)A._GetAutoObject(A.Device.Helper).GW(0);},
Aa5:function(G){this.Bh2(this);this.HV(this);},_Init:function(aArg){C.TY._Init.call(
this,aArg);C.Alf._Init.call(this.VX={I:this},0);this.__proto__=C.AnimalMultiInfoScreen;
this.Du(C.AQd);this.VX.H(Fi);this.J(this.VX,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.TY;this.VX._Done();C.TY._Done.call(this);},_ReInit:function(){
C.TY._ReInit.call(this);this.VX._ReInit();},_Mark:function(D){var B;C.TY._Mark.call(
this,D);if((B=this.VX)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMultiInfoScreen"
};C.ANa={Q9:null,Wv:null,Ab7:null,Y_:null,Init:function(aArg){var B;var F;this.Bb(
this.Q9);if(!!A._GetAutoObject(C.A7).Q){var VI=(C.AnimalMultiInfoScreen.isPrototypeOf(
B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VI){A.ab5("%s",Ay7);
return;}else{if(VI.Akc)this.Q9.T(A.aaR(A.acf.Bg));else this.Q9.T(A.aaR(A.acf.EY)
);var Az1=A._GetAutoObject(A.Device.Device).Am.Filter;if(!Az1||A._GetAutoObject(
A.Device.Helper).ArX(Az1))this.Y_.Aq(false);else if(!A._GetAutoObject(A.Device.Device
).Am.B8()){this.Wv.Aq(false);this.Q9.Aq(false);}}}},TJ:function(G){var Aa=(C.Cn.
isPrototypeOf(G)?G:null);if(!Aa)return;A._GetAutoObject(A.Device.Device).Dr(0);if(
Aa===this.Ab7)A._GetAutoObject(C.A7).Cc(9);else if(Aa===this.Wv)A._GetAutoObject(
A.Device.Device).Dr(7);else if(Aa===this.Q9)this.BDT();else if(Aa===this.Y_)this.
A2G();else throw new Error(AtE);},BDT:function(){var B;var F;var VI=(C.AnimalMultiInfoScreen.
isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VI){A.
ab5("%s",Ay7);return;}VI.A$1(this);},A2G:function(){var B;var F;var VI=(C.AnimalMultiInfoScreen.
isPrototypeOf(B=(F=A._GetAutoObject(C.A7).Q,F[1].call(F[0])))?B:null);if(!VI){A.
ab5("%s",Ay7);return;}VI.Rp(this);},_Init:function(aArg){C.OverlayMenu._Init.call(
this,aArg);C.KZ._Init.call(this.Q9={I:this},0);C.KZ._Init.call(this.Wv={I:this},
0);C.KZ._Init.call(this.Ab7={I:this},0);C.KZ._Init.call(this.Y_={I:this},0);this.
__proto__=C.ANa;this.H(Af4);this.Q9.H(AaE);this.Q9.Aq(true);this.Q9.T(A.aaR(A.acf.
EY));this.Q9.Bh(true);this.Wv.H(Pr);this.Wv.Aq(true);this.Wv.T(A.aaR(A.acf.AVu));
this.Wv.Bh(true);this.Ab7.H(HD);this.Ab7.T(A.aaR(A.acf.Alh));this.Ab7.Bh(true);this.
Y_.H(BC);this.Y_.T(A.aaR(A.acf.ACM));this.Y_.Bh(true);this.J(this.Q9,0);this.J(this.
Wv,0);this.J(this.Ab7,0);this.J(this.Y_,0);this.Q9.AQ=[this,this.TJ];this.Wv.AQ=[
this,this.TJ];this.Ab7.AQ=[this,this.TJ];this.Y_.AQ=[this,this.TJ];this.Init(aArg
);},_Done:function(){this.__proto__=C.OverlayMenu;this.Q9._Done();this.Wv._Done(
);this.Ab7._Done();this.Y_._Done();C.OverlayMenu._Done.call(this);},_ReInit:function(
){C.OverlayMenu._ReInit.call(this);this.Q9._ReInit();this.Wv._ReInit();this.Ab7.
_ReInit();this.Y_._ReInit();this.Q9.T(A.aaR(A.acf.EY));this.Wv.T(A.aaR(A.acf.AVu
));this.Ab7.T(A.aaR(A.acf.Alh));this.Y_.T(A.aaR(A.acf.ACM));},_Mark:function(D){
var B;C.OverlayMenu._Mark.call(this,D);if((B=this.Q9)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Wv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab7)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Y_)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMultiInfoOverlayMenu"
};C.Jh={Um:null,EE:null,YI:null,Background:null,Ap:null,Iy:null,Ix:null,Nk:0,AM:
0,Aj:function(Ae){var B;var F;A.Core.P.Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10
);var IM=((Ae&0x40)===0x40);if(IM){this.Background.L(A.jb.AW);this.Ap.L(A.jb.Bm);
this.C1(256);}else if(Hh){this.Background.L(this.Nk);this.Ap.L(A.jb.Text);this.C1(
256);}else{this.Background.L(this.Nk);this.Ap.L(A.jb.Text);this.C1(128);}if(!this.
AM)this.Ap.Cx(0);else if(this.AM>0){if(A.aaZ(this.Um,[B=A._GetAutoObject(A.Device.
Device),B.AwU,B.Azi]))this.Ap.Cx(2);else if(A.aaZ(this.Um,[B=A._GetAutoObject(A.
Device.Device),B.AwT,B.Azh]))this.Ap.Cx(3);else if(!!this.YI&&((F=this.YI,F[1].call(
F[0]))===1))this.Ap.Cx(1);else this.Ap.Cx(0);}else if(A.aaZ(this.Um,[B=A._GetAutoObject(
A.Device.Device),B.AwU,B.Azi]))this.Ap.Cx(6);else if(A.aaZ(this.Um,[B=A._GetAutoObject(
A.Device.Device),B.AwT,B.Azh]))this.Ap.Cx(7);else if(!!this.YI&&((F=this.YI,F[1].
call(F[0]))===1))this.Ap.Cx(5);else this.Ap.Cx(4);},AgC:function(G){this.Km(this
);},AgB:function(G){this.Kh(this);},Km:function(G){this.By(1);},Kh:function(G){this.
By(-1);},Bod:function(E){if(A.aaZ(this.Um,E))return;if(!!this.Um)A.z$([this,this.
A4q],this.Um,0);this.Um=E;if(!!E)A.zX([this,this.A4q],this.Um,0);A.pe([this,this.
A4q],this);},UL:function(E){if(A.aaZ(this.EE,E))return;if(!!this.EE)A.z$([this,this.
AgA],this.EE,0);this.EE=E;if(!!E)A.zX([this,this.AgA],this.EE,0);if(!!E)A.pe([this
,this.AgA],this);},A4q:function(G){var F;if(!!this.Um)this.By((F=this.Um,F[1].call(
F[0])));},AgA:function(G){A.pe([this,this.BD6],this);},CY:function(E){if(this.Nk===
E)return;this.Nk=E;this.An();},By:function(E){var F;if(this.AM===E)return;this.AM=
E;if(!!this.Um)(F=this.Um,F[2].call(F[0],E));this.An();A.abo([this,this.UF,this.
By],0);},A_7:function(E){if(A.aaZ(this.YI,E))return;if(!!this.YI)A.z$([this,this.
AgA],this.YI,0);this.YI=E;if(!!E)A.zX([this,this.AgA],this.YI,0);if(!!E)A.pe([this
,this.AgA],this);},BD6:function(G){var F,Cv;if(!this.YI||!this.EE)return;this.Bod(
A._GetAutoObject(A.Device.Helper).BeE((F=this.YI,F[1].call(F[0])),(Cv=this.EE,Cv[
1].call(Cv[0]))));this.An();},UF:function(){return this.AM;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
A.acg.Ap._Init.call(this.Ap={I:this},0);A.Core.BI._Init.call(this.Iy={I:this},0);
A.Core.BI._Init.call(this.Ix={I:this},0);this.__proto__=C.Jh;this.H(AtU);this.Background.
A1(0x3F);this.Background.H(AtU);this.Ap.A1(0x3C);this.Ap.H(AtU);this.Iy.Filter=4;
this.Ix.Filter=5;this.Nk=A.jb.CM;this.J(this.Background,0);this.J(this.Ap,0);this.
Ap.Ax(A.aaL(A.ach.AVV));this.Iy.BJ=[this,this.AgC];this.Ix.BJ=[this,this.AgB];},
_Done:function(){this.__proto__=A.Core.P;this.Background._Done();this.Ap._Done();
this.Iy._Done();this.Ix._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Background._ReInit();this.Ap._ReInit();this.Iy._ReInit(
);this.Ix._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.Um)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.EE)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.YI)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Iy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ix).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::IncOrDecrementSelector"
};C.AMI={W0:function(G){var B;var F;this.AgU();if(!!A._GetAutoObject(A.Device.Helper
).APr((F=this.Fr,F[1].call(F[0])),0,true))this.Avg(A.aaR(A.acf.A7$),[this,this.Bpj
],[B=A._GetAutoObject(A.Device.Device),B.A9q,B.Bb5]);else A._GetAutoObject(C.B4).
Abj(A.aaR(A.acf.A7$));A._GetAutoObject(C.B4).F$();this.Jb(A.aaR(A.acf.LinkTransponder
),[this,this.Bot],8);this.Jb(A.aaR(A.acf.TT),[this,this.AkR],9);this.Jb(A.aaR(A.
acf.Bbc),[this,this.Bo7],10);this.Jb(A.aaR(A.acf.AGS),[this,this.AUo],3);this.Jb(
A.aaR(A.acf.Aos),[this,this.Axw],2);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).N0(A.aaR(A.acf.Ar7)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dr(6);},DG:function(G){},AbT:function(){return C.Ara;},AbU:function(){return C.ArH;
},Rp:function(G){var F;A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(
A.Device.Helper).A7N((F=this.Fr,F[1].call(F[0]))));},HV:function(G){var F;C.GM.HV.
call(this,G);if(this.AkF()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter
).AjP((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.AaH];this.N.E8(A.jV);}this.
N.O8(false);this.N.O9(false);},AgG:function(){A._GetAutoObject(C.A7).Cc(52);},A4v:
function(G){C.GM.A4v.call(this,G);A.pe([this,this.A1z],this);},Bpj:function(G){A.
_GetAutoObject(A.Device.Device).Aw0(!A._GetAutoObject(A.Device.Device).AqU);this.
AoC(this);},AoC:function(G){var F;var Bc=A._GetAutoObject(A.Device.Device).Am.Filter.
Fc();A._GetAutoObject(A.Device.Helper).BpS(Bc);if(A._GetAutoObject(A.Device.Device
).AqU){var A3p=A._GetAutoObject(A.Device.Helper).APr((F=this.Fr,F[1].call(F[0]))
,21600,true);Bc.CR(A3p);}A._GetAutoObject(A.Device.Device).Am.Bk(Bc);},_Init:function(
aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AMI;var B;this.Dm(A.aaR(A.acf.
AwC));this.Axr([B=A._GetAutoObject(A.Device.Device),B.A9p,B.Bb4]);},_ReInit:function(
){C.GM._ReInit.call(this);this.Dm(A.aaR(A.acf.AwC));},_className:"Application::ActionListScreen"
};C.AMH={_Init:function(aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.AMH;},
_className:"Application::ActionListFilterScreen"};C.AQd={IX:null,I4:null,Bd:null
,MX:A.jV,Init:function(aArg){var B;A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.
Helper).W,B.A_b,B.A$B],0);A.zX([this,this.NL],[B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj],0);},Dh:function(E){C.IV.Dh.call(this,E);this.I4.L(E);},DY:function(
G){C.IV.DY.call(this,G);var Az1=A._GetAutoObject(A.Device.Device).Am.Filter;if(!
Az1||A._GetAutoObject(A.Device.Helper).ArX(Az1))this.IX.Y(false);else this.IX.Y(
true);if(A._GetAutoObject(A.Device.Helper).W.ArE())this.AxD(((A._GetAutoObject(A.
Device.Helper).W.CN+1).toFixed()+AJi)+A._GetAutoObject(A.Device.Device).Am.B8().
toFixed());else this.AxD(AJj);},AxD:function(E){if(this.MX===E)return;this.MX=E;
this.I4.R(E);},_Init:function(aArg){C.IV._Init.call(this,aArg);A.acg.Ap._Init.call(
this.IX={I:this},0);A.acg.Text._Init.call(this.I4={I:this},0);A.acg.C_._Init.call(
this.Bd={I:this},0);this.__proto__=C.AQd;this.HW.H(A0T);this.DT.H(A0U);this.IX.H(
A0V);this.IX.L(A.jb.Text);this.I4.H(AJk);this.I4.Hq(2);this.I4.LC(true);this.I4.
A6(0x12);this.I4.R(AJl);this.Bd.DE(Ay4);this.Bd.DO(Ay5);this.Bd.L(A.jb.Bd);this.
J(this.IX,0);this.J(this.I4,0);this.J(this.Bd,0);this.IX.Ax(A.aaL(A.ach.AeY));this.
I4.S(A.aaL(A.fl.Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.IV;this.
IX._Done();this.I4._Done();this.Bd._Done();C.IV._Done.call(this);},_ReInit:function(
){C.IV._ReInit.call(this);this.IX._ReInit();this.I4._ReInit();this.Bd._ReInit();
this.I4.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.IV._Mark.call(this,D);if((
B=this.IX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Bd)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderSelectedAnimalIdFilteredInfo"
};C.Ato={Text:null,Bl:function(aSize){C.Pi.Bl.call(this,aSize);this.Text.H(A.abK(
this.Text.M,aSize));},Aj:function(Ae){var B;var F;C.Pi.Aj.call(this,Ae);if(!this.
AC||!this.Q)this.Text.R(XC);else this.Text.R(this.AC.Ge((F=this.Q,F[1].call(F[0]
))));var IM=((Ae&0x40)===0x40);if(IM)this.Text.L(A.jb.Bm);else this.Text.L(A.jb.
Text);},_Init:function(aArg){C.Pi._Init.call(this,aArg);A.acg.Text._Init.call(this.
Text={I:this},0);this.__proto__=C.Ato;this.Text.R(RH);this.J(this.Text,0);this.Text.
S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Pi;this.Text._Done();C.Pi.
_Done.call(this);},_ReInit:function(){C.Pi._ReInit.call(this);this.Text._ReInit(
);this.Text.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Pi._Mark.call(this,D);
if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TextSelector"
};C.ArU={C$:null,Bl:function(aSize){C.Pi.Bl.call(this,aSize);this.C$.H(A.abK(this.
C$.M,aSize));},Aj:function(Ae){var B;var F;C.Pi.Aj.call(this,Ae);if(!this.AC||!this.
Q)this.C$.Ax(null);else{this.C$.Ax(this.AC.ADy(this.AC.D0((F=this.Q,F[1].call(F[
0])))));this.C$.Cx(this.AC.ADA(this.AC.D0((F=this.Q,F[1].call(F[0])))));}var IM=((
Ae&0x40)===0x40);if(IM)this.C$.L(A.jb.Bm);else this.C$.L(A.jb.Text);},_Init:function(
aArg){C.Pi._Init.call(this,aArg);A.acg.Ap._Init.call(this.C$={I:this},0);this.__proto__=
C.ArU;this.H(AtU);this.C$.H(AJh);this.J(this.C$,0);},_Done:function(){this.__proto__=
C.Pi;this.C$._Done();C.Pi._Done.call(this);},_ReInit:function(){C.Pi._ReInit.call(
this);this.C$._ReInit();},_Mark:function(D){var B;C.Pi._Mark.call(this,D);if((B=
this.C$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::IconSelector"};
C.AvE={Wd:null,DirectionOfCountingToString:null,AeD:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return-1;return aIndex;
},Ge:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return A.jV;return this.
DirectionOfCountingToString.BU(aIndex);},D0:function(A8){return A8;},H$:function(
){return this.Dx()-1;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.Wd)(F=
this.Wd,F[2].call(F[0],E));},ADy:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx(
)))return null;return this.AeD.Atp(aIndex);},ADA:function(aIndex){if((aIndex<0)||(
aIndex>=this.Dx()))return-1;return this.AeD.Atq(aIndex);},A2U:function(G){var F;
if(!!this.Wd)this.Q=(F=this.Wd,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb
,this.Cd],0);},Afl:function(E){if(A.aaZ(this.Wd,E))return;if(!!this.Wd)A.z$([this
,this.A2U],this.Wd,0);this.Wd=E;if(!!this.Wd)A.zX([this,this.A2U],this.Wd,0);A.pe([
this,this.A2U],this);},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
DirectionOfCountingToString._Init.call(this.DirectionOfCountingToString={I:this}
,0);A.Device.AeD._Init.call(this.AeD={I:this},0);this.__proto__=C.AvE;},_Done:function(
){this.__proto__=C.AC;this.DirectionOfCountingToString._Done();this.AeD._Done();
C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.DirectionOfCountingToString.
_ReInit();this.AeD._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((
B=this.Wd)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.DirectionOfCountingToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeD)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::DirectionOfCounting"};C.AM4={Hx:null,EE:null,AnimalIdGenerationMethodToString:
null,Aei:null,Dx:function(){return 4;},C9:function(aIndex){var F;var A8=-1;if((aIndex<
0)||(aIndex>=this.Dx()))return-1;switch(aIndex){case 0:A8=0;break;case 1:A8=1;break;
case 2:A8=this.BAS((F=this.EE,F[1].call(F[0])));break;case 3:A8=5;break;default:
throw new Error(A0W+aIndex.toFixed());}return A8;},Ge:function(aIndex){if((aIndex<
0)||(aIndex>=this.Dx()))return A.jV;return this.AnimalIdGenerationMethodToString.
BU(this.C9(aIndex));},D0:function(A8){var aIndex=-1;switch(A8){case 0:aIndex=0;break;
case 1:aIndex=1;break;case 2:case 3:case 4:aIndex=2;break;case 5:aIndex=3;break;
default:throw new Error(Bsg+A8.toFixed());}return aIndex;},H$:function(){return this.
Dx()-1;},Au:function(E){var F;C.AC.Au.call(this,E);if(!!this.Hx)(F=this.Hx,F[2].
call(F[0],E));},ADy:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return null;
return this.Aei.Atp(this.C9(aIndex));},ADA:function(aIndex){if((aIndex<0)||(aIndex>=
this.Dx()))return-1;return this.Aei.Atq(this.C9(aIndex));},A2o:function(G){var F;
if(!!this.Hx)this.Q=(F=this.Hx,F[1].call(F[0]));else this.Q=0;A.abo([this,this.Cb
,this.Cd],0);},Bnc:function(E){if(A.aaZ(this.Hx,E))return;if(!!this.Hx)A.z$([this
,this.A2o],this.Hx,0);this.Hx=E;if(!!this.Hx)A.zX([this,this.A2o],this.Hx,0);A.pe([
this,this.A2o],this);},UL:function(E){if(A.aaZ(this.EE,E))return;if(!!this.EE)A.
z$([this,this.AgA],this.EE,0);this.EE=E;if(!!this.EE)A.zX([this,this.AgA],this.EE
,0);A.pe([this,this.AgA],this);},AgA:function(G){A.pe([this,this.BzG],this);},BAS:
function(Mk){var RI=0;switch(Mk){case 0:RI=2;break;case 1:RI=3;break;case 2:RI=4;
break;default:throw new Error(Bsh+Mk.toFixed());}return RI;},BzG:function(G){var
BfF=this.C9(this.D0(this.Q));if(this.Q!==BfF)this.Au(BfF);A.we(this,0);},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.AnimalIdGenerationMethodToString._Init.
call(this.AnimalIdGenerationMethodToString={I:this},0);A.Device.Aei._Init.call(this.
Aei={I:this},0);this.__proto__=C.AM4;},_Done:function(){this.__proto__=C.AC;this.
AnimalIdGenerationMethodToString._Done();this.Aei._Done();C.AC._Done.call(this);
},_ReInit:function(){C.AC._ReInit.call(this);this.AnimalIdGenerationMethodToString.
_ReInit();this.Aei._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((
B=this.Hx)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.EE)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AnimalIdGenerationMethodToString)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.Aei)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalIdGeneration"
};C.AHe={FQ:null,Abq:null,Q:null,Fq:null,Fe:null,HM:null,WT:null,AX:null,H7:null
,Kw:null,A_:0,AM:0,AlW:0,Init:function(aArg){var B;A.zX([this,this.BfS],[B=A._GetAutoObject(
A.Device.Device),B.AnS,B.Apb],0);},Aj:function(Ae){C.Ej.Aj.call(this,Ae);if(this.
A_===1){if(this.Ho){this.AX.FT(A.jb.CM);this.HM.CY(A.jb.CM);this.WT.CY(A.jb.CM);
this.Background.L(A.jb.CX);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CX);this.HM.
CY(A.jb.CX);this.WT.CY(A.jb.CX);this.Background.L(A.jb.CM);this.V.L(A.jb.Text);}
}else{if(this.Ho){this.AX.FT(A.jb.CM);this.HM.CY(A.jb.CM);this.WT.CY(A.jb.CM);}else{
this.AX.FT(A.jb.CX);this.HM.CY(A.jb.CX);this.WT.CY(A.jb.CX);}this.Bb(null);}},H4:
function(G){C.Ej.H4.call(this,G);if(!this.A_)this.F0(this);else this.Hg(this);},
DM:function(G){var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(
F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(
F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(
F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(
null);(F=this.N,F[1].call(F[0])).CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;
default:this.FQ.Ald((F=this.N,F[1].call(F[0])));}},F0:function(G){this.EA(1);},Hg:
function(G){this.EA(0);},EA:function(ES){var F;if(!this.A_&&!!this.N)this.FQ.AjZ((
F=this.N,F[1].call(F[0])));this.A_=ES;if(this.A_<0)this.A_=0;else if(this.A_>1)this.
A_=1;switch(this.A_){case 0:this.Bb(null);break;case 1:{if(this.AX.A9K())this.Bb(
this.AX);else this.Bb(this.WT);if(!this.AM)this.AX.S$(2);else this.AX.S$(7);}break;
default:throw new Error(AtV+this.A_.toFixed());}this.DM(this);this.An();},Au:function(
E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;
if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},C7:function(G
){var F;if(!!this.Q){this.By((F=this.Q,F[1].call(F[0])));A.abo([this,this.UF,this.
By],0);}},By:function(E){var F;if(this.AM===E)return;this.AM=E;if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));},OG:function(G){this.ABI(2);},Nf:function(G){this.ABI(
7);},ABI:function(GD){var B;var Az2=(A.Core.P.isPrototypeOf(B=this.AW)?B:null);if(
!!Az2){var AAU=(A.Core.P.isPrototypeOf(B=this.Q0(Az2,GD,0x15))?B:null);if(!!AAU){
this.Bb(AAU);return true;}}return false;},ApE:function(G){A.pe([this,this.BfS],this
);},A5l:function(G){var B;var F;if(!this.H7.Hx){this.Kw.Afl(null);return;}switch((
F=this.H7.Hx,F[1].call(F[0]))){case 0:case 1:this.Kw.Afl(null);break;case 3:this.
Kw.Afl([B=A._GetAutoObject(A.Device.Device),B.ATj,B.A1f]);break;case 2:this.Kw.Afl([
B=A._GetAutoObject(A.Device.Device),B.ATk,B.A1g]);break;case 4:case 5:this.Kw.Afl([
B=A._GetAutoObject(A.Device.Device),B.AFd,B.AJw]);break;default:throw new Error(
Bsi+(F=this.H7.Hx,F[1].call(F[0])).toFixed());}},BfS:function(G){var F;if(!this.
H7.Hx)return;A.pe([this,this.A5l],this);var AuA=false;switch((F=this.H7.Hx,F[1].
call(F[0]))){case 3:case 2:case 5:case 4:{AuA=true;this.AX.A$T(-1);}break;case 0:
case 1:{AuA=false;this.AX.A$T(A._GetAutoObject(A.Device.Device).A3);}break;default:
throw new Error(AyX+(F=this.H7.Hx,F[1].call(F[0])).toFixed());}this.AX.Aq(AuA);this.
HM.Aq(AuA);this.HM.Y(AuA);if(((F=this.H7.Hx,F[1].call(F[0]))!==this.AlW)||(AuA===
false)){var BR=this.AM;this.By(A._GetAutoObject(A.Device.Helper).AM2((F=this.H7.
Hx,F[1].call(F[0])),A._GetAutoObject(A.Device.Helper).W));if(this.AM!==BR){if(!!
this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}if(A._GetAutoObject(
A.Device.Helper).BkZ((F=this.H7.Hx,F[1].call(F[0])),A._GetAutoObject(A.Device.Helper
).W))this.AX.KG(A._GetAutoObject(A.Device.Device).A3);else this.AX.KG(0);this.AlW=(
F=this.H7.Hx,F[1].call(F[0]));},A_I:function(E){var B;if(this.Abq===E)return;if(
!!this.Abq){A.z$([this,this.ApE],[B=this.Abq,B.WZ,B.J7],0);A.z$([this,this.ApE],[
B=this.Abq,B.AnW,B.NB],0);A.z$([this,this.ApE],[B=this.Abq,B.AnY,B.ND],0);this.H7.
UL(null);}this.Abq=E;if(!!E){A.zX([this,this.ApE],[B=this.Abq,B.WZ,B.J7],0);A.zX([
this,this.ApE],[B=this.Abq,B.AnW,B.NB],0);A.zX([this,this.ApE],[B=this.Abq,B.AnY
,B.ND],0);this.H7.UL([B=this.Abq,B.WZ,B.J7]);}if(!!E)A.pe([this,this.ApE],this);
},UF:function(){return this.AM;},_Init:function(aArg){C.Ej._Init.call(this,aArg);
A.Core.BI._Init.call(this.Fq={I:this},0);A.Core.BI._Init.call(this.Fe={I:this},0
);C.ArU._Init.call(this.HM={I:this},0);C.ArU._Init.call(this.WT={I:this},0);C.Awo.
_Init.call(this.AX={I:this},0);C.AM4._Init.call(this.H7={I:this},0);C.AvE._Init.
call(this.Kw={I:this},0);this.__proto__=C.AHe;var B;this.H(Vh);this.V.Aq(false);
this.V.R(AtL);this.V.L(A.jb.Bm);this.Fq.Filter=6;this.Fe.Filter=7;this.HM.H(Bsj);
this.HM.Aq(false);this.WT.H(Bsk);this.AX.H(Bsl);this.AX.Aq(false);this.J(this.HM
,0);this.J(this.WT,0);this.J(this.AX,0);this.FQ=A._NewObject(C.AeQ,0);this.Fq.BJ=[
this,this.OG];this.Fe.BJ=[this,this.Nf];this.HM.CI(this.Kw);this.HM.Au([B=this.Kw
,B.Cb,B.Cd]);this.WT.CI(this.H7);this.WT.Au([B=this.H7,B.Cb,B.Cd]);this.AX.Au([this
,this.UF,this.By]);this.H7.Bnc([B=A._GetAutoObject(A.Device.Device),B.AnS,B.Apb]
);this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.Fq._Done();this.Fe.
_Done();this.HM._Done();this.WT._Done();this.AX._Done();this.H7._Done();this.Kw.
_Done();C.Ej._Done.call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.
Fq._ReInit();this.Fe._ReInit();this.HM._ReInit();this.WT._ReInit();this.AX._ReInit(
);this.H7._ReInit();this.Kw._ReInit();},_Mark:function(D){var B;C.Ej._Mark.call(
this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Abq)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.HM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WT)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.H7).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Kw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemIDGeneration"};C.G8={AAj:null,Fq:null,Fe:null,G5:null,
Gd:null,ER:null,Nq:0,ANG:0,ACC:0,UR:0,Ba$:-1,ANF:false,Init:function(aArg){A.pe([
this,this.A1M],this);},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.ER.Y(this.
ANF);this.ER.H(A.wC(this.YM(this.ACC).M,this.YM((this.ACC+this.ANG)-1).M));},OG:
function(G){var D8=(A.Core.BI.isPrototypeOf(G)?G:null);var A2D=this.Bho(2);if(A2D===
false)D8.MJ=true;},Nf:function(G){var D8=(A.Core.BI.isPrototypeOf(G)?G:null);var
A2D=this.Bho(7);if(A2D===false)D8.MJ=true;},Bho:function(GD){var B;var DW=(C.DI.
isPrototypeOf(B=this.AW)?B:null);DW=this.BeG(DW,GD,true);if(!!DW){this.Bb(DW);this.
AAj=(C.DI.isPrototypeOf(B=this.AW)?B:null);return true;}return false;},AdQ:function(
G){A.ab5("%s",AlG);},G0:function(s){this.AdQ(s);},FT:function(E){if(this.Nq===E)
return;this.Nq=E;this.Gd.CY(E);this.G5.CY(E);},S$:function(GD){var B;switch(GD){
case 2:this.Bb(this.G5);break;case 7:this.Bb(this.Gd);break;default:A.ab5("%s%e"
,Bsm,GD);}this.AAj=(C.DI.isPrototypeOf(B=this.AW)?B:null);},L4:function(G){},A1M:
function(s){this.L4(s);},AFA:function(E){if(this.ANF===E)return;this.ANF=E;this.
An();},A_O:function(E){if(this.ANG===E)return;this.ANG=E;this.An();},A_N:function(
E){if(this.ACC===E)return;this.ACC=E;this.An();},YM:function(HF){var B9=null;switch(
HF){case-1:case 0:B9=this.Gd;break;case 1:B9=this.G5;break;default:A.ab5("%s",Aip
);}return B9;},KG:function(E){if(this.UR===E)return;this.UR=E;this.AmR();},AmR:function(
){A.ab5("%s",AlG);},BeG:function(Adn,GD,LX){var B;if(!!Adn){var Bc;if(LX)Bc=0x11;
else Bc=0x0;switch(GD){case 2:Adn=(C.DI.isPrototypeOf(B=this.Ars(Adn,Bc))?B:null
);break;case 7:Adn=(C.DI.isPrototypeOf(B=this.Ua(Adn,Bc))?B:null);break;default:
throw new Error(Bsn);}}return Adn;},A$T:function(E){if(this.Ba$===E)return;this.
Ba$=E;var DW=this.Gd;var A22;while(!!DW){A22=!!E;DW.Aq(A22);DW.Y(A22);if(DW===this.
AAj)this.Bb(DW);DW=this.BeG(DW,2,false);if(E>0)E=E-1;}},_Init:function(aArg){A.Core.
P._Init.call(this,aArg);A.Core.BI._Init.call(this.Fq={I:this},0);A.Core.BI._Init.
call(this.Fe={I:this},0);C.DI._Init.call(this.G5={I:this},0);C.DI._Init.call(this.
Gd={I:this},0);A.acg.BY._Init.call(this.ER={I:this},0);this.__proto__=C.G8;this.
H(Bso);this.Fq.Filter=6;this.Fe.Filter=7;this.Nq=A.jb.CM;this.G5.H(E_);this.Gd.H(
Bbo);this.ER.H(Bsp);this.ER.NF(2);this.ER.L(A.jb.E5);this.J(this.G5,0);this.J(this.
Gd,0);this.J(this.ER,0);this.Fq.BJ=[this,this.OG];this.Fq.D3=[this,this.OG];this.
Fe.BJ=[this,this.Nf];this.Fe.D3=[this,this.Nf];this.AAj=this.Gd;this.G5.Dl=[this
,this.G0];this.Gd.Dl=[this,this.G0];this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.Fq._Done();this.Fe._Done();this.G5._Done();this.Gd._Done();this.ER.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.Fq._ReInit();this.Fe._ReInit();this.G5._ReInit();this.Gd._ReInit();this.ER.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AAj)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);if((B=this.G5)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ER)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::InputNumber"};C.ARV={DB:null,CZ:null,Cw:null
,FT:function(E){if(this.Nq===E)return;C.HQ.FT.call(this,E);this.Cw.CY(E);this.CZ.
CY(E);this.DB.CY(E);},YM:function(HF){var B9=null;switch(HF){case-1:case 0:B9=this.
Gd;break;case 1:B9=this.Cw;break;case 2:B9=this.CZ;break;case 3:B9=this.DB;break;
case 4:B9=this.G5;break;default:A.ab5("%s",Aip);}return B9;},_Init:function(aArg
){C.HQ._Init.call(this,aArg);C.DI._Init.call(this.DB={I:this},0);C.DI._Init.call(
this.CZ={I:this},0);C.DI._Init.call(this.Cw={I:this},0);this.__proto__=C.ARV;this.
H(Bsq);this.G5.H(AlL);this.DB.H(Bbp);this.CZ.H(Bbq);this.Cw.H(Bbr);this.Gd.H(Bsr
);this.J(this.DB,-2);this.J(this.CZ,-2);this.J(this.Cw,-2);this.DB.Dl=[this,this.
G0];this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(){this.
__proto__=C.HQ;this.DB._Done();this.CZ._Done();this.Cw._Done();C.HQ._Done.call(this
);},_ReInit:function(){C.HQ._ReInit.call(this);this.DB._ReInit();this.CZ._ReInit(
);this.Cw._ReInit();},_Mark:function(D){var B;C.HQ._Mark.call(this,D);if((B=this.
DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber5"
};C.AWw={Rt:null,Ac7:null,AWv:0,CD:function(G){this.Ac7.Aq(true);},E7:function(G
){this.Ac7.Aq(false);},Bo5:function(E){if(this.AWv===E)return;this.AWv=E;this.Rt.
R((((A.aaR(A.acf.AWu)+Ade)+E.toFixed())+Bss)+A.aaR(A.acf.Ln));},BmZ:function(){return this.
AWv;},BCN:function(G){A._GetAutoObject(C.A7).Cc(3);A._GetAutoObject(A.Device.Device
).An0(1);},_Init:function(aArg){C.Yl._Init.call(this,aArg);C.CG._Init.call(this.
Rt={I:this},0);A.acl.Gp._Init.call(this.Ac7={I:this},0);this.__proto__=C.AWw;this.
Ae_.H(Bst);this.UY.R(A.jV);this.Rt.H(Bsu);this.Rt.R(A.aaR(A.acf.AWu)+Bbs);this.Rt.
L(A.jb.Text);this.Ac7.HT(1);this.Ac7.Fu(5000);this.Ac7.B5=100;this.J(this.Rt,0);
this.Rt.S(A.aaL(A.fl.Ag));this.Rt.AZ(A.aaL(A.fl.Ak));this.Rt.Co(A.aaL(A.fl.Bi));
this.Ac7.SY=[this,this.BCN];this.Ac7.Q=[this,this.BmZ,this.Bo5];},_Done:function(
){this.__proto__=C.Yl;this.Rt._Done();this.Ac7._Done();C.Yl._Done.call(this);},_ReInit:
function(){C.Yl._ReInit.call(this);this.Rt._ReInit();this.Ac7._ReInit();this.Rt.
R(A.aaR(A.acf.AWu)+Bbs);this.Rt.S(A.aaL(A.fl.Ag));this.Rt.AZ(A.aaL(A.fl.Ak));this.
Rt.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Yl._Mark.call(this,D);if((B=this.
Rt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac7)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::UpdateScreen"};C.ASP={Le:null,Lu:null,Bft:false,Init:
function(aArg){this.Bb(this.Dc);},Ez:function(G){var B;if(!!this.Le)this.Le.Ez(this
);C.WV.Ez.call(this,G);},AgE:function(G){var B;if(!!this.Le)this.Le.AgE(this);C.
WV.AgE.call(this,G);},CD:function(G){var B;if(!this.Bft){this.Bft=true;A.pe([this
,this.A4Q],this);}else if(!this.Le){this.Le=A._NewObject(C.ASR,0);this.Le.A_3([this
,this.ABx]);this.L4(this);this.Le.L4(this);if(!A._GetAutoObject(A.Device.Helper).
W.NaisIdMother)this.Ez(this);else C.WV.CD.call(this,G);}else C.WV.CD.call(this,G
);},AqI:function(G){var B;if(!!this.Le)this.Le.AqI(this);},ABx:function(G){var B;
var F;this.L4(this);this.Le.L4(this);A.pe([this,this.Adf],this);var Be6=this.Ma;
this.Afi(A._GetAutoObject(A.Device.Helper).AbR(A._GetAutoObject(A.Device.Helper).
W.AnimalType));A._GetAutoObject(A.Device.Helper).AWt(A._GetAutoObject(A.Device.Helper
).W,A._GetAutoObject(A.Device.Device).EartagNrAssignmentMode,Be6);if(Be6)A._GetAutoObject(
A.Device.Helper).W.ND(A._GetAutoObject(A.Device.Helper).W.NaisId);A._GetAutoObject(
A.Device.Helper).W.S5(A._GetAutoObject(A.Device.Helper).AM2((F=this.Dk.H7.Hx,F[1
].call(F[0])),A._GetAutoObject(A.Device.Helper).W));this.JT(this.Dc);},A4Q:function(
G){A._GetAutoObject(C.A7).Cc(79);},_Init:function(aArg){C.WV._Init.call(this,aArg
);C.Rs._Init.call(this.Lu={I:this},0);this.__proto__=C.ASP;var B;this.Lu.H(AlH);
this.Lu.Af(true);this.Lu.T(A.aaR(A.acf.AC4));this.IA(this.Gq,-1);this.J(this.Lu,-
8);this.Lu.FU([this,this.D2,this.Gv]);this.Lu.Au([B=A._GetAutoObject(A.Device.Helper
).W,B.ATt,B.An9]);this.Init(aArg);},_Done:function(){this.__proto__=C.WV;this.Lu.
_Done();C.WV._Done.call(this);},_ReInit:function(){C.WV._ReInit.call(this);this.
Lu._ReInit();this.Lu.T(A.aaR(A.acf.AC4));},_Mark:function(D){var B;C.WV._Mark.call(
this,D);if((B=this.Le)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Lu)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalCalvingDataScreen"};C.
AEr={Ahb:null,Ahc:null,N6:null,N5:null,EX:null,Gc:null,Eu:null,DB:null,CZ:null,Cw:
null,FT:function(E){if(this.Nq===E)return;C.Lq.FT.call(this,E);this.Cw.CY(E);this.
CZ.CY(E);this.DB.CY(E);this.Eu.CY(E);this.Gc.CY(E);this.EX.CY(E);this.N5.CY(E);this.
N6.CY(E);this.Ahc.CY(E);this.Ahb.CY(E);},YM:function(HF){var B9=null;switch(HF){
case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;case 2:B9=this.CZ;break;case
3:B9=this.DB;break;case 4:B9=this.Eu;break;case 5:B9=this.Gc;break;case 6:B9=this.
EX;break;case 7:B9=this.N5;break;case 8:B9=this.N6;break;case 9:B9=this.Ahc;break;
case 10:B9=this.Ahb;break;case 11:B9=this.G5;break;default:A.ab5("%s",Aip);}return B9;
},_Init:function(aArg){C.Lq._Init.call(this,aArg);C.DI._Init.call(this.Ahb={I:this
},0);C.DI._Init.call(this.Ahc={I:this},0);C.DI._Init.call(this.N6={I:this},0);C.
DI._Init.call(this.N5={I:this},0);C.DI._Init.call(this.EX={I:this},0);C.DI._Init.
call(this.Gc={I:this},0);C.DI._Init.call(this.Eu={I:this},0);C.DI._Init.call(this.
DB={I:this},0);C.DI._Init.call(this.CZ={I:this},0);C.DI._Init.call(this.Cw={I:this
},0);this.__proto__=C.AEr;this.H(Bsv);this.G5.H(AJm);this.Ahb.H(Ay8);this.Ahc.H(
A0X);this.N6.H(A0Y);this.N5.H(A0Z);this.EX.H(A00);this.Gc.H(A01);this.Eu.H(A02);
this.DB.H(Bbt);this.CZ.H(A03);this.Cw.H(Bsw);this.Gd.H(Bsx);this.J(this.Ahb,-2);
this.J(this.Ahc,-2);this.J(this.N6,-2);this.J(this.N5,-2);this.J(this.EX,-2);this.
J(this.Gc,-2);this.J(this.Eu,-2);this.J(this.DB,-2);this.J(this.CZ,-2);this.J(this.
Cw,-2);this.Ahb.Dl=[this,this.G0];this.Ahc.Dl=[this,this.G0];this.N6.Dl=[this,this.
G0];this.N5.Dl=[this,this.G0];this.EX.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0
];this.Eu.Dl=[this,this.G0];this.DB.Dl=[this,this.G0];this.CZ.Dl=[this,this.G0];
this.Cw.Dl=[this,this.G0];},_Done:function(){this.__proto__=C.Lq;this.Ahb._Done(
);this.Ahc._Done();this.N6._Done();this.N5._Done();this.EX._Done();this.Gc._Done(
);this.Eu._Done();this.DB._Done();this.CZ._Done();this.Cw._Done();C.Lq._Done.call(
this);},_ReInit:function(){C.Lq._ReInit.call(this);this.Ahb._ReInit();this.Ahc._ReInit(
);this.N6._ReInit();this.N5._ReInit();this.EX._ReInit();this.Gc._ReInit();this.Eu.
_ReInit();this.DB._ReInit();this.CZ._ReInit();this.Cw._ReInit();},_Mark:function(
D){var B;C.Lq._Mark.call(this,D);if((B=this.Ahb)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ahc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N6)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.N5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EX)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Gc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eu)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputNumber12"};C.HQ={Q:null,AM:0,Aj:function(Ae){C.G8.Aj.call(this
,Ae);this.AmR();},AdQ:function(G){var B;var F;var G2=A.jV;var B9=this.G5;while(!
!B9){if(B9.EC>0)G2=G2+B9.EC.toFixed();else G2=G2+String.fromCharCode(0x30);B9=(C.
DI.isPrototypeOf(B=this.Ua(B9,0x11))?B:null);}var BR=this.AM;this.By(A.wz(G2,-1,
10));if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.
Q,0);}},L4:function(G){},AmR:function(){var B;var F;if(!!this.Q){var DW=this.Gd;
var AdY=this.UR;var A8=(F=this.Q,F[1].call(F[0]));while(!!DW){if(A8>0){DW.Mf(A8%
10);A8=(A8/10)|0;}else if(AdY>0)DW.Mf(0);else DW.Mf(-1);DW=(C.DI.isPrototypeOf(B=
this.Ars(DW,0x11))?B:null);AdY=AdY-1;}}},C7:function(G){var F;if(!!this.Q)this.By((
F=this.Q,F[1].call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.
Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)
A.pe([this,this.C7],this);},By:function(E){if(this.AM===E)return;this.AM=E;this.
An();},_Init:function(aArg){C.G8._Init.call(this,aArg);this.__proto__=C.HQ;},_Mark:
function(D){var B;C.G8._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B.
_Mark(B._cycle=D);},_className:"Application::InputNumber2_32"};C.Lq={AM:0,Q:null
,Aj:function(Ae){C.G8.Aj.call(this,Ae);this.AmR();},AdQ:function(G){var B;var F;
var G2=A.jV;var B9=this.G5;while(!!B9){if(B9.EC>0)G2=G2+B9.EC.toFixed();else G2=
G2+String.fromCharCode(0x30);B9=(C.DI.isPrototypeOf(B=this.Ua(B9,0x11))?B:null);
}var BR=this.AM;this.By(A.ab0(G2,0,10));if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[
2].call(F[0],this.AM));A.abo(this.Q,0);}},L4:function(G){},AmR:function(){var B;
var F;if(!!this.Q){var DW=this.Gd;var AdY=this.UR;var A8=(F=this.Q,F[1].call(F[0
]));while(!!DW){if(A8>0){DW.Mf((A8%10)|0);A8=Math.trunc(A8/10);}else if(AdY>0)DW.
Mf(0);else DW.Mf(-1);DW=(C.DI.isPrototypeOf(B=this.Ars(DW,0x11))?B:null);AdY=AdY-
1;}}},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},Au:
function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);
this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);},By:function(
E){if(this.AM===E)return;this.AM=E;this.An();},_Init:function(aArg){C.G8._Init.call(
this,aArg);this.__proto__=C.Lq;},_Mark:function(D){var B;C.G8._Mark.call(this,D);
if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::InputNumber2_64"
};C.EartagNrAssignmentMode={EartagNrAssignmentModeToString:null,Dx:function(){return 2;
},C9:function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.EartagNrAssignmentModeToString.
BU(aIndex);},D0:function(A8){return A8;},H$:function(){return 1;},_Init:function(
aArg){C.AC._Init.call(this,aArg);A.Device.EartagNrAssignmentModeToString._Init.call(
this.EartagNrAssignmentModeToString={I:this},0);this.__proto__=C.EartagNrAssignmentMode;
},_Done:function(){this.__proto__=C.AC;this.EartagNrAssignmentModeToString._Done(
);C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.EartagNrAssignmentModeToString.
_ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D);if((B=this.EartagNrAssignmentModeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EartagNrAssignmentMode"
};C.Awo={Eu:null,DB:null,CZ:null,Cw:null,FT:function(E){if(this.Nq===E)return;C.
HQ.FT.call(this,E);this.Cw.CY(E);this.CZ.CY(E);this.DB.CY(E);this.Eu.CY(E);},YM:
function(HF){var B9=null;switch(HF){case-1:case 0:B9=this.Gd;break;case 1:B9=this.
Cw;break;case 2:B9=this.CZ;break;case 3:B9=this.DB;break;case 4:B9=this.Eu;break;
case 5:B9=this.G5;break;default:A.ab5("%s",Aip);}return B9;},_Init:function(aArg
){C.HQ._Init.call(this,aArg);C.DI._Init.call(this.Eu={I:this},0);C.DI._Init.call(
this.DB={I:this},0);C.DI._Init.call(this.CZ={I:this},0);C.DI._Init.call(this.Cw={
I:this},0);this.__proto__=C.Awo;this.H(AyQ);this.G5.H(AIo);this.Eu.H(AIp);this.DB.
H(AIq);this.CZ.H(AIr);this.Cw.H(AIs);this.Gd.H(AIt);this.ER.H(Bbu);this.J(this.Eu
,-2);this.J(this.DB,-2);this.J(this.CZ,-2);this.J(this.Cw,-2);this.Eu.Dl=[this,this.
G0];this.DB.Dl=[this,this.G0];this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0
];},_Done:function(){this.__proto__=C.HQ;this.Eu._Done();this.DB._Done();this.CZ.
_Done();this.Cw._Done();C.HQ._Done.call(this);},_ReInit:function(){C.HQ._ReInit.
call(this);this.Eu._ReInit();this.DB._ReInit();this.CZ._ReInit();this.Cw._ReInit(
);},_Mark:function(D){var B;C.HQ._Mark.call(this,D);if((B=this.Eu)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::InputNumber6"};C.AVC={AttributeSet:null,Init:function(aArg){this.AttributeSet.
Bqi(0);this.AttributeSet.Bqj(1);this.AttributeSet.Bqk(4);},Aj:function(Ae){var B;
C.BW.Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);var IM=((
Ae&0x40)===0x40);var GH=this.Bo.Bw;var FX=A.jb.CM;var G1=A.jb.Text;if(this.Ho){FX=
A.jb.Bm;G1=A.jb.Text;}if(!Hh){this.Background.L(A.jb.CX);this.V.L(A.jb.CM);this.
AttributeSet.AhM(A.jb.CM);}else if(GH){this.Background.L(A.jb.AW);this.V.L(A.jb.
Bm);this.AttributeSet.AhM(A.jb.Bm);}else if(IM){this.Background.L(A.jb.AW);this.
V.L(A.jb.Bm);this.AttributeSet.AhM(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.
Anw);this.V.L(A.jb.Bm);this.AttributeSet.AhM(A.jb.Bm);}else{this.Background.L(FX
);this.V.L(G1);this.AttributeSet.AhM(G1);}this.LX=Hh;this.KU=Fz;this.QN=GH;this.
ApW=IM;},Hp:function(G){var B;var Gk=this.DC.G9;var CB=(A.acg.Avs.isPrototypeOf(
B=this.DC.Ck)?B:null);CB.A_K(this.AttributeSet);CB.A6(0x12);if(!CB)return;if(!!this.
AC)CB.R(this.BAL(this.AC.Ge(Gk)));else CB.R(XC);CB.H(A.abK(CB.M,[this.DC.Wz,(B=this.
DC.M)[3]-B[1]]));},BAL:function(By7){var ABg=By7;ABg=A._GetAutoObject(A.Device.Helper
).M1(ABg,Bsy,Bsz);ABg=A._GetAutoObject(A.Device.Helper).M1(ABg,BsA,BsB);return BsC+
ABg;},_Init:function(aArg){C.BW._Init.call(this,aArg);A.Graphics.AttrSet._Init.call(
this.AttributeSet={I:this},0);this.__proto__=C.AVC;this.DC.H(BsD);this.DC.JH(2);
this.DC.Oi(A.acg.Avs);this.AttributeSet.AhM(this.V.AR);this.AttributeSet.BnX(A.aaL(
A.fl.APh));this.AttributeSet.A$c(A.aaL(A.fl.Ak));this.AttributeSet.AhP(A.aaL(A.fl.
Ak));this.Init(aArg);},_Done:function(){this.__proto__=C.BW;this.AttributeSet._Done(
);C.BW._Done.call(this);},_ReInit:function(){C.BW._ReInit.call(this);this.AttributeSet.
_ReInit();this.AttributeSet.A$c(A.aaL(A.fl.Ak));this.AttributeSet.AhP(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.BW._Mark.call(this,D);if((B=this.AttributeSet).
_cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroupSpecialChars"
};C.NewAnimalsSetTransponderScreen={_Init:function(aArg){C.Ate._Init.call(this,aArg
);this.__proto__=C.NewAnimalsSetTransponderScreen;this.Du(C.ADT);},_className:"Application::NewAnimalsSetTransponderScreen"
};C.ReasonOfLeaving={ReasonOfLeavingToString:null,Dx:function(){return 14;},C9:function(
aIndex){if((aIndex<0)||(aIndex>=14))return-1;return aIndex;},Ge:function(aIndex){
if((aIndex<0)||(aIndex>=14))return A.jV;return this.ReasonOfLeavingToString.BU(aIndex
);},D0:function(A8){return A8;},H$:function(){return 13;},_Init:function(aArg){C.
AC._Init.call(this,aArg);A.Device.ReasonOfLeavingToString._Init.call(this.ReasonOfLeavingToString={
I:this},0);this.__proto__=C.ReasonOfLeaving;},_Done:function(){this.__proto__=C.
AC;this.ReasonOfLeavingToString._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.ReasonOfLeavingToString._ReInit();},_Mark:function(
D){var B;C.AC._Mark.call(this,D);if((B=this.ReasonOfLeavingToString)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::ReasonOfLeaving"};C.Pb={FQ:null,EnumToCodeset:
null,JF:null,A_:0,Number:0,Aj:function(Ae){C.BW.Aj.call(this,Ae);if(this.A_===1){
if(this.Ho){this.Background.L(A.jb.CX);this.V.L(A.jb.Text);}else{this.Background.
L(A.jb.CM);this.V.L(A.jb.Text);}}},By:function(E){C.BW.By.call(this,E);var BBL=this.
EnumToCodeset.Am9(this.Number);var BfE=this.AC.C9(this.AM);if(BBL!==BfE){this.AF_(
this.EnumToCodeset.AeG(BfE));A.abo([this,this.ATu,this.AF_],0);}},DM:function(G){
var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.
aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[
this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(
A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=
this.N,F[1].call(F[0])).CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}break;default:
this.FQ.Ald((F=this.N,F[1].call(F[0])));}},F0:function(G){this.EA(1);},Hg:function(
G){this.EA(0);},EA:function(ES){var F;if(!this.A_)this.FQ.AjZ((F=this.N,F[1].call(
F[0])));this.A_=ES;if((this.A_<0)||(this.A_>1))this.A_=0;this.DM(this);if(!this.
A_)this.Bb(null);else this.A3d();this.An();},AF_:function(E){var F;if(this.Number===
E)return;if(!!this.EnumToCodeset){if(this.EnumToCodeset.ArA()>E)E=this.EnumToCodeset.
ArA();if(this.EnumToCodeset.H$()<E)E=this.EnumToCodeset.H$();}this.Number=E;var BR=
this.AM;if(!!this.EnumToCodeset){var BAz=this.EnumToCodeset.Am9(E);this.By(this.
AC.D0(BAz));if(this.AM!==BR){if(!!this.Q&&!!this.AC)(F=this.Q,F[2].call(F[0],this.
AC.C9(this.AM)));A.abo(this.Q,0);}}},An2:function(E){if(this.EnumToCodeset===E)return;
this.EnumToCodeset=E;},Vx:function(G){this.EA(this.A_+1);},A3d:function(){A.ab5(
"%s",BsE);},ATu:function(){return this.Number;},_Init:function(aArg){C.BW._Init.
call(this,aArg);A.Core.BI._Init.call(this.JF={I:this},0);this.__proto__=C.Pb;this.
JF.Filter=1;this.FQ=A._NewObject(C.AeQ,0);this.JF.BJ=[this,this.Vx];},_Done:function(
){this.__proto__=C.BW;this.JF._Done();C.BW._Done.call(this);},_ReInit:function(){
C.BW._ReInit.call(this);this.JF._ReInit();},_Mark:function(D){var B;C.BW._Mark.call(
this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.EnumToCodeset
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.JF)._cycle!=D)B._Mark(B._cycle=D
);},_className:"Application::SettingsItemGroupNumbered"};C.Aff={Text:null,Aj:function(
Ae){C.Ep.Aj.call(this,Ae);this.Text.L(this.ADt);},By:function(E){if(this.AM===E)
return;this.AM=E;this.Text.R(A._GetAutoObject(A.Device.Converter).Acj(this.AM));
this.An();},Aa8:function(G){A.pe([this,this.Agz],this);},Aa6:function(G){A.pe([this
,this.Agz],this);},Amu:function(G){A.pe([this,this.Agz],this);},Agz:function(G){
if((!this.Is||!this.A3)||!this.AF)return;},_Init:function(aArg){C.Ep._Init.call(
this,aArg);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.Aff;this.
Text.A1(0x3F);this.Text.H(AtG);this.Text.R(A.aaR(A.acf.Unknown));this.J(this.Text
,0);this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Ep;this.Text.
_Done();C.Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.
Text._ReInit();this.Text.R(A.aaR(A.acf.Unknown));this.Text.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.Ep._Mark.call(this,D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::NaisIDReadonly"};C.ASI={GL:0,BH:null,AX:null,Fd:null
,Jh:null,CountryToString:null,Ll:0,Mt:false,Init:function(aArg){A.zX([this,this.
M6],[this,this.SZ,this.LA],0);},Aj:function(Ae){C.Ep.Aj.call(this,Ae);this.Jh.Y(
this.AfM);this.AX.FT(this.L7);this.Fd.CY(this.L7);this.Jh.CY(this.L7);},DM:function(
G){var F;if(!this.N)return;switch(this.A_){case 0:break;case 2:{(F=this.N,F[1].call(
F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(
F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(
F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(
null);(F=this.N,F[1].call(F[0])).CU(this.CountryToString.BU(this.Ll));(F=this.N,
F[1].call(F[0])).Ce=null;}break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.
E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.
Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}}},EA:function(ES){var TI=this.
A_;this.A_=ES;if(this.A_<0)this.A_=0;else if(this.A_>this.R2)this.A_=this.R2;if((
this.A_===1)&&!this.AfM)this.A_=2;switch(this.A_){case 0:{this.Bb(null);if(!this.
GL)this.LA(0);}break;case 1:this.Bb(this.Jh);break;case 2:this.Bb(this.Fd);break;
case 3:{this.Bb(this.AX);if(!this.GL||(TI>0))this.AX.S$(2);else this.AX.S$(7);}break;
default:throw new Error(AtV+this.A_.toFixed());}C.Ep.EA.call(this,this.A_);},Ap4:
function(G){this.Jh.UL(this.EE);},Aa8:function(G){var F;this.AX.A_N((F=this.AF,F[
1].call(F[0])));},Aa6:function(G){var F;this.AX.A_O((F=this.A3,F[1].call(F[0])));
},By:function(E){if(this.AM===E)return;this.AM=E;this.Mt=true;this.S2(A._GetAutoObject(
A.Device.Helper).QZ(E,0,12));this.LA(A._GetAutoObject(A.Device.Converter).Tm(E));
this.Mt=false;if(!!E)this.AX.KG(12);else this.AX.KG(0);this.An();},Amu:function(
G){A.pe([this,this.Agz],this);},F0:function(G){var F;if(!this.AM){var BR=this.AM;
this.By(A._GetAutoObject(A.Device.Helper).ADI());if(this.AM!==BR){if(!!this.Q)(F=
this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}this.EA(3);},Aj$:function(){return this.
GL;},Akb:function(){return 999999999999;},LA:function(E){if(this.Ll===E)return;this.
Ll=E;if(this.Mt===false)A.pe([this,this.VK],this);A.abo([this,this.SZ,this.LA],0
);},S2:function(E){if(this.GL===E)return;this.GL=E;if(this.Mt===false)A.pe([this
,this.VK],this);A.abo([this,this.Acn,this.S2],0);},VK:function(G){var F;var aString=
A.abl(A._GetAutoObject(A.Device.Converter).Ag_(this.Ll),3,10)+A.abm(this.GL,12,10
);var BR=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},Agz:function(G){var F;if((!this.Is||
!this.A3)||!this.AF)return;if(!(F=this.Is,F[1].call(F[0])))this.AX.AFA(true);else
this.AX.AFA(false);},SZ:function(){return this.Ll;},Acn:function(){return this.GL;
},_Init:function(aArg){C.Ep._Init.call(this,aArg);C.BH._Init.call(this.BH={I:this
},0);C.AEr._Init.call(this.AX={I:this},0);C.Ato._Init.call(this.Fd={I:this},0);C.
Jh._Init.call(this.Jh={I:this},0);A.Device.CountryToString._Init.call(this.CountryToString={
I:this},0);this.__proto__=C.ASI;var B;this.R2=3;this.AX.H(BsF);this.Fd.H(Bbv);this.
Jh.H(Bbw);this.J(this.AX,0);this.J(this.Fd,0);this.J(this.Jh,0);this.BH.Axa([this
,this.SZ,this.LA]);this.AX.Au([this,this.Acn,this.S2]);this.Fd.CI(this.BH);this.
Fd.Au([B=this.BH,B.Cb,B.Cd]);this.Jh.A_7([B=A._GetAutoObject(A.Device.Device),B.
AwN,B.Aze]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ep;this.BH._Done(
);this.AX._Done();this.Fd._Done();this.Jh._Done();this.CountryToString._Done();C.
Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BH._ReInit(
);this.AX._ReInit();this.Fd._ReInit();this.Jh._ReInit();this.CountryToString._ReInit(
);},_Mark:function(D){var B;C.Ep._Mark.call(this,D);if((B=this.BH)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Jh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NaisIDInternational"};
C.ASH={GL:0,BH:null,AX:null,Y0:null,KB:null,Fd:null,Jh:null,GermanStateToString:
null,CountryToString:null,AnimalType:0,PW:0,Ll:0,Mt:false,Init:function(aArg){A.
zX([this,this.M6],[this,this.Qc,this.EG],0);A.zX([this,this.M6],[this,this.SZ,this.
LA],0);A.zX([this,this.M6],[this,this.AnU,this.AhQ],0);},Aj:function(Ae){C.Ep.Aj.
call(this,Ae);this.Jh.Y(this.AfM);this.AX.FT(this.L7);this.Y0.FT(this.L7);this.KB.
FT(this.L7);this.Fd.CY(this.L7);this.Jh.CY(this.L7);},DM:function(G){var F;if(!this.
N)return;switch(this.A_){case 0:break;case 2:{(F=this.N,F[1].call(F[0])).C5(A.aaL(
A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this
,this.Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV
);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.
N,F[1].call(F[0])).CU(this.CountryToString.BU(this.Ll));(F=this.N,F[1].call(F[0]
)).Ce=null;}break;case 3:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.
N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);switch(this.AnimalType){case 0:(
F=this.N,F[1].call(F[0])).CU(((A.aaR(A.acf.AHn)+A.aaR(A.acf.Colon))+Ade)+A.aaR(A.
acf.BiO));break;case 1:(F=this.N,F[1].call(F[0])).CU(((A.aaR(A.acf.AHn)+A.aaR(A.
acf.Colon))+Ade)+A.aaR(A.acf.Bqn));break;case 2:(F=this.N,F[1].call(F[0])).CU(((
A.aaR(A.acf.AHn)+A.aaR(A.acf.Colon))+Ade)+A.aaR(A.acf.BjR));break;default:(F=this.
N,F[1].call(F[0])).CU(((A.aaR(A.acf.AHn)+A.aaR(A.acf.Colon))+Ade)+A.aaR(A.acf.Unknown
));}(F=this.N,F[1].call(F[0])).Ce=null;}break;case 4:{(F=this.N,F[1].call(F[0])).
C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0]
)).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0
])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null
);(F=this.N,F[1].call(F[0])).CU((A.aaR(A.acf.EI)+AoX)+this.GermanStateToString.LJ(
A._GetAutoObject(A.Device.Converter).ADw(this.PW)));(F=this.N,F[1].call(F[0])).Ce=
null;}break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[
1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[
1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CU(
A.jV);(F=this.N,F[1].call(F[0])).Ce=null;}}},EA:function(ES){var TI=this.A_;if(ES<
0)ES=0;else if(ES>this.R2)ES=this.R2;if((ES===1)&&!this.AfM)ES=2;switch(ES){case
0:{this.Bb(null);if((!this.GL&&!this.AnimalType)&&!this.PW)this.LA(0);}break;case
1:this.Bb(this.Jh);break;case 2:this.Bb(this.Fd);break;case 3:if(!TI)A.pe([this,
this.BC1],this);else this.Bb(this.Y0);break;case 4:this.Bb(this.KB);break;case 5:
if(((TI===4)&&!this.PW)&&!this.GL)return;else{this.Bb(this.AX);if(!this.GL||(TI>
0))this.AX.S$(2);else this.AX.S$(7);}break;default:throw new Error(AtV+ES.toFixed(
));}this.A_=ES;C.Ep.EA.call(this,this.A_);},By:function(E){if(this.AM===E)return;
this.AM=E;this.Mt=true;this.S2(A._GetAutoObject(A.Device.Helper).QZ(E,0,8));this.
AhQ(A._GetAutoObject(A.Device.Converter).BaY(E));this.EG(A._GetAutoObject(A.Device.
Converter).BaX(E));this.LA(A._GetAutoObject(A.Device.Converter).Tm(E));this.Mt=false;
if(!!this.AM){this.Y0.KG(2);this.KB.KG(2);this.AX.KG(8);}else{this.Y0.KG(0);this.
KB.KG(0);this.AX.KG(0);}this.An();},Ap4:function(G){this.Jh.UL(this.EE);},Aa8:function(
G){var F;this.AX.A_N((F=this.AF,F[1].call(F[0])));},Aa6:function(G){var F;this.AX.
A_O((F=this.A3,F[1].call(F[0])));},Amu:function(G){A.pe([this,this.Agz],this);},
F0:function(G){var F;if(!this.AM){var BR=this.AM;this.By(A._GetAutoObject(A.Device.
Helper).ADI());if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.
abo(this.Q,0);}this.EA(3);}else this.EA(this.R2);},Aj$:function(){return this.GL;
},Akb:function(){return 99999999;},LA:function(E){if(this.Ll===E)return;this.Ll=
E;if(this.Mt===false)A.pe([this,this.VK],this);A.abo([this,this.SZ,this.LA],0);}
,S2:function(E){if(this.GL===E)return;this.GL=E;if(this.Mt===false)A.pe([this,this.
VK],this);A.abo([this,this.Acn,this.S2],0);},VK:function(G){var F;var aString=((
A.abl(A._GetAutoObject(A.Device.Converter).Ag_(this.Ll),3,10)+A.abl(this.AnimalType
,2,10))+A.abl(this.PW,2,10))+A.abm(this.GL,8,10);var BR=this.AM;this.By(A.ab0(aString
,0,10));if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.
Q,0);}},Agz:function(G){var F;if((!this.Is||!this.A3)||!this.AF)return;if(!(F=this.
Is,F[1].call(F[0])))this.AX.AFA(true);else this.AX.AFA(false);},EG:function(E){if(
this.AnimalType===E)return;this.AnimalType=E;if(this.Mt===false)A.pe([this,this.
VK],this);A.abo([this,this.Qc,this.EG],0);},AhQ:function(E){if(this.PW===E)return;
this.PW=E;if(this.Mt===false)A.pe([this,this.VK],this);A.abo([this,this.AnU,this.
AhQ],0);},BC1:function(G){var F;if(!!this.JX){var Ik=(F=this.JX,F[1].call(F[0]));
var A2p=0;switch(Ik){case 0:case 1:A2p=0;break;case 2:A2p=1;break;default:A.ab5(
"%s%e",AlF,Ik);}this.EG(A2p);}if(!this.PW)this.EA(4);else this.EA(5);},SZ:function(
){return this.Ll;},Acn:function(){return this.GL;},Qc:function(){return this.AnimalType;
},AnU:function(){return this.PW;},_Init:function(aArg){C.Ep._Init.call(this,aArg
);C.BH._Init.call(this.BH={I:this},0);C.ARW._Init.call(this.AX={I:this},0);C.Awn.
_Init.call(this.Y0={I:this},0);C.Awn._Init.call(this.KB={I:this},0);C.Ato._Init.
call(this.Fd={I:this},0);C.Jh._Init.call(this.Jh={I:this},0);A.Device.GermanStateToString.
_Init.call(this.GermanStateToString={I:this},0);A.Device.CountryToString._Init.call(
this.CountryToString={I:this},0);this.__proto__=C.ASH;var B;this.R2=5;this.AX.H(
BsG);this.Y0.H(BsH);this.Y0.EZ(2);this.KB.H(BsI);this.KB.EZ(16);this.Fd.H(Bbv);this.
Jh.H(Bbw);this.J(this.AX,0);this.J(this.Y0,0);this.J(this.KB,0);this.J(this.Fd,0
);this.J(this.Jh,0);this.BH.Axa([this,this.SZ,this.LA]);this.AX.Au([this,this.Acn
,this.S2]);this.Y0.Au([this,this.Qc,this.EG]);this.KB.Au([this,this.AnU,this.AhQ
]);this.Fd.CI(this.BH);this.Fd.Au([B=this.BH,B.Cb,B.Cd]);this.Jh.A_7([B=A._GetAutoObject(
A.Device.Device),B.AwN,B.Aze]);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ep;this.BH._Done();this.AX._Done();this.Y0._Done();this.KB._Done();this.Fd._Done(
);this.Jh._Done();this.GermanStateToString._Done();this.CountryToString._Done();
C.Ep._Done.call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BH._ReInit(
);this.AX._ReInit();this.Y0._ReInit();this.KB._ReInit();this.Fd._ReInit();this.Jh.
_ReInit();this.GermanStateToString._ReInit();this.CountryToString._ReInit();},_Mark:
function(D){var B;C.Ep._Mark.call(this,D);if((B=this.BH)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Y0)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.KB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Jh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GermanStateToString
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::NaisIDGerman"};C.Ep={AM:0,AwZ:null,O0:null,
Q:null,EE:null,A3:null,AF:null,Is:null,N:null,JX:null,Fq:null,Fe:null,ADt:0,L7:0
,A_:0,R2:0,AfM:true,Init:function(aArg){A.pe([this,this.L4],this);},Aj:function(
Ae){A.Core.P.Aj.call(this,Ae);if(!this.A_)this.Bb(null);},BnZ:function(E){if(this.
ADt===E)return;this.ADt=E;this.An();},W2:function(E){if(this.L7===E)return;this.
L7=E;this.An();},DM:function(G){A.ab5("%s",AlG);},M6:function(s){this.DM(s);},EA:
function(ES){A.pe([this,this.M6],this);A.pe(this.AwZ,this);if(!ES)A.pe(this.O0,this
);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7],this.
Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],this);}
,C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].call(F[0])));},By:function(
E){A.ab5("%s",Apa);},OG:function(G){if(this.A_>1)this.EA(this.A_-1);},Nf:function(
G){if((this.A_>0)&&(this.A_<this.R2))this.EA(this.A_+1);},UL:function(E){if(A.aaZ(
this.EE,E))return;if(!!this.EE)A.z$([this,this.A1D],this.EE,0);this.EE=E;if(!!E)
A.zX([this,this.A1D],this.EE,0);A.pe([this,this.A1D],this);},Ap4:function(G){},A1D:
function(s){this.Ap4(s);},O6:function(E){if(A.aaZ(this.A3,E))return;if(!!this.A3
)A.z$([this,this.A1H],this.A3,0);this.A3=E;if(!!E)A.zX([this,this.A1H],E,0);if(!
!E)A.pe([this,this.A1H],this);},Qd:function(E){if(A.aaZ(this.AF,E))return;if(!!this.
AF)A.z$([this,this.A1J],this.AF,0);this.AF=E;if(!!E)A.zX([this,this.A1J],E,0);if(
!!E)A.pe([this,this.A1J],this);},Aa8:function(G){},A1J:function(s){this.Aa8(s);}
,Aa6:function(G){},A1H:function(s){this.Aa6(s);},UJ:function(E){if(A.aaZ(this.Is
,E))return;if(!!this.Is)A.z$([this,this.A1G],this.Is,0);this.Is=E;if(!!E)A.zX([this
,this.A1G],E,0);if(!!E)A.pe([this,this.A1G],this);},Amu:function(G){},A1G:function(
s){this.Amu(s);},F0:function(G){A.ab5("%s",Bbx);},BIc:function(s){this.F0(s);},Hg:
function(G){this.EA(0);},Aj$:function(){A.ab5("%s",Apa);return 0;},Akb:function(
){A.ab5("%s",Apa);return 0;},L4:function(G){},AnZ:function(E){if(A.aaZ(this.JX,E
))return;if(!!this.JX)A.z$([this,this.ApD],this.JX,0);this.JX=E;if(!!E)A.zX([this
,this.ApD],this.JX,0);A.pe([this,this.ApD],this);},ApD:function(G){},AFR:function(
E){if(A.aa0(this.O0,E))return;this.O0=E;},AGk:function(E){if(this.AfM===E)return;
this.AfM=E;this.An();},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.Core.
BI._Init.call(this.Fq={I:this},0);A.Core.BI._Init.call(this.Fe={I:this},0);this.
__proto__=C.Ep;this.H(AtG);this.ADt=A.jb.Text;this.L7=A.jb.CX;this.Fq.Filter=6;this.
Fe.Filter=7;this.Fq.BJ=[this,this.OG];this.Fe.BJ=[this,this.Nf];this.Init(aArg);
},_Done:function(){this.__proto__=A.Core.P;this.Fq._Done();this.Fe._Done();A.Core.
P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Fq._ReInit(
);this.Fe._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.AwZ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.O0)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.EE)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Is)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.N)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.JX)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::NaisID"};C.Rs={AM:0,Dt:null,FQ:
null,O0:null,EE:null,A3:null,AF:null,Is:null,Q:null,JX:null,AEY:-1,AfM:true,AON:
false,AUW:false,As2:true,Init:function(aArg){A.pe([this,this.AB3],this);},Aj:function(
Ae){C.Ej.Aj.call(this,Ae);if(!this.Dt)return;if(this.Dt.A_>0){if(this.Ho){this.Dt.
W2(A.jb.CM);this.Background.L(A.jb.CX);this.V.L(A.jb.Text);}else{this.Dt.W2(A.jb.
CX);this.Background.L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Ho)this.Dt.W2(
A.jb.CM);else this.Dt.W2(A.jb.CX);this.Dt.BnZ(this.V.AR);}},H4:function(G){C.Ej.
H4.call(this,G);if(!this.Dt)return;if(!this.Dt.A_)this.F0(this);else this.Hg(this
);},FU:function(E){C.Ej.FU.call(this,E);if(!!this.Dt)this.Dt.N=E;},UL:function(E
){if(A.aaZ(this.EE,E))return;if(!!this.EE)A.z$([this,this.Ap4],this.EE,0);this.EE=
E;if(!!E)A.zX([this,this.Ap4],this.EE,0);A.pe([this,this.Ap4],this);},Ap4:function(
G){if(!!this.Dt)this.Dt.UL(this.EE);},O6:function(E){if(A.aaZ(this.A3,E))return;
this.A3=E;if(!!this.Dt)this.Dt.O6(E);},Qd:function(E){if(A.aaZ(this.AF,E))return;
this.AF=E;if(!!this.Dt)this.Dt.Qd(E);},UJ:function(E){if(A.aaZ(this.Is,E))return;
this.Is=E;if(!!this.Dt)this.Dt.UJ(E);},BDu:function(G){var AAY=0;if(!!this.Dt){AAY=
this.Dt.A_;this.Dt.N=null;this.HU(this.Dt);}switch(this.AEY){case 0:this.Dt=A._NewObject(
C.Aff,0);break;case 1:this.Dt=A._NewObject(C.ASI,0);break;case 2:this.Dt=A._NewObject(
C.ASH,0);break;case 3:this.Dt=A._NewObject(C.AUY,0);break;case 4:this.Dt=A._NewObject(
C.AUX,0);break;case 5:this.Dt=A._NewObject(C.ASJ,0);break;default:throw new Error(
BsJ+this.AEY.toFixed());}this.J(this.Dt,0);this.Dt.AnZ(this.JX);this.Dt.H(BsK);this.
Dt.N=this.N;this.Dt.UL(this.EE);this.Dt.AwZ=[this,this.AwZ];this.Dt.Au([this,this.
UF,this.By]);this.Dt.UJ(this.Is);this.Dt.O6(this.A3);this.Dt.Qd(this.AF);this.Dt.
AFR(this.O0);this.Dt.AGk(this.AfM);if(AAY>0)this.Dt.EA(AAY);this.Bb(this.Dt);this.
An();},F0:function(G){var B;var F;if(!!this.Dt){if(!!this.N)this.FQ.AjZ((F=this.
N,F[1].call(F[0])));else this.FQ=A._NewObject(C.AeQ,0);this.Dt.F0(this);}},Hg:function(
G){var B;if(!!this.Dt)this.Dt.Hg(this);},Aj$:function(){if(!this.Dt)return 0;return this.
Dt.Aj$();},Akb:function(){if(!this.Dt)return 0;return this.Dt.Akb();},C7:function(
G){var F;if(!!this.Q){this.By((F=this.Q,F[1].call(F[0])));A.abo([this,this.UF,this.
By],0);}},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.C7
],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7],
this);},By:function(E){var F;if(this.AM===E)return;this.AM=E;if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);A.pe([this,this.AB3],this);},BoB:function(
E){if(this.AEY===E)return;this.AEY=E;A.pe([this,this.BDu],this);},AsH:function(E
){if(this.As2===E)return;this.As2=E;A.pe([this,this.AB3],this);},AB3:function(G){
var Aqd;if(this.As2){if(this.AON)Aqd=5;else Aqd=0;}else if(this.AUW){if(A._GetAutoObject(
A.Device.Converter).Tm(this.AM)===10)Aqd=4;else Aqd=3;}else if(A._GetAutoObject(
A.Device.Converter).Tm(this.AM)===10)Aqd=2;else Aqd=1;this.BoB(Aqd);},AwZ:function(
G){var F;if((!!this.N&&!!this.Dt)&&!this.Dt.A_)this.FQ.Ald((F=this.N,F[1].call(F[
0])));this.An();},AnZ:function(E){if(A.aaZ(this.JX,E))return;if(!!this.JX)A.z$([
this,this.ApD],this.JX,0);this.JX=E;if(!!E)A.zX([this,this.ApD],this.JX,0);A.pe([
this,this.ApD],this);},ApD:function(G){if(!!this.Dt)this.Dt.AnZ(this.JX);},A$y:function(
E){if(this.AUW===E)return;this.AUW=E;A.pe([this,this.AB3],this);},Bnv:function(E
){if(this.AON===E)return;this.AON=E;A.pe([this,this.AB3],this);},AFR:function(E){
if(A.aa0(this.O0,E))return;this.O0=E;if(!!this.Dt)this.Dt.AFR(E);},AGk:function(
E){if(this.AfM===E)return;this.AfM=E;if(!!this.Dt)this.Dt.AGk(E);},UF:function(){
return this.AM;},_Init:function(aArg){C.Ej._Init.call(this,aArg);this.__proto__=
C.Rs;this.H(Vh);this.V.R(AtL);this.V.L(A.jb.Bm);this.FQ=A._NewObject(C.AeQ,0);this.
Init(aArg);},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.Dt)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.O0)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.EE)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A3)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Is
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))
B._Mark(B._cycle=D);if((B=this.JX)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:
"Application::SettingsItemNaisID"};C.ARW={EX:null,Gc:null,Eu:null,DB:null,CZ:null
,Cw:null,FT:function(E){if(this.Nq===E)return;C.Lq.FT.call(this,E);this.Cw.CY(E);
this.CZ.CY(E);this.DB.CY(E);this.Eu.CY(E);this.Gc.CY(E);this.EX.CY(E);},YM:function(
HF){var B9=null;switch(HF){case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;
case 2:B9=this.CZ;break;case 3:B9=this.DB;break;case 4:B9=this.Eu;break;case 5:B9=
this.Gc;break;case 6:B9=this.EX;break;case 7:B9=this.G5;break;default:A.ab5("%s"
,Aip);}return B9;},_Init:function(aArg){C.Lq._Init.call(this,aArg);C.DI._Init.call(
this.EX={I:this},0);C.DI._Init.call(this.Gc={I:this},0);C.DI._Init.call(this.Eu={
I:this},0);C.DI._Init.call(this.DB={I:this},0);C.DI._Init.call(this.CZ={I:this},
0);C.DI._Init.call(this.Cw={I:this},0);this.__proto__=C.ARW;this.H(BsL);this.G5.
H(AJm);this.EX.H(Ay8);this.Gc.H(A0X);this.Eu.H(A0Y);this.DB.H(A0Z);this.CZ.H(A00
);this.Cw.H(A01);this.Gd.H(A02);this.ER.H(Bbu);this.J(this.EX,-2);this.J(this.Gc
,-2);this.J(this.Eu,-2);this.J(this.DB,-2);this.J(this.CZ,-2);this.J(this.Cw,-2);
this.EX.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0];this.Eu.Dl=[this,this.G0];this.
DB.Dl=[this,this.G0];this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:
function(){this.__proto__=C.Lq;this.EX._Done();this.Gc._Done();this.Eu._Done();this.
DB._Done();this.CZ._Done();this.Cw._Done();C.Lq._Done.call(this);},_ReInit:function(
){C.Lq._ReInit.call(this);this.EX._ReInit();this.Gc._ReInit();this.Eu._ReInit();
this.DB._ReInit();this.CZ._ReInit();this.Cw._ReInit();},_Mark:function(D){var B;
C.Lq._Mark.call(this,D);if((B=this.EX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Gc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Eu)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.DB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber8"
};C.Awn={Q:null,G5:null,Gd:null,ER:null,Iy:null,Ix:null,Nq:0,UR:0,AM:0,Gg:99,Init:
function(aArg){A.pe([this,this.L4],this);},Aj:function(Ae){var B;A.Core.P.Aj.call(
this,Ae);this.ER.Y(false);this.ER.H(A.wC(this.YM(0).M,this.YM(-1).M));var IM=((Ae&
0x40)===0x40);if(IM){this.Bhq(A.jb.AW);this.Bhr(A.jb.Bm);}else{this.Bhq(this.Nq);
this.Bhr(A.jb.Text);}this.AmR();},FT:function(E){if(this.Nq===E)return;this.Nq=E;
this.An();},L4:function(G){},YM:function(HF){var B9=null;switch(HF){case-1:case 0:
B9=this.Gd;break;case 1:B9=this.G5;break;default:A.ab5("%s",Aip);}return B9;},KG:
function(E){if(this.UR===E)return;this.UR=E;this.AmR();},AmR:function(){var B;var
F;if(!!this.Q){var DW=this.Gd;var AdY=this.UR;var A8=(F=this.Q,F[1].call(F[0]));
while(!!DW){if(A8>0){DW.Mf(A8%10);A8=(A8/10)|0;}else if(AdY>0)DW.Mf(0);else DW.Mf(-
1);DW=(C.EC.isPrototypeOf(B=this.Ars(DW,0x11))?B:null);AdY=AdY-1;}}},AgC:function(
G){var F;var BR=this.AM;this.By(this.AM+1);if(this.AM!==BR){if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},AgB:function(G){var F;var BR=this.
AM;this.By(this.AM-1);if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.
AM));A.abo(this.Q,0);}},C7:function(G){var F;if(!!this.Q)this.By((F=this.Q,F[1].
call(F[0])));},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.
C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this,this.C7
],this);},By:function(E){if(E<0)E=0;if(E>this.Gg)E=this.Gg;if(this.AM===E)return;
this.AM=E;this.An();},EZ:function(E){if(this.Gg===E)return;this.Gg=E;this.An();}
,Bhq:function(aColor){this.Gd.CY(aColor);this.G5.CY(aColor);},Bhr:function(aColor
){this.Gd.ZM(aColor);this.G5.ZM(aColor);},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);C.EC._Init.call(this.G5={I:this},0);C.EC._Init.call(this.Gd={I:this},
0);A.acg.BY._Init.call(this.ER={I:this},0);A.Core.BI._Init.call(this.Iy={I:this}
,0);A.Core.BI._Init.call(this.Ix={I:this},0);this.__proto__=C.Awn;this.H(BsM);this.
Nq=A.jb.CM;this.G5.H(AJm);this.Gd.H(Ay8);this.ER.H(Ay8);this.ER.NF(2);this.ER.L(
A.jb.E5);this.Iy.Filter=4;this.Ix.Filter=5;this.J(this.G5,0);this.J(this.Gd,0);this.
J(this.ER,0);this.Iy.BJ=[this,this.AgC];this.Iy.D3=[this,this.AgC];this.Ix.BJ=[this
,this.AgB];this.Ix.D3=[this,this.AgB];this.Init(aArg);},_Done:function(){this.__proto__=
A.Core.P;this.G5._Done();this.Gd._Done();this.ER._Done();this.Iy._Done();this.Ix.
_Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this
);this.G5._ReInit();this.Gd._ReInit();this.ER._ReInit();this.Iy._ReInit();this.Ix.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Q)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.G5)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Gd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ER)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Iy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ix)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::InputGroupedNumber"};C.EC={Ag6:
null,Background:null,Text:null,EC:-1,Nk:0,Ani:0,Aq9:false,Aj:function(Ae){A.Core.
P.Aj.call(this,Ae);if(this.EC<0)this.Text.R(RH);else this.Text.R(this.EC.toFixed(
));this.Background.L(this.Nk);this.Text.L(this.Ani);},Mf:function(E){if(this.EC===
E)return;var B9=E;if((B9<0)||(B9>9))B9=-1;this.EC=B9;this.An();},CY:function(E){
if(this.Nk===E)return;this.Nk=E;this.An();},Afj:function(E){if(this.Aq9===E)return;
this.Aq9=E;this.Ag6.Aq(E);if(E===false)this.Text.Y(true);},ZM:function(E){if(this.
Ani===E)return;this.Ani=E;this.An();},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acl.T6._Init.call(this.Ag6={I:this},0);A.acg.AL._Init.call(this.Background={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);this.__proto__=C.EC;var B;
this.H(AlL);this.Nk=A.jb.CM;this.Ag6.Fu(750);this.Ag6.UM(750);this.Ag6.AkZ(750);
this.Ani=A.jb.Text;this.Background.A1(0x3);this.Background.H(AlL);this.Text.A1(0x3
);this.Text.H(AlL);this.Text.R(RH);this.J(this.Background,0);this.J(this.Text,0);
this.Ag6.Q=[B=this.Text,B.Ft,B.Y];this.Text.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=A.Core.P;this.Ag6._Done();this.Background._Done();this.Text._Done(
);A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
Ag6._ReInit();this.Background._ReInit();this.Text._ReInit();this.Text.S(A.aaL(A.
fl.Ag));},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ag6)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::Digit"};C.
FE={Z:null,Je:null,AOV:A.jV,ASX:A.jV,TB:0,AKt:0,A25:false,A2B:false,Init:function(
aArg){},CD:function(G){var B;C.AB.CD.call(this,G);A.zX([this,this.ABY],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);A.zX([this,this.M6],[B=A._GetAutoObject(A.Device.
Device).Am,B.Ff,B.Fj],0);A.pe([this,this.ABY],this);A.pe([this,this.M6],this);},
E7:function(G){var B;C.AB.E7.call(this,G);A.z$([this,this.ABY],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);},Bzs:function(Mp){A._GetAutoObject(A.Device.Helper
).GW(Mp);this.AqJ(A._GetAutoObject(A.Device.Device).Bt,A._GetAutoObject(A.Device.
Helper).W.Id);},AqJ:function(Mi,Adj){A.ab5("%s",AlG);},VF:function(G){var At=(A.
Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===9))A.aaS([
this,this.BAr],this);else if(!!At&&(At.PopupState===5)){this.A2B=true;this.Ez(this
);}},BAr:function(G){if(this.TB>0){this.A2B=false;this.AdL(this);this.A$Y(0);}},
AiV:function(G){if((this.AKt+1)<this.TB)this.A$Y(this.AKt+1);else A.aaS([this,this.
Bx2],this);},Bx3:function(s){this.AiV(s);},A$Y:function(E){this.AKt=E;if(this.A2B===
false){this.Bzs(E);A.aaS([this,this.Bx3],this);var X5=(this.AKt/this.TB)*100;A._GetAutoObject(
A.Device.Device).AV(49,true,A.abk(X5,0,0),0,[this,this.VF]);}},AaQ:function(G){A.
_GetAutoObject(A.Device.Device).AV(49,false,BsN,0,[this,this.VF]);this.A25=true;
A.pe([this,this.AL4],this);},Bx2:function(s){this.AaQ(s);},AdL:function(G){this.
Je.Y(true);this.A25=false;this.AL4(this);},BH8:function(s){this.AdL(s);},ABc:function(
G){var Bc=A._GetAutoObject(A.Device.Helper).A7S();A._GetAutoObject(A.Device.Device
).Am.Bk(Bc);},Ez:function(G){A._GetAutoObject(C.A7).FD();},A4J:function(G){A._GetAutoObject(
C.A7).Cc(84);},DM:function(G){this.N.Y(true);this.N.C5(A.aaL(A.ach.E6));this.N.CF=[
this,this.Ez];this.N.Cu(A.aaL(A.ach.AEg));if(!A._GetAutoObject(A.Device.Device).
Am.Filter||A._GetAutoObject(A.Device.Helper).ArX(A._GetAutoObject(A.Device.Device
).Am.Filter)){this.N.Cf=null;this.N.IY.C1(100);}else{this.N.Cf=[this,this.ABc];this.
N.IY.C1(255);}this.N.C6(A.aaL(A.ach.AeY));this.N.Ce=[this,this.A4J];},M6:function(
s){this.DM(s);},ABY:function(G){this.TB=A._GetAutoObject(A.Device.Device).Am.B8(
);if(this.TB>0)A._GetAutoObject(A.Device.Device).AV(49,true,Vk,0,[this,this.VF]);
else{this.AdL(this);this.AaQ(this);}},AkX:function(E){if(this.AOV===E)return;this.
AOV=E;A.pe([this,this.AL4],this);},AL4:function(G){var B;if(this.A25===false){this.
Je.R(A.jV);return;}var ApQ;if(!A._GetAutoObject(A.Device.Device).Am.B8()){var AdF=
A._GetAutoObject(A.Device.Device).Am.Filter;A.z$([this,this.ABY],[B=A._GetAutoObject(
A.Device.Device).Am,B.Ff,B.Fj],0);this.ABc(this);if(!A._GetAutoObject(A.Device.Device
).Am.Q1()||!AdF)ApQ=A.aaR(A.acf.WarningNoAnimalsRegistered);else if(A._GetAutoObject(
A.Device.Helper).ADD(A._GetAutoObject(A.Device.Device).Am.Filter)===1)ApQ=A.aaR(
A.acf.AOP);else ApQ=A.aaR(A.acf.AOO);A._GetAutoObject(A.Device.Device).Am.Bk(AdF
);A.zX([this,this.ABY],[B=A._GetAutoObject(A.Device.Device).Am,B.Ff,B.Fj],0);}else
ApQ=this.ASX;ApQ=ApQ+(A04+this.AOV);this.Je.R(ApQ);},Aft:function(E){if(this.ASX===
E)return;this.ASX=E;A.pe([this,this.AL4],this);},_Init:function(aArg){C.AB._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Alf._Init.call(this.Je={
I:this},0);this.__proto__=C.FE;this.Du(C.AbV);this.Z.H(Fi);this.Z.J6(1);this.Je.
H(Fi);this.J(this.Z,0);this.J(this.Je,0);this.Init(aArg);},_Done:function(){this.
__proto__=C.AB;this.Z._Done();this.Je._Done();C.AB._Done.call(this);},_ReInit:function(
){C.AB._ReInit.call(this);this.Z._ReInit();this.Je._ReInit();},_Mark:function(D){
var B;C.AB._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Je)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationScreen"
};C.A8q={Ai:null,A4:0,_Init:function(aArg){this.__proto__=C.A8q;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::Int32Record"
};C.Awp={La:null,Nd:null,A0:0,YD:function(){this.La=null;this.Nd=null;this.A0=0;
},OM:function(A8){var Hk;Hk=A._NewObject(C.A8q,0);Hk.A4=A8;if(!this.La){this.La=
Hk;this.Nd=Hk;this.A0=1;}else{this.Nd.Ai=Hk;this.Nd=Hk;this.A0=this.A0+1;}},Anq:
function(){var B;var R5=0;var OA=this.La;while(!!OA){R5+=OA.A4;OA=OA.Ai;}return R5;
},Aka:function(){if(!this.A0)return 0;return this.Anq()/this.A0;},ArC:function(){
var B;if(!this.A0)return 0;var A2v=this.Aka();var AdC=0;var OA=this.La;while(!!OA
){AdC+=Math.pow(OA.A4-A2v,2);OA=OA.Ai;}AdC/=this.A0;AdC=Math.sqrt(AdC);return AdC;
},_Init:function(aArg){this.__proto__=C.Awp;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.La)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Nd)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::Int32RecordList"};C.AOW={Gj:null,AeU:null,YK:null,C_:null,Je:null,
CT:function(){this.A5K(this);},Init:function(aArg){A.zV([this,this.A5K],A._GetAutoObject(
A.Device.Device).PN,0);A.pe([this,this.A5K],this);},Ez:function(G){A._GetAutoObject(
C.A7).FD();},A5K:function(G){this.YK.Ci(-1);this.Je.Y(!this.Gj.AY.B8());},_Init:
function(aArg){C.AB._Init.call(this,aArg);C.Gj._Init.call(this.Gj={I:this},0);C.
AeU._Init.call(this.AeU={I:this},0);C.YK._Init.call(this.YK={I:this},0);A.acg.C_.
_Init.call(this.C_={I:this},0);C.Alf._Init.call(this.Je={I:this},0);this.__proto__=
C.AOW;this.N.Y(true);this.Du(C.APS);this.Gj.H(AtN);this.Gj.Oi(C.Ang);this.AeU.H(
HD);this.YK.H(Ao2);this.C_.DE(BsO);this.C_.DO(BsP);this.C_.NF(3);this.C_.L(A.jb.
Text);this.Je.H(Af1);this.Je.R((A.aaR(A.acf.A9a)+A04)+A.aaR(A.acf.A7v));this.J(this.
Gj,0);this.J(this.AeU,0);this.J(this.YK,0);this.J(this.C_,0);this.J(this.Je,0);this.
N.CF=[this,this.Ez];this.N.C5(A.aaL(A.ach.E6));this.Gj.ZL(A._GetAutoObject(A.Device.
Device).PN);this.YK.ZL(A._GetAutoObject(A.Device.Device).PN);this.Init(aArg);},_Done:
function(){this.__proto__=C.AB;this.Gj._Done();this.AeU._Done();this.YK._Done();
this.C_._Done();this.Je._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB.
_ReInit.call(this);this.Gj._ReInit();this.AeU._ReInit();this.YK._ReInit();this.C_.
_ReInit();this.Je._ReInit();this.Je.R((A.aaR(A.acf.A9a)+A04)+A.aaR(A.acf.A7v));this.
CT();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.Gj)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.AeU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YK).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Je)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationLossesScreen"
};C.AOZ={AuP:null,AuO:null,AuR:null,AuQ:null,AuT:null,AuS:null,AuV:null,AuU:null
,Aa_:null,YR:null,AbM:null,AbL:null,RatedAttribute:0,Init:function(aArg){this.S4(
2);},DG:function(G){var D8=(A.Core.BI.isPrototypeOf(G)?G:null);switch(D8.CS){case
6:switch(this.RatedAttribute){case 2:this.S4(3);break;case 1:this.S4(2);break;case
4:this.S4(1);break;case 3:this.S4(4);break;default:this.S4(0);}break;case 7:switch(
this.RatedAttribute){case 2:this.S4(1);break;case 1:this.S4(4);break;case 4:this.
S4(3);break;case 3:this.S4(2);break;default:this.S4(0);}break;default:D8.MJ=true;
}},AqJ:function(Mi,Adj){if(!Mi)return;var FB=A._NewObject(A.Device.Filter,0);var
H2=A._NewObject(A.Device.Int32FilterCriterion,0);H2.Initialize(1,0,Adj,true);FB.
CR(H2);var ABw=A._NewObject(A.Device.AssessmentFilterCriterion,0);ABw.Initialize(
3,5,0,true);FB.CR(ABw);Mi.Bk(FB);},AiV:function(G){var AqH=0;var A43=A._GetAutoObject(
A.Device.Device).Bt.B8();var B3=A._NewObject(A.Device.Rating,0);while(AqH<A43){B3.
EP(AqH,A._GetAutoObject(A.Device.Device).Bt);this.BeJ(B3,0);var BDQ=A._GetAutoObject(
A.Device.Helper).Aaa(2);this.BeJ(B3,BDQ);AqH++;}C.FE.AiV.call(this,G);},AaQ:function(
G){A.pe([this,this.Bei],this);C.FE.AaQ.call(this,G);},AdL:function(G){this.AuP=A.
_NewObject(A.Device.Int32ArrayWrapper,0);this.AuO=A._NewObject(A.Device.Int32ArrayWrapper
,0);this.AuQ=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuR=A._NewObject(A.
Device.Int32ArrayWrapper,0);this.AuS=A._NewObject(A.Device.Int32ArrayWrapper,0);
this.AuT=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuU=A._NewObject(A.Device.
Int32ArrayWrapper,0);this.AuV=A._NewObject(A.Device.Int32ArrayWrapper,0);C.FE.AdL.
call(this,G);},DM:function(G){C.FE.DM.call(this,G);this.N.O8(true);this.N.O9(true
);},BeJ:function(D6,Bdc){if(!D6||(D6.Timestamp<Bdc))return;if(!Bdc){this.AuP.Set(
D6.Appearance,this.AuP.Get(D6.Appearance)+1);this.AuR.Set(D6.Faeces,this.AuR.Get(
D6.Faeces)+1);this.AuT.Set(D6.Feed,this.AuT.Get(D6.Feed)+1);this.AuV.Set(D6.Respiratory
,this.AuV.Get(D6.Respiratory)+1);}else{this.AuO.Set(D6.Appearance,this.AuO.Get(D6.
Appearance)+1);this.AuQ.Set(D6.Faeces,this.AuQ.Get(D6.Faeces)+1);this.AuS.Set(D6.
Feed,this.AuS.Get(D6.Feed)+1);this.AuU.Set(D6.Respiratory,this.AuU.Get(D6.Respiratory
)+1);}},S4:function(E){if(this.RatedAttribute===E)return;this.RatedAttribute=E;this.
YR.KI(this.Aa_.LJ(E));A.pe([this,this.Bei],this);},Bei:function(G){var Aa$=null;
var Aba=null;switch(this.RatedAttribute){case 2:{Aa$=this.AuO;Aba=this.AuP;}break;
case 4:{Aa$=this.AuQ;Aba=this.AuR;}break;case 1:{Aa$=this.AuS;Aba=this.AuT;}break;
case 0:{Aa$=A._NewObject(A.Device.Int32ArrayWrapper,0);Aba=A._NewObject(A.Device.
Int32ArrayWrapper,0);}break;case 3:{Aa$=this.AuU;Aba=this.AuV;}break;default:throw new
Error(BsQ+this.RatedAttribute.toFixed());}var AGZ=A._NewObject(A.acv.AVf,0);AGZ.
OM(Aa$.Get(3),A.jb.E5);AGZ.OM(Aa$.Get(2),A.jb.If);AGZ.OM(Aa$.Get(1),A.jb.Gn);var
AG0=A._NewObject(A.acv.AVf,0);AG0.OM(Aba.Get(3),A.jb.E5);AG0.OM(Aba.Get(2),A.jb.
If);AG0.OM(Aba.Get(1),A.jb.Gn);this.AbL.Acw(AGZ);this.AbM.Acw(AG0);var A5v=Aa$.Anq(
)-Aa$.Get(5);var BgY=0;var BgW=0;if(A5v>0){BgY=(Aa$.Get(2)/A5v)*100;BgW=(Aa$.Get(
1)/A5v)*100;}var ALS=Aba.Anq()-Aba.Get(5);this.Je.Y(!ALS);var BgZ=0;var BgX=0;if(
ALS>0){BgZ=(Aba.Get(2)/ALS)*100;BgX=(Aba.Get(1)/ALS)*100;}this.AbL.A$W(A.abk(BgY
,0,0)+Af6);this.AbL.A$A(A.abk(BgW,0,0)+Af6);this.AbM.A$W(A.abk(BgZ,0,0)+Af6);this.
AbM.A$A(A.abk(BgX,0,0)+Af6);},_Init:function(aArg){C.FE._Init.call(this,aArg);A.
Device.RatedAttributeToString._Init.call(this.Aa_={I:this},0);C.N2._Init.call(this.
YR={I:this},0);C.ADj._Init.call(this.AbM={I:this},0);C.ADj._Init.call(this.AbL={
I:this},0);this.__proto__=C.AOZ;this.Du(C.APT);this.AkX(A.aaR(A.acf.A7w));this.Aft(
A.aaR(A.acf.AnQ));this.YR.H(HD);this.YR.Af(true);this.YR.T(A.aaR(A.acf.Ax5)+A.aaR(
A.acf.Colon));this.YR.Bh(false);this.YR.Boz(false);this.AbM.H(BsR);this.AbM.T(A.
aaR(A.acf.AGJ));this.AbL.H(BsS);this.AbL.T(A.aaR(A.acf.A8z));this.Je.H(Af1);this.
J(this.YR,-1);this.J(this.AbM,-1);this.J(this.AbL,-1);this.AuP=A._NewObject(A.Device.
Int32ArrayWrapper,0);this.AuO=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuR=
A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuQ=A._NewObject(A.Device.Int32ArrayWrapper
,0);this.AuT=A._NewObject(A.Device.Int32ArrayWrapper,0);this.AuS=A._NewObject(A.
Device.Int32ArrayWrapper,0);this.AuV=A._NewObject(A.Device.Int32ArrayWrapper,0);
this.AuU=A._NewObject(A.Device.Int32ArrayWrapper,0);this.Init(aArg);},_Done:function(
){this.__proto__=C.FE;this.Aa_._Done();this.YR._Done();this.AbM._Done();this.AbL.
_Done();C.FE._Done.call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.
Aa_._ReInit();this.YR._ReInit();this.AbM._ReInit();this.AbL._ReInit();this.AkX(A.
aaR(A.acf.A7w));this.Aft(A.aaR(A.acf.AnQ));this.YR.T(A.aaR(A.acf.Ax5)+A.aaR(A.acf.
Colon));this.AbM.T(A.aaR(A.acf.AGJ));this.AbL.T(A.aaR(A.acf.A8z));},_Mark:function(
D){var B;C.FE._Mark.call(this,D);if((B=this.AuP)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AuO)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AuR)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AuQ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.AuT)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AuS)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.AuV)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AuU)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aa_)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.YR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbM)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AbL)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationRatingsScreen"
};C.AO0={AeT:null,U9:null,U_:null,AeS:null,U6:null,U7:null,AKv:0,AKu:0,AJ_:0,AJ9:
0,AdE:false,CT:function(){this.AaQ(this);},AqJ:function(Mi,Adj){if(!Mi)return;var
FB=A._NewObject(A.Device.Filter,0);var H2=A._NewObject(A.Device.Int32FilterCriterion
,0);H2.Initialize(1,0,Adj,true);FB.CR(H2);var ABP=A._NewObject(A.Device.Int32FilterCriterion
,0);ABP.Initialize(7,2,0,true);FB.CR(ABP);Mi.Bk(FB);},AiV:function(G){if(A._GetAutoObject(
A.Device.Helper).W.LastRatingTemperature===2)this.AKv++;else if(A._GetAutoObject(
A.Device.Helper).W.LastRatingTemperature===1)this.AKu++;var AqH=0;var A43=A._GetAutoObject(
A.Device.Device).Bt.B8();var AuN;var AB_=0;while(AqH<A43){this.AdE=true;AuN=A._GetAutoObject(
A.Device.Device).Bt.Jf(AqH,9);if(AuN===1)AB_=1;else if((AuN===2)&&(AB_!==1))AB_=
2;AqH++;}if(AB_===1)this.AJ9++;else if(AB_===2)this.AJ_++;C.FE.AiV.call(this,G);
},AaQ:function(G){var BgU=0;var BgV=0;if(this.TB>0){BgU=(this.AKv/this.TB)*100;BgV=(
this.AKu/this.TB)*100;}this.U9.KI(((((((A.abk(BgU,0,0)+AJn)+this.AKv.toFixed())+
CK)+A.aaR(A.acf.AE5))+CK)+this.TB.toFixed())+Ps);this.U_.KI(((((((A.abk(BgV,0,0)+
AJn)+this.AKu.toFixed())+CK)+A.aaR(A.acf.AE5))+CK)+this.TB.toFixed())+Ps);var BgS=
0;var BgT=0;if(this.TB>0){BgS=(this.AJ_/this.TB)*100;BgT=(this.AJ9/this.TB)*100;
}this.U6.KI(((((((A.abk(BgS,0,0)+AJn)+this.AJ_.toFixed())+CK)+A.aaR(A.acf.AE5))+
CK)+this.TB.toFixed())+Ps);this.U7.KI(((((((A.abk(BgT,0,0)+AJn)+this.AJ9.toFixed(
))+CK)+A.aaR(A.acf.AE5))+CK)+this.TB.toFixed())+Ps);this.Je.Y(!this.AdE);C.FE.AaQ.
call(this,G);},AdL:function(G){this.AJ9=0;this.AJ_=0;this.AKu=0;this.AKv=0;this.
AdE=false;C.FE.AdL.call(this,G);},_Init:function(aArg){C.FE._Init.call(this,aArg
);C.AgW._Init.call(this.AeT={I:this},0);C.AjQ._Init.call(this.U9={I:this},0);C.AjQ.
_Init.call(this.U_={I:this},0);C.AgW._Init.call(this.AeS={I:this},0);C.AjQ._Init.
call(this.U6={I:this},0);C.AjQ._Init.call(this.U7={I:this},0);this.__proto__=C.AO0;
this.Du(C.APU);this.AkX(A.aaR(A.acf.A7x));this.Aft(A.aaR(A.acf.Asc));this.AeT.H(
HD);this.AeT.Af(true);this.AeT.T(A.aaR(A.acf.A7B));this.AeT.Bh(false);this.U9.H(
Pr);this.U9.Af(true);this.U9.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.U9.
Bh(true);this.U9.Ak1(2);this.U_.H(AaE);this.U_.Af(true);this.U_.T(A.aaR(A.acf.Av9
)+A.aaR(A.acf.Colon));this.U_.Bh(true);this.U_.Ak1(1);this.AeS.H(AlI);this.AeS.Af(
true);this.AeS.T(A.aaR(A.acf.A7C));this.AeS.Bh(false);this.U6.H(Ao1);this.U6.Af(
true);this.U6.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.U6.Bh(true);this.
U6.Ak1(2);this.U7.H(Ao2);this.U7.Af(true);this.U7.T(A.aaR(A.acf.Av9)+A.aaR(A.acf.
Colon));this.U7.Bh(true);this.U7.Ak1(1);this.J(this.AeT,0);this.J(this.U9,0);this.
J(this.U_,0);this.J(this.AeS,0);this.J(this.U6,0);this.J(this.U7,0);this.U9.S(A.
aaL(A.fl.Ak));this.U_.S(A.aaL(A.fl.Ak));this.U6.S(A.aaL(A.fl.Ak));this.U7.S(A.aaL(
A.fl.Ak));},_Done:function(){this.__proto__=C.FE;this.AeT._Done();this.U9._Done(
);this.U_._Done();this.AeS._Done();this.U6._Done();this.U7._Done();C.FE._Done.call(
this);},_ReInit:function(){C.FE._ReInit.call(this);this.AeT._ReInit();this.U9._ReInit(
);this.U_._ReInit();this.AeS._ReInit();this.U6._ReInit();this.U7._ReInit();this.
AkX(A.aaR(A.acf.A7x));this.Aft(A.aaR(A.acf.Asc));this.AeT.T(A.aaR(A.acf.A7B));this.
U9.T(A.aaR(A.acf.Moderate)+A.aaR(A.acf.Colon));this.U_.T(A.aaR(A.acf.Av9)+A.aaR(
A.acf.Colon));this.AeS.T(A.aaR(A.acf.A7C));this.U6.T(A.aaR(A.acf.Moderate)+A.aaR(
A.acf.Colon));this.U7.T(A.aaR(A.acf.Av9)+A.aaR(A.acf.Colon));this.U9.S(A.aaL(A.fl.
Ak));this.U_.S(A.aaL(A.fl.Ak));this.U6.S(A.aaL(A.fl.Ak));this.U7.S(A.aaL(A.fl.Ak
));this.CT();},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((B=this.AeT)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.U9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
U_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AeS)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.U6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U7)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::EvaluationTemperaturesScreen"};C.Arr={Li:null
,AjE:null,AjF:null,AmS:null,AbZ:null,Xq:null,AbW:null,To:null,AbX:null,Tp:null,Ab0:
null,Xr:null,Ay:null,Adz:0,AAZ:0,Ap_:0,A3K:0,Bff:0,CT:function(){this.AaQ(this);
},DG:function(G){switch(this.Cs.CS){case 4:{if(this.Je.Ft())return;var QS=this.Z.
Bs[1]+80;this.Z.Gi([this.Z.Bs[0],QS]);this.Z.VV(null,null);}break;case 5:{if(this.
Je.Ft())return;var QS=this.Z.Bs[1]-80;this.Z.Gi([this.Z.Bs[0],QS]);this.Z.VV(null
,null);}break;default:C.FE.DG.call(this,G);}},AqJ:function(Mi,Adj){if(!Mi)return;
var FB=A._NewObject(A.Device.Filter,0);var H2=A._NewObject(A.Device.Int32FilterCriterion
,0);H2.Initialize(1,0,Adj,true);FB.CR(H2);var Adv=A._NewObject(A.Device.Int32FilterCriterion
,0);Adv.Initialize(8,2,0,true);FB.CR(Adv);Mi.Bk(FB);},AiV:function(G){if(this.Be7(
)){this.Li.OM(A._GetAutoObject(A.Device.Helper).W.LastBodyWeight);if(A._GetAutoObject(
A.Device.Helper).W.ArY()){var QE=A._GetAutoObject(A.Device.Helper).Mr(A._GetAutoObject(
A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing
);if(QE>0){var A3i=A._GetAutoObject(A.acj.DV).Al2(QE,A._GetAutoObject(A.Device.Helper
).W.FirstBodyWeight,A._GetAutoObject(A.Device.Helper).W.LastBodyWeight);this.AjE.
OM(A3i);}}var A37=A._GetAutoObject(A.Device.Device).Bt.B8()-2;if(A37>=0){var BBH=
A._GetAutoObject(A.Device.Device).Bt.ADF(A37,8);var BBG=A._GetAutoObject(A.Device.
Device).Bt.Hy(A37,6);var QE=A._GetAutoObject(A.Device.Helper).Mr(BBG,A._GetAutoObject(
A.Device.Helper).W.TimestampLastWeighing);if(QE>0){var A3i=((A._GetAutoObject(A.
Device.Helper).W.LastBodyWeight-BBH)/QE)|0;this.AjF.OM(A3i);}}if((A._GetAutoObject(
A.Device.Helper).W.ArY()&&((A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight*
2)<A._GetAutoObject(A.Device.Helper).W.LastBodyWeight))&&(A._GetAutoObject(A.Device.
Helper).W.R8()<=180)){var AMd=A._GetAutoObject(A.Device.Helper).W.LastBodyWeight-
A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight;var TK=A._GetAutoObject(A.Device.
Helper).Mr(A._GetAutoObject(A.Device.Helper).W.TimestampFirstWeighing,A._GetAutoObject(
A.Device.Helper).W.TimestampLastWeighing);var BCX=A._GetAutoObject(A.Device.Helper
).W.FirstBodyWeight/(AMd/TK);this.AmS.OM(BCX);}if(A._GetAutoObject(A.Device.Helper
).W.AnimalType===1){this.Adz++;this.Ap_=A._GetAutoObject(A.Device.Helper).W.VisualId;
}if(A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing<A._GetAutoObject(A.
Device.Helper).Aaa(7)){this.AAZ++;this.A3K=A._GetAutoObject(A.Device.Helper).W.VisualId;
this.Bff=A._GetAutoObject(A.Device.Helper).Mr(A._GetAutoObject(A.Device.Helper).
W.TimestampLastWeighing,A._GetAutoObject(A.Device.Helper).Dq());}}C.FE.AiV.call(
this,G);},AaQ:function(G){var A5T=this.AjE.Aka()|0;var A5V=this.AjF.Aka()|0;if(this.
Adz>1)A._GetAutoObject(A.Device.Device).AV(56,true,this.Adz.toFixed(),0,null);if(
this.Adz===1)A._GetAutoObject(A.Device.Device).AV(53,true,this.Ap_.toFixed(),0,null
);if(this.AAZ>1)A._GetAutoObject(A.Device.Device).AV(52,true,this.AAZ.toFixed(),
0,null);if(this.AAZ===1)A._GetAutoObject(A.Device.Device).AV(57,true,(this.A3K.toFixed(
)+AtK)+this.Bff.toFixed(),0,null);if(this.Li.A0>0)this.Xq.T(((((((A._GetAutoObject(
A.Device.Converter).AyF(this.Li.Aka()|0,1)+Ay9)+A._GetAutoObject(A.Device.Converter
).AyF(this.Li.ArC()|0,1))+CK)+A._GetAutoObject(A.acj.DV).Agr())+Ay_)+this.Li.A0.
toFixed())+Ps);else this.Xq.T(A.aaR(A.acf.Unknown));if(this.AjE.A0>0)this.To.T(((((((
A._GetAutoObject(A.Device.Converter).Tq(A5T,2,true)+Ay9)+A._GetAutoObject(A.Device.
Converter).Tq(this.AjE.ArC()|0,2,true))+CK)+A._GetAutoObject(A.acj.DV).AaV())+Ay_
)+this.AjE.A0.toFixed())+Ps);else this.To.T(A.aaR(A.acf.Unknown));if(this.AjF.A0>
0)this.Tp.T(((((((A._GetAutoObject(A.Device.Converter).Tq(A5V,2,true)+Ay9)+A._GetAutoObject(
A.Device.Converter).Tq(this.AjF.ArC()|0,2,true))+CK)+A._GetAutoObject(A.acj.DV).
AaV())+Ay_)+this.AjF.A0.toFixed())+Ps);else this.Tp.T(A.aaR(A.acf.Unknown));if(this.
AmS.A0>0)this.Xr.T(((((((A.abk(this.AmS.Aka(),0,1)+Ay9)+A.abk(this.AmS.ArC(),0,1
))+CK)+A.aaR(A.acf.Bjc))+Ay_)+this.AmS.A0.toFixed())+Ps);else this.Xr.T(A.aaR(A.
acf.Unknown));var A5U=0;var A5W=0;var AdE=false;if(this.Li.A0>0)AdE=true;var Ik=
0;if(!!A._GetAutoObject(A.Device.Device).Am.Filter){var AKN=A._GetAutoObject(A.Device.
Device).Am.Filter.DH(14,0);if(!!(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(
AKN)?AKN:null))Ik=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(AKN)?AKN:null
).A4;}if(this.AjE.A0>0){AdE=true;A5U=A._GetAutoObject(A.Device.Converter).Bbh(A5T
,Ik);}if(this.AjF.A0>0){AdE=true;A5W=A._GetAutoObject(A.Device.Converter).Bbh(A5V
,Ik);}this.To.Ak1(A5U);this.Tp.Ak1(A5W);this.Je.Y(!AdE);C.FE.AaQ.call(this,G);},
AdL:function(G){this.Li.YD();this.AjE.YD();this.AjF.YD();this.AmS.YD();this.Adz=
0;this.AAZ=0;this.Ap_=0;this.A3K=0;C.FE.AdL.call(this,G);},Fo:function(G){var B;
this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.
MT(-this.Z.Bs[1]);},Be7:function(){return A._GetAutoObject(A.Device.Helper).W.LastBodyWeight>
0;},_Init:function(aArg){C.FE._Init.call(this,aArg);C.AgW._Init.call(this.AbZ={I:
this},0);C.IQ._Init.call(this.Xq={I:this},0);C.AgW._Init.call(this.AbW={I:this},
0);C.AjQ._Init.call(this.To={I:this},0);C.AgW._Init.call(this.AbX={I:this},0);C.
AjQ._Init.call(this.Tp={I:this},0);C.AgW._Init.call(this.Ab0={I:this},0);C.IQ._Init.
call(this.Xr={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);this.__proto__=C.Arr;
this.Du(C.Av8);this.AkX(A.aaR(A.acf.A7y));this.Aft(A.aaR(A.acf.AkJ));this.AbZ.H(
Ao$);this.AbZ.Af(true);this.AbZ.T(A.aaR(A.acf.A6t));this.AbZ.Bh(false);this.AbZ.
KG(5);this.Xq.H(A05);this.Xq.Af(true);this.Xq.T(A.jV);this.Xq.Bh(true);this.AbW.
H(AtO);this.AbW.Af(true);this.AbW.T(A.aaR(A.acf.AMC));this.AbW.Bh(false);this.AbW.
KG(5);this.To.H(AtP);this.To.Af(true);this.To.T(A.jV);this.To.Bh(true);this.To.KI(
A.jV);this.AbX.H(AtQ);this.AbX.Af(true);this.AbX.T(A.aaR(A.acf.Avb));this.AbX.Bh(
false);this.AbX.KG(5);this.Tp.H(BsT);this.Tp.Af(true);this.Tp.T(A.jV);this.Tp.Bh(
true);this.Tp.KI(A.jV);this.Ab0.H(A06);this.Ab0.Af(true);this.Ab0.T(A.aaR(A.acf.
A6B));this.Ab0.Bh(false);this.Ab0.KG(5);this.Xr.H(Ao_);this.Xr.Af(true);this.Xr.
T(A.jV);this.Xr.Bh(true);this.Ay.H(ID);this.J(this.AbZ,-1);this.J(this.Xq,-1);this.
J(this.AbW,-1);this.J(this.To,-1);this.J(this.AbX,-1);this.J(this.Tp,-1);this.J(
this.Ab0,-1);this.J(this.Xr,-1);this.J(this.Ay,-1);this.Z.Eq=[this,this.Fo];this.
Li=A._NewObject(C.Awp,0);this.AjE=A._NewObject(C.Awp,0);this.AjF=A._NewObject(C.
Awp,0);this.Xq.S(A.aaL(A.fl.Ag));this.To.S(A.aaL(A.fl.Ak));this.Tp.S(A.aaL(A.fl.
Ak));this.Xr.S(A.aaL(A.fl.Ak));this.AmS=A._NewObject(C.A7I,0);},_Done:function(){
this.__proto__=C.FE;this.AbZ._Done();this.Xq._Done();this.AbW._Done();this.To._Done(
);this.AbX._Done();this.Tp._Done();this.Ab0._Done();this.Xr._Done();this.Ay._Done(
);C.FE._Done.call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.AbZ._ReInit(
);this.Xq._ReInit();this.AbW._ReInit();this.To._ReInit();this.AbX._ReInit();this.
Tp._ReInit();this.Ab0._ReInit();this.Xr._ReInit();this.Ay._ReInit();this.AkX(A.aaR(
A.acf.A7y));this.Aft(A.aaR(A.acf.AkJ));this.AbZ.T(A.aaR(A.acf.A6t));this.AbW.T(A.
aaR(A.acf.AMC));this.AbX.T(A.aaR(A.acf.Avb));this.Ab0.T(A.aaR(A.acf.A6B));this.Xq.
S(A.aaL(A.fl.Ag));this.To.S(A.aaL(A.fl.Ak));this.Tp.S(A.aaL(A.fl.Ak));this.Xr.S(
A.aaL(A.fl.Ak));this.CT();},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((
B=this.Li)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AjE)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AjF)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AmS)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AbZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Xq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbW)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.To)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbX)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Tp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab0)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Xr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationWeightsScreen"
};C.AbV={_Init:function(aArg){C.Akd._Init.call(this,aArg);this.__proto__=C.AbV;this.
Dg.Ax(A.aaL(A.ach.AEc));},_className:"Application::HeaderEvaluationFilter"};C.KA={
CT:function(){this.Text.R(A.aaR(A.acf.None));},DY:function(G){C.Akd.DY.call(this
,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aej(A._GetAutoObject(A.Device.
Device).Kt));},_Init:function(aArg){C.Akd._Init.call(this,aArg);this.__proto__=C.
KA;},_ReInit:function(){C.Akd._ReInit.call(this);this.CT();},_className:"Application::HeaderListFilter"
};C.Av8={Init:function(aArg){this.Dg.Ax(A._GetAutoObject(A.acj.DV).BeC());},_Init:
function(aArg){C.AbV._Init.call(this,aArg);this.__proto__=C.Av8;this.Init(aArg);
},_className:"Application::HeaderEvaluationWeightsFilter"};C.APU={Init:function(
aArg){this.Dg.Ax(A.aaL(A.ach.Ahr));},_Init:function(aArg){C.AbV._Init.call(this,
aArg);this.__proto__=C.APU;this.Init(aArg);},_className:"Application::HeaderEvaluationTemperaturesFilter"
};C.APT={Init:function(aArg){this.Dg.Ax(A.aaL(A.ach.ArT));},_Init:function(aArg){
C.AbV._Init.call(this,aArg);this.__proto__=C.APT;this.Init(aArg);},_className:"Application::HeaderEvaluationRatingsFilter"
};C.APS={SG:null,Dg:null,AP:null,CT:function(){this.SG.R(A.aaR(A.acf.ANU));},Dh:
function(E){C.BT.Dh.call(this,E);this.SG.L(E);this.Dg.L(E);},_Init:function(aArg
){C.BT._Init.call(this,aArg);C.CG._Init.call(this.SG={I:this},0);A.acg.Ap._Init.
call(this.Dg={I:this},0);A.acg.C_._Init.call(this.AP={I:this},0);this.__proto__=
C.APS;this.SG.H(BsU);this.SG.R(A.aaR(A.acf.ANU));this.SG.A6(0x11);this.Dg.H(BsV);
this.AP.DE(BsW);this.AP.DO(BsX);this.AP.L(A.jb.Bd);this.J(this.SG,0);this.J(this.
Dg,0);this.J(this.AP,0);this.SG.S(A.aaL(A.fl.Ag));this.SG.AZ(A.aaL(A.fl.Ak));this.
Dg.Ax(A.aaL(A.ach.AQ6));},_Done:function(){this.__proto__=C.BT;this.SG._Done();this.
Dg._Done();this.AP._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.
call(this);this.SG._ReInit();this.Dg._ReInit();this.AP._ReInit();this.SG.R(A.aaR(
A.acf.ANU));this.SG.S(A.aaL(A.fl.Ag));this.SG.AZ(A.aaL(A.fl.Ak));this.CT();},_Mark:
function(D){var B;C.BT._Mark.call(this,D);if((B=this.SG)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderEvaluationLosses"};C.AeU={Ug:null,Akn:
null,Akk:null,Akl:null,_Init:function(aArg){C.EF._Init.call(this,aArg);C.CG._Init.
call(this.Ug={I:this},0);A.acg.Ap._Init.call(this.Akn={I:this},0);A.acg.Ap._Init.
call(this.Akk={I:this},0);A.acg.Ap._Init.call(this.Akl={I:this},0);this.__proto__=
C.AeU;this.Ug.H(BsY);this.Ug.R(A.aaR(A.acf.Year));this.Ug.A6(0x11);this.Ug.L(A.jb.
Text);this.Akn.H(Bby);this.Akn.L(A.jb.Text);this.Akk.H(BsZ);this.Akk.L(A.jb.Text
);this.Akl.H(Bs0);this.Akl.L(A.jb.Text);this.J(this.Ug,0);this.J(this.Akn,0);this.
J(this.Akk,0);this.J(this.Akl,0);this.Ug.S(A.aaL(A.fl.Ky));this.Ug.AZ(A.aaL(A.fl.
HO));this.Akn.Ax(A.aaL(A.ach.ARi));this.Akk.Ax(A.aaL(A.ach.ARh));this.Akl.Ax(A.aaL(
A.ach.ARp));},_Done:function(){this.__proto__=C.EF;this.Ug._Done();this.Akn._Done(
);this.Akk._Done();this.Akl._Done();C.EF._Done.call(this);},_ReInit:function(){C.
EF._ReInit.call(this);this.Ug._ReInit();this.Akn._ReInit();this.Akk._ReInit();this.
Akl._ReInit();this.Ug.R(A.aaR(A.acf.Year));this.Ug.S(A.aaL(A.fl.Ky));this.Ug.AZ(
A.aaL(A.fl.HO));},_Mark:function(D){var B;C.EF._Mark.call(this,D);if((B=this.Ug).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Akn)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Akk)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Akl)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeadlineEvaluationLosses"};C.Ang={AjW:null,AP:null
,A$:null,Ec:null,U3:null,Tf:null,Gx:null,X5:0,Auk:0,Al6:0,AB$:0,Init:function(aArg
){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.V.H(A.abN(this.V.M,((aSize[
0]*25)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.Tf.H([this.
V.M[2],0,((aSize[0]*50)/100)|0,aSize[1]]);this.A$.H([this.Tf.M[2]-1,0,this.Tf.M[
2]+1,aSize[1]]);this.U3.H([this.Tf.M[2],0,((aSize[0]*75)/100)|0,aSize[1]]);this.
Ec.H([this.U3.M[2]-1,0,this.U3.M[2]+1,aSize[1]]);this.Gx.H([this.U3.M[2],0,aSize[
0],aSize[1]]);this.AjW.H(this.Gx.M);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.
T(this.AB$.toFixed());this.Tf.L(this.V.AR);this.Tf.R(this.Al6.toFixed());this.U3.
L(this.V.AR);this.U3.R(this.Auk.toFixed());var B3=this.BCW(this.X5);this.Gx.L(A.
_GetAutoObject(A.acj.Assessment).XU(B3));this.AjW.L(A._GetAutoObject(A.acj.Assessment
).QJ(B3));this.Gx.R(A.abk(this.X5,0,0)+Af6);},Ci:function(Ad){if(!this.AY)return;
this.Hv=Ad;Ad=(this.AY.B8()-Ad)-1;if(!!this.AY){this.Al6=this.AY.CH(Ad,1);this.Auk=
this.AY.CH(Ad,2);this.AB$=this.AY.CH(Ad,0);if(this.Al6>0)this.X5=(this.Auk/this.
Al6)*100;else this.X5=0;this.An();}},BCW:function(X5){if(X5>=8)return 1;else if(
X5>=4)return 2;else return 3;},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.
acg.AL._Init.call(this.AjW={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.
acg.AL._Init.call(this.A$={I:this},0);A.acg.AL._Init.call(this.Ec={I:this},0);A.
acg.Text._Init.call(this.U3={I:this},0);A.acg.Text._Init.call(this.Tf={I:this},0
);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.Ang;this.AjW.H(AoZ);
this.AP.L(A.jb.Bd);this.A$.L(A.jb.Bd);this.Ec.H(AoZ);this.Ec.L(A.jb.Bd);this.U3.
L(A.jb.Text);this.Tf.H(AoZ);this.Tf.L(A.jb.Text);this.Gx.L(A.jb.Text);this.J(this.
AjW,0);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.J(this.U3,0);this.
J(this.Tf,0);this.J(this.Gx,0);this.U3.S(A.aaL(A.fl.Ag));this.Tf.S(A.aaL(A.fl.Ag
));this.Gx.S(A.aaL(A.fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.
Ba;this.AjW._Done();this.AP._Done();this.A$._Done();this.Ec._Done();this.U3._Done(
);this.Tf._Done();this.Gx._Done();C.Ba._Done.call(this);},_ReInit:function(){C.Ba.
_ReInit.call(this);this.AjW._ReInit();this.AP._ReInit();this.A$._ReInit();this.Ec.
_ReInit();this.U3._ReInit();this.Tf._ReInit();this.Gx._ReInit();this.U3.S(A.aaL(
A.fl.Ag));this.Tf.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.Ba._Mark.call(this,D);if((B=this.AjW)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U3)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Tf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gx)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::EvaluationLossesListItem"};C.AjQ={
BX:null,AyA:A.jV,Rating:0,Aj:function(Ae){C.IQ.Aj.call(this,Ae);if(!!this.Rating
){this.Background.L(A._GetAutoObject(A.acj.Assessment).QJ(this.Rating));this.V.L(
A._GetAutoObject(A.acj.Assessment).XU(this.Rating));}this.BX.L(this.V.AR);},S:function(
E){C.IQ.S.call(this,E);if((E===A.aaL(A.fl.Ky))||(E===A.aaL(A.fl.Ag)))this.BX.S(A.
aaL(A.fl.Ag));else if((E===A.aaL(A.fl.HO))||(E===A.aaL(A.fl.Ak)))this.BX.S(A.aaL(
A.fl.Ak));else this.BX.S(E);},KI:function(E){if(this.AyA===E)return;this.AyA=E;this.
BX.R(E);},Ak1:function(E){if(this.Rating===E)return;this.Rating=E;this.An();},_Init:
function(aArg){C.IQ._Init.call(this,aArg);A.acg.Text._Init.call(this.BX={I:this}
,0);this.__proto__=C.AjQ;this.BX.A1(0x34);this.BX.H(AaG);this.BX.Jk(true);this.BX.
A6(0x11);this.BX.L(A.jb.Text);this.BX.Af(true);this.J(this.BX,0);this.BX.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.IQ;this.BX._Done();C.IQ._Done.call(
this);},_ReInit:function(){C.IQ._ReInit.call(this);this.BX._ReInit();this.BX.S(A.
aaL(A.fl.Ag));},_Mark:function(D){var B;C.IQ._Mark.call(this,D);if((B=this.BX)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalRatedInfoItem"};C.ADj={
On:null,S7:null,V:null,Aoh:null,Aog:null,AcH:null,AcG:null,DN:LM,Bbn:A.jV,Bag:A.
jV,Acw:function(E){if(this.On===E)return;this.On=E;this.S7.Acw(this.On);},T:function(
E){if(this.DN===E)return;this.DN=E;this.V.R(E);},A$W:function(E){if(this.Bbn===E
)return;this.Bbn=E;this.AcH.R(E);},A$A:function(E){if(this.Bag===E)return;this.Bag=
E;this.AcG.R(E);},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acv.S7._Init.
call(this.S7={I:this},0);A.acg.Text._Init.call(this.V={I:this},0);A.acg.AL._Init.
call(this.Aoh={I:this},0);A.acg.AL._Init.call(this.Aog={I:this},0);A.acg.Text._Init.
call(this.AcH={I:this},0);A.acg.Text._Init.call(this.AcG={I:this},0);this.__proto__=
C.ADj;this.H(Bs1);this.S7.H(Bs2);this.S7.Aq(false);this.S7.BoI(360);this.S7.BoS(
0.5);this.V.A1(0x1D);this.V.H(Vf);this.V.LC(true);this.V.R(LM);this.V.L(A.jb.Text
);this.Aoh.H(Bbz);this.Aoh.L(A.jb.If);this.Aog.H(BbA);this.Aog.L(A.jb.Gn);this.AcH.
A1(0x1D);this.AcH.H(Bbz);this.AcH.L(A.jb.Text);this.AcG.A1(0x1D);this.AcG.H(BbA);
this.AcG.L(A.jb.CX);this.J(this.S7,0);this.J(this.V,0);this.J(this.Aoh,0);this.J(
this.Aog,0);this.J(this.AcH,0);this.J(this.AcG,0);this.S7.BoU(A.aaL(A.acv.AUP));
this.V.S(A.aaL(A.fl.Ak));this.AcH.S(A.aaL(A.fl.Ak));this.AcG.S(A.aaL(A.fl.Ak));}
,_Done:function(){this.__proto__=A.Core.P;this.S7._Done();this.V._Done();this.Aoh.
_Done();this.Aog._Done();this.AcH._Done();this.AcG._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.S7._ReInit();this.V._ReInit(
);this.Aoh._ReInit();this.Aog._ReInit();this.AcH._ReInit();this.AcG._ReInit();this.
V.S(A.aaL(A.fl.Ak));this.AcH.S(A.aaL(A.fl.Ak));this.AcG.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.On)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.S7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Aoh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aog
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcH)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AcG)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationRatingsElement"
};C.Alf={Background:null,Text:null,String:A.jV,R:function(E){if(this.String===E)
return;this.String=E;this.Text.R(E);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.CG._Init.call(this.Text={
I:this},0);this.__proto__=C.Alf;this.H(RG);this.Background.A1(0x3F);this.Background.
H(RG);this.Background.L(A.jb.Bli);this.Text.A1(0x3F);this.Text.H(RG);this.Text.A6(
0x12);this.Text.L(A.jb.Text);this.J(this.Background,0);this.J(this.Text,0);this.
Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=
A.Core.P;this.Background._Done();this.Text._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.Text._ReInit(
);this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SemiTransparentTextOverlay"
};C.Rv={Alq:null,Ob:null,C$:null,Ac4:null,J0:null,TemperatureUnit:null,M2:null,Qf:
null,SB:null,UT:null,LD:null,Jq:null,Aan:null,Aam:null,SE:null,HK:null,Aj5:null,
Init:function(aArg){this.TemperatureUnit.R(A._GetAutoObject(A.acj.Temperature).Amc(
));this.UT.R(A._GetAutoObject(A.acj.Temperature).Amc());this.SE.Y(!A._GetAutoObject(
A.Device.Device).Anj);},Aj:function(Ae){C.AB.Aj.call(this,Ae);this.AoB();this.Ayx(
);this.Aal();this.Ayy();},H4:function(G){this.Xf(this);},CD:function(G){var B;C.
AB.CD.call(this,G);A.zX([this,this.ALi],[B=A._GetAutoObject(A.Device.Device),B.AFf
,B.AJy],0);A.zX([this,this.ABd],[B=A._GetAutoObject(A.Device.Device),B.AFj,B.AJA
],0);A.zX([this,this.ABd],[B=A._GetAutoObject(A.Device.Device),B.ATw,B.A1m],0);A.
zX([this,this.A4o],[B=A._GetAutoObject(A.Device.Device),B.Asf,B.AtW],0);A.zX([this
,this.A4i],[B=A._GetAutoObject(A.Device.Device),B.AFc,B.AJv],0);A._GetAutoObject(
A.Device.Device).Ah9();if(A._GetAutoObject(A.Device.Device).Anj)A._GetAutoObject(
A.Device.Device).Afm(true);A._GetAutoObject(A.Device.Device).Ayj();A.pe([this,this.
A4i],this);A.pe([this,this.ABd],this);A.pe([this,this.A4o],this);},E7:function(G
){var B;A._GetAutoObject(A.Device.Device).Ah9();A._GetAutoObject(A.Device.Device
).UP(false);A._GetAutoObject(A.Device.Device).Afx(false);A._GetAutoObject(A.Device.
Device).Afm(false);A.z$([this,this.ALi],[B=A._GetAutoObject(A.Device.Device),B.AFf
,B.AJy],0);A.z$([this,this.ABd],[B=A._GetAutoObject(A.Device.Device),B.AFj,B.AJA
],0);A.z$([this,this.ABd],[B=A._GetAutoObject(A.Device.Device),B.ATw,B.A1m],0);A.
z$([this,this.A4o],[B=A._GetAutoObject(A.Device.Device),B.Asf,B.AtW],0);A.z$([this
,this.A4i],[B=A._GetAutoObject(A.Device.Device),B.AFc,B.AJv],0);},ABd:function(G
){this.An();},AoB:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 4:{this.Background.L(A.jb.CM);this.C$.L(A.jb.Gn);this.J0.L(this.C$.AR);this.
M2.L(this.C$.AR);this.TemperatureUnit.L(this.C$.AR);}break;default:{this.Background.
L(A.jb.CM);this.C$.L(A.jb.AW);this.J0.L(A.jb.Text);this.M2.L(this.J0.AR);this.TemperatureUnit.
L(this.J0.AR);this.HK.L(A.jb.Gn);}}},Ayx:function(){this.Alq.Aq(A._GetAutoObject(
A.Device.Device).MeasureState===1);switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:{this.J0.R(A.aaR(A.acf.AEt));this.C$.Ax(A.aaL(A.ach.Awi));this.C$.Cx(0);
this.Ob.Cx(0);}break;case 1:{this.AWx(A._GetAutoObject(A.Device.Device).LI,false
);this.C$.Ax(A.aaL(A.ach.Awi));this.Ob.Cx(0);}break;case 2:{this.SB.R(A._GetAutoObject(
A.Device.Converter).Alp(A._GetAutoObject(A.Device.Device).AGN));this.AWx(A._GetAutoObject(
A.Device.Device).LI,false);this.C$.Ax(null);this.Ob.Cx(1);this.Ac4.Y(true);this.
Qf.Y(true);this.SB.Y(true);this.UT.Y(true);}break;case 3:{this.AVA();this.AWx(A.
_GetAutoObject(A.Device.Device).LI,true);this.Ac4.Y(false);this.Qf.Y(false);this.
SB.Y(false);this.UT.Y(false);}break;case 4:{this.J0.R(A.aaR(A.acf.Blw));this.M2.
R(A.aaR(A.acu.AkI));this.C$.Ax(A.aaL(A.ach.Awk));this.C$.Cx(2);this.Ob.Cx(0);}break;
default:A.ab5("%s%e",AID,A._GetAutoObject(A.Device.Device).MeasureState);}},Aal:
function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:case 1:{
if((A._GetAutoObject(A.Device.Device).LI<=3240)||(A._GetAutoObject(A.Device.Device
).LI>=5460))this.N.C6(null);else this.N.C6(A.aaL(A.ach.AeX));this.N.Cu(null);}break;
default:;}},Atk:function(G){A._GetAutoObject(C.A7).FD();},Xf:function(G){},A1B:function(
s){this.Xf(s);},Alk:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:case 1:this.BCJ(this);break;default:;}},A1A:function(s){this.Alk(s);},AWx:
function(Apq,BBv){if(BBv)this.LD.L(A.jb.Bm);else this.LD.L(A.jb.Gn);if(Apq<=3240
){this.M2.Y(false);this.TemperatureUnit.Y(false);this.LD.Y(true);this.LD.R(A.aaR(
A.acu.AWg));}else if(Apq>=5460){this.M2.Y(false);this.TemperatureUnit.Y(false);this.
LD.Y(true);this.LD.R(A.aaR(A.acu.Brn));}else{this.M2.Y(true);this.TemperatureUnit.
Y(true);this.LD.Y(false);this.M2.R(A._GetAutoObject(A.Device.Converter).Alp(Apq)
);}},Ayy:function(){switch(A._GetAutoObject(A.Device.Device).MeasureState){case 0:
case 1:if((A._GetAutoObject(A.Device.Device).LI<=3240)||(A._GetAutoObject(A.Device.
Device).LI>=5460))this.J0.R(A.aaR(A.acf.AEt));else this.J0.R(A.aaR(A.acf.BrY));break;
default:;}},Ayz:function(){},BrH:function(){switch(A._GetAutoObject(A.Device.Device
).MeasureState){case 3:this.Aan.Aq(true);break;case 4:this.Aam.Aq(true);break;default:{
this.Aan.Aq(false);this.Aam.Aq(false);A._GetAutoObject(A.Device.Device).Afx(false
);}}},ALi:function(G){this.An();this.Ayz();this.BrH();this.BrF();},A4o:function(
G){if(A._GetAutoObject(A.Device.Device).Ank){this.SE.L(A.jb.If);this.SE.Cx(1);}else{
this.SE.L(A.jb.Bm);this.SE.Cx(0);}},BCJ:function(G){if(!A._GetAutoObject(A.Device.
Device).Anj)A._GetAutoObject(A.Device.Device).Afm(!A._GetAutoObject(A.Device.Device
).Ank);},BrF:function(){if(A._GetAutoObject(A.Device.Device).Anj){this.SE.Y(false
);if(A._GetAutoObject(A.Device.Device).MeasureState===1)A._GetAutoObject(A.Device.
Device).Afm(true);else A._GetAutoObject(A.Device.Device).Afm(false);}else if(A._GetAutoObject(
A.Device.Device).MeasureState===1)this.SE.Y(true);else this.SE.Y(false);},ALk:function(
G){this.CD(this);},AVA:function(){A.ab5("%s",Bbx);},A4i:function(G){if(A._GetAutoObject(
A.Device.Device).HK){this.J0.H(Bs3);this.M2.H(Bs4);this.TemperatureUnit.H(Bs5);}
else{this.J0.H(Bs6);this.M2.H(Bs7);this.TemperatureUnit.H(Bs8);}},_Init:function(
aArg){C.AB._Init.call(this,aArg);A.acl.Gp._Init.call(this.Alq={I:this},0);A.acg.
Ap._Init.call(this.Ob={I:this},0);A.acg.Ap._Init.call(this.C$={I:this},0);A.acg.
Ap._Init.call(this.Ac4={I:this},0);A.acg.Text._Init.call(this.J0={I:this},0);A.acg.
Text._Init.call(this.TemperatureUnit={I:this},0);A.acg.Text._Init.call(this.M2={
I:this},0);A.acg.Text._Init.call(this.Qf={I:this},0);A.acg.Text._Init.call(this.
SB={I:this},0);A.acg.Text._Init.call(this.UT={I:this},0);C.CG._Init.call(this.LD={
I:this},0);A.Device.T6._Init.call(this.Jq={I:this},0);A.Device.T6._Init.call(this.
Aan={I:this},0);A.Device.T6._Init.call(this.Aam={I:this},0);A.acg.Ap._Init.call(
this.SE={I:this},0);C.CG._Init.call(this.HK={I:this},0);A.acl.T6._Init.call(this.
Aj5={I:this},0);this.__proto__=C.Rv;var B;this.N.Y(true);this.Alq.Fu(1000);this.
Alq.B5=2;this.Ob.H(Bs9);this.Ob.L(A.jb.CX);this.C$.H(Bs_);this.C$.L(A.jb.AW);this.
C$.Cx(0);this.C$.Y(true);this.Ac4.H(Bs$);this.Ac4.L(A.jb.Text);this.Ac4.Y(false);
this.J0.LC(true);this.J0.R(A.aaR(A.acf.AEt));this.J0.L(A.jb.Text);this.TemperatureUnit.
A6(0x9);this.TemperatureUnit.L(A.jb.Text);this.M2.A6(0x14);this.M2.R(A.aaR(A.acu.
AkI));this.M2.L(A.jb.Text);this.Qf.H(Bta);this.Qf.R(A.aaR(A.acf.Qf));this.Qf.L(A.
jb.Text);this.Qf.Y(false);this.SB.H(Btb);this.SB.A6(0x14);this.SB.R(Btc);this.SB.
L(A.jb.Text);this.SB.Y(false);this.UT.H(Btd);this.UT.R(Bte);this.UT.L(A.jb.Text);
this.UT.Y(false);this.LD.H(Btf);this.LD.R(A.aaR(A.acu.AWg));this.LD.A6(0x12);this.
LD.L(A.jb.Gn);this.Jq.B5=false;this.Jq.Cy=true;this.Jq.HT(1);this.Jq.Fu(4000);this.
Jq.UM(0);this.Aan.B5=false;this.Aan.Cy=true;this.Aan.HT(2);this.Aan.Fu(400);this.
Aan.UM(200);this.Aam.B5=false;this.Aam.Cy=true;this.Aam.HT(3);this.Aam.Fu(500);this.
Aam.UM(250);this.SE.H(Btg);this.HK.H(Bth);this.HK.Y(A._GetAutoObject(A.Device.Device
).HK);this.HK.R(A.aaR(A.acf.HK));this.HK.A6(0x12);this.HK.L(A.jb.Gn);this.Aj5.Aq(
A._GetAutoObject(A.Device.Device).HK);this.Aj5.Fu(500);this.Aj5.UM(1000);this.J(
this.Ob,0);this.J(this.C$,0);this.J(this.Ac4,0);this.J(this.J0,0);this.J(this.TemperatureUnit
,0);this.J(this.M2,0);this.J(this.Qf,0);this.J(this.SB,0);this.J(this.UT,0);this.
J(this.LD,0);this.J(this.SE,0);this.J(this.HK,0);this.N.CF=[this,this.Atk];this.
N.Cf=[this,this.A1A];this.N.Ce=[this,this.A1B];this.N.C5(A.aaL(A.ach.AeW));this.
Alq.Q=[B=this.C$,B.ATn,B.Cx];this.Ob.Ax(A.aaL(A.ach.Ob));this.C$.Ax(A.aaL(A.ach.
Awi));this.Ac4.Ax(A.aaL(A.ach.ARE));this.J0.S(A.aaL(A.fl.Ag));this.TemperatureUnit.
S(A.aaL(A.fl.Ag));this.M2.S(A.aaL(A.fl.AeP));this.Qf.S(A.aaL(A.fl.Ag));this.SB.S(
A.aaL(A.fl.EN));this.UT.S(A.aaL(A.fl.EN));this.LD.S(A.aaL(A.fl.AeP));this.LD.AZ(
A.aaL(A.fl.EN));this.LD.Co(A.aaL(A.fl.Ag));this.Jq.Q=[B=A._GetAutoObject(A.Device.
Device),B.ATF,B.A1t];this.Aan.Q=[B=A._GetAutoObject(A.Device.Device),B.AFk,B.AJB
];this.Aam.Q=[B=A._GetAutoObject(A.Device.Device),B.AFk,B.AJB];this.SE.Ax(A.aaL(
A.ach.Aru));this.HK.S(A.aaL(A.fl.EN));this.HK.AZ(A.aaL(A.fl.Ky));this.HK.Co(A.aaL(
A.fl.HO));this.Aj5.Q=[B=this.HK,B.Ft,B.Y];this.Init(aArg);},_Done:function(){this.
__proto__=C.AB;this.Alq._Done();this.Ob._Done();this.C$._Done();this.Ac4._Done();
this.J0._Done();this.TemperatureUnit._Done();this.M2._Done();this.Qf._Done();this.
SB._Done();this.UT._Done();this.LD._Done();this.Jq._Done();this.Aan._Done();this.
Aam._Done();this.SE._Done();this.HK._Done();this.Aj5._Done();C.AB._Done.call(this
);},_ReInit:function(){C.AB._ReInit.call(this);this.Alq._ReInit();this.Ob._ReInit(
);this.C$._ReInit();this.Ac4._ReInit();this.J0._ReInit();this.TemperatureUnit._ReInit(
);this.M2._ReInit();this.Qf._ReInit();this.SB._ReInit();this.UT._ReInit();this.LD.
_ReInit();this.Jq._ReInit();this.Aan._ReInit();this.Aam._ReInit();this.SE._ReInit(
);this.HK._ReInit();this.Aj5._ReInit();this.J0.R(A.aaR(A.acf.AEt));this.M2.R(A.aaR(
A.acu.AkI));this.Qf.R(A.aaR(A.acf.Qf));this.LD.R(A.aaR(A.acu.AWg));this.HK.R(A.aaR(
A.acf.HK));this.J0.S(A.aaL(A.fl.Ag));this.TemperatureUnit.S(A.aaL(A.fl.Ag));this.
M2.S(A.aaL(A.fl.AeP));this.Qf.S(A.aaL(A.fl.Ag));this.SB.S(A.aaL(A.fl.EN));this.UT.
S(A.aaL(A.fl.EN));this.LD.S(A.aaL(A.fl.AeP));this.LD.AZ(A.aaL(A.fl.EN));this.LD.
Co(A.aaL(A.fl.Ag));this.HK.S(A.aaL(A.fl.EN));this.HK.AZ(A.aaL(A.fl.Ky));this.HK.
Co(A.aaL(A.fl.HO));},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=this.
Alq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ob)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.C$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac4)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.J0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TemperatureUnit
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.M2)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Qf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SB)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.UT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.LD)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Jq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aan)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Aam)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SE
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.HK)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aj5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TemperatureScreen"
};C.AV7={Aal:function(){C.Rv.Aal.call(this);switch(A._GetAutoObject(A.Device.Device
).MeasureState){case 3:case 4:{this.N.Cu(null);this.N.C6(A.aaL(A.ach.Awl));}break;
default:;}},Xf:function(G){switch(A._GetAutoObject(A.Device.Device).MeasureState
){case 0:case 1:if((A._GetAutoObject(A.Device.Device).LI>3240)&&(A._GetAutoObject(
A.Device.Device).LI<5460)){A._GetAutoObject(A.Device.Device).Ah9();A._GetAutoObject(
A.Device.Device).UpdateMeasureState(3);}break;case 3:case 4:this.ALk(this);break;
default:;}},Ayy:function(){C.Rv.Ayy.call(this);switch(A._GetAutoObject(A.Device.
Device).MeasureState){case 3:this.J0.R(A.aaR(A.acf.Blx));break;default:;}},Ayz:function(
){C.Rv.Ayz.call(this);switch(A._GetAutoObject(A.Device.Device).MeasureState){case
4:{A._GetAutoObject(A.Device.Device).W4(16711680);this.Jq.Aq(true);}break;default:
this.Jq.Aq(false);}},AVA:function(){this.C$.Ax(A.aaL(A.ach.Awk));this.C$.Cx(0);this.
Ob.Cx(0);},_Init:function(aArg){C.Rv._Init.call(this,aArg);this.__proto__=C.AV7;
this.Du(C.APQ);},_className:"Application::TemperatureMeasurementScreen"};C.APV={
Dg:null,IX:null,Od:null,AP:null,Aht:null,A$:null,Dh:function(E){C.BT.Dh.call(this
,E);this.Dg.L(E);this.IX.L(E);this.Od.L(E);this.Aht.L(E);},_Init:function(aArg){
C.BT._Init.call(this,aArg);A.acg.Ap._Init.call(this.Dg={I:this},0);A.acg.Ap._Init.
call(this.IX={I:this},0);A.acg.Ap._Init.call(this.Od={I:this},0);A.acg.C_._Init.
call(this.AP={I:this},0);A.acg.Ap._Init.call(this.Aht={I:this},0);A.acg.C_._Init.
call(this.A$={I:this},0);this.__proto__=C.APV;this.Dg.H(Ay3);this.IX.H(AH$);this.
Od.H(AId);this.AP.DE(BbB);this.AP.DO(BbC);this.AP.L(A.jb.Bd);this.Aht.H(Bti);this.
Aht.L(A.jb.CX);this.A$.DE(Btj);this.A$.DO(Btk);this.A$.L(A.jb.Bd);this.J(this.Dg
,0);this.J(this.IX,0);this.J(this.Od,0);this.J(this.AP,0);this.J(this.Aht,0);this.
J(this.A$,0);this.Dg.Ax(A.aaL(A.ach.AEc));this.IX.Ax(A.aaL(A.ach.AeY));this.Od.Ax(
A.aaL(A.ach.Awd));this.Aht.Ax(A.aaL(A.ach.AQ5));},_Done:function(){this.__proto__=
C.BT;this.Dg._Done();this.IX._Done();this.Od._Done();this.AP._Done();this.Aht._Done(
);this.A$._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.call(this
);this.Dg._ReInit();this.IX._ReInit();this.Od._ReInit();this.AP._ReInit();this.Aht.
_ReInit();this.A$._ReInit();},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((
B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IX)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Od)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Aht)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::HeaderFilterCalfLosses"};C.Df={
Ev:null,DT:null,AG8:0,AOr:0,Init:function(aArg){A.zV([this,this.AL1],A._GetAutoObject(
A.Device.Device).Am,0);A.pe([this,this.AL1],this);},AL1:function(G){var Ad=this.
AG8;if(Ad<0){this.DT.E9();this.DT.EG(this.AOr);return;}this.DT.EG(A._GetAutoObject(
A.Device.Device).Am.Ano(Ad,14));this.DT.AFG(A._GetAutoObject(A.Device.Device).Am.
Jf(Ad,13));this.DT.Afn(A._GetAutoObject(A.Device.Device).Am.H_(Ad,8));this.DT.UN(
A._GetAutoObject(A.Device.Device).Am.H_(Ad,11));this.DT.Afq(A._GetAutoObject(A.Device.
Device).Am.H_(Ad,12));this.DT.Afs(A._GetAutoObject(A.Device.Device).Am.CH(Ad,5));
},A$D:function(E){if(this.AG8===E)return;this.AG8=E;A.pe([this,this.AL1],this);}
,A_5:function(E){if(this.AOr===E)return;this.AOr=E;A.pe([this,this.AL1],this);},
A_e:function(){return this.AG8;},_Init:function(aArg){C.EF._Init.call(this,aArg);
C.CG._Init.call(this.Ev={I:this},0);C.DT._Init.call(this.DT={I:this},0);this.__proto__=
C.Df;this.Ev.H(Btl);this.Ev.R(A.aaR(A.acf.GS));this.Ev.A6(0x11);this.Ev.L(A.jb.Text
);this.DT.H(A07);this.J(this.Ev,0);this.J(this.DT,0);this.Ev.S(A.aaL(A.fl.Ag));this.
Ev.AZ(A.aaL(A.fl.Ak));this.Ev.Co(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(
){this.__proto__=C.EF;this.Ev._Done();this.DT._Done();C.EF._Done.call(this);},_ReInit:
function(){C.EF._ReInit.call(this);this.Ev._ReInit();this.DT._ReInit();this.Ev.R(
A.aaR(A.acf.GS));this.Ev.S(A.aaL(A.fl.Ag));this.Ev.AZ(A.aaL(A.fl.Ak));this.Ev.Co(
A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.EF._Mark.call(this,D);if((B=this.Ev).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.DT)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineAnimalId"};C.Kz={Aha:null,Text:null,AfI:null,Dh:function(E
){C.BT.Dh.call(this,E);this.Aha.L(E);this.Text.L(E);this.AfI.L(E);},_Init:function(
aArg){C.BT._Init.call(this,aArg);A.acg.Ap._Init.call(this.Aha={I:this},0);C.CG._Init.
call(this.Text={I:this},0);A.acg.Ap._Init.call(this.AfI={I:this},0);this.__proto__=
C.Kz;this.Aha.H(Btm);this.Aha.L(A.jb.Text);this.Text.H(Btn);this.Text.Aq(false);
this.Text.R(A.jV);this.Text.L(A.jb.Text);this.AfI.H(Bto);this.AfI.L(A.jb.Text);this.
J(this.Aha,0);this.J(this.Text,0);this.J(this.AfI,0);this.Aha.Ax(A.aaL(A.ach.APX
));this.Text.S(A.aaL(A.fl.Ky));this.Text.AZ(A.aaL(A.fl.HO));},_Done:function(){this.
__proto__=C.BT;this.Aha._Done();this.Text._Done();this.AfI._Done();C.BT._Done.call(
this);},_ReInit:function(){C.BT._ReInit.call(this);this.Aha._ReInit();this.Text.
_ReInit();this.AfI._ReInit();this.Text.S(A.aaL(A.fl.Ky));this.Text.AZ(A.aaL(A.fl.
HO));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.Aha)._cycle!=D
)B._Mark(B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfI
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeaderDevice"};C.APO={
_Init:function(aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APO;this.Text.R(
A.aaR(A.acf.Device));},_ReInit:function(){C.Kz._ReInit.call(this);this.Text.R(A.
aaR(A.acf.Device));},_className:"Application::HeaderDeviceMenu"};C.APQ={_Init:function(
aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APQ;this.IA(this.AfI,-2);this.
AfI.Ax(A.aaL(A.ach.Ahr));},_className:"Application::HeaderDeviceTemperature"};C.
YK={Aj:function(Ae){C.Ang.Aj.call(this,Ae);this.T(A.aaR(A.acf.Bro)+A.aaR(A.acf.Colon
));},Ci:function(Ad){var B;if(!this.AY)return;this.Al6=0;this.Auk=0;this.X5=0;if(
!!this.AY){var O;for(O=0;O<this.AY.B8();O++){this.Al6+=this.AY.CH(O,1);this.Auk+=
this.AY.CH(O,2);}if(this.Al6>0)this.X5=(this.Auk/this.Al6)*100;this.An();}},_Init:
function(aArg){C.Ang._Init.call(this,aArg);this.__proto__=C.YK;this.AP.Y(false);
this.A$.Y(false);this.Ec.Y(false);this.V.S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.
HO));},_ReInit:function(){C.Ang._ReInit.call(this);this.V.S(A.aaL(A.fl.Ky));this.
V.AZ(A.aaL(A.fl.HO));},_className:"Application::EvaluationLossesSumItem"};C.A7H={
Ai:null,A4:0,_Init:function(aArg){this.__proto__=C.A7H;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Application::FloatRecord"
};C.A7I={La:null,Nd:null,A0:0,YD:function(){this.La=null;this.Nd=null;this.A0=0;
},OM:function(A8){var Hk;Hk=A._NewObject(C.A7H,0);Hk.A4=A8;if(!this.La){this.La=
Hk;this.Nd=Hk;this.A0=1;}else{this.Nd.Ai=Hk;this.Nd=Hk;this.A0=this.A0+1;}},Anq:
function(){var B;var R5=0;var OA=this.La;while(!!OA){R5+=OA.A4;OA=OA.Ai;}return R5;
},Aka:function(){if(!this.A0)return 0;return this.Anq()/this.A0;},ArC:function(){
var B;if(!this.A0)return 0;var A2v=this.Aka();var AdC=0;var OA=this.La;while(!!OA
){AdC+=Math.pow(OA.A4-A2v,2);OA=OA.Ai;}AdC/=this.A0;AdC=Math.sqrt(AdC);return AdC;
},_Init:function(aArg){this.__proto__=C.A7I;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.La)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Nd)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::FloatRecordList"};C.AgW={Background:null,V:null,K6:0,UR:5,Ho:false
,Aj:function(Ae){C.Hl.Aj.call(this,Ae);if(this.Ho)this.Background.L(A.jb.Bm);else
this.Background.L(A.jb.CM);},T:function(E){C.Hl.T.call(this,E);this.V.R(E);},Bh:
function(E){if(this.Ho===E)return;this.Ho=E;this.An();},KG:function(E){if(this.UR===
E)return;this.UR=E;this.V.H([].concat(E,this.V.M.slice(1,4)));},_Init:function(aArg
){C.Hl._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);C.CG.
_Init.call(this.V={I:this},0);this.__proto__=C.AgW;this.H(BC);this.Background.A1(
0x3F);this.Background.H(BC);this.V.A1(0x3F);this.V.H(AI9);this.V.A6(0x11);this.V.
L(A.jb.Text);this.K6=A.jb.Text;this.J(this.Background,0);this.J(this.V,0);this.V.
S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.HO));this.V.Co(A.aaL(A.fl.Bi));},_Done:function(
){this.__proto__=C.Hl;this.Background._Done();this.V._Done();C.Hl._Done.call(this
);},_ReInit:function(){C.Hl._ReInit.call(this);this.Background._ReInit();this.V.
_ReInit();this.V.S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.HO));this.V.Co(A.aaL(A.fl.
Bi));},_Mark:function(D){var B;C.Hl._Mark.call(this,D);if((B=this.Background)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalHeadingItem"};C.AOJ={W0:function(G){this.AgU();this.Jb(A.aaR(
A.acf.AWf),[this,this.AUD],5);this.Jb(A.aaR(A.acf.AWd),[this,this.AUC],7);this.Jb(
A.aaR(A.acf.Calving),[this,this.Bng],11);this.Jb(A.aaR(A.acf.Aos),[this,this.Axw
],2);this.Jb(A.aaR(A.acf.Aee),[this,this.AFv],1);this.Jb(A.aaR(A.acf.Ave),[this,
this.AFp],0);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).N0(A.aaR(A.acf.Ar7
)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).Dr(6);},DG:function(G){}
,AbT:function(){return C.ANP;},AbU:function(){return C.AQi;},Rp:function(G){A._GetAutoObject(
A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).ADz());},HV:function(G){
var F;C.GM.HV.call(this,G);if(this.AkF()===false){this.N.Cu(A._GetAutoObject(A.Device.
Converter).AjP((F=this.Fr,F[1].call(F[0]))));this.N.Cf=[this,this.AaH];this.N.E8(
A.jV);}this.N.O8(false);this.N.O9(false);},AgG:function(){A._GetAutoObject(C.A7).
Cc(62);},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=C.AOJ;var
B;this.Du(C.APR);this.Dm(A.aaR(A.acf.ASW));this.Axr([B=A._GetAutoObject(A.Device.
Device),B.A9J,B.Bch]);},_ReInit:function(){C.GM._ReInit.call(this);this.Dm(A.aaR(
A.acf.ASW));},_className:"Application::DryCowListScreen"};C.AOI={_Init:function(
aArg){C.Jd._Init.call(this,aArg);this.__proto__=C.AOI;this.JZ.Aq(false);this.JZ.
Af(false);this.JZ.Y(false);this.It.Aq(false);this.It.Af(false);this.It.Y(false);
},_className:"Application::DryCowListFilterScreen"};C.APR={DY:function(G){C.KA.DY.
call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aej(9));},_Init:function(
aArg){C.KA._Init.call(this,aArg);this.__proto__=C.APR;},_className:"Application::HeaderDryCowListFilter"
};C.AbQ={Filter:null,Md:null,AHA:A.jV,Eg:0,AGH:1,Operator:1,Bl:function(aSize){C.
AcO.Bl.call(this,aSize);this.V.H([15,0,this.AX.M[0]-15,aSize[1]]);},Aj:function(
Ae){C.AcO.Aj.call(this,Ae);this.Md.L(this.V.AR);},Bk:function(E){if(A.aaZ(this.Filter
,E))return;if(!!this.Filter)A.z$([this,this.Mv],this.Filter,0);this.Filter=E;if(
!!E)A.zX([this,this.Mv],E,0);A.pe([this,this.Mv],this);},Mv:function(G){var F;if(
!!this.Filter&&!!(F=this.Filter,F[1].call(F[0])))this.TO((F=this.Filter,F[1].call(
F[0])).DH(this.Eg,this.Operator));else this.TO(null);},MS:function(E){if(this.Eg===
E)return;this.Eg=E;A.pe([this,this.Mv],this);},TO:function(AI){if(!!AI){var A29;
if(this.AGH!==1)A29=this.AGH;else A29=AI.Operator;this.T((this.AHA+CK)+A._GetAutoObject(
A.Device.Converter).A7D(A29));this.ZS(false);}else{this.T(this.AHA);this.ZS(true
);}},Oj:function(E){if(this.Operator===E)return;this.Operator=E;A.pe([this,this.
Mv],this);},AGs:function(E){if(this.AHA===E)return;this.AHA=E;A.pe([this,this.Mv
],this);},A$r:function(E){if(this.AGH===E)return;this.AGH=E;A.pe([this,this.Mv],
this);},_Init:function(aArg){C.AcO._Init.call(this,aArg);C.Md._Init.call(this.Md={
I:this},0);this.__proto__=C.AbQ;this.H(AtG);this.AX.H(Btp);this.Md.H(A08);this.IA(
this.V,-1);this.J(this.Md,0);},_Done:function(){this.__proto__=C.AcO;this.Md._Done(
);C.AcO._Done.call(this);},_ReInit:function(){C.AcO._ReInit.call(this);this.Md._ReInit(
);},_Mark:function(D){var B;C.AcO._Mark.call(this,D);if((B=this.Filter)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Md)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::FilterItemNumeric"};C.Aj7={Md:null,Aj:function(Ae){C.PK.
Aj.call(this,Ae);this.Md.L(this.V.AR);},TO:function(AI){if(!!AI){this.Ic.Cx(1);this.
ZS(true);this.Md.A$h(false);}else{this.Ic.Cx(0);this.ZS(false);this.Md.A$h(true);
}},_Init:function(aArg){C.PK._Init.call(this,aArg);C.Md._Init.call(this.Md={I:this
},0);this.__proto__=C.Aj7;this.Jn=20;this.Md.H(A08);this.J(this.Md,0);},_Done:function(
){this.__proto__=C.PK;this.Md._Done();C.PK._Done.call(this);},_ReInit:function(){
C.PK._ReInit.call(this);this.Md._ReInit();},_Mark:function(D){var B;C.PK._Mark.call(
this,D);if((B=this.Md)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ExistsFilterItem"
};C.ACA={Q:null,CT:function(){this.T(A._GetAutoObject(A.Device.Helper).Anp(this.
TableId,this.Eg));},TO:function(AI){var F;if(!!this.Q&&(F=this.Q,F[1].call(F[0])
))this.Ic.Cx(1);else this.Ic.Cx(0);},Hi:function(G){A.pe([this,this.Mv],this);},
Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hi],this.Q,
0);this.Q=E;if(!!E)A.zX([this,this.Hi],E,0);if(!!E)A.pe([this,this.Hi],this);},_Init:
function(aArg){C.PK._Init.call(this,aArg);this.__proto__=C.ACA;},_ReInit:function(
){C.PK._ReInit.call(this);this.CT();},_Mark:function(D){var B;C.PK._Mark.call(this
,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::BoolOutletFilterItem"
};C.AQi={Zc:null,Jj:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Text.
_Init.call(this.Zc={I:this},0);A.acg.Text._Init.call(this.Jj={I:this},0);this.__proto__=
C.AQi;this.A_5(1);this.Zc.H(Btq);this.Zc.LC(true);this.Zc.R(A.aaR(A.acf.AEI));this.
Zc.L(A.jb.Text);this.Jj.H(Ts);this.Jj.R(((A.aaR(A.acf.R8)+BbD)+A.aaR(A.acf.Bbm))+
Ps);this.Jj.L(A.jb.Text);this.J(this.Zc,0);this.J(this.Jj,0);this.Zc.S(A.aaL(A.fl.
Ak));this.Jj.S(A.aaL(A.fl.Bi));},_Done:function(){this.__proto__=C.Df;this.Zc._Done(
);this.Jj._Done();C.Df._Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this
);this.Zc._ReInit();this.Jj._ReInit();this.Zc.R(A.aaR(A.acf.AEI));this.Jj.R(((A.
aaR(A.acf.R8)+BbD)+A.aaR(A.acf.Bbm))+Ps);this.Zc.S(A.aaL(A.fl.Ak));this.Jj.S(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.Zc)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Jj)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdDryCow"};C.ANP={ME:null,K4:null,Aed:null,AP:null,A$:null
,XL:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.
H(A.abK(this.Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0)
);this.ME.H(this.V.M);this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.K4.
H([this.V.M[2],0,((aSize[0]*58)/100)|0,aSize[1]]);this.A$.H([this.K4.M[2]-1,0,this.
K4.M[2]+1,aSize[1]]);this.Aed.H([this.K4.M[2],0,aSize[0],aSize[1]]);},Aj:function(
Ae){C.Ba.Aj.call(this,Ae);this.K4.L(this.V.AR);this.Aed.L(this.V.AR);if(!!this.XL&&(
this.XL!==5)){this.ME.L(A._GetAutoObject(A.acj.Assessment).QJ(this.XL));this.V.L(
A._GetAutoObject(A.acj.Assessment).XU(this.XL));}else this.ME.L(this.Background.
AR);},Ci:function(Ad){if(!this.AY)return;this.Hv=Ad;if(!!this.AY){var Mz=this.AY.
CH(Ad,1);var A3I=this.AY.CH(Ad,29);var Px=this.AY.Hy(Ad,4);var L6=this.AY.Jf(Ad,
13);var Al9=this.AY.Jf(Ad,17);var Amg=this.AY.H_(Ad,11);this.XL=A._GetAutoObject(
A.Device.Helper).AM0(L6,Amg,Al9);this.T(Mz.toFixed());this.K4.R(A3I.toFixed());this.
Aed.R(A._GetAutoObject(A.acj.K0).ADv(Px,A._GetAutoObject(A.Device.Helper).Dq(),Btr
));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.ME={I:this},0);A.acg.Text._Init.call(this.K4={I:this},0);A.acg.Text._Init.call(
this.Aed={I:this},0);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(
this.A$={I:this},0);this.__proto__=C.ANP;this.ME.H(AtM);this.AP.L(A.jb.Bd);this.
A$.L(A.jb.Bd);this.J(this.ME,-1);this.J(this.K4,0);this.J(this.Aed,0);this.J(this.
AP,0);this.J(this.A$,0);this.K4.S(A.aaL(A.fl.Ag));this.Aed.S(A.aaL(A.fl.Ag));this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.ME._Done();this.K4._Done(
);this.Aed._Done();this.AP._Done();this.A$._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.ME._ReInit();this.K4._ReInit();this.Aed.
_ReInit();this.AP._ReInit();this.A$._ReInit();this.K4.S(A.aaL(A.fl.Ag));this.Aed.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.ME
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K4)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Aed)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListDryCowItem"
};C.Sc={AKx:0,Be4:false,Aj:function(Ae){C.FC.Aj.call(this,Ae);if(this.Be4){this.
T(A.aaR(A.acf.AOG));this.KI(A.jV);}else{this.T(A.aaR(A.acf.Bld));if(this.AKx>0)this.
KI(this.AKx.toFixed());else this.KI(XC);}},Ci:function(G){C.FC.Ci.call(this,G);this.
Be4=A._GetAutoObject(A.Device.Helper).W.IsDry;var Al4=A._GetAutoObject(A.Device.
Helper).W.DateOfLastCalving;if(Al4>0)this.AKx=A._GetAutoObject(A.Device.Helper).
Mr(Al4,A._GetAutoObject(A.Device.Helper).Dq());else this.AKx=0;this.An();},_Init:
function(aArg){C.FC._Init.call(this,aArg);this.__proto__=C.Sc;},_className:"Application::AnimalInfoItemLactationPhase"
};C.AM5={AL$:A.jV,Aj:function(Ae){C.FC.Aj.call(this,Ae);this.T(A.aaR(A.acf.R8));
this.KI(this.AL$);},Ci:function(G){C.FC.Ci.call(this,G);var Px=A._GetAutoObject(
A.Device.Helper).W.DateOfBirth;this.AL$=A._GetAutoObject(A.acj.K0).ADv(Px,A._GetAutoObject(
A.Device.Helper).Dq(),((((Bts+A.aaR(A.acf.Bik))+Btt)+A.aaR(A.acf.Bij))+Btu)+A.aaR(
A.acf.AMD));this.An();},_Init:function(aArg){C.FC._Init.call(this,aArg);this.__proto__=
C.AM5;this.AL$=A.aaR(A.acf.Unknown);},_ReInit:function(){C.FC._ReInit.call(this);
this.AL$=A.aaR(A.acf.Unknown);},_className:"Application::AnimalInfoItemAgeAdults"
};C.AOB={UB:null,WN:null,WR:null,WS:null,SV:null,Init:function(aArg){this.Bb(this.
UB);A.pe([this,this.M6],this);},AdR:function(G){A._GetAutoObject(A.Device.Device
).Dr(1);},_Init:function(aArg){C.En._Init.call(this,aArg);C.NA._Init.call(this.UB={
I:this},0);C.NA._Init.call(this.WN={I:this},0);C.NA._Init.call(this.WR={I:this},
0);C.Ach._Init.call(this.WS={I:this},0);C.Uy._Init.call(this.SV={I:this},0);this.
__proto__=C.AOB;var B;this.Du(C.APO);this.UB.H(HD);this.UB.Af(true);this.UB.T(A.
aaR(A.acf.AC7));this.UB.Bh(false);this.UB.NC(83);this.WN.H(Pr);this.WN.Af(true);
this.WN.T(A.aaR(A.acf.Info));this.WN.Bh(true);this.WN.NC(82);this.WR.H(AaE);this.
WR.Af(true);this.WR.T(A.aaR(A.acf.AG$));this.WR.Bh(false);this.WR.NC(64);this.WS.
H(AlI);this.WS.Af(true);this.WS.T(A.aaR(A.acf.TempMeasurement));this.WS.Bh(true);
this.WS.NC(60);this.SV.H(Ao1);this.SV.Af(true);this.SV.T(A.aaR(A.acf.ADq));this.
SV.Bh(false);this.J(this.UB,-1);this.J(this.WN,-1);this.J(this.WR,-1);this.J(this.
WS,-1);this.J(this.SV,-1);this.N.Cf=[this,this.AdR];this.N.Cu(A.aaL(A.ach.AEh));
this.UB.AQ=[B=this.UB,B.NG];this.WN.AQ=[B=this.WN,B.NG];this.WR.AQ=[B=this.WR,B.
NG];this.WS.AQ=[B=this.WS,B.NG];this.SV.AQ=null;this.SV.Acp([B=this.SV,B.AlM]);this.
SV.FU([this,this.D2,this.Gv]);this.SV.ATS([B=A._GetAutoObject(A.Device.Device),B.
Asf,B.AtW]);this.Init(aArg);},_Done:function(){this.__proto__=C.En;this.UB._Done(
);this.WN._Done();this.WR._Done();this.WS._Done();this.SV._Done();C.En._Done.call(
this);},_ReInit:function(){C.En._ReInit.call(this);this.UB._ReInit();this.WN._ReInit(
);this.WR._ReInit();this.WS._ReInit();this.SV._ReInit();this.UB.T(A.aaR(A.acf.AC7
));this.WN.T(A.aaR(A.acf.Info));this.WR.T(A.aaR(A.acf.AG$));this.WS.T(A.aaR(A.acf.
TempMeasurement));this.SV.T(A.aaR(A.acf.ADq));},_Mark:function(D){var B;C.En._Mark.
call(this,D);if((B=this.UB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WN)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.WR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WS
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SV)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::DeviceMainScreen"};C.AOC={Uz:null,Acf:null,WO:null,Init:function(aArg
){this.Bb(this.Uz);},BAD:function(G){var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!!At&&(At.PopupState===7))A._GetAutoObject(A.Device.Device).UpdateFirmware(
);},BlS:function(G){if(A._GetAutoObject(A.Device.Device).Abu<=20)A._GetAutoObject(
A.Device.Device).AV(76,true,Btv,0,null);else A._GetAutoObject(A.Device.Device).AV(
39,true,A.jV,0,[this,this.BAD]);},_Init:function(aArg){C.En._Init.call(this,aArg
);C.NA._Init.call(this.Uz={I:this},0);C.Cn._Init.call(this.Acf={I:this},0);C.Ach.
_Init.call(this.WO={I:this},0);this.__proto__=C.AOC;var B;this.Du(C.APP);this.Uz.
H(HD);this.Uz.Af(true);this.Uz.T(A.aaR(A.acf.A6N));this.Uz.Bh(false);this.Uz.NC(
65);this.Acf.H(Pr);this.Acf.Af(true);this.Acf.T(A.aaR(A.acf.A7F));this.Acf.Bh(true
);this.WO.H(AaE);this.WO.Af(true);this.WO.T(A.aaR(A.acf.RangeTest));this.WO.Bh(false
);this.WO.NC(15);this.J(this.Uz,-1);this.J(this.Acf,-1);this.J(this.WO,-1);this.
Uz.AQ=[B=this.Uz,B.NG];this.Acf.AQ=[this,this.BlS];this.WO.AQ=[B=this.WO,B.NG];this.
Init(aArg);},_Done:function(){this.__proto__=C.En;this.Uz._Done();this.Acf._Done(
);this.WO._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this
);this.Uz._ReInit();this.Acf._ReInit();this.WO._ReInit();this.Uz.T(A.aaR(A.acf.A6N
));this.Acf.T(A.aaR(A.acf.A7F));this.WO.T(A.aaR(A.acf.RangeTest));},_Mark:function(
D){var B;C.En._Mark.call(this,D);if((B=this.Uz)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Acf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.WO)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceServiceScreen"};C.APP={_Init:function(aArg){
C.Kz._Init.call(this,aArg);this.__proto__=C.APP;this.Text.R(A.aaR(A.acf.AG$));},
_ReInit:function(){C.Kz._ReInit.call(this);this.Text.R(A.aaR(A.acf.AG$));},_className:
"Application::HeaderDeviceServiceMenu"};C.NA={Nu:null,Aj:function(Ae){C.Ach.Aj.call(
this,Ae);this.Nu.L(this.V.AR);},_Init:function(aArg){C.Ach._Init.call(this,aArg);
A.acg.Ap._Init.call(this.Nu={I:this},0);this.__proto__=C.NA;this.Nu.A1(0x38);this.
Nu.H(Btw);this.J(this.Nu,0);this.V.Co(A.aaL(A.fl.Bi));this.Nu.Ax(A.aaL(A.ach.AjR
));},_Done:function(){this.__proto__=C.Ach;this.Nu._Done();C.Ach._Done.call(this
);},_ReInit:function(){C.Ach._ReInit.call(this);this.Nu._ReInit();this.V.Co(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.Ach._Mark.call(this,D);if((B=this.Nu)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemSubMenu"};C.AOx={Ahz:
null,AhF:null,AhH:null,AhD:null,Akv:null,AhC:null,AhB:null,AhA:null,Akt:null,Ahy:
null,Aku:null,AhG:null,Akw:null,AhE:null,Akx:null,Init:function(aArg){this.Bb(this.
Ahz);},_Init:function(aArg){C.En._Init.call(this,aArg);C.Qa._Init.call(this.Ahz={
I:this},0);C.Qa._Init.call(this.AhF={I:this},0);C.Qa._Init.call(this.AhH={I:this
},0);C.Qa._Init.call(this.AhD={I:this},0);C.Qa._Init.call(this.Akv={I:this},0);C.
Qa._Init.call(this.AhC={I:this},0);C.Qa._Init.call(this.AhB={I:this},0);C.Qa._Init.
call(this.AhA={I:this},0);C.Qa._Init.call(this.Akt={I:this},0);C.Qa._Init.call(this.
Ahy={I:this},0);C.Qa._Init.call(this.Aku={I:this},0);C.Qa._Init.call(this.AhG={I:
this},0);C.Qa._Init.call(this.Akw={I:this},0);C.Qa._Init.call(this.AhE={I:this},
0);C.Qa._Init.call(this.Akx={I:this},0);this.__proto__=C.AOx;this.Du(C.APK);this.
Ahz.H(Ao$);this.Ahz.Af(true);this.Ahz.S3(1);this.AhF.H(A05);this.AhF.Af(true);this.
AhF.Bh(true);this.AhF.S3(2);this.AhH.H(AtO);this.AhH.Af(true);this.AhH.Bh(false);
this.AhH.S3(3);this.AhD.H(AtP);this.AhD.Af(true);this.AhD.Bh(true);this.AhD.S3(4
);this.Akv.H(AyT);this.Akv.Af(true);this.Akv.S3(5);this.AhC.H(Btx);this.AhC.Af(true
);this.AhC.Bh(true);this.AhC.S3(6);this.AhB.H(AtQ);this.AhB.Af(true);this.AhB.Bh(
false);this.AhB.S3(7);this.AhA.H(Ay2);this.AhA.Af(true);this.AhA.Bh(true);this.AhA.
S3(8);this.Akt.H(A06);this.Akt.Af(true);this.Akt.S3(9);this.Ahy.H(Ao_);this.Ahy.
Af(true);this.Ahy.Bh(true);this.Ahy.S3(10);this.Aku.H(Bty);this.Aku.Af(true);this.
Aku.S3(11);this.AhG.H(Btz);this.AhG.Af(true);this.AhG.Bh(true);this.AhG.S3(12);this.
Akw.H(BtA);this.Akw.Af(true);this.Akw.S3(13);this.AhE.H(BtB);this.AhE.Af(true);this.
AhE.Bh(true);this.AhE.S3(14);this.Akx.H(BtC);this.Akx.Af(true);this.Akx.S3(15);this.
J(this.Ahz,-1);this.J(this.AhF,-1);this.J(this.AhH,-1);this.J(this.AhD,-1);this.
J(this.Akv,-1);this.J(this.AhC,-1);this.J(this.AhB,-1);this.J(this.AhA,-1);this.
J(this.Akt,-1);this.J(this.Ahy,-1);this.J(this.Aku,-1);this.J(this.AhG,-1);this.
J(this.Akw,-1);this.J(this.AhE,-1);this.J(this.Akx,-1);this.Init(aArg);},_Done:function(
){this.__proto__=C.En;this.Ahz._Done();this.AhF._Done();this.AhH._Done();this.AhD.
_Done();this.Akv._Done();this.AhC._Done();this.AhB._Done();this.AhA._Done();this.
Akt._Done();this.Ahy._Done();this.Aku._Done();this.AhG._Done();this.Akw._Done();
this.AhE._Done();this.Akx._Done();C.En._Done.call(this);},_ReInit:function(){C.En.
_ReInit.call(this);this.Ahz._ReInit();this.AhF._ReInit();this.AhH._ReInit();this.
AhD._ReInit();this.Akv._ReInit();this.AhC._ReInit();this.AhB._ReInit();this.AhA.
_ReInit();this.Akt._ReInit();this.Ahy._ReInit();this.Aku._ReInit();this.AhG._ReInit(
);this.Akw._ReInit();this.AhE._ReInit();this.Akx._ReInit();},_Mark:function(D){var
B;C.En._Mark.call(this,D);if((B=this.Ahz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AhF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhH)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AhD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Akv)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AhC)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhB)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AhA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Akt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahy)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Aku)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhG)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Akw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AhE)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Akx)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::DeviceCheckScreen"};C.APK={_Init:function(aArg){C.Kz._Init.call(this
,aArg);this.__proto__=C.APK;this.Text.R(A.aaR(A.acf.A7d));},_ReInit:function(){C.
Kz._ReInit.call(this);this.Text.R(A.aaR(A.acf.A7d));},_className:"Application::HeaderDeviceCheck"
};C.Qa={DeviceComponentToString:null,Ku:null,AvC:0,Bdy:false,CT:function(){this.
V.R(this.DeviceComponentToString.BU(this.AvC));},Bl:function(aSize){var B;C.Cn.Bl.
call(this,aSize);this.Ku.H(A.abM(this.Ku.M,aSize[0]-((B=this.Ku.M)[2]-B[0])));this.
V.H(A.abN(this.V.M,this.Ku.M[0]));},Aj:function(Ae){C.Cn.Aj.call(this,Ae);this.Ku.
AFz(this.V.AR);if(this.Bdy)this.Ku.Axj(A.jb.E5);else this.Ku.Axj(A.jb.Gn);},S3:function(
E){if(this.AvC===E)return;this.AvC=E;this.T(this.DeviceComponentToString.BU(E));
this.DY(this);},DY:function(G){this.Bdy=A._GetAutoObject(A.Device.Device).AKn(this.
AvC);this.An();},_Init:function(aArg){C.Cn._Init.call(this,aArg);A.Device.DeviceComponentToString.
_Init.call(this.DeviceComponentToString={I:this},0);C.Ku._Init.call(this.Ku={I:this
},0);this.__proto__=C.Qa;this.V.H(BtD);this.V.A6(0x11);this.Ku.H(BtE);this.J(this.
Ku,0);},_Done:function(){this.__proto__=C.Cn;this.DeviceComponentToString._Done(
);this.Ku._Done();C.Cn._Done.call(this);},_ReInit:function(){C.Cn._ReInit.call(this
);this.DeviceComponentToString._ReInit();this.Ku._ReInit();this.CT();},_Mark:function(
D){var B;C.Cn._Mark.call(this,D);if((B=this.DeviceComponentToString)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Ku)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuItemCheckComponent"
};C.SA={Ay:null,DZ:null,Z:null,Init:function(aArg){A.pe([this,this.ABc],this);},
Bb:function(E){C.AB.Bb.call(this,E);this.AL6(this);this.DM(this);},CD:function(G
){A.pe([this,this.M6],this);},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1))[
3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},ABc:function(
G){var Bc=A._GetAutoObject(A.Device.Helper).A7S();A._GetAutoObject(A.Device.Device
).Am.Bk(Bc);A.pe([this,this.M6],this);},Ez:function(G){A._GetAutoObject(C.A7).FD(
);},A4J:function(G){A._GetAutoObject(C.A7).Cc(84);},DM:function(G){this.N.C5(A.aaL(
A.ach.E6));this.N.CF=[this,this.Ez];this.N.Cu(A.aaL(A.ach.AEg));if(!A._GetAutoObject(
A.Device.Device).Am.Filter||A._GetAutoObject(A.Device.Helper).ArX(A._GetAutoObject(
A.Device.Device).Am.Filter)){this.N.Cf=null;this.N.IY.C1(100);}else{this.N.Cf=[this
,this.ABc];this.N.IY.C1(255);}this.N.C6(A.aaL(A.ach.AeY));this.N.Ce=[this,this.A4J
];},M6:function(s){this.DM(s);},AL6:function(G){A.ab5("%s",BtF);},BIe:function(s
){this.AL6(s);},_Init:function(aArg){C.AB._Init.call(this,aArg);C.Ay._Init.call(
this.Ay={I:this},0);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(
this.Z={I:this},0);this.__proto__=C.SA;this.N.Aq(false);this.N.Y(true);this.Du(C.
AbV);this.Ay.H(ID);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(LL
);this.Z.J6(9);this.J(this.Ay,0);this.J(this.DZ,0);this.J(this.Z,0);this.Z.Eq=[this
,this.Fo];this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.Ay._Done();
this.DZ._Done();this.Z._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.Ay._ReInit();this.DZ._ReInit();this.Z._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::EvaluationMenuScreen"};C.AOX={YB:null,YA:null,Yn:null
,T7:null,DM:function(G){C.SA.DM.call(this,G);if(this.AW===this.T7){this.N.Cu(null
);this.N.Cf=null;this.N.C6(null);this.N.Ce=null;}},AL6:function(G){if(this.AW===
this.T7)this.Du(C.APV);else this.Du(C.AbV);},BAY:function(){switch(A._GetAutoObject(
A.Device.Device).TemperatureUnit){case 0:return A.aaL(A.ach.AQZ);case 1:return A.
aaL(A.ach.AQ0);default:A.ab5("%s%s",BtG,A._GetAutoObject(A.Device.Device).TemperatureUnit.
toFixed());}return null;},BA0:function(){switch(A._GetAutoObject(A.Device.Device
).MassUnit){case 0:return A.aaL(A.ach.AQ1);case 1:return A.aaL(A.ach.AQ2);default:
A.ab5("%s%s",AJo,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return null;
},Ip:function(G){var CA=(C.Fs.isPrototypeOf(G)?G:null);if(!CA)return;if(CA===this.
YB)A._GetAutoObject(C.A7).Cc(66);else if(CA===this.YA)A._GetAutoObject(C.A7).Cc(
56);else if(CA===this.Yn)A._GetAutoObject(C.A7).Cc(58);else if(CA===this.T7)A._GetAutoObject(
C.A7).Cc(59);},_Init:function(aArg){C.SA._Init.call(this,aArg);C.Fs._Init.call(this.
YB={I:this},0);C.Fs._Init.call(this.YA={I:this},0);C.Fs._Init.call(this.Yn={I:this
},0);C.Fs._Init.call(this.T7={I:this},0);this.__proto__=C.AOX;this.YB.H(Qt);this.
YB.Af(true);this.YB.T(A.aaR(A.acf.AfS));this.YA.H(Kc);this.YA.Af(true);this.YA.T(
A.aaR(A.acf.Temperature));this.Yn.H(BtH);this.Yn.Af(true);this.Yn.T(A.aaR(A.acf.
Rating));this.T7.H(BtI);this.T7.Af(true);this.T7.T(A.aaR(A.acf.A8X));this.J(this.
YB,0);this.J(this.YA,0);this.J(this.Yn,0);this.J(this.T7,0);this.YB.AQ=[this,this.
Ip];this.YB.DD(this.BA0());this.YA.AQ=[this,this.Ip];this.YA.DD(this.BAY());this.
Yn.AQ=[this,this.Ip];this.Yn.DD(A.aaL(A.ach.AQX));this.T7.AQ=[this,this.Ip];this.
T7.DD(A.aaL(A.ach.AQY));},_Done:function(){this.__proto__=C.SA;this.YB._Done();this.
YA._Done();this.Yn._Done();this.T7._Done();C.SA._Done.call(this);},_ReInit:function(
){C.SA._ReInit.call(this);this.YB._ReInit();this.YA._ReInit();this.Yn._ReInit();
this.T7._ReInit();this.YB.T(A.aaR(A.acf.AfS));this.YA.T(A.aaR(A.acf.Temperature)
);this.Yn.T(A.aaR(A.acf.Rating));this.T7.T(A.aaR(A.acf.A8X));},_Mark:function(D){
var B;C.SA._Mark.call(this,D);if((B=this.YB)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.YA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yn)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.T7)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationMenuMainScreen"
};C.AOY={V8:null,Yp:null,YC:null,AL6:function(G){this.Du(C.Av8);},BA5:function(){
switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.ARL
);case 1:return A.aaL(A.ach.ARM);default:A.ab5("%s%s",AJo,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},Ip:function(G){var CA=(C.Fs.isPrototypeOf(
G)?G:null);if(!CA)return;if(CA===this.V8)A._GetAutoObject(C.A7).Cc(68);else if(CA===
this.YC)A._GetAutoObject(C.A7).Cc(57);else if(CA===this.Yp)A._GetAutoObject(C.A7
).Cc(67);},BA4:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case
0:return A.aaL(A.ach.AQK);case 1:return A.aaL(A.ach.AQL);default:A.ab5("%s%s",AJo
,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return null;},BA6:function(
){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.ARN
);case 1:return A.aaL(A.ach.ARO);default:A.ab5("%s%s",AJo,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},_Init:function(aArg){C.SA._Init.call(
this,aArg);C.Fs._Init.call(this.V8={I:this},0);C.Fs._Init.call(this.Yp={I:this},
0);C.Fs._Init.call(this.YC={I:this},0);this.__proto__=C.AOY;this.V8.H(Qt);this.V8.
Af(true);this.V8.T(A.aaR(A.acf.Bbd));this.Yp.H(A09);this.Yp.Af(true);this.Yp.T(A.
aaR(A.acf.A6C));this.YC.H(Ou);this.YC.Af(true);this.YC.T(A.aaR(A.acf.Bbg));this.
J(this.V8,0);this.J(this.Yp,0);this.J(this.YC,0);this.V8.AQ=[this,this.Ip];this.
V8.DD(this.BA5());this.V8.Act(A.aaL(A.ach.Oc));this.Yp.AQ=[this,this.Ip];this.Yp.
DD(this.BA4());this.YC.AQ=[this,this.Ip];this.YC.DD(this.BA6());},_Done:function(
){this.__proto__=C.SA;this.V8._Done();this.Yp._Done();this.YC._Done();C.SA._Done.
call(this);},_ReInit:function(){C.SA._ReInit.call(this);this.V8._ReInit();this.Yp.
_ReInit();this.YC._ReInit();this.V8.T(A.aaR(A.acf.Bbd));this.Yp.T(A.aaR(A.acf.A6C
));this.YC.T(A.aaR(A.acf.Bbg));},_Mark:function(D){var B;C.SA._Mark.call(this,D);
if((B=this.V8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yp)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.YC)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::EvaluationMenuWeightsScreen"
};C.AO1={Be7:function(){return(A._GetAutoObject(A.Device.Helper).W.LastBodyWeight>
0)&&(A._GetAutoObject(A.Device.Helper).W.TimestampLastWeighing>A._GetAutoObject(
A.Device.Helper).Aaa(0));},_Init:function(aArg){C.Arr._Init.call(this,aArg);this.
__proto__=C.AO1;this.Aft(A.aaR(A.acf.A9g));},_ReInit:function(){C.Arr._ReInit.call(
this);this.Aft(A.aaR(A.acf.A9g));},_className:"Application::EvaluationWeightsRecentScreen"
};C.AOU={AiH:null,AbY:null,U8:null,Abo:null,PJ:null,AjN:null,AgY:null,AjO:null,AgZ:
null,Ay:null,Abf:null,Adz:0,Ap_:0,DG:function(G){switch(this.Cs.CS){case 4:{if(this.
Je.Ft())return;var QS=this.Z.Bs[1]+80;this.Z.Gi([this.Z.Bs[0],QS]);this.Z.VV(null
,null);}break;case 5:{if(this.Je.Ft())return;var QS=this.Z.Bs[1]-80;this.Z.Gi([this.
Z.Bs[0],QS]);this.Z.VV(null,null);}break;default:C.FE.DG.call(this,G);}},AqJ:function(
Mi,Adj){if(!Mi)return;var FB=A._NewObject(A.Device.Filter,0);var H2=A._NewObject(
A.Device.Int32FilterCriterion,0);H2.Initialize(1,0,Adj,true);FB.CR(H2);var Adv=A.
_NewObject(A.Device.Int32FilterCriterion,0);Adv.Initialize(8,2,0,true);FB.CR(Adv
);Mi.Bk(FB);},AiV:function(G){if(A._GetAutoObject(A.Device.Helper).W.ArY()){this.
AiH.OM(A._GetAutoObject(A.Device.Helper).W.FirstBodyWeight);var AzN=this.BAW(A._GetAutoObject(
A.Device.Helper).W.FirstBodyWeight,A._GetAutoObject(A.Device.Device).MassUnit);this.
Abf.Set(AzN,this.Abf.Get(AzN)+1);if(A._GetAutoObject(A.Device.Helper).W.AnimalType===
1){this.Adz++;this.Ap_=A._GetAutoObject(A.Device.Helper).W.VisualId;}}C.FE.AiV.call(
this,G);},AaQ:function(G){if(this.Adz>1)A._GetAutoObject(A.Device.Device).AV(56,
true,this.Adz.toFixed(),0,null);if(this.Adz===1)A._GetAutoObject(A.Device.Device
).AV(53,true,this.Ap_.toFixed(),0,null);if(this.AiH.A0>0)this.U8.T(((((((A._GetAutoObject(
A.Device.Converter).AyF(this.AiH.Aka()|0,1)+Ay9)+A._GetAutoObject(A.Device.Converter
).AyF(this.AiH.ArC()|0,1))+CK)+A._GetAutoObject(A.acj.DV).Agr())+Ay_)+this.AiH.A0.
toFixed())+Ps);else this.U8.T(A.aaR(A.acf.Unknown));var R5=this.Abf.Anq();var O;
for(O=0;O<this.Abf.M0;O++){var Be=this.BBk(O);if(!!Be){var CC=this.Abf.Get(O);Be.
Bnr(CC);if(!R5)Be.A$x(0);else Be.A$x(Math.round((CC*100)/R5)|0);Be.Bo8(this.BBj(
O,A._GetAutoObject(A.Device.Device).MassUnit));}}var AdE=false;if(this.AiH.A0>0)
AdE=true;this.Je.Y(!AdE);C.FE.AaQ.call(this,G);},AdL:function(G){this.AiH.YD();this.
Abf.E9();this.Adz=0;this.Ap_=0;C.FE.AdL.call(this,G);},BBk:function(aIndex){var Be=
null;switch(aIndex){case 0:Be=this.PJ;break;case 1:Be=this.AjN;break;case 2:Be=this.
AgY;break;case 3:Be=this.AjO;break;case 4:Be=this.AgZ;break;default:throw new Error(
Ay$+aIndex.toFixed());}return Be;},BBj:function(aIndex,Apm){var B;var TP=A.jV;switch(
Apm){case 0:{switch(aIndex){case 0:TP=BtJ;break;case 1:TP=BtK;break;case 2:TP=BtL;
break;case 3:TP=BtM;break;case 4:TP=BtN;break;default:throw new Error(Ay$+aIndex.
toFixed());}TP=TP+(CK+A.aaR(A.acf.AAG));}break;case 1:{switch(aIndex){case 0:TP=
BtO;break;case 1:TP=BtP;break;case 2:TP=BtQ;break;case 3:TP=BtR;break;case 4:TP=
BtS;break;default:throw new Error(Ay$+aIndex.toFixed());}TP=TP+(CK+A.aaR(A.acf.A8D
));}break;default:A.ab5("%s%e",BbE,Apm);}return TP;},BAX:function(AJI,Apm){var Adw=
0;switch(Apm){case 0:switch(AJI){case 0:Adw=35000;break;case 1:Adw=40000;break;case
2:Adw=45000;break;case 3:Adw=50000;break;case 4:Adw=2147483647;break;default:throw new
Error(Ay$+AJI.toFixed());}break;case 1:switch(AJI){case 0:Adw=36287;break;case 1:
Adw=40823;break;case 2:Adw=45359;break;case 3:Adw=49895;break;case 4:Adw=2147483647;
break;default:throw new Error(Ay$+AJI.toFixed());}break;default:A.ab5("%s%e",BbE
,Apm);}return Adw;},BAW:function(A8,Apm){var AzN=0;var O;for(O=0;O<this.Abf.M0;O++
)if(A8<this.BAX(O,Apm)){AzN=O;break;}return AzN;},Fo:function(G){var B;this.Ay.MR((
B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[
1]);},_Init:function(aArg){C.FE._Init.call(this,aArg);C.AgW._Init.call(this.AbY={
I:this},0);C.IQ._Init.call(this.U8={I:this},0);C.Abo._Init.call(this.Abo={I:this
},0);C.PJ._Init.call(this.PJ={I:this},0);C.PJ._Init.call(this.AjN={I:this},0);C.
PJ._Init.call(this.AgY={I:this},0);C.PJ._Init.call(this.AjO={I:this},0);C.PJ._Init.
call(this.AgZ={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);A.Device.Int32ArrayWrapper.
_Init.call(this.Abf={I:this},0);this.__proto__=C.AOU;this.Du(C.Av8);this.AkX(A.aaR(
A.acf.A7u));this.Aft(A.aaR(A.acf.A8$));this.AbY.H(Ao$);this.AbY.Af(true);this.AbY.
T(A.aaR(A.acf.A6r));this.AbY.Bh(false);this.AbY.KG(5);this.U8.H(A05);this.U8.Af(
true);this.U8.T(A.jV);this.U8.Bh(true);this.U8.KG(5);this.Abo.H(AtO);this.Abo.Af(
true);this.PJ.H(AtP);this.PJ.Af(true);this.PJ.Bh(true);this.AjN.H(AtQ);this.AjN.
Af(true);this.AgY.H(Ay2);this.AgY.Af(true);this.AgY.Bh(true);this.AjO.H(A06);this.
AjO.Af(true);this.AgZ.H(Ao_);this.AgZ.Af(true);this.AgZ.Bh(true);this.Ay.H(ID);this.
Abf.ZT(5);this.J(this.AbY,-1);this.J(this.U8,-1);this.J(this.Abo,-1);this.J(this.
PJ,-1);this.J(this.AjN,-1);this.J(this.AgY,-1);this.J(this.AjO,-1);this.J(this.AgZ
,-1);this.J(this.Ay,-1);this.Z.Eq=[this,this.Fo];this.AiH=A._NewObject(C.Awp,0);
this.U8.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.FE;this.AbY._Done(
);this.U8._Done();this.Abo._Done();this.PJ._Done();this.AjN._Done();this.AgY._Done(
);this.AjO._Done();this.AgZ._Done();this.Ay._Done();this.Abf._Done();C.FE._Done.
call(this);},_ReInit:function(){C.FE._ReInit.call(this);this.AbY._ReInit();this.
U8._ReInit();this.Abo._ReInit();this.PJ._ReInit();this.AjN._ReInit();this.AgY._ReInit(
);this.AjO._ReInit();this.AgZ._ReInit();this.Ay._ReInit();this.Abf._ReInit();this.
AkX(A.aaR(A.acf.A7u));this.Aft(A.aaR(A.acf.A8$));this.AbY.T(A.aaR(A.acf.A6r));this.
U8.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FE._Mark.call(this,D);if((B=this.
AiH)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AbY)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.U8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abo)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.PJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AjN)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.AgY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AjO
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AgZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Ay)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Abf)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::EvaluationBirthWeightsScreen"};C.Abo={Ih:null,Gx:null
,Bl:function(aSize){C.IQ.Bl.call(this,aSize);this.Ih.H([((aSize[0]*57)/100)|0,0,((
aSize[0]*80)/100)|0,aSize[1]]);this.Gx.H([this.Ih.M[2],0,aSize[0],aSize[1]]);},Aj:
function(Ae){C.IQ.Aj.call(this,Ae);this.Ih.L(this.V.AR);this.Gx.L(this.V.AR);},_Init:
function(aArg){C.IQ._Init.call(this,aArg);A.acg.Text._Init.call(this.Ih={I:this}
,0);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.Abo;this.T(A.aaR(
A.acf.AHO));this.Ih.H(BtT);this.Ih.LC(true);this.Ih.R(A.aaR(A.acf.Arf));this.Ih.
L(A.jb.Text);this.Gx.H(BbF);this.Gx.R(Af6);this.Gx.L(A.jb.Text);this.J(this.Ih,0
);this.J(this.Gx,0);this.V.S(A.aaL(A.fl.HO));this.Ih.S(A.aaL(A.fl.HO));this.Gx.S(
A.aaL(A.fl.Ky));},_Done:function(){this.__proto__=C.IQ;this.Ih._Done();this.Gx._Done(
);C.IQ._Done.call(this);},_ReInit:function(){C.IQ._ReInit.call(this);this.Ih._ReInit(
);this.Gx._ReInit();this.T(A.aaR(A.acf.AHO));this.Ih.R(A.aaR(A.acf.Arf));this.V.
S(A.aaL(A.fl.HO));this.Ih.S(A.aaL(A.fl.HO));this.Gx.S(A.aaL(A.fl.Ky));},_Mark:function(
D){var B;C.IQ._Mark.call(this,D);if((B=this.Ih)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Gx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoItemWeightClassHeading"
};C.PJ={AP:null,A$:null,Ql:null,Ih:null,Gx:null,Bbf:A.jV,Arf:0,A$5:0,Bl:function(
aSize){C.IQ.Bl.call(this,aSize);this.Ql.H([0,0,((aSize[0]*57)/100)|0,aSize[1]]);
this.AP.H([this.Ql.M[2]-1,0,this.Ql.M[2]+1,aSize[1]]);this.Ih.H([this.Ql.M[2],0,((
aSize[0]*75)/100)|0,aSize[1]]);this.A$.H([this.Ih.M[2]-1,0,this.Ih.M[2]+1,aSize[
1]]);this.Gx.H([this.Ih.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.IQ.Aj.call(
this,Ae);this.Ql.L(this.V.AR);this.Ih.L(this.V.AR);this.Gx.L(this.V.AR);},Bo8:function(
E){if(this.Bbf===E)return;this.Bbf=E;this.Ql.R(E);},Bnr:function(E){if(this.Arf===
E)return;this.Arf=E;this.Ih.R(E.toFixed());},A$x:function(E){if(this.A$5===E)return;
this.A$5=E;this.Gx.R(E.toFixed()+Aih);},_Init:function(aArg){C.IQ._Init.call(this
,aArg);A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this
},0);A.acg.Text._Init.call(this.Ql={I:this},0);A.acg.Text._Init.call(this.Ih={I:
this},0);A.acg.Text._Init.call(this.Gx={I:this},0);this.__proto__=C.PJ;this.AP.L(
A.jb.Bd);this.A$.L(A.jb.Bd);this.Ql.H(BtU);this.Ql.R(A.aaR(A.acf.AHO));this.Ql.L(
A.jb.Text);this.Ih.R(Vk);this.Ih.L(A.jb.Text);this.Gx.R(BtV);this.Gx.L(A.jb.Text
);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ql,0);this.J(this.Ih,0);this.J(
this.Gx,0);this.Ql.S(A.aaL(A.fl.Ag));this.Ih.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.
fl.Ag));},_Done:function(){this.__proto__=C.IQ;this.AP._Done();this.A$._Done();this.
Ql._Done();this.Ih._Done();this.Gx._Done();C.IQ._Done.call(this);},_ReInit:function(
){C.IQ._ReInit.call(this);this.AP._ReInit();this.A$._ReInit();this.Ql._ReInit();
this.Ih._ReInit();this.Gx._ReInit();this.Ql.R(A.aaR(A.acf.AHO));this.Ql.S(A.aaL(
A.fl.Ag));this.Ih.S(A.aaL(A.fl.Ag));this.Gx.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.IQ._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ql)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ih)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gx)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalInfoItemWeightClassRow"};C.ANf={ALx:
function(){var Bc=A._GetAutoObject(A.Device.Helper).L_();A._GetAutoObject(A.Device.
Device).Am.Bk(Bc);},_Init:function(aArg){C.Am0._Init.call(this,aArg);this.__proto__=
C.ANf;},_className:"Application::AnimalSearchUnfilteredOverlay"};C.ASp={Sj:null,
Sp:null,Si:null,Sm:null,PM:null,Sl:null,AL3:function(G){A.pe([this,this.BEc],this
);A.pe([this,this.BD2],this);A.pe([this,this.BDY],this);A.pe([this,this.A5F],this
);A.pe([this,this.BD5],this);A.pe([this,this.BD3],this);},Ip:function(G){var CA=(
C.Rc.isPrototypeOf(G)?G:null);if(!CA)return;if(CA===this.Sp)A._GetAutoObject(C.A7
).Cc(20);else if(CA===this.PM)A._GetAutoObject(C.A7).Cc(14);else if(CA===this.Sj
)A._GetAutoObject(C.A7).Cc(12);else if(CA===this.Sm)A._GetAutoObject(C.A7).Cc(43
);else if(CA===this.Si)A._GetAutoObject(C.A7).Cc(51);else if(CA===this.Sl)A._GetAutoObject(
C.A7).Cc(61);},BD2:function(G){var Bc=A._GetAutoObject(A.Device.Helper).L_();var
AzU=A._NewObject(A.Device.BoolFilterCriterion,0);AzU.Initialize(9,0,true,true);Bc.
CR(AzU);A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.PM.ZR(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},BEc:function(G){var Bc=A._GetAutoObject(A.
Device.Helper).L_();var AB8=A._NewObject(A.Device.BoolFilterCriterion,0);AB8.Initialize(
12,0,true,true);Bc.CR(AB8);A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.Sp.ZR(
A._GetAutoObject(A.Device.Device).Am.B8().toFixed());},BDY:function(G){var Bc=A.
_GetAutoObject(A.Device.Helper).L_();var AzA=A._NewObject(A.Device.BoolFilterCriterion
,0);AzA.Initialize(8,0,true,true);Bc.CR(AzA);A._GetAutoObject(A.Device.Device).Am.
Bk(Bc);this.Sj.ZR(A._GetAutoObject(A.Device.Device).Am.B8().toFixed());},A5F:function(
G){var Bc=A._GetAutoObject(A.Device.Helper).A7N(A._GetAutoObject(A.Device.Device
).ACc);A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.Si.ZR(A._GetAutoObject(A.
Device.Device).Am.B8().toFixed());},BD5:function(G){var Bc=A._GetAutoObject(A.Device.
Helper).A7V();A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.Sm.ZR(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},BD3:function(G){var Bc=A._GetAutoObject(A.
Device.Helper).ADz();A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.Sl.ZR(A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());},_Init:function(aArg){C.Uu._Init.call(this,
aArg);C.Rc._Init.call(this.Sj={I:this},0);C.Rc._Init.call(this.Sp={I:this},0);C.
Rc._Init.call(this.Si={I:this},0);C.Rc._Init.call(this.Sm={I:this},0);C.Rc._Init.
call(this.PM={I:this},0);C.Rc._Init.call(this.Sl={I:this},0);this.__proto__=C.ASp;
this.Sj.H(Qt);this.Sj.Af(true);this.Sj.T(A.aaR(A.acf.Alarm));this.Sj.Acq(true);this.
Sp.H(A09);this.Sp.Af(true);this.Sp.T(A.aaR(A.acf.AsU));this.Sp.Acq(true);this.Si.
H(Ou);this.Si.Af(true);this.Si.T(A.aaR(A.acf.ActionList));this.Si.Acq(true);this.
Sm.H(Qu);this.Sm.Af(true);this.Sm.T(A.aaR(A.acf.APm));this.Sm.Acq(true);this.PM.
H(RD);this.PM.Aq(false);this.PM.Af(false);this.PM.Y(false);this.PM.T(A.aaR(A.acf.
ACT));this.PM.Acq(true);this.Sl.H(Vc);this.Sl.Af(true);this.Sl.T(A.aaR(A.acf.A7q
));this.Sl.Acq(true);this.J(this.Sj,-1);this.J(this.Sp,-1);this.J(this.Si,-1);this.
J(this.Sm,-1);this.J(this.PM,-1);this.J(this.Sl,-1);this.Sj.AQ=[this,this.Adg];this.
Sj.DD(A.aaL(A.ach.AD9));this.Sj.Act(A.aaL(A.ach.Oc));this.Sp.AQ=[this,this.Adg];
this.Sp.DD(A.aaL(A.ach.ARI));this.Sp.Act(A.aaL(A.ach.Oc));this.Si.AQ=[this,this.
Adg];this.Si.DD(A.aaL(A.ach.AQu));this.Si.Act(A.aaL(A.ach.Oc));this.Sm.AQ=[this,
this.Adg];this.Sm.DD(A.aaL(A.ach.AQ4));this.Sm.Act(A.aaL(A.ach.Oc));this.PM.AQ=[
this,this.Adg];this.PM.DD(A.aaL(A.ach.AD9));this.PM.Act(A.aaL(A.ach.Oc));this.Sl.
AQ=[this,this.Adg];this.Sl.DD(A.aaL(A.ach.AQU));this.Sl.Act(A.aaL(A.ach.Oc));},_Done:
function(){this.__proto__=C.Uu;this.Sj._Done();this.Sp._Done();this.Si._Done();this.
Sm._Done();this.PM._Done();this.Sl._Done();C.Uu._Done.call(this);},_ReInit:function(
){C.Uu._ReInit.call(this);this.Sj._ReInit();this.Sp._ReInit();this.Si._ReInit();
this.Sm._ReInit();this.PM._ReInit();this.Sl._ReInit();this.Sj.T(A.aaR(A.acf.Alarm
));this.Sp.T(A.aaR(A.acf.AsU));this.Si.T(A.aaR(A.acf.ActionList));this.Sm.T(A.aaR(
A.acf.APm));this.PM.T(A.aaR(A.acf.ACT));this.Sl.T(A.aaR(A.acf.A7q));},_Mark:function(
D){var B;C.Uu._Mark.call(this,D);if((B=this.Sj)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Sp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Si)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Sm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.PM)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Sl)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ListsMainScreen"
};C.ASo={Sq:null,V7:null,Sn:null,Sk:null,So:null,AL3:function(G){A.pe([this,this.
BDZ],this);A.pe([this,this.BD9],this);A.pe([this,this.BD_],this);A.pe([this,this.
BEd],this);A.pe([this,this.BD$],this);},Ip:function(G){var CA=(C.Rc.isPrototypeOf(
G)?G:null);if(!CA)return;if(CA===this.V7)A._GetAutoObject(C.A7).Cc(90);if(CA===this.
Sk)A._GetAutoObject(C.A7).Cc(74);if(CA===this.Sn)A._GetAutoObject(C.A7).Cc(71);if(
CA===this.So)A._GetAutoObject(C.A7).Cc(46);if(CA===this.Sq)A._GetAutoObject(C.A7
).Cc(85);},BD_:function(G){var Bc=A._GetAutoObject(A.Device.Helper).ADC();A._GetAutoObject(
A.Device.Device).Am.Bk(Bc);this.So.ZR(A._GetAutoObject(A.Device.Device).Am.B8().
toFixed());},BEd:function(G){var Bc=A._GetAutoObject(A.Device.Helper).A75(Math.max(
A._GetAutoObject(A.Device.Device).Awx,A._GetAutoObject(A.Device.Helper).A7Y(A._GetAutoObject(
A.Device.Device).Am)));A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.Sq.ZR(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BD9:function(G){var Bc=A._GetAutoObject(
A.Device.Helper).A71();A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.Sn.ZR(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BDZ:function(G){var Bc=A._GetAutoObject(
A.Device.Helper).APo();A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.Sk.ZR(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},BD$:function(G){var Bc=A._GetAutoObject(
A.Device.Helper).Av4();A._GetAutoObject(A.Device.Device).Am.Bk(Bc);this.V7.ZR(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},_Init:function(aArg){C.Uu._Init.
call(this,aArg);C.Rc._Init.call(this.Sq={I:this},0);C.Rc._Init.call(this.V7={I:this
},0);C.Rc._Init.call(this.Sn={I:this},0);C.Rc._Init.call(this.Sk={I:this},0);C.Rc.
_Init.call(this.So={I:this},0);this.__proto__=C.ASo;this.Sq.H(BtW);this.Sq.Af(true
);this.Sq.T(A.aaR(A.acf.A83));this.Sq.Acq(true);this.V7.H(BtX);this.V7.Af(true);
this.V7.T(A.aaR(A.acf.AGR));this.Sn.H(BtY);this.Sn.Af(true);this.Sn.T(A.aaR(A.acf.
A85));this.Sn.Acq(true);this.Sk.H(BtZ);this.Sk.Af(true);this.Sk.T(A.aaR(A.acf.ACy
));this.Sk.Acq(true);this.So.H(Bt0);this.So.Af(true);this.So.T(A.aaR(A.acf.AS2));
this.So.Acq(true);this.J(this.Sq,-1);this.J(this.V7,-1);this.J(this.Sn,-1);this.
J(this.Sk,-1);this.J(this.So,-1);this.Sq.AQ=[this,this.Adg];this.Sq.DD(A.aaL(A.ach.
ARk));this.Sq.Act(A.aaL(A.ach.Oc));this.V7.AQ=[this,this.Adg];this.V7.DD(A.aaL(A.
ach.AEn));this.Sn.AQ=[this,this.Adg];this.Sn.DD(A.aaL(A.ach.ARm));this.Sn.Act(A.
aaL(A.ach.Oc));this.Sk.AQ=[this,this.Adg];this.Sk.DD(A.aaL(A.ach.AQP));this.Sk.Act(
A.aaL(A.ach.Oc));this.So.AQ=[this,this.Adg];this.So.DD(A.aaL(A.ach.ARo));this.So.
Act(A.aaL(A.ach.Oc));},_Done:function(){this.__proto__=C.Uu;this.Sq._Done();this.
V7._Done();this.Sn._Done();this.Sk._Done();this.So._Done();C.Uu._Done.call(this);
},_ReInit:function(){C.Uu._ReInit.call(this);this.Sq._ReInit();this.V7._ReInit();
this.Sn._ReInit();this.Sk._ReInit();this.So._ReInit();this.Sq.T(A.aaR(A.acf.A83)
);this.V7.T(A.aaR(A.acf.AGR));this.Sn.T(A.aaR(A.acf.A85));this.Sk.T(A.aaR(A.acf.
ACy));this.So.T(A.aaR(A.acf.AS2));},_Mark:function(D){var B;C.Uu._Mark.call(this
,D);if((B=this.Sq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V7)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Sn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sk)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.So)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::ListsIdManagementScreen"};C.AS0={W0:function(G){this.AgU();this.AMP(
);this.A55(A.aaR(A.acf.A8G),[this,this.BoN],131072);this.A55(A.aaR(A.acf.A8F),[this
,this.BoM],16384);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).N0(A.aaR(A.
acf.ASi)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).Dr(6);},DG:function(
G){},AbT:function(){return C.Ara;},AbU:function(){return C.ArH;},Rp:function(G){
A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).A71());
},HV:function(G){C.MB.HV.call(this,G);if(this.AkF()===false){this.N.Cu(A._GetAutoObject(
A.Device.Converter).AjP(A._GetAutoObject(A.Device.Converter).AMK(this.Mc.ADE()))
);this.N.Cf=[this,this.AaH];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false);}
,AgG:function(){A._GetAutoObject(C.A7).Cc(72);},BoM:function(G){this.AHb(16384);
},BoN:function(G){this.AHb(131072);},_Init:function(aArg){C.MB._Init.call(this,aArg
);this.__proto__=C.AS0;this.Du(C.AP9);this.Dm(A.aaR(A.acf.A89));this.AT$(A._GetAutoObject(
C.AwD));},_ReInit:function(){C.MB._ReInit.call(this);this.Dm(A.aaR(A.acf.A89));}
,_className:"Application::NoNaisIdListScreen"};C.ASZ={_Init:function(aArg){C.Jd.
_Init.call(this,aArg);this.__proto__=C.ASZ;this.KE.Aq(false);this.KE.Af(false);this.
KE.Y(false);},_className:"Application::NoNaisIdListFilterScreen"};C.AP9={DY:function(
G){C.KA.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aej(10));
},_Init:function(aArg){C.KA._Init.call(this,aArg);this.__proto__=C.AP9;},_className:
"Application::HeaderNoNaisIdListFilter"};C.Alb={MK:null,Bg3:false,CT:function(){
A.pe([this,this.Apd],this);},DG:function(G){},CD:function(G){C.GM.CD.call(this,G
);if(this.Bg3){A._GetAutoObject(A.Device.Device).Es.BH=A._GetAutoObject(A.Device.
Device).BH;A.pe([this,this.AJq],this);}},AgD:function(G){this.A7n(this);},AgG:function(
){A._GetAutoObject(C.A7).Cc(73);},AS8:function(G){throw new Error(Apa);},BbZ:function(
s){this.AS8(s);},AS9:function(G){throw new Error(Apa);},Bb0:function(s){this.AS9(
s);},ATb:function(G){throw new Error(Apa);},AJq:function(s){this.ATb(s);},A4w:function(
G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===
7)){this.Bg3=true;A._GetAutoObject(C.A7).Cc(76);}},AgF:function(G){var B;var At=(
A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===5))A.z$([
this,this.X0],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vp],0);},X0:function(G
){var B;if(A._GetAutoObject(A.Device.Device).Qm.Aak===3){A._GetAutoObject(A.Device.
Device).AV(74,false,A.jV,0,[this,this.AgF]);A.z$([this,this.X0],[B=A._GetAutoObject(
A.Device.Device),B.UI,B.Vp],0);A.pe([this,this.AJq],this);}},AKm:function(){throw new
Error(Apa);},A9n:function(G){A._GetAutoObject(A.Device.Device).Dr(0);this.A7m(this
);},Bpl:function(G){A._GetAutoObject(A.Device.Device).Dr(0);this.BjA(this);},Hi:
function(G){},A_6:function(E){if(A.aaZ(this.MK,E))return;if(!!this.MK)A.z$([this
,this.Hi],this.MK,0);this.MK=E;if(!!E)A.zX([this,this.Hi],E,0);if(!!E)A.pe([this
,this.Hi],this);},BhQ:function(G){var F,Cv;if(!this.MK)return;(Cv=this.MK,Cv[2].
call(Cv[0],!(F=this.MK,F[1].call(F[0]))));},_Init:function(aArg){C.GM._Init.call(
this,aArg);this.__proto__=C.Alb;this.Dm(A.aaR(A.acf.A9e));},_ReInit:function(){C.
GM._ReInit.call(this);this.Dm(A.aaR(A.acf.A9e));this.CT();},_Mark:function(D){var
B;C.GM._Mark.call(this,D);if((B=this.MK)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Application::RegistrationsListScreen"};C.AVk={_Init:function(aArg
){C.Jd._Init.call(this,aArg);this.__proto__=C.AVk;this.NI.Aq(false);this.NI.Af(false
);this.NI.Y(false);this.Pj.Aq(false);this.Pj.Af(false);this.Pj.Y(false);this.Mg.
Aq(false);this.Mg.Af(false);this.Mg.Y(false);this.Pk.Aq(false);this.Pk.Af(false);
this.Pk.Y(false);this.LK.Aq(false);this.LK.Af(false);this.LK.Y(false);this.JZ.Aq(
false);this.JZ.Af(false);this.JZ.Y(false);this.It.Aq(false);this.It.Af(false);this.
It.Y(false);this.JK.Aq(false);this.JK.Af(false);this.JK.Y(false);this.KE.H(Ao2);
this.KE.Aq(true);this.KE.Af(true);this.KE.Y(true);this.SC.Aq(false);this.SC.Af(false
);this.SC.Y(false);this.Pl.Aq(true);this.Pl.Af(true);this.Pl.Y(true);this.OP.Aq(
false);this.OP.Af(false);this.OP.Y(false);this.Qg.Aq(true);this.Qg.Af(true);this.
Qg.Y(true);},_className:"Application::RegistrationsListFilterScreen"};C.AeR={_Init:
function(aArg){C.YO._Init.call(this,aArg);this.__proto__=C.AeR;this.Text.H(Bt1);
this.Text.R(A.jV);this.Text.A6(0x12);},_className:"Application::HeaderRegistrationsList"
};C.ACF={Kn:0,AP:null,A$:null,Ec:null,IW:null,Ti:null,GC:null,Mz:0,Lj:0,Init:function(
aArg){},Bl:function(aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.
Background.M,aSize));this.V.H(A.abN(this.V.M,((aSize[0]*30)/100)|0));this.AP.H([
this.V.M[2]-1,0,this.V.M[2]+1,aSize[1]]);this.IW.H([this.V.M[2],0,this.V.M[2]+(((
aSize[0]*15)/100)|0),aSize[1]]);this.A$.H([this.IW.M[2]-1,0,this.IW.M[2]+1,aSize[
1]]);this.Ti.H([this.IW.M[2],0,this.IW.M[2]+(((aSize[0]*30)/100)|0),aSize[1]]);this.
Ec.H([this.Ti.M[2]-1,0,this.Ti.M[2]+1,aSize[1]]);this.GC.H([this.Ti.M[2],0,aSize[
0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);this.IW.L(this.V.AR);this.
GC.L(this.V.AR);this.Ti.L(this.V.AR);if(A._GetAutoObject(A.Device.Helper).Aks(this.
Lj)){this.V.S(A.aaL(A.fl.H9));this.T(BbG);this.Ti.R(RH);}else{this.V.S(A.aaL(A.fl.
Ag));this.T(this.Mz.toFixed());this.Ti.R(A._GetAutoObject(A.Device.Helper).QZ(this.
Kn,0,5).toFixed());}},Ci:function(Ad){if(!this.AY)return;this.Hv=Ad;if(!!this.AY
){this.Mz=this.AY.CH(Ad,1);this.Lj=this.AY.APC(Ad,34);var Auu=this.AY.APu(Ad,7);
this.Kn=this.AY.K2(Ad,26);var AzH=this.AY.Hy(Ad,4);var Agf=A._GetAutoObject(A.Device.
Helper).Mr(AzH,A._GetAutoObject(A.Device.Helper).Dq());this.IW.Ax(A._GetAutoObject(
A.Device.Converter).Ann(Auu));if(Agf<100)this.GC.R((Agf.toFixed()+CK)+A.aaR(A.acf.
AMD));else this.GC.R(A._GetAutoObject(A.acj.K0).ADv(AzH,A._GetAutoObject(A.Device.
Helper).Dq(),AI1));this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);
A.acg.AL._Init.call(this.AP={I:this},0);A.acg.AL._Init.call(this.A$={I:this},0);
A.acg.AL._Init.call(this.Ec={I:this},0);A.acg.Ap._Init.call(this.IW={I:this},0);
A.acg.Text._Init.call(this.Ti={I:this},0);C.CG._Init.call(this.GC={I:this},0);this.
__proto__=C.ACF;this.AP.H(Ao5);this.AP.L(A.jb.Bd);this.A$.H(Ao6);this.A$.L(A.jb.
Bd);this.Ec.H(A0_);this.Ec.L(A.jb.Bd);this.IW.H(BbH);this.IW.L(A.jb.Text);this.Ti.
H(AyZ);this.GC.H(A0$);this.J(this.AP,0);this.J(this.A$,0);this.J(this.Ec,0);this.
J(this.IW,0);this.J(this.Ti,0);this.J(this.GC,0);this.Ti.S(A.aaL(A.fl.Ag));this.
GC.S(A.aaL(A.fl.Ag));this.GC.AZ(A.aaL(A.fl.Ak));this.GC.Co(A.aaL(A.fl.Bi));this.
Init(aArg);},_Done:function(){this.__proto__=C.Ba;this.AP._Done();this.A$._Done(
);this.Ec._Done();this.IW._Done();this.Ti._Done();this.GC._Done();C.Ba._Done.call(
this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.A$._ReInit(
);this.Ec._ReInit();this.IW._ReInit();this.Ti._ReInit();this.GC._ReInit();this.Ti.
S(A.aaL(A.fl.Ag));this.GC.S(A.aaL(A.fl.Ag));this.GC.AZ(A.aaL(A.fl.Ak));this.GC.Co(
A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AP).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Ec)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IW)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ti)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GC)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListBirthRegistrationItem"};C.ADZ={Akp:
null,PZ:null,Jg:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Akp={I:this},0);A.acg.Ap._Init.call(this.PZ={I:this},0);A.acg.Ap._Init.
call(this.Jg={I:this},0);this.__proto__=C.ADZ;this.Akp.H(Bt2);this.Akp.L(A.jb.Text
);this.PZ.H(Bt3);this.PZ.L(A.jb.Text);this.Jg.H(Bby);this.Jg.L(A.jb.Text);this.J(
this.Akp,0);this.J(this.PZ,0);this.J(this.Jg,0);this.Akp.Ax(A.aaL(A.ach.AEj));this.
PZ.Ax(A.aaL(A.ach.Awf));this.Jg.Ax(A.aaL(A.ach.Awa));},_Done:function(){this.__proto__=
C.Df;this.Akp._Done();this.PZ._Done();this.Jg._Done();C.Df._Done.call(this);},_ReInit:
function(){C.Df._ReInit.call(this);this.Akp._ReInit();this.PZ._ReInit();this.Jg.
_ReInit();},_Mark:function(D){var B;C.Df._Mark.call(this,D);if((B=this.Akp)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.PZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdBirth"};C.
AP$={I4:null,Ahm:null,HW:null,Bd:null,MX:A.jV,AnimalId:-1,WhereAbouts:0,Gender:2
,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper
).W,B.A_b,B.A$B],0);A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,B.
WZ,B.J7],0);A.zX([this,this.DY],[B=A._GetAutoObject(A.Device.Helper).W,B.Asj,B.S5
],0);A.zV([this,this.DY],A._GetAutoObject(A.Device.Helper).W,0);A.pe([this,this.
DY],this);},Dh:function(E){C.BT.Dh.call(this,E);this.I4.L(E);this.Ahm.L(E);this.
HW.L(E);},OnSetAnimalId:function(E){if(this.AnimalId===E)return;this.AnimalId=E;
if(E<0)this.HW.R(A.aaR(A.acf.AfA));else this.HW.R(((A.aaR(A.acf.GS)+A.aaR(A.acf.
Colon))+CK)+E.toFixed());},DY:function(G){if(A._GetAutoObject(A.Device.Helper).W.
ArE()){this.AxD(((A._GetAutoObject(A.Device.Helper).W.CN+1).toFixed()+AJi)+A._GetAutoObject(
A.Device.Device).Am.B8().toFixed());this.J7(A._GetAutoObject(A.Device.Helper).W.
Gender);this.OnSetAnimalId(A._GetAutoObject(A.Device.Helper).W.VisualId);this.NE(
A._GetAutoObject(A.Device.Helper).W.WhereAbouts);}else{this.AxD(AJj);this.J7(2);
this.OnSetAnimalId(-1);this.NE(0);}},J7:function(E){if(this.Gender===E)return;this.
Gender=E;this.Ahm.Ax(A._GetAutoObject(A.Device.Converter).Ann(E));},AxD:function(
E){if(this.MX===E)return;this.MX=E;this.I4.R(E);},NE:function(E){if(this.WhereAbouts===
E)return;this.WhereAbouts=E;if(A._GetAutoObject(A.Device.Helper).Aks(E))this.HW.
Y(false);else this.HW.Y(true);},_Init:function(aArg){C.BT._Init.call(this,aArg);
A.acg.Text._Init.call(this.I4={I:this},0);A.acg.Ap._Init.call(this.Ahm={I:this},
0);A.acg.Text._Init.call(this.HW={I:this},0);A.acg.C_._Init.call(this.Bd={I:this
},0);this.__proto__=C.AP$;this.I4.H(AJk);this.I4.Hq(2);this.I4.LC(true);this.I4.
A6(0x12);this.I4.R(AJl);this.Ahm.H(Bt4);this.HW.H(Bt5);this.HW.A6(0x11);this.HW.
R(A.aaR(A.acf.AfA));this.Bd.DE(Ay4);this.Bd.DO(Ay5);this.Bd.L(A.jb.Bd);this.J(this.
I4,0);this.J(this.Ahm,0);this.J(this.HW,0);this.J(this.Bd,0);this.I4.S(A.aaL(A.fl.
Ak));this.Ahm.Ax(A._GetAutoObject(A.Device.Converter).Ann(2));this.HW.S(A.aaL(A.
fl.Ag));this.Init(aArg);},_Done:function(){this.__proto__=C.BT;this.I4._Done();this.
Ahm._Done();this.HW._Done();this.Bd._Done();C.BT._Done.call(this);},_ReInit:function(
){C.BT._ReInit.call(this);this.I4._ReInit();this.Ahm._ReInit();this.HW._ReInit();
this.Bd._ReInit();this.HW.R(A.aaR(A.acf.AfA));this.I4.S(A.aaL(A.fl.Ak));this.HW.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.I4
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ahm)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bd)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::HeaderRegistrationInfo"};C.Abr={EaseOfDeliveryToString:
null,Ahe:null,Ci:function(G){C.N2.Ci.call(this,G);var AKG=A._GetAutoObject(A.Device.
Helper).W.EaseOfDelivery;this.KI(this.EaseOfDeliveryToString.LJ(AKG));this.G6.R(
this.Ahe.AeG(AKG).toFixed());},Dh:function(E){C.N2.Dh.call(this,E);this.G6.L(E);
},_Init:function(aArg){C.N2._Init.call(this,aArg);A.Device.EaseOfDeliveryToString.
_Init.call(this.EaseOfDeliveryToString={I:this},0);A.Device.Ahe._Init.call(this.
Ahe={I:this},0);this.__proto__=C.Abr;this.T(A.aaR(A.acf.Ag7));},_Done:function(){
this.__proto__=C.N2;this.EaseOfDeliveryToString._Done();this.Ahe._Done();C.N2._Done.
call(this);},_ReInit:function(){C.N2._ReInit.call(this);this.EaseOfDeliveryToString.
_ReInit();this.Ahe._ReInit();this.T(A.aaR(A.acf.Ag7));},_Mark:function(D){var B;
C.N2._Mark.call(this,D);if((B=this.EaseOfDeliveryToString)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ahe)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfoItemCalvingEase"
};C.Yd={WhereAboutsToString:null,K_:null,Ci:function(G){C.N2.Ci.call(this,G);var
Lj=A._GetAutoObject(A.Device.Helper).W.WhereAbouts;this.KI(this.WhereAboutsToString.
LJ(Lj));this.G6.R(this.K_.AeG(Lj).toFixed());},Dh:function(E){C.N2.Dh.call(this,
E);this.G6.L(E);},_Init:function(aArg){C.N2._Init.call(this,aArg);A.Device.WhereAboutsToString.
_Init.call(this.WhereAboutsToString={I:this},0);A.Device.K_._Init.call(this.K_={
I:this},0);this.__proto__=C.Yd;this.T(A.aaR(A.acf.Js));},_Done:function(){this.__proto__=
C.N2;this.WhereAboutsToString._Done();this.K_._Done();C.N2._Done.call(this);},_ReInit:
function(){C.N2._ReInit.call(this);this.WhereAboutsToString._ReInit();this.K_._ReInit(
);this.T(A.aaR(A.acf.Js));},_Mark:function(D){var B;C.N2._Mark.call(this,D);if((
B=this.WhereAboutsToString)._cycle!=D)B._Mark(B._cycle=D);if((B=this.K_)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfoItemWhereAbouts"
};C.Sf={Cs:null,Z:null,Ay:null,Init:function(aArg){},CD:function(G){var B;C.Ea.CD.
call(this,G);A.zX([this,this.Af7],[B=A._GetAutoObject(A.Device.Helper).W,B.Rj,B.
OnSetId],0);A.zX([this,this.Af7],[B=A._GetAutoObject(A.Device.Helper),B.Vl,B.Vo]
,0);A.pe([this,this.Af7],this);},E7:function(G){var B;C.Ea.E7.call(this,G);A.z$([
this,this.Af7],[B=A._GetAutoObject(A.Device.Helper).W,B.Rj,B.OnSetId],0);A.z$([this
,this.Af7],[B=A._GetAutoObject(A.Device.Helper),B.Vl,B.Vo],0);},Fo:function(G){var
B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.
MT(-this.Z.Bs[1]);},DG:function(G){switch(this.Cs.CS){case 6:case 7:this.Cs.MJ=true;
break;case 4:this.Bhm(4);break;case 5:this.Bhm(5);break;default:;}},Bhm:function(
GD){var B;switch(GD){case 5:{var CE=this.Z.Bs[1]-40;if(CE<-(((B=this.Z.De(0x1))[
3]-B[1])-((B=this.Z.M)[3]-B[1])))CE=-(((B=this.Z.De(0x1))[3]-B[1])-((B=this.Z.M)[
3]-B[1]));if(CE>0)CE=0;this.Z.Gi([this.Z.Bs[0],CE]);}break;case 4:{var CE=this.Z.
Bs[1]+40;if(CE>0)CE=0;this.Z.Gi([this.Z.Bs[0],CE]);}break;default:throw new Error(
Bt6);}},GK:function(G){var B;var X=this.Z.Ai;var Aa;while(!!X&&!((X.U&0x200)===0x200
)){if(((X.U&0x400)===0x400)){Aa=(C.Jc.isPrototypeOf(X)?X:null);if(!!Aa)Aa.Ci(this
);}X=X.Ai;}},Af7:function(s){this.GK(s);},Na:function(G){var B;this.Z.VV(null,null
);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HN(this.AW,true,null,null);},
_Init:function(aArg){C.Ea._Init.call(this,aArg);A.Core.BI._Init.call(this.Cs={I:
this},0);A.Core.Z._Init.call(this.Z={I:this},0);C.Ay._Init.call(this.Ay={I:this}
,0);this.__proto__=C.Sf;this.Cs.Filter=147;this.Z.H(RG);this.Z.J6(1);this.Ay.H(AlB
);this.J(this.Z,0);this.J(this.Ay,0);this.Cs.BJ=[this,this.DG];this.Cs.D3=[this,
this.DG];this.Z.Eq=[this,this.Fo];this.Init(aArg);},_Done:function(){this.__proto__=
C.Ea;this.Cs._Done();this.Z._Done();this.Ay._Done();C.Ea._Done.call(this);},_ReInit:
function(){C.Ea._ReInit.call(this);this.Cs._ReInit();this.Z._ReInit();this.Ay._ReInit(
);},_Mark:function(D){var B;C.Ea._Mark.call(this,D);if((B=this.Cs)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalRowInfos"};C.Ye={Abl:null,
Ya:null,Abm:null,Yb:null,Abr:null,Yd:null,_Init:function(aArg){C.Sf._Init.call(this
,aArg);C.Abl._Init.call(this.Abl={I:this},0);C.Ya._Init.call(this.Ya={I:this},0);
C.Abm._Init.call(this.Abm={I:this},0);C.Yb._Init.call(this.Yb={I:this},0);C.Abr.
_Init.call(this.Abr={I:this},0);C.Yd._Init.call(this.Yd={I:this},0);this.__proto__=
C.Ye;this.Abl.H(BC);this.Abl.Af(true);this.Ya.H(HD);this.Ya.Af(true);this.Ya.Bh(
true);this.Abm.H(Pr);this.Abm.Af(true);this.Yb.H(AaE);this.Yb.Af(true);this.Yb.Bh(
true);this.Abr.H(AlI);this.Abr.Af(true);this.Yd.H(Ao1);this.Yd.Af(true);this.Yd.
Bh(true);this.J(this.Abl,0);this.J(this.Ya,0);this.J(this.Abm,0);this.J(this.Yb,
0);this.J(this.Abr,0);this.J(this.Yd,0);},_Done:function(){this.__proto__=C.Sf;this.
Abl._Done();this.Ya._Done();this.Abm._Done();this.Yb._Done();this.Abr._Done();this.
Yd._Done();C.Sf._Done.call(this);},_ReInit:function(){C.Sf._ReInit.call(this);this.
Abl._ReInit();this.Ya._ReInit();this.Abm._ReInit();this.Yb._ReInit();this.Abr._ReInit(
);this.Yd._ReInit();},_Mark:function(D){var B;C.Sf._Mark.call(this,D);if((B=this.
Abl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ya)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Abm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yb)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Abr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yd)._cycle!=D
)B._Mark(B._cycle=D);},_className:"Application::AnimalRegistrationInfos"};C.Yb={
BreedToString:null,G6:null,Nl:null,Ci:function(G){C.IP.Ci.call(this,G);var Bv=A.
_GetAutoObject(A.Device.Helper).W.Breed;this.T(this.BreedToString.BU(Bv));this.G6.
R(this.Nl.AeG(Bv).toFixed());},Dh:function(E){C.IP.Dh.call(this,E);this.G6.L(E);
},_Init:function(aArg){C.IP._Init.call(this,aArg);A.Device.BreedToString._Init.call(
this.BreedToString={I:this},0);A.acg.Text._Init.call(this.G6={I:this},0);A.Device.
Nl._Init.call(this.Nl={I:this},0);this.__proto__=C.Yb;this.BX.H(Bt7);this.G6.H(Bt8
);this.G6.Hq(5);this.G6.A6(0x14);this.G6.R(Bt9);this.G6.L(A.jb.Text);this.J(this.
G6,0);this.Hz.Ax(A.aaL(A.ach.AEb));this.G6.S(A.aaL(A.fl.Ag));},_Done:function(){
this.__proto__=C.IP;this.BreedToString._Done();this.G6._Done();this.Nl._Done();C.
IP._Done.call(this);},_ReInit:function(){C.IP._ReInit.call(this);this.BreedToString.
_ReInit();this.G6._ReInit();this.Nl._ReInit();this.G6.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.IP._Mark.call(this,D);if((B=this.BreedToString)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.G6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nl)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoIconItemBreed"};C.Abm={
Ci:function(G){C.IP.Ci.call(this,G);var AAS=A._GetAutoObject(A.Device.Helper).W.
NaisIdMother;if(AAS>0)this.T(A._GetAutoObject(A.Device.Converter).Acj(AAS));else
this.T(A.aaR(A.acf.Unknown));},_Init:function(aArg){C.IP._Init.call(this,aArg);this.
__proto__=C.Abm;this.Hz.Ax(A.aaL(A.ach.AQV));},_className:"Application::AnimalInfoIconItemNaisIdMother"
};C.Ya={YT:null,Ci:function(G){C.IP.Ci.call(this,G);var Px=A._GetAutoObject(A.Device.
Helper).W.DateOfBirth;var Agj=A._GetAutoObject(A.Device.Helper).W.BirthType;if(Px>
0)this.T(A._GetAutoObject(A.acj.K0).Aj_(Px));else this.T(A.aaR(A.acf.Unknown));var
AzJ=A.aaL(A.aci.T$);switch(Agj){case 0:AzJ=A.aaL(A.ach.AD$);break;case 1:{AzJ=A.
aaL(A.ach.Awb);this.YT.Cx(0);}break;case 2:{AzJ=A.aaL(A.ach.Awb);this.YT.Cx(1);}
break;case 3:{AzJ=A.aaL(A.ach.Awb);this.YT.Cx(2);}break;default:A.ab5("%s%e",Bt_
,Agj);}this.YT.Ax(AzJ);},_Init:function(aArg){C.IP._Init.call(this,aArg);A.acg.Ap.
_Init.call(this.YT={I:this},0);this.__proto__=C.Ya;this.BX.H(Bt$);this.YT.H(AIv);
this.YT.L(A.jb.Text);this.J(this.YT,0);this.Hz.Ax(A.aaL(A.ach.Awa));this.YT.Ax(A.
aaL(A.ach.AD$));},_Done:function(){this.__proto__=C.IP;this.YT._Done();C.IP._Done.
call(this);},_ReInit:function(){C.IP._ReInit.call(this);this.YT._ReInit();},_Mark:
function(D){var B;C.IP._Mark.call(this,D);if((B=this.YT)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::AnimalInfoIconItemBirth"};C.Abl={Kn:0,Yc:null,Lj:0
,Bl:function(aSize){C.IP.Bl.call(this,aSize);this.Yc.H(this.Hz.M);},Aj:function(
Ae){C.IP.Aj.call(this,Ae);this.Yc.L(this.BX.AR);if(A._GetAutoObject(A.Device.Helper
).Aks(this.Lj)){this.T(A.aaR(A.acf.AnimalLoss));this.Hz.Y(false);this.Yc.Y(true);
}else if(this.Kn>0){this.T(A._GetAutoObject(A.Device.Converter).Acj(this.Kn));this.
Hz.Y(true);this.Yc.Y(false);}else{this.T(A.aaR(A.acf.Unknown));this.Hz.Y(true);this.
Yc.Y(false);}},Ci:function(G){C.IP.Ci.call(this,G);this.Kn=A._GetAutoObject(A.Device.
Helper).W.NaisId;this.Lj=A._GetAutoObject(A.Device.Helper).W.WhereAbouts;this.An(
);},_Init:function(aArg){C.IP._Init.call(this,aArg);A.acg.Text._Init.call(this.Yc={
I:this},0);this.__proto__=C.Abl;this.Yc.R(BbG);this.J(this.Yc,0);this.Hz.Ax(A.aaL(
A.ach.Awf));this.Yc.S(A.aaL(A.fl.H9));},_Done:function(){this.__proto__=C.IP;this.
Yc._Done();C.IP._Done.call(this);},_ReInit:function(){C.IP._ReInit.call(this);this.
Yc._ReInit();},_Mark:function(D){var B;C.IP._Mark.call(this,D);if((B=this.Yc)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoIconItemNaisId"};C.
ANc={Ye:null,Init:function(aArg){var B;A.zX([this,this.AA_],[B=A._GetAutoObject(
A.Device.Device),B.AFa,B.AJu],0);A.pe([this,this.AA_],this);},DG:function(G){var
D8=(A.Core.BI.isPrototypeOf(G)?G:null);switch(D8.CS){case 6:this.OG(this);break;
case 7:this.Nf(this);break;default:D8.MJ=true;}},CD:function(G){var B;this.Ye.CD(
this);C.AB.CD.call(this,G);},E7:function(G){var B;this.Ye.E7(this);C.AB.E7.call(
this,G);},AnR:function(G){A._GetAutoObject(C.A7).FD();},AdR:function(G){A._GetAutoObject(
A.Device.Device).UpdateOverlayMenu(16);},Nf:function(G){if(A._GetAutoObject(A.Device.
Device).Am.B8()<=1)return;var LT=A._GetAutoObject(A.Device.Helper).W.CN;LT=LT+1;
if(LT>=A._GetAutoObject(A.Device.Device).Am.B8())LT=0;A._GetAutoObject(A.Device.
Helper).GW(LT);},OG:function(G){if(A._GetAutoObject(A.Device.Device).Am.B8()<=1)
return;var LT=A._GetAutoObject(A.Device.Helper).W.CN;LT=LT-1;if(LT<0)LT=A._GetAutoObject(
A.Device.Device).Am.B8()-1;A._GetAutoObject(A.Device.Helper).GW(LT);},AA_:function(
G){if(!A._GetAutoObject(A.Device.Device).Aq8)A._GetAutoObject(C.A7).Acy(74);},_Init:
function(aArg){C.AB._Init.call(this,aArg);C.Ye._Init.call(this.Ye={I:this},0);this.
__proto__=C.ANc;this.Background.H(Cg);this.N.Y(true);this.N.O8(true);this.N.O9(true
);this.Du(C.AP$);this.Ye.H(Fi);this.J(this.Ye,0);this.N.CF=[this,this.AnR];this.
N.Cf=[this,this.AdR];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.AeZ));this.
Init(aArg);},_Done:function(){this.__proto__=C.AB;this.Ye._Done();C.AB._Done.call(
this);},_ReInit:function(){C.AB._ReInit.call(this);this.Ye._ReInit();},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.Ye)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::AnimalRegistrationDetailsScreen"};C.IP={Hz:null,BX:null
,T:function(E){C.Jc.T.call(this,E);this.BX.R(this.DN);},Dh:function(E){C.Jc.Dh.call(
this,E);this.Hz.L(E);this.BX.L(E);},_Init:function(aArg){C.Jc._Init.call(this,aArg
);A.acg.Ap._Init.call(this.Hz={I:this},0);C.CG._Init.call(this.BX={I:this},0);this.
__proto__=C.IP;this.Hz.H(Bua);this.Hz.L(A.jb.Text);this.BX.H(Bub);this.BX.A6(0x11
);this.BX.L(A.jb.Text);this.J(this.Hz,0);this.J(this.BX,0);this.Hz.Ax(A.aaL(A.aci.
T$));this.BX.S(A.aaL(A.fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.
__proto__=C.Jc;this.Hz._Done();this.BX._Done();C.Jc._Done.call(this);},_ReInit:function(
){C.Jc._ReInit.call(this);this.Hz._ReInit();this.BX._ReInit();this.BX.S(A.aaL(A.
fl.Ag));this.BX.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Jc._Mark.call(this
,D);if((B=this.Hz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BX)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalInfoIconItem"};C.Jc={Background:null
,K6:0,Ho:false,CT:function(){this.Ci(this);},Init:function(aArg){var B;A.zX([this
,this.BcK],[B=A._GetAutoObject(A.Device.Helper).W,B.Rj,B.OnSetId],0);A.pe([this,
this.BcK],this);},Bl:function(aSize){C.Hl.Bl.call(this,aSize);this.Background.H(
A.abK(this.Background.M,aSize));},Aj:function(Ae){C.Hl.Aj.call(this,Ae);if(this.
Ho)this.Background.L(A.jb.Bm);else this.Background.L(A.jb.CM);},Ci:function(G){}
,BcK:function(s){this.Ci(s);},Bh:function(E){if(this.Ho===E)return;this.Ho=E;this.
An();},Dh:function(E){if(this.K6===E)return;this.K6=E;},_Init:function(aArg){C.Hl.
_Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);this.__proto__=
C.Jc;this.H(BC);this.Background.H(AI3);this.K6=A.jb.Text;this.J(this.Background,
0);this.Init(aArg);},_Done:function(){this.__proto__=C.Hl;this.Background._Done(
);C.Hl._Done.call(this);},_ReInit:function(){C.Hl._ReInit.call(this);this.Background.
_ReInit();this.CT();},_Mark:function(D){var B;C.Hl._Mark.call(this,D);if((B=this.
Background)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalInfoBaseItem"
};C.N2={G6:null,BCM:function(G){this.BX.H(A.abN(this.BX.M,this.G6.M[0]));},_Init:
function(aArg){C.FC._Init.call(this,aArg);A.acg.Text._Init.call(this.G6={I:this}
,0);this.__proto__=C.N2;this.G6.A1(0xA);this.G6.H(Buc);this.G6.Hq(5);this.G6.Jk(
true);this.G6.A6(0x14);this.G6.R(A.jV);this.G6.L(A.jb.Text);this.J(this.G6,0);this.
G6.Rm([this,this.BCM]);this.G6.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=
C.FC;this.G6._Done();C.FC._Done.call(this);},_ReInit:function(){C.FC._ReInit.call(
this);this.G6._ReInit();this.G6.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FC.
_Mark.call(this,D);if((B=this.G6)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalMonochromeWrappingInfoItem"
};C.AxZ={ARZ:null,_Init:function(aArg){C.ZU._Init.call(this,aArg);this.__proto__=
C.AxZ;},_Mark:function(D){var B;C.ZU._Mark.call(this,D);if((B=this.ARZ)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayCheckableNode"
};C.AOk={WY:null,Xh:0,Axo:function(E){C.Am_.Axo.call(this,E);if(E)this.PO.R(Bud);
else this.PO.R(BbI);},BoC:function(E){if(A.aaZ(this.WY,E))return;if(!!this.WY)A.
z$([this,this.A4x],this.WY,0);this.WY=E;if(!!E)A.zX([this,this.A4x],E,0);if(!!E)
A.pe([this,this.A4x],this);},AGn:function(E){var F;if(this.Xh===E)return;this.Xh=
E;this.Axo(!!this.WY&&((F=this.WY,F[1].call(F[0]))===E));},A4x:function(G){var F;
this.Axo(!!this.WY&&((F=this.WY,F[1].call(F[0]))===this.Xh));},_Init:function(aArg
){C.Am_._Init.call(this,aArg);this.__proto__=C.AOk;this.PO.R(BbI);this.PO.S(A.aaL(
A.fl.H9));},_Mark:function(D){var B;C.Am_._Mark.call(this,D);if((B=this.WY)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::DarkThemeRadioMenuItem"
};C.Ax1={WY:null,Xh:0,_Init:function(aArg){C.ZU._Init.call(this,aArg);this.__proto__=
C.Ax1;},_Mark:function(D){var B;C.ZU._Mark.call(this,D);if((B=this.WY)&&((B=B[0]
)._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::OptionsOverlayRadioNode"
};C.AUZ={Y4:null,Gz:null,BH:null,_Init:function(aArg){C.Ch._Init.call(this,aArg);
C.BW._Init.call(this.Y4={I:this},0);C.Rs._Init.call(this.Gz={I:this},0);C.AOg._Init.
call(this.BH={I:this},0);this.__proto__=C.AUZ;var B;this.Jl(A.aaR(A.acf.ADl));this.
Y4.H(Aza);this.Y4.Af(true);this.Y4.T(A.aaR(A.acf.BH));this.Y4.Bh(false);this.Gz.
H(A1a);this.Gz.Af(true);this.Gz.Y(true);this.Gz.T(A.aaR(A.acf.AGO));this.Gz.Bh(true
);this.Gz.AsH(false);this.Gz.A$y(true);this.J(this.Y4,0);this.J(this.Gz,0);this.
Y4.Au([B=this.BH,B.Cb,B.Cd]);this.Y4.CI(this.BH);this.Gz.Acp([B=this.Gz,B.F0]);this.
Gz.FU([this,this.D2,this.Gv]);this.Gz.AkY(A.aaL(A.ach.Edit));this.Gz.Au([B=A._GetAutoObject(
A.Device.Device),B.ATx,B.A1n]);this.BH.Axa([B=A._GetAutoObject(A.Device.Device),
B.ATi,B.A1e]);},_Done:function(){this.__proto__=C.Ch;this.Y4._Done();this.Gz._Done(
);this.BH._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this
);this.Y4._ReInit();this.Gz._ReInit();this.BH._ReInit();this.Jl(A.aaR(A.acf.ADl)
);this.Y4.T(A.aaR(A.acf.BH));this.Gz.T(A.aaR(A.acf.AGO));},_Mark:function(D){var
B;C.Ch._Mark.call(this,D);if((B=this.Y4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Gz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BH)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::PremisesSettingsScreen"};C.AUX={GL:0,BH:null,AX:null,KB:
null,Fd:null,GermanStateToString:null,CountryToString:null,PW:0,Ll:0,Mt:false,Init:
function(aArg){A.zX([this,this.M6],[this,this.SZ,this.LA],0);A.zX([this,this.M6]
,[this,this.AnU,this.AhQ],0);},Aj:function(Ae){C.Ep.Aj.call(this,Ae);this.AX.FT(
this.L7);this.KB.FT(this.L7);this.Fd.CY(this.L7);},DM:function(G){var F;if(!this.
N)return;switch(this.A_){case 0:break;case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(
A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this
,this.Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV
);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.
N,F[1].call(F[0])).CU(this.CountryToString.BU(this.Ll));(F=this.N,F[1].call(F[0]
)).Ce=null;}break;case 2:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.
N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CU((
A.aaR(A.acf.EI)+AoX)+this.GermanStateToString.LJ(A._GetAutoObject(A.Device.Converter
).ADw(this.PW)));(F=this.N,F[1].call(F[0])).Ce=null;}break;default:{(F=this.N,F[
1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N
,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.
N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(
F[0])).C6(null);(F=this.N,F[1].call(F[0])).CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=
null;}}},EA:function(ES){var TI=this.A_;if(ES<0)ES=0;else if(ES>this.R2)ES=this.
R2;switch(ES){case 0:{this.Bb(null);if(!this.GL&&!this.PW)this.LA(0);}break;case
1:this.Bb(this.Fd);break;case 2:this.Bb(this.KB);break;case 3:if(((TI===2)&&!this.
PW)&&!this.GL)return;else{this.Bb(this.AX);if(!this.GL||(TI>0))this.AX.S$(2);else
this.AX.S$(7);}break;default:throw new Error(AtV+ES.toFixed());}this.A_=ES;C.Ep.
EA.call(this,ES);},By:function(E){if(this.AM===E)return;this.AM=E;this.Mt=true;this.
S2(A._GetAutoObject(A.Device.Helper).QZ(E,0,10));this.AhQ(A._GetAutoObject(A.Device.
Helper).QZ(E,10,2)|0);this.LA(A._GetAutoObject(A.Device.Converter).Tm(E));this.Mt=
false;if(!!this.AM){this.KB.KG(2);this.AX.KG(10);}else{this.KB.KG(0);this.AX.KG(
0);}this.An();},F0:function(G){var F;if(!this.AM){var BR=this.AM;this.By(A._GetAutoObject(
A.Device.Helper).ADI());if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.
AM));A.abo(this.Q,0);}this.EA(2);}else this.EA(this.R2);},Aj$:function(){return this.
GL;},Akb:function(){return 9999999999;},LA:function(E){if(this.Ll===E)return;this.
Ll=E;if(this.Mt===false)A.pe([this,this.VK],this);A.abo([this,this.SZ,this.LA],0
);},S2:function(E){if(this.GL===E)return;this.GL=E;if(this.Mt===false)A.pe([this
,this.VK],this);A.abo([this,this.Acn,this.S2],0);},VK:function(G){var F;var aString=(
A.abl(A._GetAutoObject(A.Device.Converter).Ag_(this.Ll),3,10)+A.abl(this.PW,2,10
))+A.abm(this.GL,10,10);var BR=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==
BR){if(!!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},AhQ:function(
E){if(this.PW===E)return;this.PW=E;if(this.Mt===false)A.pe([this,this.VK],this);
A.abo([this,this.AnU,this.AhQ],0);},SZ:function(){return this.Ll;},Acn:function(
){return this.GL;},AnU:function(){return this.PW;},_Init:function(aArg){C.Ep._Init.
call(this,aArg);C.BH._Init.call(this.BH={I:this},0);C.ART._Init.call(this.AX={I:
this},0);C.Awn._Init.call(this.KB={I:this},0);C.Ato._Init.call(this.Fd={I:this},
0);A.Device.GermanStateToString._Init.call(this.GermanStateToString={I:this},0);
A.Device.CountryToString._Init.call(this.CountryToString={I:this},0);this.__proto__=
C.AUX;var B;this.R2=3;this.AX.H(Bue);this.KB.H(Buf);this.KB.EZ(16);this.Fd.H(BbJ
);this.J(this.AX,0);this.J(this.KB,0);this.J(this.Fd,0);this.BH.Axa([this,this.SZ
,this.LA]);this.AX.Au([this,this.Acn,this.S2]);this.KB.Au([this,this.AnU,this.AhQ
]);this.Fd.CI(this.BH);this.Fd.Au([B=this.BH,B.Cb,B.Cd]);this.Init(aArg);},_Done:
function(){this.__proto__=C.Ep;this.BH._Done();this.AX._Done();this.KB._Done();this.
Fd._Done();this.GermanStateToString._Done();this.CountryToString._Done();C.Ep._Done.
call(this);},_ReInit:function(){C.Ep._ReInit.call(this);this.BH._ReInit();this.AX.
_ReInit();this.KB._ReInit();this.Fd._ReInit();this.GermanStateToString._ReInit();
this.CountryToString._ReInit();},_Mark:function(D){var B;C.Ep._Mark.call(this,D);
if((B=this.BH)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.KB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fd)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.GermanStateToString)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PremisesIDGerman"
};C.ART={N6:null,N5:null,EX:null,Gc:null,Eu:null,DB:null,CZ:null,Cw:null,FT:function(
E){if(this.Nq===E)return;C.Lq.FT.call(this,E);this.Cw.CY(E);this.CZ.CY(E);this.DB.
CY(E);this.Eu.CY(E);this.Gc.CY(E);this.EX.CY(E);this.N5.CY(E);this.N6.CY(E);},YM:
function(HF){var B9=null;switch(HF){case-1:case 0:B9=this.Gd;break;case 1:B9=this.
Cw;break;case 2:B9=this.CZ;break;case 3:B9=this.DB;break;case 4:B9=this.Eu;break;
case 5:B9=this.Gc;break;case 6:B9=this.EX;break;case 7:B9=this.N5;break;case 8:B9=
this.N6;break;case 9:B9=this.G5;break;default:A.ab5("%s",Aip);}return B9;},_Init:
function(aArg){C.Lq._Init.call(this,aArg);C.DI._Init.call(this.N6={I:this},0);C.
DI._Init.call(this.N5={I:this},0);C.DI._Init.call(this.EX={I:this},0);C.DI._Init.
call(this.Gc={I:this},0);C.DI._Init.call(this.Eu={I:this},0);C.DI._Init.call(this.
DB={I:this},0);C.DI._Init.call(this.CZ={I:this},0);C.DI._Init.call(this.Cw={I:this
},0);this.__proto__=C.ART;this.H(Bug);this.G5.H(AJm);this.N6.H(Ay8);this.N5.H(A0X
);this.EX.H(A0Y);this.Gc.H(A0Z);this.Eu.H(A00);this.DB.H(A01);this.CZ.H(A02);this.
Cw.H(Bbt);this.Gd.H(A03);this.ER.H(A03);this.J(this.N6,-2);this.J(this.N5,-2);this.
J(this.EX,-2);this.J(this.Gc,-2);this.J(this.Eu,-2);this.J(this.DB,-2);this.J(this.
CZ,-2);this.J(this.Cw,-2);this.N6.Dl=[this,this.G0];this.N5.Dl=[this,this.G0];this.
EX.Dl=[this,this.G0];this.Gc.Dl=[this,this.G0];this.Eu.Dl=[this,this.G0];this.DB.
Dl=[this,this.G0];this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(
){this.__proto__=C.Lq;this.N6._Done();this.N5._Done();this.EX._Done();this.Gc._Done(
);this.Eu._Done();this.DB._Done();this.CZ._Done();this.Cw._Done();C.Lq._Done.call(
this);},_ReInit:function(){C.Lq._ReInit.call(this);this.N6._ReInit();this.N5._ReInit(
);this.EX._ReInit();this.Gc._ReInit();this.Eu._ReInit();this.DB._ReInit();this.CZ.
_ReInit();this.Cw._ReInit();},_Mark:function(D){var B;C.Lq._Mark.call(this,D);if((
B=this.N6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.N5)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.EX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gc)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Eu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DB)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cw
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber10"};C.AUY={
GL:0,BH:null,AX:null,Fd:null,CountryToString:null,Ll:0,Mt:false,Init:function(aArg
){A.zX([this,this.M6],[this,this.SZ,this.LA],0);},Aj:function(Ae){C.Ep.Aj.call(this
,Ae);this.AX.FT(this.L7);this.Fd.CY(this.L7);},DM:function(G){var F;if(!this.N)return;
switch(this.A_){case 0:break;case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6
));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.
Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.
N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(
F[0])).CU(this.CountryToString.BU(this.Ll));(F=this.N,F[1].call(F[0])).Ce=null;}
break;default:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(
F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(
F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=
null;(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CU(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}}},EA:function(ES){var TI=this.A_;if(ES<0)ES=0;
else if(ES>this.R2)ES=this.R2;switch(ES){case 0:{this.Bb(null);if(!this.GL)this.
LA(0);}break;case 1:this.Bb(this.Fd);break;case 2:{this.Bb(this.AX);if(!this.GL||(
TI>0))this.AX.S$(2);else this.AX.S$(7);}break;default:throw new Error(AtV+ES.toFixed(
));}this.A_=ES;C.Ep.EA.call(this,ES);},By:function(E){if(this.AM===E)return;this.
AM=E;this.Mt=true;this.S2(A._GetAutoObject(A.Device.Helper).QZ(E,0,12));this.LA(
A._GetAutoObject(A.Device.Converter).Tm(E));this.Mt=false;if(!!this.AM)this.AX.KG(
12);else this.AX.KG(0);this.An();},F0:function(G){var F;if(!this.AM){var BR=this.
AM;this.By(A._GetAutoObject(A.Device.Helper).ADI());if(this.AM!==BR){if(!!this.Q
)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}}this.EA(this.R2);},Aj$:function(
){return this.GL;},Akb:function(){return 999999999999;},LA:function(E){if(this.Ll===
E)return;this.Ll=E;if(this.Mt===false)A.pe([this,this.VK],this);A.abo([this,this.
SZ,this.LA],0);},S2:function(E){if(this.GL===E)return;this.GL=E;if(this.Mt===false
)A.pe([this,this.VK],this);A.abo([this,this.Acn,this.S2],0);},VK:function(G){var
F;var aString=A.abl(A._GetAutoObject(A.Device.Converter).Ag_(this.Ll),3,10)+A.abm(
this.GL,12,10);var BR=this.AM;this.By(A.ab0(aString,0,10));if(this.AM!==BR){if(!
!this.Q)(F=this.Q,F[2].call(F[0],this.AM));A.abo(this.Q,0);}},SZ:function(){return this.
Ll;},Acn:function(){return this.GL;},_Init:function(aArg){C.Ep._Init.call(this,aArg
);C.BH._Init.call(this.BH={I:this},0);C.AEr._Init.call(this.AX={I:this},0);C.Ato.
_Init.call(this.Fd={I:this},0);A.Device.CountryToString._Init.call(this.CountryToString={
I:this},0);this.__proto__=C.AUY;var B;this.R2=2;this.AX.H(Buh);this.Fd.H(BbJ);this.
J(this.AX,0);this.J(this.Fd,0);this.BH.Axa([this,this.SZ,this.LA]);this.AX.Au([this
,this.Acn,this.S2]);this.Fd.CI(this.BH);this.Fd.Au([B=this.BH,B.Cb,B.Cd]);this.Init(
aArg);},_Done:function(){this.__proto__=C.Ep;this.BH._Done();this.AX._Done();this.
Fd._Done();this.CountryToString._Done();C.Ep._Done.call(this);},_ReInit:function(
){C.Ep._ReInit.call(this);this.BH._ReInit();this.AX._ReInit();this.Fd._ReInit();
this.CountryToString._ReInit();},_Mark:function(D){var B;C.Ep._Mark.call(this,D);
if((B=this.BH)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Fd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CountryToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PremisesIDInternational"
};C.NewMenu={DZ:null,Z:null,Ay:null,Yv:null,Yw:null,Yu:null,Ys:null,Yt:null,DG:function(
G){var B;C.AB.DG.call(this,G);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HN(
this.AW,true,null,null);},CD:function(G){C.AB.CD.call(this,G);A._GetAutoObject(A.
Device.Device).Am.Bk(null);A._GetAutoObject(A.Device.Device).Bt.Bk(null);A._GetAutoObject(
A.Device.Helper).Alc();A._GetAutoObject(A.Device.Helper).As7();},Ip:function(G){
var CA=(C.Fs.isPrototypeOf(G)?G:null);if(!CA)return;if(CA===this.Yv)A._GetAutoObject(
C.A7).Cc(28);else if(CA===this.Yw)A._GetAutoObject(C.A7).Cc(26);else if(CA===this.
Yu)A._GetAutoObject(C.A7).Cc(54);else if(CA===this.Ys)A._GetAutoObject(C.A7).Cc(
27);else if(CA===this.Yt)A._GetAutoObject(C.A7).Cc(78);},A4B:function(G){A._GetAutoObject(
C.A7).FD();},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.
MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},_Init:function(aArg){C.AB._Init.
call(this,aArg);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(this.
Z={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.Fs._Init.call(this.Yv={I:this
},0);C.Fs._Init.call(this.Yw={I:this},0);C.Fs._Init.call(this.Yu={I:this},0);C.Fs.
_Init.call(this.Ys={I:this},0);C.Fs._Init.call(this.Yt={I:this},0);this.__proto__=
C.NewMenu;this.Background.L(A.jb.CX);this.N.Y(true);this.N.CU(A.jV);this.Eo.Aq(false
);this.Du(C.ArG);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.L(A.jb.CM);this.Z.H(Fi);
this.Z.J6(9);this.Ay.H(ID);this.Yv.H(Qt);this.Yv.Af(true);this.Yv.T(A.aaR(A.acf.
A81));this.Yw.H(A09);this.Yw.Af(true);this.Yw.T(A.aaR(A.acf.NewAnimals));this.Yu.
H(Ou);this.Yu.Af(true);this.Yu.T(A.aaR(A.acf.Calving));this.Ys.H(Qu);this.Ys.Af(
true);this.Ys.T(A.aaR(A.acf.ACD));this.Yt.H(M4);this.Yt.Af(true);this.Yt.T(A.aaR(
A.acf.AnimalLoss));this.J(this.DZ,0);this.J(this.Z,0);this.J(this.Ay,0);this.J(this.
Yv,0);this.J(this.Yw,0);this.J(this.Yu,0);this.J(this.Ys,0);this.J(this.Yt,0);this.
N.CF=[this,this.A4B];this.N.C5(A.aaL(A.ach.E6));this.Z.Eq=[this,this.Fo];this.Yv.
AQ=[this,this.Ip];this.Yv.DD(A.aaL(A.ach.AEk));this.Yw.AQ=[this,this.Ip];this.Yw.
DD(A.aaL(A.ach.Awj));this.Yu.AQ=[this,this.Ip];this.Yu.DD(A.aaL(A.ach.AQO));this.
Ys.AQ=[this,this.Ip];this.Ys.DD(A.aaL(A.ach.AQJ));this.Yt.AQ=[this,this.Ip];this.
Yt.DD(A.aaL(A.ach.AQC));},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.
Z._Done();this.Ay._Done();this.Yv._Done();this.Yw._Done();this.Yu._Done();this.Ys.
_Done();this.Yt._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.
call(this);this.DZ._ReInit();this.Z._ReInit();this.Ay._ReInit();this.Yv._ReInit(
);this.Yw._ReInit();this.Yu._ReInit();this.Ys._ReInit();this.Yt._ReInit();this.Yv.
T(A.aaR(A.acf.A81));this.Yw.T(A.aaR(A.acf.NewAnimals));this.Yu.T(A.aaR(A.acf.Calving
));this.Ys.T(A.aaR(A.acf.ACD));this.Yt.T(A.aaR(A.acf.AnimalLoss));},_Mark:function(
D){var B;C.AB._Mark.call(this,D);if((B=this.DZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Yv)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Yw)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Yu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ys)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Yt)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::NewMenu"};C.ASQ={Le:null,EaseOfDelivery:null,BirthType:null,Ac_:null
,Lu:null,Cq:null,G_:null,Ls:null,AAi:true,Init:function(aArg){this.Bb(this.Dc);A.
pe([this,this.GK],this);},Ez:function(G){var B;A._GetAutoObject(A.Device.Helper).
W.E9();A._GetAutoObject(C.A7).FD();if(!!this.Le)this.Le.Ez(this);},AgE:function(
G){var B;var F;A._GetAutoObject(A.Device.Helper).W.EG((F=this.B1.Q,F[1].call(F[0
])));A._GetAutoObject(A.Device.Helper).W.Axp(true);if(!!this.Le)this.Le.AgE(this
);if(A._GetAutoObject(A.Device.Device).Am.Lr())A._GetAutoObject(A.Device.Helper).
AK2(A._GetAutoObject(A.Device.Helper).W,5,5,0,[this,this.Aqk]);else{this.Ajn();A.
pe([this,this.AqI],this);}},AuY:function(){this.N.CU(A.jV);this.N.C6(A.aaL(A.ach.
AEo));this.N.Ce=[this,this.Azn];},CD:function(G){var B;C.H6.CD.call(this,G);if(A.
_GetAutoObject(A.Device.Device).Am.Lr()){A._GetAutoObject(A.Device.Device).AV(41
,true,A._GetAutoObject(A.Device.Device).Am.HP().toFixed(),0,null);this.Ez(this);
}else if(this.AAi){this.AAi=false;A.pe([this,this.A4Q],this);}else if(!this.Le){
this.Le=A._NewObject(C.ASR,0);this.Le.A_3([this,this.ABx]);A._GetAutoObject(A.Device.
Helper).W.Gu();A._GetAutoObject(A.Device.Helper).AqY(A._GetAutoObject(A.Device.Helper
).W);A._GetAutoObject(A.Device.Helper).W.NE(this.AtA.AeG(6));this.Le.L4(this);if(
!A._GetAutoObject(A.Device.Helper).W.NaisIdMother)this.Ez(this);}},Ajn:function(
){A._GetAutoObject(A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);var
Mp=A._GetAutoObject(A.Device.Device).Am.L9(0,A._GetAutoObject(A.Device.Helper).W.
Id);A._GetAutoObject(A.Device.Device).Ta(Mp);if(A._GetAutoObject(A.Device.Helper
).Anx()){if(A._GetAutoObject(A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.
Device).AV(50,true,A._GetAutoObject(A.Device.Device).Bt.HP().toFixed(),0,null);else{
var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(A._GetAutoObject(
A.Device.Helper).W.Id);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(A._GetAutoObject(
A.Device.Helper).W.DateOfBirth);B3.Cj(A._GetAutoObject(A.Device.Device).Bt);}}A.
_GetAutoObject(A.Device.Helper).A76(A._GetAutoObject(A.Device.Helper).W.DateOfBirth
,true);},AqI:function(G){var B;if(!!this.Le)this.Le.AqI(this);},GK:function(G){if(
A._GetAutoObject(A.Device.Helper).Anx())this.Da.Y(true);else this.Da.Y(false);},
Aqk:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!At)return;
switch(At.Id){case 41:break;default:A.ab5("%s%e",AtJ,At.Id);}},ABx:function(G){this.
L4(this);this.Afi(A._GetAutoObject(A.Device.Helper).AbR(A._GetAutoObject(A.Device.
Helper).W.AnimalType));this.JT(this.Dc);},Aql:function(G){var F;C.H6.Aql.call(this
,G);(F=this.Da.Q,F[2].call(F[0],this.Da.Aop));},A4Q:function(G){A._GetAutoObject(
C.A7).Cc(79);},_Init:function(aArg){C.H6._Init.call(this,aArg);C.EaseOfDelivery.
_Init.call(this.EaseOfDelivery={I:this},0);C.BirthType._Init.call(this.BirthType={
I:this},0);C.Ac_._Init.call(this.Ac_={I:this},0);C.Rs._Init.call(this.Lu={I:this
},0);C.Tb._Init.call(this.Cq={I:this},0);C.BW._Init.call(this.G_={I:this},0);C.BW.
_Init.call(this.Ls={I:this},0);this.__proto__=C.ASQ;var B;this.Du(C.AP8);this.Lu.
H(AlH);this.Lu.Af(true);this.Lu.T(A.aaR(A.acf.AC4));this.CJ.H(Add);this.Cq.H(Add
);this.Cq.Af(true);this.Cq.T(A.aaR(A.acf.AeB));this.Cq.AGf(true);this.G_.H(Add);
this.G_.Af(true);this.G_.T(A.aaR(A.acf.Ar$));this.Ls.H(Add);this.Ls.Af(true);this.
Ls.T(A.aaR(A.acf.Ag7));this.J(this.Lu,-4);this.J(this.Cq,-2);this.IA(this.Ay,-1);
this.J(this.G_,-1);this.J(this.Ls,-1);this.EaseOfDelivery.Me(A._GetAutoObject(A.
Device.Helper).W);this.BirthType.Me(A._GetAutoObject(A.Device.Helper).W);this.Ac_.
Me(A._GetAutoObject(A.Device.Helper).W);this.Lu.FU([this,this.D2,this.Gv]);this.
Lu.Au([B=A._GetAutoObject(A.Device.Helper).W,B.ATt,B.An9]);this.Gq.Au([B=this.Ac_
,B.Cb,B.Cd]);this.Gq.CI(this.Ac_);this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Lz([
B=this.Cq,B.F0]);this.Cq.KF(A.aaL(A.ach.Edit));this.Cq.Acv([B=A._GetAutoObject(A.
Device.Helper).W,B.AwL,B.Rl]);this.G_.Au([B=this.BirthType,B.Cb,B.Cd]);this.G_.CI(
this.BirthType);this.Ls.Au([B=this.EaseOfDelivery,B.Cb,B.Cd]);this.Ls.CI(this.EaseOfDelivery
);this.Init(aArg);},_Done:function(){this.__proto__=C.H6;this.EaseOfDelivery._Done(
);this.BirthType._Done();this.Ac_._Done();this.Lu._Done();this.Cq._Done();this.G_.
_Done();this.Ls._Done();C.H6._Done.call(this);},_ReInit:function(){C.H6._ReInit.
call(this);this.EaseOfDelivery._ReInit();this.BirthType._ReInit();this.Ac_._ReInit(
);this.Lu._ReInit();this.Cq._ReInit();this.G_._ReInit();this.Ls._ReInit();this.Lu.
T(A.aaR(A.acf.AC4));this.Cq.T(A.aaR(A.acf.AeB));this.G_.T(A.aaR(A.acf.Ar$));this.
Ls.T(A.aaR(A.acf.Ag7));},_Mark:function(D){var B;C.H6._Mark.call(this,D);if((B=this.
Le)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.EaseOfDelivery)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.BirthType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ac_).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Lu)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Cq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.G_)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ls)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalLossDataScreen"
};C.ANe={Init:function(aArg){var B;A.zX([this,this.AL5],[B=A._GetAutoObject(A.Device.
Device),B.AFh,B.AJz],0);A.pe([this,this.AL5],this);},ALx:function(){var Bc=null;
switch(A._GetAutoObject(A.Device.Device).Aci){case 0:Bc=A._GetAutoObject(A.Device.
Helper).ADz();break;case 1:Bc=A._GetAutoObject(A.Device.Helper).APq();break;case
2:Bc=A._GetAutoObject(A.Device.Helper).L_();break;default:throw new Error(A1b+A.
_GetAutoObject(A.Device.Device).Aci.toFixed());}A._GetAutoObject(A.Device.Device
).Am.Bk(Bc);},AL5:function(G){switch(A._GetAutoObject(A.Device.Device).Aci){case
0:this.Dm(A.aaR(A.acf.ASW));break;case 1:this.Dm(A.aaR(A.acf.BlH));break;case 2:
this.Dm(A.aaR(A.acf.AwC));break;default:A.ab5("%s",A1b+A._GetAutoObject(A.Device.
Device).Aci.toFixed());}},_Init:function(aArg){C.Am0._Init.call(this,aArg);this.
__proto__=C.ANe;this.Bou(C.AQm);this.Eo.Acr(A._NewObject(C.AQb,0));this.Init(aArg
);},_className:"Application::AnimalSearchDriedOffOverlay"};C.ASR={AAS:0,AdF:null
,AvA:null,Bfs:0,A44:0,A3Y:0,Init:function(aArg){this.Bfs=A._GetAutoObject(A.Device.
Helper).W.Id;this.AdF=A._GetAutoObject(A.Device.Device).Am.Filter;this.AAS=A._GetAutoObject(
A.Device.Helper).W.NaisId;this.A3Y=A._GetAutoObject(A.Device.Helper).W.AnimalType;
},L4:function(G){A._GetAutoObject(A.Device.Helper).W.An9(this.AAS);A._GetAutoObject(
A.Device.Helper).W.O7(true);switch(this.A3Y){case 0:case 1:A._GetAutoObject(A.Device.
Helper).W.EG(0);break;case 2:A._GetAutoObject(A.Device.Helper).W.EG(2);break;default:
A.ab5("%s%e",Ay6,this.A3Y);}},Ez:function(G){A._GetAutoObject(A.Device.Device).Am.
Bk(this.AdF);if(!!this.A44)this.Bh4();},AgE:function(G){A._GetAutoObject(A.Device.
Device).Am.Bk(null);},Bh4:function(){var AuB=A._NewObject(A.Device.Animal,0);var
Ad=A._GetAutoObject(A.Device.Device).Am.L9(0,this.Bfs);AuB.EP(Ad,A._GetAutoObject(
A.Device.Device).Am);AuB.Axb(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);AuB.
AsA(false);AuB.Axq(AuB.LactationNumber+1);AuB.Cj(A._GetAutoObject(A.Device.Device
).Am);},AqI:function(G){this.A44++;var BzM=A._GetAutoObject(A.Device.Converter).
BiL(A._GetAutoObject(A.Device.Helper).W.BirthType);if((this.A44<BzM)&&(A._GetAutoObject(
A.Device.Helper).Aks(A._GetAutoObject(A.Device.Helper).W.WhereAbouts)===false))A.
_GetAutoObject(A.Device.Device).AV(59,true,A.jV,0,[this,this.VF]);else this.Bek(
this);},VF:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(
!!At&&(At.PopupState===8))this.Bek(this);else if(!!At&&(At.PopupState===7))this.
ABx(this);},ABx:function(G){var B;var Ik=A._GetAutoObject(A.Device.Helper).W.AnimalType;
var Agj=A._GetAutoObject(A.Device.Helper).W.BirthType;var Bv=A._GetAutoObject(A.
Device.Helper).W.Breed;var Px=A._GetAutoObject(A.Device.Helper).W.DateOfBirth;var
AKG=A._GetAutoObject(A.Device.Helper).W.EaseOfDelivery;if(!!this.AvA)(B=this.AvA
)?B[1].call(B[0],this):null;A._GetAutoObject(A.Device.Helper).W.EG(Ik);A._GetAutoObject(
A.Device.Helper).W.AkS(Agj);A._GetAutoObject(A.Device.Helper).W.Oh(Bv);A._GetAutoObject(
A.Device.Helper).W.Rl(Px);A._GetAutoObject(A.Device.Helper).W.AkU(AKG);},Bek:function(
G){this.Bh4();A._GetAutoObject(C.A7).FD();A._GetAutoObject(A.Device.Device).Am.Bk(
this.AdF);},A_3:function(E){if(A.aa0(this.AvA,E))return;this.AvA=E;},_Init:function(
aArg){this.__proto__=C.ASR;this.Init(aArg);A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.AdF)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AvA)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Application::NewAnimalMotherHelper"};C.ANu={Init:function(aArg){
var B;A.zX([this,this.BfQ],[B=A._GetAutoObject(A.Device.Device),B.ATc,B.A1c],0);
this.BfQ(this);},Cj:function(){A.ab5("%s",Bui);},EP:function(Adi){C.VU.EP.call(this
,Adi);var O;for(O=16;O>0;O--)this.Ij.Set(O,this.Ij.Get(O-1));this.Ij.Set(0,0);if(
this.CC<17)this.CC++;else A.ab5("%s",Buj);},AEv:function(Ek){switch(Ek){case 2048:
case 8192:case 1024:case 16384:case 131072:return false;default:return true;}},BfQ:
function(G){this.EP(A._GetAutoObject(A.Device.Device).Avf);A.we(this,0);},_Init:
function(aArg){C.VU._Init.call(this,aArg);this.__proto__=C.ANu;this.Init(aArg);}
,_className:"Application::AutoActionsSelectableClass"};C.Avt={_Init:function(){C.
ANu._Init.call(this,0);},_ReInit:function(){},_variants:function(){return this;}
,_this:null};C.JW={C_:null,V:null,A8U:true,T:function(E){C.Jc.T.call(this,E);this.
V.R(E);},Dh:function(E){C.Jc.Dh.call(this,E);this.V.L(E);},Boz:function(E){if(this.
A8U===E)return;this.A8U=E;this.C_.Y(E);},_Init:function(aArg){C.Jc._Init.call(this
,aArg);A.acg.C_._Init.call(this.C_={I:this},0);C.CG._Init.call(this.V={I:this},0
);this.__proto__=C.JW;this.C_.DE(Buk);this.C_.DO(Bul);this.C_.L(A.jb.Bd);this.V.
A1(0x3F);this.V.H(Bum);this.V.A6(0x11);this.V.L(A.jb.Text);this.J(this.C_,0);this.
J(this.V,0);this.V.S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.HO));this.V.Co(A.aaL(A.
fl.Bi));},_Done:function(){this.__proto__=C.Jc;this.C_._Done();this.V._Done();C.
Jc._Done.call(this);},_ReInit:function(){C.Jc._ReInit.call(this);this.C_._ReInit(
);this.V._ReInit();this.V.S(A.aaL(A.fl.Ky));this.V.AZ(A.aaL(A.fl.HO));this.V.Co(
A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Jc._Mark.call(this,D);if((B=this.C_).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::AnimalInfoTableItem"};C.AQb={Ahj:null,Dg:null,AbP:null,Fq:null,Fe:
null,Init:function(aArg){var B;A.zX([this,this.A5H],[B=A._GetAutoObject(A.Device.
Device),B.AFh,B.AJz],0);A.pe([this,this.A5H],this);},Dh:function(E){C.YP.Dh.call(
this,E);this.Dg.L(E);},AFn:function(G){A.pe([this,this.A5H],this);},ABz:function(
G){var B;var F;var Filter;var FilterCriterion;if(!!this.Q){Filter=(F=this.Q,F[1].
call(F[0])).Fc();FilterCriterion=(A.Device.Int32FilterCriterion.isPrototypeOf(B=
Filter.DH(1,4))?B:null);if(!!FilterCriterion)Filter.MZ(FilterCriterion);A._GetAutoObject(
A.Device.Device).Am.Bk(Filter);}},C7:function(G){var B;var F;C.YP.C7.call(this,G
);if(!(F=this.Q,F[1].call(F[0]))){this.Dg.Ax(A.aaL(A.ach.Akh));return;}var BAt=(
A.Device.BoolFilterCriterion.isPrototypeOf(B=(F=this.Q,F[1].call(F[0])).DH(38,0)
)?B:null);var BcV=(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(B=(F=this.Q,
F[1].call(F[0])).DH(14,0))?B:null);if(!!BAt)this.Dg.Ax(A.aaL(A.ach.ADO));else if(
!!BcV&&(BcV.A4===1))this.Dg.Ax(A.aaL(A.ach.AQQ));else this.Dg.Ax(A.aaL(A.ach.Akh
));},A5H:function(G){var F;var Filter=null;var APd;switch(A._GetAutoObject(A.Device.
Device).Aci){case 0:Filter=A._GetAutoObject(A.Device.Helper).ADz();break;case 1:
Filter=A._GetAutoObject(A.Device.Helper).APq();break;case 2:Filter=A._GetAutoObject(
A.Device.Helper).L_();break;default:throw new Error(A1b+A._GetAutoObject(A.Device.
Device).Aci.toFixed());}var Ajr=this.AkM();if(Ajr>0){APd=A._NewObject(A.Device.Int32FilterCriterion
,0);APd.Initialize(1,4,Ajr,false);Filter.CR(APd);}if(!!this.Q)(F=this.Q,F[2].call(
F[0],Filter));this.AX.Afj(false);},OG:function(G){if(!this.AkM())this.AX.Afj(true
);this.Bb(this.AX);this.An();},Nf:function(G){this.AX.Afj(false);this.Bb(this.Ahj
);this.An();},_Init:function(aArg){C.YP._Init.call(this,aArg);C.ArU._Init.call(this.
Ahj={I:this},0);A.acg.Ap._Init.call(this.Dg={I:this},0);C.AbP._Init.call(this.AbP={
I:this},0);A.Core.BI._Init.call(this.Fq={I:this},0);A.Core.BI._Init.call(this.Fe={
I:this},0);this.__proto__=C.AQb;var B;this.H(Bun);this.AX.H(Buo);this.Uq.H(Bup);
this.Gy.Y(false);this.Ahj.H(Buq);this.Dg.H(Bur);this.AbP.Au(A._GetAutoObject(A.Device.
Device).Aci);this.Fq.Filter=6;this.Fe.Filter=7;this.IA(this.A$,-1);this.J(this.Ahj
,-1);this.J(this.Dg,-1);this.Ahj.CI(this.AbP);this.Ahj.Au([B=this.AbP,B.Cb,B.Cd]
);this.Dg.Ax(A.aaL(A.ach.Akh));this.Fq.BJ=[this,this.OG];this.Fe.BJ=[this,this.Nf
];this.Init(aArg);},_Done:function(){this.__proto__=C.YP;this.Ahj._Done();this.Dg.
_Done();this.AbP._Done();this.Fq._Done();this.Fe._Done();C.YP._Done.call(this);}
,_ReInit:function(){C.YP._ReInit.call(this);this.Ahj._ReInit();this.Dg._ReInit();
this.AbP._ReInit();this.Fq._ReInit();this.Fe._ReInit();},_Mark:function(D){var B;
C.YP._Mark.call(this,D);if((B=this.Ahj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Dg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbP)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B.
_cycle=D);},_className:"Application::HeaderSearchAnimalDriedOff"};C.AbP={Afe:null
,Init:function(aArg){var B;A.zX([this,this.Bfu],[B=A._GetAutoObject(A.Device.Device
),B.AFh,B.AJz],0);A.pe([this,this.Bfu],this);},Dx:function(){return 3;},Au:function(
E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axx(E);},ADy:function(
aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return null;return this.Afe.Atp(aIndex
);},ADA:function(aIndex){if((aIndex<0)||(aIndex>=this.Dx()))return-1;return this.
Afe.Atq(aIndex);},Bfu:function(G){this.Q=A._GetAutoObject(A.Device.Device).Aci;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.Afe._Init.call(this.Afe={I:this},0);this.__proto__=C.AbP;this.BL.Set(0,
0);this.BL.Set(1,1);this.BL.Set(2,2);this.Init(aArg);},_Done:function(){this.__proto__=
C.Cp;this.Afe._Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(
this);this.Afe._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=
this.Afe)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::FilterDriedOffSelection"
};C.AQm={Ev:null,I0:null,_Init:function(aArg){C.EF._Init.call(this,aArg);C.CG._Init.
call(this.Ev={I:this},0);A.acg.Text._Init.call(this.I0={I:this},0);this.__proto__=
C.AQm;this.H(Ov);this.Background.H(Ov);this.Ev.H(AI4);this.Ev.R(A.aaR(A.acf.A8a)
);this.Ev.A6(0x12);this.Ev.L(A.jb.Text);this.I0.A1(0x3F);this.I0.H(AI5);this.I0.
Hq(5);this.I0.A6(0x14);this.I0.R(A.aaR(A.acf.AHp));this.I0.L(A.jb.Text);this.J(this.
Ev,0);this.J(this.I0,0);this.Ev.S(A.aaL(A.fl.Ag));this.Ev.AZ(A.aaL(A.fl.HO));this.
Ev.Co(A.aaL(A.fl.Bi));this.I0.S(A.aaL(A.fl.Ag));},_Done:function(){this.__proto__=
C.EF;this.Ev._Done();this.I0._Done();C.EF._Done.call(this);},_ReInit:function(){
C.EF._ReInit.call(this);this.Ev._ReInit();this.I0._ReInit();this.Ev.R(A.aaR(A.acf.
A8a));this.I0.R(A.aaR(A.acf.AHp));this.Ev.S(A.aaL(A.fl.Ag));this.Ev.AZ(A.aaL(A.fl.
HO));this.Ev.Co(A.aaL(A.fl.Bi));this.I0.S(A.aaL(A.fl.Ag));},_Mark:function(D){var
B;C.EF._Mark.call(this,D);if((B=this.Ev)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
I0)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineMotherSelectSmall"
};C.MotherScanScreen={Kb:null,BhA:function(){if(A._GetAutoObject(A.Device.Helper
).W.NaisId>0)this.Bgf(this);else A._GetAutoObject(A.Device.Device).AV(63,true,A.
jV,0,[this,this.VF]);},Bgf:function(G){A._GetAutoObject(C.A7).FD();},VF:function(
G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if((!!At&&(At.Id===63)
)&&(At.PopupState===7))this.Bgf(this);},_Init:function(aArg){C.MC._Init.call(this
,aArg);A.acg.Text._Init.call(this.Kb={I:this},0);this.__proto__=C.MotherScanScreen;
this.Du(C.AQa);this.Jr.H(Bus);this.Jr.Ak3(2);this.AcY.Y(false);this.ASw=12;this.
Number.H(But);this.Number.R(A.aaR(A.acf.Bav));this.A6c=false;this.Kb.H(Buu);this.
Kb.Hq(5);this.Kb.LC(true);this.Kb.R(((A.aaR(A.acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.
aaR(A.acf.ACi));this.Kb.L(A.jb.Text);this.IA(this.Jr,-1);this.IA(this.I5,-1);this.
IA(this.AcY,-1);this.J(this.Kb,0);this.Kb.S(A.aaL(A.fl.Ag));},_Done:function(){this.
__proto__=C.MC;this.Kb._Done();C.MC._Done.call(this);},_ReInit:function(){C.MC._ReInit.
call(this);this.Kb._ReInit();this.Number.R(A.aaR(A.acf.Bav));this.Kb.R(((A.aaR(A.
acf.Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.ACi));this.Kb.S(A.aaL(A.fl.Ag));},_Mark:
function(D){var B;C.MC._Mark.call(this,D);if((B=this.Kb)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::MotherScanScreen"};C.AQa={_Init:function(aArg){C.ArF.
_Init.call(this,aArg);this.__proto__=C.AQa;this.DT.EG(1);},_className:"Application::HeaderScannedCowId"
};C.Jr={Ab$:null,Ab_:null,Ab9:null,QY:null,CountryToString:null,Ats:0,CT:function(
){this.An();},Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.QY.R(this.CountryToString.
LJ(A._GetAutoObject(A.Device.Converter).A8y(A._GetAutoObject(A.Device.Device).Language
))+Buv);},Ak3:function(E){if(this.Ats===E)return;this.Ats=E;var bitmap=null;var A2Z=
Buw;var A2Y=null;var A20=false;switch(E){case 0:bitmap=A.aaL(A.ach.ArS);break;case
1:{bitmap=A.aaL(A.ach.ARt);A2Z=Bux;A2Y=A.aaL(A.fl.Ak);A20=true;}break;case 2:{bitmap=
A.aaL(A.ach.ARu);A2Z=Buy;A2Y=A.aaL(A.fl.Bi);A20=true;}break;default:throw new Error(
Buz+E.toFixed());}this.Ab9.Ax(bitmap);this.Ab_.Ax(bitmap);this.Ab$.Ax(bitmap);this.
QY.H(A.abJ(this.QY.M,A2Z));this.QY.S(A2Y);this.QY.Y(A20);this.H(A.abK(this.M,bitmap.
FrameSize));},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Ab$={I:this},0);A.acg.Ap._Init.call(this.Ab_={I:this},0);A.acg.Ap._Init.
call(this.Ab9={I:this},0);A.acg.Text._Init.call(this.QY={I:this},0);A.Device.CountryToString.
_Init.call(this.CountryToString={I:this},0);this.__proto__=C.Jr;this.H(AJp);this.
Ab$.A1(0x3);this.Ab$.H(AJp);this.Ab$.L(A.jb.If);this.Ab$.Cx(2);this.Ab_.A1(0x3);
this.Ab_.H(AJp);this.Ab_.L(A.jb.Aew);this.Ab_.Cx(1);this.Ab9.A1(0x3);this.Ab9.H(
AJp);this.Ab9.L(A.jb.Text);this.Ab9.Cx(0);this.QY.A1(0x14);this.QY.H(BuA);this.QY.
L(0xFF020202);this.QY.Y(false);this.J(this.Ab$,0);this.J(this.Ab_,0);this.J(this.
Ab9,0);this.J(this.QY,0);this.Ab$.Ax(A.aaL(A.ach.ArS));this.Ab_.Ax(A.aaL(A.ach.ArS
));this.Ab9.Ax(A.aaL(A.ach.ArS));this.QY.S(A.aaL(A.fl.Ak));},_Done:function(){this.
__proto__=A.Core.P;this.Ab$._Done();this.Ab_._Done();this.Ab9._Done();this.QY._Done(
);this.CountryToString._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.
Core.P._ReInit.call(this);this.Ab$._ReInit();this.Ab_._ReInit();this.Ab9._ReInit(
);this.QY._ReInit();this.CountryToString._ReInit();this.QY.S(A.aaL(A.fl.Ak));this.
CT();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Ab$)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ab_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ab9)._cycle!=D)B._Mark(B._cycle=D);if((B=this.QY)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.CountryToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderImage"
};C.Ats={Transponder:0,BHI:1,BHJ:2};C.AP8={Ap:null,Dh:function(E){C.BT.Dh.call(this
,E);this.Ap.L(E);},_Init:function(aArg){C.BT._Init.call(this,aArg);A.acg.Ap._Init.
call(this.Ap={I:this},0);this.__proto__=C.AP8;this.Ap.H(AtT);this.J(this.Ap,0);this.
Ap.Ax(A.aaL(A.ach.APZ));},_Done:function(){this.__proto__=C.BT;this.Ap._Done();C.
BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.call(this);this.Ap._ReInit(
);},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::HeaderNewAnimalLoss"};C.SetSaveNaisIdScreen={
Iq:0,Aa4:4,Amy:function(G){C.Rr.Amy.call(this,G);if(A._GetAutoObject(A.Device.Helper
).Be1()){this.Iq=A._GetAutoObject(A.Device.Helper).W$.Id;var AiX=A._GetAutoObject(
A.Device.Helper).A8w(this.Iq,A._GetAutoObject(A.Device.Helper).W);if(AiX){A._GetAutoObject(
A.Device.Device).AV(21,true,A._GetAutoObject(A.Device.Converter).Acj(this.Iq),0,[
this,this.VF]);return;}AiX=A._GetAutoObject(A.Device.Helper).Bk8(this.Iq,A._GetAutoObject(
A.Device.Helper).W);if(AiX&&(A._GetAutoObject(A.Device.Helper).W.TransponderId!==
this.Iq)){A._GetAutoObject(A.Device.Device).AV(25,true,A._GetAutoObject(A.Device.
Converter).Ayv(this.Iq),0,[this,this.VF]);return;}this.Aa4=A._GetAutoObject(A.Device.
Helper).AR7(this.Iq);switch(this.Aa4){case 0:A._GetAutoObject(A.Device.Device).AV(
45,true,this.Iq.toFixed().length.toFixed(),0,[this,this.VF]);break;case 1:case 2:{
var BG=A._GetAutoObject(A.Device.Converter).Aox(this.Iq);A._GetAutoObject(A.Device.
Device).AV(46,true,BG.toFixed(),0,[this,this.VF]);}break;case 3:this.Bhs();break;
default:throw new Error(AIS+this.Aa4.toFixed());}}},Ez:function(G){A._GetAutoObject(
C.A7).FD();},VF:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null
);if(!!At)switch(At.PopupState){case 4:if(this.Aa4===2)this.Bhs();else A._GetAutoObject(
A.Device.Device).Ah6();break;case 5:this.Ez(this);break;default:;}},Bhs:function(
){A._GetAutoObject(A.Device.Helper).W.NB(this.Iq);if(!A._GetAutoObject(A.Device.
Helper).W.TransponderId)A._GetAutoObject(A.Device.Helper).W.ND(this.Iq);A._GetAutoObject(
A.Device.Helper).W.Cj(A._GetAutoObject(A.Device.Device).Am);A._GetAutoObject(A.Device.
Device).AV(68,true,A._GetAutoObject(A.Device.Helper).W.VisualId.toFixed(),0,null
);this.Ez(this);},_Init:function(aArg){C.Rr._Init.call(this,aArg);this.__proto__=
C.SetSaveNaisIdScreen;this.N.Y(true);this.Du(C.IV);this.Number.R(A.aaR(A.acf.Bap
));this.Jr.H(BuB);this.I5.H(BuC);this.Ak3(1);this.N.CF=[this,this.Ez];this.N.C5(
A.aaL(A.ach.E6));},_ReInit:function(){C.Rr._ReInit.call(this);this.Number.R(A.aaR(
A.acf.Bap));},_className:"Application::SetSaveNaisIdScreen"};C.AOK={L4:function(
G){C.Aro.L4.call(this,G);A.pe([this,this.BDn],this);},BDn:function(G){this.JT(this.
Ei);},_Init:function(aArg){C.Aro._Init.call(this,aArg);this.__proto__=C.AOK;},_className:
"Application::EditAnimalDataNaisIdScreen"};C.U$={Animal:null,WhereAboutsToString:
null,Ge:function(aIndex){return this.WhereAboutsToString.BU(this.C9(aIndex));},Au:
function(E){C.Cp.Au.call(this,E);if(!!this.Animal)this.Animal.NE(E);},A5P:function(
G){if(!!this.Animal)this.Q=this.Animal.WhereAbouts;else this.Q=0;A.abo([this,this.
Cb,this.Cd],0);},Me:function(E){var B;if(this.Animal===E)return;if(!!this.Animal
)A.z$([this,this.A5P],[B=this.Animal,B.AwY,B.NE],0);this.Animal=E;if(!!this.Animal
)A.zX([this,this.A5P],[B=this.Animal,B.AwY,B.NE],0);A.pe([this,this.A5P],this);}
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
};C.Ac_={Dx:function(){return 5;},_Init:function(aArg){C.U$._Init.call(this,aArg
);this.__proto__=C.Ac_;this.BL.Set(0,6);this.BL.Set(1,7);this.BL.Set(2,8);this.BL.
Set(3,9);this.BL.Set(4,10);},_className:"Application::WhereaboutsLoss"};C.Aef={AnimalIdAutoGenerationMethodToString:
null,Init:function(aArg){var B;A.zX([this,this.BdE],[B=A._GetAutoObject(A.Device.
Device),B.ATd,B.A1d],0);A.pe([this,this.BdE],this);},Dx:function(){return 2;},C9:
function(aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(
aIndex){if((aIndex<0)||(aIndex>=2))return A.jV;return this.AnimalIdAutoGenerationMethodToString.
BU(aIndex);},D0:function(A8){return A8;},H$:function(){return 1;},Au:function(E){
C.AC.Au.call(this,E);A._GetAutoObject(A.Device.Device).Aw1(E);},BdE:function(G){
this.Q=A._GetAutoObject(A.Device.Device).AgX;A.abo([this,this.Cb,this.Cd],0);},_Init:
function(aArg){C.AC._Init.call(this,aArg);A.Device.AnimalIdAutoGenerationMethodToString.
_Init.call(this.AnimalIdAutoGenerationMethodToString={I:this},0);this.__proto__=
C.Aef;this.Init(aArg);},_Done:function(){this.__proto__=C.AC;this.AnimalIdAutoGenerationMethodToString.
_Done();C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.
AnimalIdAutoGenerationMethodToString._ReInit();},_Mark:function(D){var B;C.AC._Mark.
call(this,D);if((B=this.AnimalIdAutoGenerationMethodToString)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::AnimalIDAutoAssigmentMode"};C.AHd={FQ:null
,EE:null,EartagNrAssignmentMode:null,Fq:null,Fe:null,HM:null,AX:null,Kw:null,Nv:
null,A_:0,AM:0,Init:function(aArg){},Aj:function(Ae){C.Ej.Aj.call(this,Ae);if(this.
A_===1){if(this.Ho){this.AX.FT(A.jb.CM);this.HM.CY(A.jb.CM);this.Background.L(A.
jb.CX);this.V.L(A.jb.Text);}else{this.AX.FT(A.jb.CX);this.HM.CY(A.jb.CX);this.Background.
L(A.jb.CM);this.V.L(A.jb.Text);}}else{if(this.Ho){this.AX.FT(A.jb.CM);this.HM.CY(
A.jb.CM);}else{this.AX.FT(A.jb.CX);this.HM.CY(A.jb.CX);}this.Bb(null);}this.Nv.L(
this.V.AR);},H4:function(G){C.Ej.H4.call(this,G);if(!this.A_)this.F0(this);else this.
Hg(this);},DM:function(G){var F;if(!this.N)return;switch(this.A_){case 1:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.
N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(null);(F=this.
N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=null;(F=this.N,F[1].call(
F[0])).C6(null);(F=this.N,F[1].call(F[0])).CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=
null;}break;default:this.FQ.Ald((F=this.N,F[1].call(F[0])));}},F0:function(G){this.
EA(1);},Hg:function(G){this.EA(0);},EA:function(ES){var F;if(!this.A_&&!!this.N)
this.FQ.AjZ((F=this.N,F[1].call(F[0])));this.A_=ES;if(this.A_<0)this.A_=0;else if(
this.A_>1)this.A_=1;switch(this.A_){case 0:this.Bb(null);break;case 1:{this.Bb(this.
AX);if(!this.AM)this.AX.S$(2);else this.AX.S$(7);}break;default:throw new Error(
AtV+this.A_.toFixed());}this.DM(this);this.An();},By:function(E){if(this.AM===E)
return;this.AM=E;},OG:function(G){this.ABI(2);},Nf:function(G){this.ABI(7);},ABI:
function(GD){var B;var Az2=(A.Core.P.isPrototypeOf(B=this.AW)?B:null);if(!!Az2){
var AAU=(A.Core.P.isPrototypeOf(B=this.Q0(Az2,GD,0x15))?B:null);if(!!AAU){this.Bb(
AAU);return true;}}return false;},Agq:function(G){var F;if(!this.EE||!this.EartagNrAssignmentMode
)return;switch((F=this.EartagNrAssignmentMode,F[1].call(F[0]))){case 0:this.Nv.Ax(
A._GetAutoObject(A.Device.Converter).Ann(2));break;case 1:this.Nv.Ax(A._GetAutoObject(
A.Device.Converter).Ann((F=this.EE,F[1].call(F[0]))));break;default:throw new Error(
BbK+(F=this.EartagNrAssignmentMode,F[1].call(F[0])).toFixed());}A.pe([this,this.
A5l],this);},A5l:function(G){var B;var F;if(!this.EE||!this.EartagNrAssignmentMode
){this.Kw.Afl(null);return;}switch((F=this.EartagNrAssignmentMode,F[1].call(F[0]
))){case 0:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.AnV,B.Apc]);this.Kw.
Afl([B=A._GetAutoObject(A.Device.Device),B.AFd,B.AJw]);}break;case 1:switch((F=this.
EE,F[1].call(F[0]))){case 1:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.AwO
,B.Azf]);this.Kw.Afl([B=A._GetAutoObject(A.Device.Device),B.ATj,B.A1f]);}break;case
0:{this.AX.Au([B=A._GetAutoObject(A.Device.Device),B.AwP,B.Azg]);this.Kw.Afl([B=
A._GetAutoObject(A.Device.Device),B.ATk,B.A1g]);}break;case 2:{this.AX.Au([B=A._GetAutoObject(
A.Device.Device),B.AnV,B.Apc]);this.Kw.Afl([B=A._GetAutoObject(A.Device.Device),
B.AFd,B.AJw]);}break;default:throw new Error(BuD+(F=this.EE,F[1].call(F[0])).toFixed(
));}break;default:throw new Error(BbK+(F=this.EartagNrAssignmentMode,F[1].call(F[
0])).toFixed());}},UL:function(E){if(A.aaZ(this.EE,E))return;if(!!this.EE)A.z$([
this,this.Agq],this.EE,0);this.EE=E;if(!!E)A.zX([this,this.Agq],this.EE,0);if(!!
E)A.pe([this,this.Agq],this);},AkT:function(E){if(A.aaZ(this.EartagNrAssignmentMode
,E))return;if(!!this.EartagNrAssignmentMode)A.z$([this,this.Agq],this.EartagNrAssignmentMode
,0);this.EartagNrAssignmentMode=E;if(!!E)A.zX([this,this.Agq],this.EartagNrAssignmentMode
,0);if(!!E)A.pe([this,this.Agq],this);},UF:function(){return this.AM;},_Init:function(
aArg){C.Ej._Init.call(this,aArg);A.Core.BI._Init.call(this.Fq={I:this},0);A.Core.
BI._Init.call(this.Fe={I:this},0);C.ArU._Init.call(this.HM={I:this},0);C.Awo._Init.
call(this.AX={I:this},0);C.AvE._Init.call(this.Kw={I:this},0);A.acg.Ap._Init.call(
this.Nv={I:this},0);this.__proto__=C.AHd;var B;this.H(Vh);this.V.Aq(false);this.
V.R(AtL);this.V.L(A.jb.Bm);this.Fq.Filter=6;this.Fe.Filter=7;this.HM.H(BuE);this.
AX.H(BuF);this.Nv.H(BuG);this.J(this.HM,0);this.J(this.AX,0);this.J(this.Nv,0);this.
FQ=A._NewObject(C.AeQ,0);this.Fq.BJ=[this,this.OG];this.Fe.BJ=[this,this.Nf];this.
HM.CI(this.Kw);this.HM.Au([B=this.Kw,B.Cb,B.Cd]);this.AX.Au([this,this.UF,this.By
]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ej;this.Fq._Done();this.Fe.
_Done();this.HM._Done();this.AX._Done();this.Kw._Done();this.Nv._Done();C.Ej._Done.
call(this);},_ReInit:function(){C.Ej._ReInit.call(this);this.Fq._ReInit();this.Fe.
_ReInit();this.HM._ReInit();this.AX._ReInit();this.Kw._ReInit();this.Nv._ReInit(
);},_Mark:function(D){var B;C.Ej._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.EE)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.EartagNrAssignmentMode)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Fq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Fe)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AX)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Kw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nv)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemIDAutoGeneration"};C.AOA={WQ:
null,Zx:null,Zu:null,Ux:null,Init:function(aArg){this.Bb(this.WQ);},AE7:function(
G){var Bfq=(C.AnL.isPrototypeOf(G)?G:null);if(!!Bfq)A._GetAutoObject(A.Device.Device
).AV(Bfq.AdZ,true,A.jV,0,null);},DG:function(G){if((this.Cs.CS===7)&&(this.AW===
this.Ux))A._GetAutoObject(A.Device.Device).AV(10,true,A.jV,0,null);else if((this.
Cs.CS===6)&&(this.AW===this.Ux))A._GetAutoObject(C.A7).Cc(91);C.En.DG.call(this,
G);},_Init:function(aArg){C.En._Init.call(this,aArg);C.AnL._Init.call(this.WQ={I:
this},0);C.AnL._Init.call(this.Zx={I:this},0);C.AnL._Init.call(this.Zu={I:this},
0);C.AnL._Init.call(this.Ux={I:this},0);this.__proto__=C.AOA;this.Du(C.APN);this.
WQ.H(HD);this.WQ.Af(true);this.WQ.T(A.aaR(A.acf.Ah5));this.WQ.Bh(false);this.WQ.
AdZ=79;this.Zx.H(Pr);this.Zx.Af(true);this.Zx.T(A.aaR(A.acf.BaI));this.Zx.Bh(true
);this.Zx.AdZ=77;this.Zu.H(AaE);this.Zu.Af(true);this.Zu.T(A.aaR(A.acf.A77));this.
Zu.Bh(false);this.Zu.AdZ=78;this.Ux.H(AlI);this.Ux.Af(true);this.Ux.T(A.aaR(A.acf.
About));this.Ux.Bh(true);this.Ux.AdZ=3;this.J(this.WQ,-1);this.J(this.Zx,-1);this.
J(this.Zu,-1);this.J(this.Ux,-1);this.WQ.AQ=[this,this.AE7];this.Zx.AQ=[this,this.
AE7];this.Zu.AQ=[this,this.AE7];this.Ux.AQ=[this,this.AE7];this.Init(aArg);},_Done:
function(){this.__proto__=C.En;this.WQ._Done();this.Zx._Done();this.Zu._Done();this.
Ux._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this);this.
WQ._ReInit();this.Zx._ReInit();this.Zu._ReInit();this.Ux._ReInit();this.WQ.T(A.aaR(
A.acf.Ah5));this.Zx.T(A.aaR(A.acf.BaI));this.Zu.T(A.aaR(A.acf.A77));this.Ux.T(A.
aaR(A.acf.About));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=this.WQ
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Zx)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Zu)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ux)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceInfoScreen"};C.APN={_Init:function(aArg){C.Kz.
_Init.call(this,aArg);this.__proto__=C.APN;this.Text.R(A.aaR(A.acf.Info));},_ReInit:
function(){C.Kz._ReInit.call(this);this.Text.R(A.aaR(A.acf.Info));},_className:"Application::HeaderDeviceInfoMenu"
};C.AOy={FactoryResetScope:null,UA:null,WM:null,UC:null,Init:function(aArg){this.
Bb(this.UA);A.pe([this,this.M6],this);},BlR:function(G){switch(this.FactoryResetScope.
C9(this.FactoryResetScope.Q)){case 1:A._GetAutoObject(A.Device.Device).AV(33,true
,A.jV,0,[this,this.A46]);break;case 0:A._GetAutoObject(A.Device.Device).AV(7,true
,A.jV,0,[this,this.A46]);break;case 2:A._GetAutoObject(A.Device.Device).AV(115,true
,A.jV,0,[this,this.A46]);break;default:A.ab5("%s%i",BuH,this.FactoryResetScope.Q
);}},A46:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!
!At&&(At.PopupState===7))switch(At.Id){case 7:{A._GetAutoObject(A.Device.Device).
BpX();A._GetAutoObject(A.Device.Device).AV(8,true,A.jV,0,null);A._GetAutoObject(
C.A7).Cc(37);}break;case 33:{A._GetAutoObject(A.Device.Helper).BpW();A._GetAutoObject(
A.Device.Device).Asx(0);A._GetAutoObject(A.Device.Device).Asy(0);A._GetAutoObject(
A.Device.Device).Asz(0);A._GetAutoObject(A.Device.Device).AsD(0);A._GetAutoObject(
A.Device.Device).AsE(0);A._GetAutoObject(A.Device.Device).AsF(0);A._GetAutoObject(
A.Device.Device).UJ(5);A._GetAutoObject(A.Device.Device).Axe(0);A._GetAutoObject(
A.Device.Device).Axf(0);A._GetAutoObject(A.Device.Device).Axg(0);A._GetAutoObject(
A.Device.Device).Axy(1);A._GetAutoObject(A.Device.Device).Axz(1);A._GetAutoObject(
A.Device.Device).AxA(1);A._GetAutoObject(A.Device.Device).AV(34,true,A.jV,0,null
);}break;case 115:{A._GetAutoObject(A.Device.Device).BpV();A._GetAutoObject(A.Device.
Device).AV(116,true,A.jV,0,null);A._GetAutoObject(C.A7).Cc(37);}break;default:A.
ab5("%s%e",AIT,At.Id);}},_Init:function(aArg){C.En._Init.call(this,aArg);C.FactoryResetScope.
_Init.call(this.FactoryResetScope={I:this},0);C.NA._Init.call(this.UA={I:this},0
);C.NA._Init.call(this.WM={I:this},0);C.BW._Init.call(this.UC={I:this},0);this.__proto__=
C.AOy;var B;this.Du(C.APL);this.UA.H(HD);this.UA.Af(true);this.UA.T(A.aaR(A.acf.
AC6));this.UA.Bh(false);this.UA.NC(93);this.WM.H(Pr);this.WM.Af(true);this.WM.T(
A.aaR(A.acf.Aee));this.WM.Bh(true);this.WM.NC(92);this.UC.H(A1a);this.UC.Af(true
);this.UC.Bnb(true);this.UC.T(A.aaR(A.acf.A7A));this.UC.Bh(false);this.J(this.UA
,-1);this.J(this.WM,-1);this.J(this.UC,-1);this.UA.AQ=[B=this.UA,B.NG];this.WM.AQ=[
B=this.WM,B.NG];this.UC.AQ=[this,this.BlR];this.UC.Au([B=this.FactoryResetScope,
B.Cb,B.Cd]);this.UC.CI(this.FactoryResetScope);this.Init(aArg);},_Done:function(
){this.__proto__=C.En;this.FactoryResetScope._Done();this.UA._Done();this.WM._Done(
);this.UC._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.call(this
);this.FactoryResetScope._ReInit();this.UA._ReInit();this.WM._ReInit();this.UC._ReInit(
);this.UA.T(A.aaR(A.acf.AC6));this.WM.T(A.aaR(A.acf.Aee));this.UC.T(A.aaR(A.acf.
A7A));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=this.FactoryResetScope
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UA)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.WM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UC)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::DeviceDataManagementScreen"};C.APL={_Init:function(
aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APL;this.Text.R(A.aaR(A.acf.AC7
));},_ReInit:function(){C.Kz._ReInit.call(this);this.Text.R(A.aaR(A.acf.AC7));},
_className:"Application::HeaderDeviceDatamanagementMenu"};C.ArH={Ra:null,WA:null
,_Init:function(aArg){C.Uh._Init.call(this,aArg);C.CG._Init.call(this.Ra={I:this
},0);C.CG._Init.call(this.WA={I:this},0);this.__proto__=C.ArH;this.Ra.H(BuI);this.
Ra.R(A.aaR(A.acf.BaA));this.Ra.A6(0x12);this.Ra.L(A.jb.Text);this.WA.H(BbF);this.
WA.R(A.aaR(A.acf.AoA));this.WA.L(A.jb.Text);this.J(this.Ra,0);this.J(this.WA,0);
this.Ra.S(A.aaL(A.fl.Ag));this.Ra.AZ(A.aaL(A.fl.Ak));this.Ra.Co(A.aaL(A.fl.Bi));
this.WA.S(A.aaL(A.fl.Ag));this.WA.AZ(A.aaL(A.fl.Ak));},_Done:function(){this.__proto__=
C.Uh;this.Ra._Done();this.WA._Done();C.Uh._Done.call(this);},_ReInit:function(){
C.Uh._ReInit.call(this);this.Ra._ReInit();this.WA._ReInit();this.Ra.R(A.aaR(A.acf.
BaA));this.WA.R(A.aaR(A.acf.AoA));this.Ra.S(A.aaL(A.fl.Ag));this.Ra.AZ(A.aaL(A.fl.
Ak));this.Ra.Co(A.aaL(A.fl.Bi));this.WA.S(A.aaL(A.fl.Ag));this.WA.AZ(A.aaL(A.fl.
Ak));},_Mark:function(D){var B;C.Uh._Mark.call(this,D);if((B=this.Ra)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.WA)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdAnimalInfosGenderType"
};C.AQh={Rb:null,_Init:function(aArg){C.Uh._Init.call(this,aArg);C.CG._Init.call(
this.Rb={I:this},0);this.__proto__=C.AQh;this.Rb.H(BuJ);this.Rb.R(A.aaR(A.acf.UE
));this.Rb.A6(0x12);this.Rb.L(A.jb.Text);this.J(this.Rb,0);this.Rb.S(A.aaL(A.fl.
Ag));this.Rb.AZ(A.aaL(A.fl.Ak));this.Rb.Co(A.aaL(A.fl.Bi));},_Done:function(){this.
__proto__=C.Uh;this.Rb._Done();C.Uh._Done.call(this);},_ReInit:function(){C.Uh._ReInit.
call(this);this.Rb._ReInit();this.Rb.R(A.aaR(A.acf.UE));this.Rb.S(A.aaL(A.fl.Ag)
);this.Rb.AZ(A.aaL(A.fl.Ak));this.Rb.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;
C.Uh._Mark.call(this,D);if((B=this.Rb)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::HeadlineIdAnimalInfosShortNaisId"};C.Ara={IW:null,Ab2:null,Ec:null
,Bl:function(aSize){C.Nm.Bl.call(this,aSize);this.IW.H([this.GC.M[2],0,this.GC.M[
2]+(((aSize[0]*20)/100)|0),aSize[1]]);this.Ec.H([this.IW.M[2]-1,0,this.IW.M[2]+1
,aSize[1]]);this.Ab2.H([this.IW.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Nm.
Aj.call(this,Ae);this.Ab2.L(this.GC.AR);this.IW.L(this.GC.AR);},Ci:function(Ad){
C.Nm.Ci.call(this,Ad);if(!this.AY)return;this.Hv=Ad;if(!!this.AY){var Ik=this.AY.
Ano(Ad,14);var Auu=this.AY.APu(Ad,7);this.IW.Ax(A._GetAutoObject(A.Device.Converter
).Ann(Auu));this.Ab2.Ax(A._GetAutoObject(A.Device.Converter).A6h(Ik));this.An();
}},_Init:function(aArg){C.Nm._Init.call(this,aArg);A.acg.Ap._Init.call(this.IW={
I:this},0);A.acg.Ap._Init.call(this.Ab2={I:this},0);A.acg.AL._Init.call(this.Ec={
I:this},0);this.__proto__=C.Ara;this.IW.H(BbH);this.IW.L(A.jb.Text);this.Ab2.H(BuK
);this.Ab2.L(A.jb.Text);this.Ec.H(BuL);this.Ec.L(A.jb.Bd);this.J(this.IW,0);this.
J(this.Ab2,0);this.J(this.Ec,0);this.IW.Ax(A.aaL(A.aci.T$));this.Ab2.Ax(A.aaL(A.
aci.T$));},_Done:function(){this.__proto__=C.Nm;this.IW._Done();this.Ab2._Done();
this.Ec._Done();C.Nm._Done.call(this);},_ReInit:function(){C.Nm._ReInit.call(this
);this.IW._ReInit();this.Ab2._ReInit();this.Ec._ReInit();},_Mark:function(D){var
B;C.Nm._Mark.call(this,D);if((B=this.IW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ab2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ec)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Application::CalfListAnimalInfosGenderTypeItem"};C.ANO={Z$:null,Bl:
function(aSize){C.Nm.Bl.call(this,aSize);this.Z$.H([this.GC.M[2],0,aSize[0],aSize[
1]]);},Aj:function(Ae){C.Nm.Aj.call(this,Ae);this.Z$.L(this.GC.AR);},Ci:function(
Ad){C.Nm.Ci.call(this,Ad);if(!this.AY)return;this.Hv=Ad;if(!!this.AY){var Kn=this.
AY.K2(Ad,26);if(Kn>0)this.Z$.R(A.ab2(Kn.toFixed(),5));else this.Z$.R(RH);this.An(
);}},_Init:function(aArg){C.Nm._Init.call(this,aArg);A.acg.Text._Init.call(this.
Z$={I:this},0);this.__proto__=C.ANO;this.Z$.H(BuM);this.J(this.Z$,0);this.Z$.S(A.
aaL(A.fl.Ag));},_Done:function(){this.__proto__=C.Nm;this.Z$._Done();C.Nm._Done.
call(this);},_ReInit:function(){C.Nm._ReInit.call(this);this.Z$._ReInit();this.Z$.
S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.Nm._Mark.call(this,D);if((B=this.Z$
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::CalfListAnimalInfosShortNaisIdItem"
};C.ASJ={Ap:null,Aj:function(Ae){C.Aff.Aj.call(this,Ae);this.Ap.L(this.Text.AR);
},_Init:function(aArg){C.Aff._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ap={
I:this},0);this.__proto__=C.ASJ;this.Text.H(BuN);this.Ap.H(A07);this.J(this.Ap,0
);this.Ap.Ax(A.aaL(A.ach.AcC));},_Done:function(){this.__proto__=C.Aff;this.Ap._Done(
);C.Aff._Done.call(this);},_ReInit:function(){C.Aff._ReInit.call(this);this.Ap._ReInit(
);},_Mark:function(D){var B;C.Aff._Mark.call(this,D);if((B=this.Ap)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::NaisIDReadonlyElectronic"};C.YO={Text:
null,Dg:null,AP:null,Gy:null,D4:null,A$:null,Init:function(aArg){var B;A.zX([this
,this.NL],[B=A._GetAutoObject(A.Device.Device),B.AE$,B.AJt],0);A.zV([this,this.NL
],A._GetAutoObject(A.Device.Device).Am,0);A.pe([this,this.NL],this);},Dh:function(
E){C.BT.Dh.call(this,E);this.Dg.L(E);this.Text.L(E);this.Gy.L(E);this.D4.ZM(E);}
,W2:function(E){C.BT.W2.call(this,E);this.D4.CY(E);},DY:function(G){this.D4.T(A.
_GetAutoObject(A.Device.Device).Am.B8().toFixed());},NL:function(s){this.DY(s);}
,_Init:function(aArg){C.BT._Init.call(this,aArg);C.CG._Init.call(this.Text={I:this
},0);A.acg.Ap._Init.call(this.Dg={I:this},0);A.acg.C_._Init.call(this.AP={I:this
},0);A.acg.Ap._Init.call(this.Gy={I:this},0);C.D4._Init.call(this.D4={I:this},0);
A.acg.C_._Init.call(this.A$={I:this},0);this.__proto__=C.YO;this.Text.H(BuO);this.
Text.A6(0x11);this.Dg.H(Ay3);this.AP.DE(BbB);this.AP.DO(BbC);this.AP.L(A.jb.Bd);
this.Gy.H(BuP);this.Gy.L(A.jb.CX);this.D4.A1(0x14);this.D4.H(BuQ);this.D4.ZM(A.jb.
Bm);this.D4.CY(A.jb.Rz);this.D4.Hq(2);this.A$.DE(BuR);this.A$.DO(BuS);this.A$.L(
A.jb.Bd);this.J(this.Text,0);this.J(this.Dg,0);this.J(this.AP,0);this.J(this.Gy,
0);this.J(this.D4,0);this.J(this.A$,0);this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(
A.aaL(A.fl.Ak));this.Dg.Ax(A.aaL(A.ach.Akh));this.Gy.Ax(A.aaL(A.ach.Gy));this.D4.
S(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(){this.__proto__=C.BT;this.Text.
_Done();this.Dg._Done();this.AP._Done();this.Gy._Done();this.D4._Done();this.A$.
_Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.call(this);this.
Text._ReInit();this.Dg._ReInit();this.AP._ReInit();this.Gy._ReInit();this.D4._ReInit(
);this.A$._ReInit();this.Text.S(A.aaL(A.fl.Ag));this.Text.AZ(A.aaL(A.fl.Ak));this.
D4.S(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.
Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dg)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.D4)._cycle!=D)B._Mark(B._cycle=D);if((B=this.A$)._cycle!=D)
B._Mark(B._cycle=D);},_className:"Application::HeaderAnimalList"};C.AcP={FQ:null
,J_:null,J9:null,Ak$:null,Ala:null,Rn:null,QX:null,Ab1:null,Wm:null,P8:null,P9:null
,SU:null,GA:null,GB:null,JF:null,Ame:0,Amj:0,D_:0,DX:0,A_:0,Bl:function(aSize){var
B;this.DC.H([this.HA.M[2]-10,this.HA.M[1],this.Ia.M[0]+10,this.HA.M[3]]);this.DC.
AFW((B=this.DC.M)[2]-B[0]);this.DC.HN(this.DC.Gw,true,null,null);},Aj:function(Ae
){var B;C.BW.Aj.call(this,Ae);var Fz=((Ae&0x20)===0x20);var GH=this.Bo.Bw;if(!!this.
Q)this.GK(this);if((this.A_===1)||(this.A_===2)){var A2l=this.A3l(this.A_);if(!!
A2l){this.Ab1.Y(true);this.Ab1.H(A2l.M);this.Ab1.L(this.V.AR);this.Wm.Y(true);this.
Wm.H(A2l.M);}else{this.Ab1.Y(false);this.Wm.Y(false);}this.HA.Y(false);this.Ia.Y(
false);}else{this.Ab1.Y(false);this.Wm.Y(false);this.HA.Y(Fz||GH);this.Ia.Y(Fz||
GH);}},QM:function(G){if(!!this.Q){if(this.FM===1)A.pe([this,this.Vx],this);else
if(this.FM===4)A.pe([this,this.A1E],this);else if(this.FM===5)A.pe([this,this.A1C
],this);}C.BW.QM.call(this,G);},Km:function(G){switch(this.A_){case 0:C.BW.Km.call(
this,G);break;case 2:break;default:this.AdT(this);}},Kh:function(G){switch(this.
A_){case 0:C.BW.Kh.call(this,G);break;default:this.AiP(this);}},A2Q:function(G){
var F;if(this.A_===1){var BR=this.D_;this.D_=this.D_-10;if(this.D_<this.Amj)this.
D_=this.Amj;if(this.D_<A._GetAutoObject(A.Device.Device).Ac6)this.D_=A._GetAutoObject(
A.Device.Device).Ac6;if(this.DX!==BR){if(!!this.J_)(F=this.J_,F[2].call(F[0],this.
D_));A.abo(this.J_,0);}}if(this.A_===2){var BR=this.DX;this.DX=this.DX-10;if(this.
DX<this.D_)this.DX=this.D_;if(this.DX!==BR){if(!!this.J9)(F=this.J9,F[2].call(F[
0],this.DX));A.abo(this.J9,0);}}this.DM(this);this.An();},A1C:function(s){this.A2Q(
s);},Amw:function(G){this.FM=5;this.An();if(this.Bo.Bw){A.pe([this,this.A1C],this
);this.Bo.Aq(false);}this.Bo.Aq(true);},A3s:function(G){var F;if(this.A_===1){var
BR=this.D_;this.D_=this.D_+10;if(this.D_>this.DX)this.D_=this.DX;if(this.D_!==BR
){if(!!this.J_)(F=this.J_,F[2].call(F[0],this.D_));A.abo(this.J_,0);}}if(this.A_===
2){var BR=this.DX;this.DX=this.DX+10;if(this.DX>this.Ame)this.DX=this.Ame;if(this.
DX!==BR){if(!!this.J9)(F=this.J9,F[2].call(F[0],this.DX));A.abo(this.J9,0);}}this.
DM(this);this.An();},A1E:function(s){this.A3s(s);},Amx:function(G){this.FM=4;this.
An();if(this.Bo.Bw){A.pe([this,this.A1E],this);this.Bo.Aq(false);}this.Bo.Aq(true
);return;},Vx:function(G){this.EA(this.A_+1);},AdT:function(G){this.FM=1;this.An(
);if(this.Bo.Bw){A.pe([this,this.Vx],this);this.Bo.Aq(false);}this.Bo.Aq(true);}
,GK:function(G){},Af7:function(s){this.GK(s);},DM:function(G){var F;if(!this.N)return;
switch(this.A_){case 1:{(F=this.N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N
,F[1].call(F[0])).HB(A.jV);(F=this.N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.
N,F[1].call(F[0])).Cu(null);(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(
F[0])).Cf=null;(F=this.N,F[1].call(F[0])).C6(A.aaL(A.ach.AeX));(F=this.N,F[1].call(
F[0])).CU(A.jV);(F=this.N,F[1].call(F[0])).Ce=[this,this.Vx];}break;case 2:{(F=this.
N,F[1].call(F[0])).C5(A.aaL(A.ach.E6));(F=this.N,F[1].call(F[0])).HB(A.jV);(F=this.
N,F[1].call(F[0])).CF=[this,this.Hg];(F=this.N,F[1].call(F[0])).Cu(A.aaL(A.ach.Anu
));(F=this.N,F[1].call(F[0])).E8(A.jV);(F=this.N,F[1].call(F[0])).Cf=[this,this.
AiP];(F=this.N,F[1].call(F[0])).C6(null);(F=this.N,F[1].call(F[0])).CU(A.jV);(F=
this.N,F[1].call(F[0])).Ce=null;}break;default:this.FQ.Ald((F=this.N,F[1].call(F[
0])));}},A$u:function(E){if(A.aaZ(this.J_,E))return;if(!!this.J_)A.z$([this,this.
A4S],this.J_,0);this.J_=E;if(!!this.J_)A.zX([this,this.A4S],this.J_,0);A.pe([this
,this.A4S],this);},A4S:function(G){var F;this.D_=(F=this.J_,F[1].call(F[0]));this.
An();},A$t:function(E){if(A.aaZ(this.J9,E))return;if(!!this.J9)A.z$([this,this.A4R
],this.J9,0);this.J9=E;if(!!this.J9)A.zX([this,this.A4R],this.J9,0);A.pe([this,this.
A4R],this);},A4R:function(G){var F;this.DX=(F=this.J9,F[1].call(F[0]));this.An();
},F0:function(G){this.EA(1);},Hg:function(G){this.EA(0);},EA:function(ES){var F;
if(!this.A_)this.FQ.AjZ((F=this.N,F[1].call(F[0])));this.A_=ES;if((this.A_<0)||(
this.A_>2))this.A_=0;this.DM(this);this.GB.Bw=!!this.A_;this.GA.Bw=!!this.A_;this.
An();},AiP:function(G){if(this.A_>1)this.EA(this.A_-1);},A45:function(G){},Azo:function(
s){this.A45(s);},A4E:function(G){},BcQ:function(s){this.A4E(s);},A3l:function(At3
){return null;},_Init:function(aArg){C.BW._Init.call(this,aArg);A.acg.AL._Init.call(
this.Ak$={I:this},0);A.acg.AL._Init.call(this.Ala={I:this},0);A.acg.AL._Init.call(
this.Rn={I:this},0);A.acg.Ap._Init.call(this.QX={I:this},0);A.acg.AL._Init.call(
this.Ab1={I:this},0);A.acg.BY._Init.call(this.Wm={I:this},0);A.acg.Text._Init.call(
this.P8={I:this},0);A.acg.Text._Init.call(this.P9={I:this},0);A.acg.Text._Init.call(
this.SU={I:this},0);A.Core.BI._Init.call(this.GA={I:this},0);A.Core.BI._Init.call(
this.GB={I:this},0);A.Core.BI._Init.call(this.JF={I:this},0);this.__proto__=C.AcP;
this.H(Af4);this.T(A.aaR(A.acf.Ar9));this.Background.H(Af4);this.V.H(BC);this.V.
R(A.aaR(A.acf.AHy));this.V.A6(0x12);this.Ak$.H(BuT);this.Ak$.L(A.jb.Gn);this.Ala.
H(BuU);this.Ala.L(A.jb.If);this.Rn.H(BuV);this.Rn.L(A.jb.E5);this.QX.H(BuW);this.
Ab1.H(BuX);this.Wm.H(BuY);this.Wm.NF(3);this.Wm.L(A.jb.AW);this.Wm.Y(false);this.
P8.H(BuZ);this.P8.Hq(8);this.P8.Jk(true);this.P8.A6(0x11);this.P8.L(0xFF000000);
this.P9.H(Bu0);this.P9.Hq(8);this.P9.Jk(true);this.P9.A6(0x11);this.P9.L(0xFF000000
);this.SU.H(Bu1);this.SU.Jk(false);this.SU.A6(0x12);this.SU.L(0xFF000000);this.GA.
Filter=5;this.GA.Bw=false;this.GB.Filter=4;this.GB.Bw=false;this.JF.Filter=1;this.
IA(this.V,-1);this.IA(this.DC,-2);this.J(this.Ak$,-1);this.J(this.Ala,-1);this.J(
this.Rn,-1);this.J(this.QX,-1);this.J(this.Ab1,-1);this.J(this.Wm,-1);this.J(this.
P8,-1);this.J(this.P9,0);this.J(this.SU,0);this.QX.Ax(A.aaL(A.ach.AEa));this.P8.
S(A.aaL(A.fl.Ag));this.P9.S(A.aaL(A.fl.Ag));this.SU.S(A.aaL(A.fl.Ak));this.GA.BJ=[
this,this.Amw];this.GA.D3=[this,this.A1C];this.GB.BJ=[this,this.Amx];this.GB.D3=[
this,this.A1E];this.JF.BJ=[this,this.AdT];this.FQ=A._NewObject(C.AeQ,0);},_Done:
function(){this.__proto__=C.BW;this.Ak$._Done();this.Ala._Done();this.Rn._Done();
this.QX._Done();this.Ab1._Done();this.Wm._Done();this.P8._Done();this.P9._Done();
this.SU._Done();this.GA._Done();this.GB._Done();this.JF._Done();C.BW._Done.call(
this);},_ReInit:function(){C.BW._ReInit.call(this);this.Ak$._ReInit();this.Ala._ReInit(
);this.Rn._ReInit();this.QX._ReInit();this.Ab1._ReInit();this.Wm._ReInit();this.
P8._ReInit();this.P9._ReInit();this.SU._ReInit();this.GA._ReInit();this.GB._ReInit(
);this.JF._ReInit();this.T(A.aaR(A.acf.Ar9));this.V.R(A.aaR(A.acf.AHy));this.P8.
S(A.aaL(A.fl.Ag));this.P9.S(A.aaL(A.fl.Ag));this.SU.S(A.aaL(A.fl.Ak));},_Mark:function(
D){var B;C.BW._Mark.call(this,D);if((B=this.FQ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.J_)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.J9)&&((B=
B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ak$)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ala)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Rn)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.QX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Wm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P8
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P9)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.SU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GA)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.GB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.JF)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::SettingsItemThresholds"};C.FP={Yf:null,AcQ:
null,AoE:0,AoF:0,Dx:function(){if(!this.Yf)return 0;return this.Yf.M0;},C9:function(
aIndex){if(!this.Yf||(aIndex>=this.Yf.M0))return-1;return this.Yf.Get(aIndex);},
Ge:function(aIndex){return this.A7R().BU(this.C9(aIndex));},D0:function(A8){if(!
this.Yf)return-1;return this.Yf.Av3(A8);},H$:function(){if(!this.Yf)return-1;return this.
Yf.H$();},Aob:function(E){if(this.AoE===E)return;this.AoE=E;A.pe([this,this.AWz]
,this);},A1x:function(Ar){this.Aob(Ar);},Aoc:function(E){if(this.AoF===E)return;
this.AoF=E;A.pe([this,this.AWA],this);},A1y:function(Ar){this.Aoc(Ar);},AWA:function(
G){A.abo([this,this.ATK,this.A1y],0);},AWz:function(G){A.abo([this,this.ATJ,this.
A1x],0);},A7R:function(){return this.AcQ;},ATJ:function(){return this.AoE;},ATK:
function(){return this.AoF;},_Init:function(aArg){C.AC._Init.call(this,aArg);A.Device.
AnimalTypeToString._Init.call(this.AcQ={I:this},0);this.__proto__=C.FP;},_Done:function(
){this.__proto__=C.AC;this.AcQ._Done();C.AC._Done.call(this);},_ReInit:function(
){C.AC._ReInit.call(this);this.AcQ._ReInit();},_Mark:function(D){var B;C.AC._Mark.
call(this,D);if((B=this.Yf)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AcQ)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalThresholds"};C.ANi={Init:
function(aArg){A.zV([this,this.Bgs],A._GetAutoObject(A.Device.Helper).U2,0);A.zV([
this,this.Bgq],A._GetAutoObject(A.Device.Helper).U1,0);this.Bgs(this);this.Bgq(this
);},Au:function(E){C.FP.Au.call(this,E);this.Aoc(A._GetAutoObject(A.Device.Helper
).U2.Get(this.D0(E)));this.Aob(A._GetAutoObject(A.Device.Helper).U1.Get(this.D0(
E)));},Aob:function(E){if(this.AoE===E)return;C.FP.Aob.call(this,E);A._GetAutoObject(
A.Device.Helper).U1.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).U1.
Cj();},Aoc:function(E){if(this.AoF===E)return;C.FP.Aoc.call(this,E);A._GetAutoObject(
A.Device.Helper).U2.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).U2.
Cj();},Bgs:function(G){this.AoF=A._GetAutoObject(A.Device.Helper).U2.Get(this.D0(
this.Q));A.pe([this,this.AWA],this);},Bgq:function(G){this.AoE=A._GetAutoObject(
A.Device.Helper).U1.Get(this.D0(this.Q));A.pe([this,this.AWz],this);},_Init:function(
aArg){C.FP._Init.call(this,aArg);this.__proto__=C.ANi;this.Yf=A._GetAutoObject(A.
Device.Helper).Aek;this.Init(aArg);},_className:"Application::AnimalThresholdsTemperatures"
};C.ANj={Ag2:null,ACx:0,ACv:0,Init:function(aArg){A.zV([this,this.BgF],A._GetAutoObject(
A.Device.Helper).AfV,0);A.zV([this,this.BgD],A._GetAutoObject(A.Device.Helper).AfU
,0);A.zV([this,this.BgB],A._GetAutoObject(A.Device.Helper).AfT,0);A.zV([this,this.
BgH],A._GetAutoObject(A.Device.Helper).AfW,0);this.BgF(this);this.BgD(this);this.
BgB(this);this.BgH(this);},Au:function(E){C.FP.Au.call(this,E);this.Aoc(A._GetAutoObject(
A.Device.Helper).AfV.Get(this.D0(E)));this.Aob(A._GetAutoObject(A.Device.Helper).
AfU.Get(this.D0(E)));this.ATP(A._GetAutoObject(A.Device.Helper).AfT.Get(this.D0(
E)));this.ATR(A._GetAutoObject(A.Device.Helper).AfW.Get(this.D0(E)));},Aob:function(
E){if(this.AoE===E)return;C.FP.Aob.call(this,E);A._GetAutoObject(A.Device.Helper
).AfU.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfU.Cj();},Aoc:function(
E){if(this.AoF===E)return;C.FP.Aoc.call(this,E);A._GetAutoObject(A.Device.Helper
).AfV.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfV.Cj();},A7R:function(
){return this.Ag2;},BgF:function(G){this.AoF=A._GetAutoObject(A.Device.Helper).AfV.
Get(this.D0(this.Q));A.pe([this,this.AWA],this);},BgD:function(G){this.AoE=A._GetAutoObject(
A.Device.Helper).AfU.Get(this.D0(this.Q));A.pe([this,this.AWz],this);},ATR:function(
E){if(this.ACx===E)return;this.ACx=E;A._GetAutoObject(A.Device.Helper).AfW.Set(this.
D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfW.Cj();A.pe([this,this.Ba_],this
);},ATP:function(E){if(this.ACv===E)return;this.ACv=E;A._GetAutoObject(A.Device.
Helper).AfT.Set(this.D0(this.Q),E);A._GetAutoObject(A.Device.Helper).AfT.Cj();A.
pe([this,this.Ba9],this);},Ba9:function(G){A.abo([this,this.A9D,this.ATP],0);},Ba_:
function(G){A.abo([this,this.A9F,this.ATR],0);},BgB:function(G){this.ACv=A._GetAutoObject(
A.Device.Helper).AfT.Get(this.D0(this.Q));A.pe([this,this.Ba9],this);},BgH:function(
G){this.ACx=A._GetAutoObject(A.Device.Helper).AfW.Get(this.D0(this.Q));A.pe([this
,this.Ba_],this);},A9F:function(){return this.ACx;},A9D:function(){return this.ACv;
},_Init:function(aArg){C.FP._Init.call(this,aArg);A.Device.Ag2._Init.call(this.Ag2={
I:this},0);this.__proto__=C.ANj;this.Yf=A._GetAutoObject(A.Device.Helper).Ag3;this.
Init(aArg);},_Done:function(){this.__proto__=C.FP;this.Ag2._Done();C.FP._Done.call(
this);},_ReInit:function(){C.FP._ReInit.call(this);this.Ag2._ReInit();},_Mark:function(
D){var B;C.FP._Mark.call(this,D);if((B=this.Ag2)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::AnimalThresholdsWeightGain"};C.AM1={R7:null,Init:function(
aArg){var B;A.zX([this,this.Aja],[B=this.AnimalType,B.Cb,B.Cd],0);A.pe([this,this.
Aja],this);this.Bb(this.R7);},Bk:function(E){C.Jd.Bk.call(this,E);this.R7.By(this.
It.AM);},Aja:function(G){A._GetAutoObject(A.Device.Device).Axh(this.AnimalType.Q
);},_Init:function(aArg){C.Jd._Init.call(this,aArg);C.T5._Init.call(this.R7={I:this
},0);this.__proto__=C.AM1;var B;this.It.Aq(false);this.It.Af(false);this.It.Y(false
);this.R7.H(Aza);this.R7.Af(true);this.R7.MS(14);this.R7.Afw(0);this.R7.Oj(0);this.
J(this.R7,-4);this.R7.AQ=[this,this.AA1];this.R7.Au([B=this.AnimalType,B.Cb,B.Cd
]);this.R7.CI(this.AnimalType);this.Init(aArg);},_Done:function(){this.__proto__=
C.Jd;this.R7._Done();C.Jd._Done.call(this);},_ReInit:function(){C.Jd._ReInit.call(
this);this.R7._ReInit();},_Mark:function(D){var B;C.Jd._Mark.call(this,D);if((B=
this.R7)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::AnimalEvaluationFilterScreen"
};C.T5={Filter:null,Eg:0,TableId:0,Operator:1,CT:function(){var F;this.TO((F=this.
Filter,F[1].call(F[0])).DH(this.Eg,this.Operator));},Bl:function(aSize){var B;C.
BW.Bl.call(this,aSize);this.V.H([10,0,((B=this.M)[2]-B[0])-10,40]);this.HA.H(Aif
);this.Ia.H([aSize[0]-40,40,aSize[0],80]);this.DC.H([this.HA.M[2]-5,this.HA.M[1]
,this.Ia.M[0]+5,this.HA.M[3]]);this.DC.AFW((B=this.DC.M)[2]-B[0]);this.DC.HN(this.
DC.Gw,true,null,null);},Bk:function(E){if(A.aaZ(this.Filter,E))return;if(!!this.
Filter)A.z$([this,this.Mv],this.Filter,0);this.Filter=E;if(!!E)A.zX([this,this.Mv
],E,0);A.pe([this,this.Mv],this);},Mv:function(G){var F;if(!!this.Filter&&!!(F=this.
Filter,F[1].call(F[0])))this.TO((F=this.Filter,F[1].call(F[0])).DH(this.Eg,this.
Operator));else this.TO(null);},Afw:function(E){if(this.TableId===E)return;this.
TableId=E;A.pe([this,this.Mv],this);},MS:function(E){if(this.Eg===E)return;this.
Eg=E;A.pe([this,this.Mv],this);},TO:function(AI){this.T(A._GetAutoObject(A.Device.
Helper).Anp(this.TableId,this.Eg));this.An();},Oj:function(E){if(this.Operator===
E)return;this.Operator=E;A.pe([this,this.Mv],this);},_Init:function(aArg){C.BW._Init.
call(this,aArg);this.__proto__=C.T5;this.H(KN);this.V.A6(0x11);this.V.Co(A.aaL(A.
fl.Bi));},_ReInit:function(){C.BW._ReInit.call(this);this.V.Co(A.aaL(A.fl.Bi));this.
CT();},_Mark:function(D){var B;C.BW._Mark.call(this,D);if((B=this.Filter)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::BaseGroupFilterItem"
};C.ASS={FI:null,L0:null,DZ:null,Z:null,Ei:null,Cq:null,CJ:null,Dc:null,Gq:null,
Eh:null,Da:null,B1:null,Bx:null,Ay:null,Breed:null,Js:null,AnimalType:null,Gender:
null,PL:null,K_:null,Jq:null,K3:null,AmN:null,KX:0,Nn:0,A5c:false,Init:function(
aArg){var B;A.zX([this,this.BCf],[B=A._GetAutoObject(A.Device.Device),B.AFe,B.AJx
],0);A.zV([this,this.AuG],this.L0,0);A.zX([this,this.AuG],[B=A._GetAutoObject(A.
Device.Device),B.AwX,B.Azk],0);A.zX([this,this.GK],[B=A._GetAutoObject(A.Device.
Device),B.AFe,B.AJx],0);A.zV([this,this.GK],this.L0,0);A.zX([this,this.Aja],this.
B1.Q,0);A.pe([this,this.Aja],this);A.pe([this,this.Bf7],this);A.pe([this,this.AuG
],this);A.pe([this,this.GK],this);A.pe([this,this.A4F],this);},Bb:function(E){C.
AB.Bb.call(this,E);A.pe([this,this.AqM],this);A.pe([this,this.DM],this);},Aj:function(
Ae){var F;C.AB.Aj.call(this,Ae);if(!!(F=this.Ei.Q,F[1].call(F[0])))this.Ei.An1(A.
jb.E5);else this.Ei.An1(A.jb.Gn);if(A._GetAutoObject(A.Device.Device).Ae$){if(!!(
F=this.Cq.Dn,F[1].call(F[0])))this.Cq.An1(A.jb.E5);else this.Cq.An1(A.jb.Gn);}else
this.Cq.An1(A.jb.Rz);A.pe([this,this.DM],this);},DG:function(G){var B;C.AB.DG.call(
this,G);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HN(this.AW,true,null,null
);},L4:function(G){if(A._GetAutoObject(A.Device.Device).Am.Lr())A._GetAutoObject(
A.Device.Device).AV(41,true,A._GetAutoObject(A.Device.Device).Am.HP().toFixed(),
0,null);A._GetAutoObject(A.Device.Helper).W.Gu();A._GetAutoObject(A.Device.Helper
).AqY(A._GetAutoObject(A.Device.Helper).W);this.Aqe();},CD:function(G){C.AB.CD.call(
this,G);A._GetAutoObject(A.Device.Device).AF3(0);},E7:function(G){C.AB.E7.call(this
,G);this.Jq.Aq(false);A._GetAutoObject(A.Device.Device).UP(false);},Ez:function(
G){A._GetAutoObject(A.Device.Helper).W.E9();A._GetAutoObject(C.A7).FD();},Fo:function(
G){var B;this.Ay.MR((B=this.Z.De(0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);
this.Ay.MT(-this.Z.Bs[1]);},AuG:function(G){var F,Cv;if(!!A._GetAutoObject(A.Device.
Device).OverlayMenu)return;this.AqM(this);this.An();if((this.AW===this.Ei)&&!!(F=
this.Ei.Q,F[1].call(F[0]))){if(A._GetAutoObject(A.Device.Device).Am.AeH(26,(F=this.
Ei.Q,F[1].call(F[0])))){A._GetAutoObject(A.Device.Device).AV(21,true,A._GetAutoObject(
A.Device.Converter).Acj((F=this.Ei.Q,F[1].call(F[0]))),0,[this,this.A4t]);(F=this.
Ei.Q,F[2].call(F[0],0));A.pe([this,this.A4s],this);return;}else if(A._GetAutoObject(
A.Device.Device).Ae$)this.JT(this.Cq);}var Bfj=!!(F=this.Ei.Q,F[1].call(F[0]))&&(
!A._GetAutoObject(A.Device.Device).Ae$||!!(Cv=this.Cq.Dn,Cv[1].call(Cv[0])));if(
this.L0.APp()>0){if((this.AW===this.Cq)&&Bfj)this.Bb(this.Z.Ua(this.Cq,0x415));return;
}if((A._GetAutoObject(A.Device.Device).Ae$&&(this.AW===this.Cq))&&!!(F=this.Cq.Dn
,F[1].call(F[0])))this.JT(this.Ei);if(Bfj)this.Bd1(this);},AdR:function(G){A._GetAutoObject(
A.Device.Device).Dr(13);},Ajn:function(){var F;this.FI.Cj(A._GetAutoObject(A.Device.
Device).Am);if(this.L0.MO(23)){if(A._GetAutoObject(A.Device.Device).Bt.Lr())A._GetAutoObject(
A.Device.Device).AV(50,true,A._GetAutoObject(A.Device.Device).Bt.HP().toFixed(),
0,null);else{var Mp=A._GetAutoObject(A.Device.Device).Am.L9(0,this.FI.Id);A._GetAutoObject(
A.Device.Device).Ta(Mp);var B3=A._NewObject(A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(
this.FI.Id);B3.OnSetBodyWeight(this.KX);B3.OnSetTimestamp(this.FI.DateOfBirth);B3.
Cj(A._GetAutoObject(A.Device.Device).Bt);}}if(this.L0.MO(18)){if(A._GetAutoObject(
A.Device.Device).Bt.Lr())A._GetAutoObject(A.Device.Device).AV(50,true,A._GetAutoObject(
A.Device.Device).Bt.HP().toFixed(),0,null);else{var Mp=A._GetAutoObject(A.Device.
Device).Am.L9(0,this.FI.Id);A._GetAutoObject(A.Device.Device).Ta(Mp);var B3=A._NewObject(
A.Device.Rating,0);B3.Gu();B3.OnSetAnimalId(this.FI.Id);B3.OnSetBodyWeight(this.
Nn);B3.OnSetTimestamp(A._GetAutoObject(A.Device.Helper).Dq());B3.Cj(A._GetAutoObject(
A.Device.Device).Bt);}}A._GetAutoObject(A.Device.Device).W4(65280);this.Jq.Aq(true
);(F=A._GetAutoObject(A.Device.Device),F.AF3(F.Awv+1));this.A5c=true;A.pe([this,
this.AqM],this);this.Aqe();},GK:function(G){this.Cq.AUr(A._GetAutoObject(A.Device.
Device).Ae$);A._GetAutoObject(A.Device.Helper).JI(this.B1,this.L0.MO(14));A._GetAutoObject(
A.Device.Helper).JI(this.Da,this.L0.MO(23));A._GetAutoObject(A.Device.Helper).JI(
this.CJ,this.L0.MO(32));A._GetAutoObject(A.Device.Helper).JI(this.Eh,this.L0.MO(
18));A._GetAutoObject(A.Device.Helper).JI(this.Dc,this.L0.MO(7));A._GetAutoObject(
A.Device.Helper).JI(this.Gq,this.L0.MO(34));A._GetAutoObject(A.Device.Helper).JI(
this.Bx,this.L0.MO(22));this.K3.Y(!this.L0.APp());var O;var Aa=null;var ApW=this.
AW;for(O=0;O<this.L0.Age.Ns();O++){Aa=this.BA7(this.L0.Age.OY(O));if(!!Aa)this.ZY(
Aa);}this.JT(ApW);A._GetAutoObject(A.Device.Helper).AN$(this.Z);A.pe([this,this.
A4F],this);this.An();},Afi:function(E){if(this.KX===E)return;this.KX=E;A.abo([this
,this.AwI,this.Afi],0);},AhO:function(E){if(this.Nn===E)return;this.Nn=E;A.abo([
this,this.AnT,this.AhO],0);},Bd1:function(G){this.FI.Gu();A._GetAutoObject(A.Device.
Helper).AqY(this.FI);this.FI.Rl(A._GetAutoObject(A.Device.Helper).W.DateOfBirth);
this.FI.NB(A._GetAutoObject(A.Device.Helper).W.NaisId);this.FI.S5(A._GetAutoObject(
A.Device.Helper).AM2(0,this.FI));this.FI.O7(true);if(this.L0.MO(14))this.FI.EG(A.
_GetAutoObject(A.Device.Helper).W.AnimalType);if(this.L0.MO(32))this.FI.Oh(A._GetAutoObject(
A.Device.Helper).W.Breed);if(this.L0.MO(7))this.FI.J7(A._GetAutoObject(A.Device.
Helper).W.Gender);if(this.L0.MO(34))this.FI.NE(A._GetAutoObject(A.Device.Helper).
W.WhereAbouts);if(this.L0.MO(22))this.FI.ND(A._GetAutoObject(A.Device.Helper).W.
TransponderId);var AlV=A._GetAutoObject(A.Device.Helper).A2E(this.FI,0,A._GetAutoObject(
A.Device.Device).Am);if(!AlV)this.Ajn();else A._GetAutoObject(A.Device.Helper).AK2(
this.FI,AlV,0,0,[this,this.Aqk]);},Aqe:function(){A._GetAutoObject(A.Device.Helper
).W.NB(0);A._GetAutoObject(A.Device.Helper).W.ND(0);if(A._GetAutoObject(A.Device.
Device).Ae$)A._GetAutoObject(A.Device.Helper).W.Rl(0);this.Afi(0);this.AhO(0);this.
JT(this.Ei);this.An();},Aqk:function(G){var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!At)return;switch(At.Id){case 22:case 21:case 48:this.Aqe();break;
case 43:this.JT(this.Ei);break;case 41:break;default:A.ab5("%s%e",AtJ,At.Id);}},
JT:function(Ah){this.Bb(Ah);this.Z.HN(Ah,true,null,null);this.Z.VV(null,null);},
Bf7:function(G){this.Eh.AhR(A._GetAutoObject(A.Device.Helper).W.Aie(1));this.AuG(
this);},Aja:function(G){this.Da.AhR(A._GetAutoObject(A.Device.Helper).AbR(this.AnimalType.
Q));},A4F:function(G){var B;var BDl=this.Ay.Background.Ft();var width=(BDl?((B=this.
M)[2]-B[0])-((B=this.Ay.M)[2]-B[0]):(B=this.M)[2]-B[0]);var Aa;var XP=this.Z.Ua(
null,0x401);while(!!XP&&(((B=XP)?B.__proto__:null)!==A.Core.Z)){Aa=(C.Pe.isPrototypeOf(
XP)?XP:null);if(!!Aa)Aa.H(A.abL(Aa.M,width));XP=this.Z.Ua(XP,0x1);}},BA7:function(
AaI){var Aa=null;switch(AaI){case 14:Aa=this.B1;break;case 32:Aa=this.CJ;break;case
23:Aa=this.Da;break;case 7:Aa=this.Dc;break;case 18:Aa=this.Eh;break;case 34:Aa=
this.Gq;break;case 22:Aa=this.Bx;break;default:A.ab5("%s%e",Bu2,AaI);}return Aa;
},BCf:function(G){var F;if(A._GetAutoObject(A.Device.Device).Ae$)A._GetAutoObject(
A.Device.Helper).W.Rl(0);else if(!(F=this.Cq.Dn,F[1].call(F[0])))A._GetAutoObject(
A.Device.Helper).W.Rl(A._GetAutoObject(A.Device.Helper).Dq()-A._GetAutoObject(A.
Device.Helper).Ana(A._GetAutoObject(A.Device.Device).Aec));this.AuG(this);},AqM:
function(G){var B;var AK5=A.jV;var AzG=A.jb.CM;var Beh=A.jb.AW;this.AmN.Ayl(this
);if(this.A5c){this.A5c=false;AK5=A._GetAutoObject(A.Device.Helper).M1(A.aaR(A.acf.
BqS),NK,A._GetAutoObject(A.Device.Converter).Acj(this.FI.NaisId));A.pe([B=this.AmN
,B.StartTimer],this);AzG=A.jb.E5;Beh=A.jb.Text;}else if((this.AW===this.Ei)&&!A.
_GetAutoObject(A.Device.Helper).W.NaisId)AK5=A.aaR(A.acf.AVr);else if((this.AW===
this.Cq)&&!A._GetAutoObject(A.Device.Helper).W.DateOfBirth)AK5=A.aaR(A.acf.Bp8);
this.K3.T(AK5);this.K3.Bnn(AzG);this.K3.A_T(Beh);},A4t:function(G){var At=(A.Device.
PopupContext.isPrototypeOf(G)?G:null);if(!!At){if(At.PopupState===4)A._GetAutoObject(
A.Device.Device).Yk();else if(At.Id===105){if(At.PopupState===8)A._GetAutoObject(
A.Device.Device).Yk();else if(At.PopupState===7){A._GetAutoObject(C.A7).Cc(76);A.
_GetAutoObject(A.Device.Device).Yk();}}}else A._GetAutoObject(A.Device.Device).Yk(
);},A4s:function(G){A._GetAutoObject(A.Device.Device).Aq6();},DM:function(G){var
B;if(!this.L0.APp()){this.N.Lo.C1(255);if(this.AW===this.Ei){this.N.C6(A.aaL(A.ach.
Edit));this.N.Ce=[B=this.Ei,B.F0];}else if(this.AW===this.Cq){this.N.C6(A.aaL(A.
ach.Edit));this.N.Ce=[B=this.Cq,B.F0];}else{this.N.C6(null);this.N.Ce=null;}}else{
this.N.C6(A.aaL(A.ach.Anv));if((this.Ei.Arb===A.jb.Gn)||(this.Cq.Arb===A.jb.Gn)){
this.N.Lo.C1(100);this.N.Ce=null;}else{this.N.Lo.C1(255);this.N.Ce=[this,this.Bd1
];}}},Amt:function(G){A._GetAutoObject(C.A7).Cc(32);},AwI:function(){return this.
KX;},AnT:function(){return this.Nn;},_Init:function(aArg){C.AB._Init.call(this,aArg
);A.acg.AL._Init.call(this.DZ={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);
C.AVF._Init.call(this.Ei={I:this},0);C.AVB._Init.call(this.Cq={I:this},0);C.Aya.
_Init.call(this.CJ={I:this},0);C.BW._Init.call(this.Dc={I:this},0);C.Atf._Init.call(
this.Gq={I:this},0);C.Ali._Init.call(this.Eh={I:this},0);C.Ali._Init.call(this.Da={
I:this},0);C.BW._Init.call(this.B1={I:this},0);C.Ar_._Init.call(this.Bx={I:this}
,0);C.Ay._Init.call(this.Ay={I:this},0);C.Breed._Init.call(this.Breed={I:this},0
);C.Va._Init.call(this.Js={I:this},0);C.AnimalType._Init.call(this.AnimalType={I:
this},0);C.Gender._Init.call(this.Gender={I:this},0);A.Device.Nl._Init.call(this.
PL={I:this},0);A.Device.K_._Init.call(this.K_={I:this},0);A.Device.T6._Init.call(
this.Jq={I:this},0);C.AHx._Init.call(this.K3={I:this},0);A.Core.Timer._Init.call(
this.AmN={I:this},0);this.__proto__=C.ASS;var B;this.Background.L(A.jb.CX);this.
N.Y(true);this.Eo.Aq(false);this.Du(C.AP7);this.DZ.A1(0x3F);this.DZ.H(Fi);this.DZ.
L(A.jb.CM);this.Z.H(Fi);this.Z.J6(9);this.Ei.H(Aza);this.Ei.Af(true);this.Ei.T(A.
aaR(A.acf.ADf));this.Ei.AUr(true);this.Ei.AGk(false);this.Cq.H(A1a);this.Cq.Af(true
);this.Cq.T(A.aaR(A.acf.AeB));this.Cq.AUr(true);this.Cq.AGf(true);this.CJ.H(AtH);
this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.Dc.H(AtH);this.Dc.Af(true);this.
Dc.T(A.aaR(A.acf.AfL));this.Gq.H(BbL);this.Gq.Af(true);this.Gq.T(A.aaR(A.acf.Js)
);this.Eh.H(Bu3);this.Eh.Af(true);this.Eh.T(A.aaR(A.acf.Nn));this.Eh.Gh(1000);this.
Eh.EZ(999000);this.Eh.AhR(A._GetAutoObject(A.Device.Helper).AbR(this.AnimalType.
Q));this.Da.H(BbL);this.Da.Af(true);this.Da.T(A.aaR(A.acf.KX));this.Da.Gh(1000);
this.Da.EZ(99000);this.Da.AhR(A._GetAutoObject(A.Device.Helper).AbR(this.AnimalType.
Q));this.B1.H(Ao4);this.B1.Af(true);this.B1.T(A.aaR(A.acf.AfQ));this.Bx.H(Bu4);this.
Bx.Af(true);this.Bx.T(A.aaR(A.acf.Ac2));this.Bx.AkV(((A.aaR(A.acf.Ok)+A.aaR(A.acf.
Colon))+CK)+A.aaR(A.acf.Ale));this.Bx.AkW(A.aaR(A.acf.Afg));this.Ay.H(ID);this.Jq.
B5=false;this.Jq.Cy=true;this.Jq.HT(1);this.Jq.Fu(1000);this.Jq.UM(0);this.K3.H(
AaF);this.K3.Af(true);this.K3.An1(A.jb.Text);this.AmN.Qe(3000);this.J(this.DZ,0);
this.J(this.Z,0);this.J(this.Ei,0);this.J(this.Cq,0);this.J(this.CJ,0);this.J(this.
Dc,0);this.J(this.Gq,0);this.J(this.Eh,0);this.J(this.Da,0);this.J(this.B1,0);this.
J(this.Bx,0);this.J(this.Ay,0);this.J(this.K3,0);this.N.CF=[this,this.Ez];this.N.
Cf=[this,this.AdR];this.N.C5(A.aaL(A.ach.E6));this.N.Cu(A.aaL(A.ach.AeZ));this.Z.
Eq=[this,this.Fo];this.Ei.FU([this,this.D2,this.Gv]);this.Ei.Au([B=A._GetAutoObject(
A.Device.Helper).W,B.AnW,B.NB]);this.Ei.AFR([this,this.AuG]);this.Ei.AUd([this,this.
A4s]);this.Ei.AUe([this,this.A4t]);this.Cq.FU([this,this.D2,this.Gv]);this.Cq.Acv([
B=A._GetAutoObject(A.Device.Helper).W,B.AwL,B.Rl]);this.Cq.O0=[this,this.Bf7];this.
Cq.AUd([this,this.A4s]);this.Cq.AUe([this,this.A4t]);this.CJ.FU([this,this.D2,this.
Gv]);this.CJ.Lz([B=this.CJ,B.F0]);this.CJ.KF(A.aaL(A.ach.Edit));this.CJ.Au([B=this.
Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed);this.CJ.An2(this.PL);this.Dc.Au([B=this.
Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.Gq.FU([this,this.D2,this.Gv]);this.
Gq.Lz([B=this.Gq,B.F0]);this.Gq.KF(A.aaL(A.ach.Edit));this.Gq.Au([B=this.Js,B.Cb
,B.Cd]);this.Gq.CI(this.Js);this.Gq.An2(this.K_);this.Eh.Au([this,this.AnT,this.
AhO]);this.Da.Au([this,this.AwI,this.Afi]);this.B1.Au([B=this.AnimalType,B.Cb,B.
Cd]);this.B1.CI(this.AnimalType);this.Bx.AQ=[this,this.Amt];this.Bx.Lz([this,this.
Amt]);this.Bx.KF(A.aaL(A.ach.AcC));this.Bx.Au([B=A._GetAutoObject(A.Device.Helper
).W,B.AnY,B.ND]);this.Ay.BoG([this,this.A4F]);this.Breed.Me(A._GetAutoObject(A.Device.
Helper).W);this.Js.Me(A._GetAutoObject(A.Device.Helper).W);this.AnimalType.Me(A.
_GetAutoObject(A.Device.Helper).W);this.Gender.Me(A._GetAutoObject(A.Device.Helper
).W);this.FI=A._NewObject(A.Device.Animal,0);this.L0=A._GetAutoObject(C.AmV);this.
Jq.Q=[B=A._GetAutoObject(A.Device.Device),B.ATF,B.A1t];this.AmN.MV=[this,this.AqM
];this.Init(aArg);},_Done:function(){this.__proto__=C.AB;this.DZ._Done();this.Z.
_Done();this.Ei._Done();this.Cq._Done();this.CJ._Done();this.Dc._Done();this.Gq.
_Done();this.Eh._Done();this.Da._Done();this.B1._Done();this.Bx._Done();this.Ay.
_Done();this.Breed._Done();this.Js._Done();this.AnimalType._Done();this.Gender._Done(
);this.PL._Done();this.K_._Done();this.Jq._Done();this.K3._Done();this.AmN._Done(
);C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(this);this.DZ._ReInit(
);this.Z._ReInit();this.Ei._ReInit();this.Cq._ReInit();this.CJ._ReInit();this.Dc.
_ReInit();this.Gq._ReInit();this.Eh._ReInit();this.Da._ReInit();this.B1._ReInit(
);this.Bx._ReInit();this.Ay._ReInit();this.Breed._ReInit();this.Js._ReInit();this.
AnimalType._ReInit();this.Gender._ReInit();this.PL._ReInit();this.K_._ReInit();this.
Jq._ReInit();this.K3._ReInit();this.AmN._ReInit();this.Ei.T(A.aaR(A.acf.ADf));this.
Cq.T(A.aaR(A.acf.AeB));this.CJ.T(A.aaR(A.acf.Breed));this.Dc.T(A.aaR(A.acf.AfL));
this.Gq.T(A.aaR(A.acf.Js));this.Eh.T(A.aaR(A.acf.Nn));this.Da.T(A.aaR(A.acf.KX));
this.B1.T(A.aaR(A.acf.AfQ));this.Bx.T(A.aaR(A.acf.Ac2));this.Bx.AkV(((A.aaR(A.acf.
Ok)+A.aaR(A.acf.Colon))+CK)+A.aaR(A.acf.Ale));this.Bx.AkW(A.aaR(A.acf.Afg));},_Mark:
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
D);if((B=this.AmN)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::NewAnimalsMassRecording"
};C.Ate={SX:null,_Init:function(aArg){C.SetTransponderScreen._Init.call(this,aArg
);C.CG._Init.call(this.SX={I:this},0);this.__proto__=C.Ate;this.N.CU(A.aaR(A.acf.
A7r));this.Number.H(Bu5);this.Jr.H(Bu6);this.I5.H(Bu7);this.Ak3(2);this.BdY=false;
this.Be_=true;this.Be$=false;this.SX.H(Bu8);this.SX.R(A.aaR(A.acf.BaH));this.SX.
L(A.jb.Text);this.J(this.SX,0);this.N.CF=null;this.N.Ce=[this,this.AJD];this.N.C5(
null);this.SX.S(A.aaL(A.fl.Ag));this.SX.AZ(A.aaL(A.fl.Ak));this.SX.Co(A.aaL(A.fl.
Bi));},_Done:function(){this.__proto__=C.SetTransponderScreen;this.SX._Done();C.
SetTransponderScreen._Done.call(this);},_ReInit:function(){C.SetTransponderScreen.
_ReInit.call(this);this.SX._ReInit();this.N.CU(A.aaR(A.acf.A7r));this.SX.R(A.aaR(
A.acf.BaH));this.SX.S(A.aaL(A.fl.Ag));this.SX.AZ(A.aaL(A.fl.Ak));this.SX.Co(A.aaL(
A.fl.Bi));},_Mark:function(D){var B;C.SetTransponderScreen._Mark.call(this,D);if((
B=this.SX)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SetTransponderCancellableScreen"
};C.AEs={Cw:null,FT:function(E){if(this.Nq===E)return;C.HQ.FT.call(this,E);this.
Cw.CY(E);},YM:function(HF){var B9=null;switch(HF){case-1:case 0:B9=this.Gd;break;
case 1:B9=this.Cw;break;case 2:B9=this.G5;break;default:A.ab5("%s",Aip);}return B9;
},_Init:function(aArg){C.HQ._Init.call(this,aArg);C.DI._Init.call(this.Cw={I:this
},0);this.__proto__=C.AEs;this.H(Bu9);this.Cw.H(Bbo);this.Gd.H(Bu_);this.J(this.
Cw,-2);this.Cw.Dl=[this,this.G0];},_Done:function(){this.__proto__=C.HQ;this.Cw.
_Done();C.HQ._Done.call(this);},_ReInit:function(){C.HQ._ReInit.call(this);this.
Cw._ReInit();},_Mark:function(D){var B;C.HQ._Mark.call(this,D);if((B=this.Cw)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber3"};C.Atf={G8:null
,Bl:function(aSize){C.Pb.Bl.call(this,aSize);this.V.H(A.abN(this.V.M,this.G8.M[0
]));},Aj:function(Ae){C.Pb.Aj.call(this,Ae);if(this.Ho)this.G8.FT(A.jb.CM);else this.
G8.FT(A.jb.CX);},A3d:function(){this.Bb(this.G8);},_Init:function(aArg){C.Pb._Init.
call(this,aArg);C.HQ._Init.call(this.G8={I:this},0);this.__proto__=C.Atf;this.G8.
H(Bu$);this.J(this.G8,0);this.G8.Au([this,this.ATu,this.AF_]);},_Done:function(){
this.__proto__=C.Pb;this.G8._Done();C.Pb._Done.call(this);},_ReInit:function(){C.
Pb._ReInit.call(this);this.G8._ReInit();},_Mark:function(D){var B;C.Pb._Mark.call(
this,D);if((B=this.G8)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::SettingsItemGroupNumbered2"
};C.Aya={G8:null,Bl:function(aSize){C.Pb.Bl.call(this,aSize);this.V.H(A.abN(this.
V.M,this.G8.M[0]));},Aj:function(Ae){C.Pb.Aj.call(this,Ae);if(this.Ho)this.G8.FT(
A.jb.CM);else this.G8.FT(A.jb.CX);},A3d:function(){this.Bb(this.G8);},_Init:function(
aArg){C.Pb._Init.call(this,aArg);C.AEs._Init.call(this.G8={I:this},0);this.__proto__=
C.Aya;this.G8.A1(0x18);this.G8.H(Bva);this.J(this.G8,0);this.G8.Au([this,this.ATu
,this.AF_]);},_Done:function(){this.__proto__=C.Pb;this.G8._Done();C.Pb._Done.call(
this);},_ReInit:function(){C.Pb._ReInit.call(this);this.G8._ReInit();},_Mark:function(
D){var B;C.Pb._Mark.call(this,D);if((B=this.G8)._cycle!=D)B._Mark(B._cycle=D);},
_className:"Application::SettingsItemGroupNumbered3"};C.AcR={ScreenTypeToString:
null,Dx:function(){return 4;},Ge:function(aIndex){if((aIndex<0)||(aIndex>=96))return A.
jV;return this.ScreenTypeToString.BU(this.C9(aIndex));},_Init:function(aArg){C.Cp.
_Init.call(this,aArg);A.Device.ScreenTypeToString._Init.call(this.ScreenTypeToString={
I:this},0);this.__proto__=C.AcR;this.BL.Set(0,3);this.BL.Set(1,35);this.BL.Set(2
,34);this.BL.Set(3,43);},_Done:function(){this.__proto__=C.Cp;this.ScreenTypeToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
ScreenTypeToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((
B=this.ScreenTypeToString)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::StartScreenType"
};C.AWV={K3:null,HL:null,L8:null,IT:null,KT:A.jV,Aq3:false,ALZ:false,A3y:false,Init:
function(aArg){var B;A.zX([this,this.BgA],[B=A._GetAutoObject(A.Device.Device),B.
UI,B.Vp],0);A.pe([this,this.BgA],this);A.pe([this,this.AqM],this);},W0:function(
G){this.AgU();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.Settings),[this,this.A4K]);A.
_GetAutoObject(C.B4).F$();this.AMP();A._GetAutoObject(C.B4).N0(A.aaR(A.acf.LinkTransponder
));A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).N0(A.aaR(A.acf.ASi)+A.aaR(
A.acf.Colon));A._GetAutoObject(A.Device.Device).Dr(6);},DG:function(G){},H4:function(
G){if((this.Aq3===false)||!this.KT.length){C.MB.H4.call(this,G);return;}if(!this.
KT.length)this.L8.MJ=true;var FO=A._GetAutoObject(A.Device.Ak7).BgR(this.KT);this.
KT=A.jV;if(!FO){if((this.KT.length<13)&&!A._GetAutoObject(A.Device.Device).O$)A.
_GetAutoObject(A.Device.Device).AV(105,true,A.jV,0,[this,this.S1]);else A._GetAutoObject(
A.Device.Device).AV(103,true,A.jV,0,[this,this.S1]);A.pe([this,this.W1],this);return;
}if(A._GetAutoObject(A.Device.Helper).Blm(FO)){A.pe([this,this.Bay],this);A.pe([
this,this.AaH],this);}else{A._GetAutoObject(A.Device.Device).AV(117,true,A.jV,0,[
this,this.S1]);A.pe([this,this.W1],this);}},CD:function(G){C.MB.CD.call(this,G);
if(this.A3y){this.A3y=false;A.pe([this,this.A1z],this);}},AgD:function(G){if(this.
Aq3&&(this.KT.length>0)){A.pe([this,this.AlM],this);return;}C.MB.AgD.call(this,G
);this.A$0(true);},AbT:function(){return C.ACI;},AbU:function(){return C.AD3;},Rp:
function(G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper
).A75(Math.max(A._GetAutoObject(A.Device.Device).Awx,A._GetAutoObject(A.Device.Helper
).A7Y(A._GetAutoObject(A.Device.Device).Am))));},HV:function(G){C.MB.HV.call(this
,G);if((((A._GetAutoObject(A.Device.Converter).Tm(A._GetAutoObject(A.Device.Device
).O$)===10)&&this.ALZ)&&!!this.Bg.AY)&&!this.Bg.AY.B8()){this.N.Cu(null);this.N.
E8(A.aaR(A.acf.No));this.N.Cf=[this,this.BCt];this.N.C6(null);this.N.CU(A.aaR(A.
acf.Yes));this.N.Ce=[this,this.BCu];}else if(A._GetAutoObject(A.Device.Helper).AR5(
)){this.N.Cu(A.aaL(A.ach.ArM));this.N.Cf=null;this.N.E8(A.jV);this.N.IY.C1(100);
}else if(this.AkF()===false){this.N.Cu(A._GetAutoObject(A.Device.Converter).AjP(
A._GetAutoObject(A.Device.Converter).AMK(this.Mc.ADE())));this.N.Cf=[this,this.AaH
];this.N.E8(A.jV);}this.N.O8(false);this.N.O9(false);},Aa5:function(G){C.MB.Aa5.
call(this,G);this.Bh0(this);},AgG:function(){A._GetAutoObject(C.A7).Cc(86);},ABA:
function(G){var aFilter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();var Azu=
aFilter.DH(26,4);if(!!Azu){aFilter.MZ(Azu);A._GetAutoObject(A.Device.Device).Am.
Bk(aFilter);if(!!this.Bg)this.Bg.GX(0);}},A7W:function(){return C.AQc;},Bhd:function(
){var B;var Filter;var FilterCriterion;if(!!A._GetAutoObject(A.Device.Device).Am.
Filter){Filter=A._GetAutoObject(A.Device.Device).Am.Filter.Fc();FilterCriterion=(
A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.DH(26,4))?B:null);if(
!!FilterCriterion)Filter.MZ(FilterCriterion);A._GetAutoObject(A.Device.Device).Am.
Bk(Filter);}},A4K:function(G){A._GetAutoObject(A.Device.Device).Dr(0);this.A3y=true;
A._GetAutoObject(C.A7).Cc(89);},AL5:function(G){if(A._GetAutoObject(A.Device.Converter
).Tm(A._GetAutoObject(A.Device.Device).O$)===10){if(this.ALZ){this.Dm(A.aaR(A.acf.
BpM));this.Bg.N7.S(A.aaL(A.fl.Bi));}else{this.Dm(A.aaR(A.acf.AE1));this.Bg.N7.S(
A.aaL(A.fl.Ag));}}else this.Dm(A.aaR(A.acf.AE1));},A$0:function(E){if(this.ALZ===
E)return;this.ALZ=E;A.pe([this,this.Apd],this);A.pe([this,this.AL5],this);},BCu:
function(G){A._GetAutoObject(C.A7).Acy(90);},BCt:function(G){this.A$0(false);},BgA:
function(G){this.Bh0(this);},Bnf:function(E){if(this.Aq3===E)return;this.Aq3=E;A.
pe([this,this.Aal],this);A.pe([this,this.AqM],this);},AqM:function(G){this.K3.Y(
this.Aq3);if(this.Aq3)this.A$l(BbM);else this.A$l(Af1);},AA6:function(G){if(this.
KT.length<17)this.KT=this.KT+String.fromCharCode(this.HL.Dz);},AwF:function(G){if((
this.IT.Dz===0x0D)||(this.IT.Dz===0x0A))this.H4(this);else this.IT.MJ=true;},W1:
function(G){A._GetAutoObject(A.Device.Device).Aq6();A.ab5("%s",Bvb);},S1:function(
G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At){if(At.PopupState===
4)A._GetAutoObject(A.Device.Device).Yk();else if(At.Id===105){if(At.PopupState===
8)A._GetAutoObject(A.Device.Device).Yk();else if(At.PopupState===7){A._GetAutoObject(
C.A7).Cc(76);A._GetAutoObject(A.Device.Device).Yk();}}}else A._GetAutoObject(A.Device.
Device).Yk();},Bh0:function(G){this.Bnf(A._GetAutoObject(A.Device.Helper).AR5()&&(
A._GetAutoObject(A.Device.Device).Am.B8()>0));},_Init:function(aArg){C.MB._Init.
call(this,aArg);C.AHx._Init.call(this.K3={I:this},0);A.Core.BI._Init.call(this.HL={
I:this},0);A.Core.BI._Init.call(this.L8={I:this},0);A.Core.BI._Init.call(this.IT={
I:this},0);this.__proto__=C.AWV;this.Du(C.ADU);this.Dm(A.aaR(A.acf.AE1));this.K3.
H(Ao4);this.K3.T(A.aaR(A.acf.AVr));this.K3.An1(A.jb.Text);this.K3.A_T(A.jb.AW);this.
HL.Filter=143;this.L8.Filter=149;this.IT.Filter=145;this.J(this.K3,0);this.AT$(A.
_GetAutoObject(C.AyG));this.HL.BJ=[this,this.AA6];this.L8.BJ=[this,this.AlM];this.
IT.BJ=[this,this.AwF];this.Init(aArg);},_Done:function(){this.__proto__=C.MB;this.
K3._Done();this.HL._Done();this.L8._Done();this.IT._Done();C.MB._Done.call(this);
},_ReInit:function(){C.MB._ReInit.call(this);this.K3._ReInit();this.HL._ReInit();
this.L8._ReInit();this.IT._ReInit();this.Dm(A.aaR(A.acf.AE1));this.K3.T(A.aaR(A.
acf.AVr));},_Mark:function(D){var B;C.MB._Mark.call(this,D);if((B=this.K3)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.HL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
L8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IT)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::YoungNoTransponderListScreen"};C.AWU={_Init:function(aArg
){C.Jd._Init.call(this,aArg);this.__proto__=C.AWU;this.JK.Aq(false);this.JK.Af(false
);this.JK.Y(false);},_className:"Application::YoungNoTransponderListFilterScreen"
};C.ARX={SN:null,Q:null,A9d:0,Nq:0,Init:function(aArg){this.AUc(6);},Au:function(
E){if(A.aaZ(this.Q,E))return;this.Q=E;if(!!this.SN)this.SN.Au(E);},AUc:function(
E){if(this.A9d===E)return;this.A9d=E;var X;switch(E){case 2:X=A._NewObject(C.HQ,
0);break;case 3:X=A._NewObject(C.AEs,0);break;case 4:X=A._NewObject(C.ARU,0);break;
case 5:X=A._NewObject(C.ARV,0);break;case 6:X=A._NewObject(C.Awo,0);break;default:{
X=null;A.ab5("%s%i",Bvc,E);}}this.Bog(X);},Bog:function(E){if(this.SN===E)return;
if(!!this.SN){this.SN.Au(null);this.HU(this.SN);}this.SN=E;if(!!this.SN){this.SN.
Au(this.Q);this.J(this.SN,0);}},FT:function(E){if(this.Nq===E)return;this.Nq=E;if(
!!this.SN)this.SN.FT(E);},S$:function(GD){if(!!this.SN)this.SN.S$(GD);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);this.__proto__=C.ARX;this.H(AyQ);this.Init(
aArg);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.SN)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
},_className:"Application::InputNumberVariable_32"};C.ARU={CZ:null,Cw:null,FT:function(
E){if(this.Nq===E)return;C.HQ.FT.call(this,E);this.Cw.CY(E);this.CZ.CY(E);},YM:function(
HF){var B9=null;switch(HF){case-1:case 0:B9=this.Gd;break;case 1:B9=this.Cw;break;
case 2:B9=this.CZ;break;case 3:B9=this.G5;break;default:A.ab5("%s",Aip);}return B9;
},_Init:function(aArg){C.HQ._Init.call(this,aArg);C.DI._Init.call(this.CZ={I:this
},0);C.DI._Init.call(this.Cw={I:this},0);this.__proto__=C.ARU;this.H(Bvd);this.G5.
H(AlL);this.CZ.H(Bbp);this.Cw.H(Bbq);this.Gd.H(Bbr);this.J(this.CZ,-2);this.J(this.
Cw,-2);this.CZ.Dl=[this,this.G0];this.Cw.Dl=[this,this.G0];},_Done:function(){this.
__proto__=C.HQ;this.CZ._Done();this.Cw._Done();C.HQ._Done.call(this);},_ReInit:function(
){C.HQ._ReInit.call(this);this.CZ._ReInit();this.Cw._ReInit();},_Mark:function(D
){var B;C.HQ._Mark.call(this,D);if((B=this.CZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Cw)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::InputNumber4"
};C.ADo={Tn:null,Aj:function(Ae){C.AbQ.Aj.call(this,Ae);this.Tn.L(this.V.AR);},_Init:
function(aArg){C.AbQ._Init.call(this,aArg);C.CG._Init.call(this.Tn={I:this},0);this.
__proto__=C.ADo;this.V.Y(false);this.AX.H(Bve);this.AX.AUc(4);this.Tn.H(Bvf);this.
Tn.R(A.aaR(A.acf.Kv));this.Tn.L(A.jb.Bm);this.J(this.Tn,0);this.Tn.S(A.aaL(A.fl.
Ag));this.Tn.AZ(A.aaL(A.fl.Ak));this.Tn.Co(null);},_Done:function(){this.__proto__=
C.AbQ;this.Tn._Done();C.AbQ._Done.call(this);},_ReInit:function(){C.AbQ._ReInit.
call(this);this.Tn._ReInit();this.Tn.R(A.aaR(A.acf.Kv));this.Tn.S(A.aaL(A.fl.Ag)
);this.Tn.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.AbQ._Mark.call(this,D);
if((B=this.Tn)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::FilterItemNumericAge"
};C.Md={Zj:null,Ut:null,AR:0,A8u:false,L:function(E){if(this.AR===E)return;this.
AR=E;this.Zj.L(this.AR);this.Ut.L(this.AR);},A$h:function(E){var B;if(this.A8u===
E)return;this.A8u=E;if(E){this.Zj.Y(true);this.Ut.DE([this.Ut.EH[0],(((B=this.M)[
3]-B[1])/2)|0]);}else{this.Zj.Y(false);this.Ut.DE([this.Ut.EH[0],(B=this.M)[3]-B[
1]]);}},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.C_._Init.call(
this.Zj={I:this},0);A.acg.C_._Init.call(this.Ut={I:this},0);this.__proto__=C.Md;
this.H(A08);this.Zj.A1(0x2D);this.Zj.DE(Aim);this.Zj.DO(BbN);this.Zj.L(A.jb.Text
);this.Ut.A1(0x36);this.Ut.DE(BbN);this.Ut.DO(Bvg);this.Ut.L(A.jb.Text);this.AR=
A.jb.Text;this.J(this.Zj,0);this.J(this.Ut,0);},_Done:function(){this.__proto__=
A.Core.P;this.Zj._Done();this.Ut._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Zj._ReInit();this.Ut._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Zj)._cycle!=D)B._Mark(B._cycle=D
);if((B=this.Ut)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MenuTreeElement"
};C.AVi={ST:null,P1:null,Dc:null,B1:null,CJ:null,GU:null,AnimalType:null,WeightRecordingScope:
null,Gender:null,Breed:null,PL:null,Va:null,K_:null,Ji:null,D5:null,Init:function(
aArg){A.zX([this,this.Avo],this.B1.Q,0);A.zX([this,this.ANH],this.CJ.Q,0);A.zX([
this,this.Bsf],this.ST.Q,0);A.zX([this,this.Av1],this.Dc.Q,0);A.zX([this,this.AWR
],this.GU.Q,0);},Avo:function(G){var F;A._GetAutoObject(A.Device.Device).EG((F=this.
B1.Q,F[1].call(F[0])));},Bsf:function(G){var F;A._GetAutoObject(A.Device.Device).
AxT((F=this.ST.Q,F[1].call(F[0])));},Av1:function(G){var F;A._GetAutoObject(A.Device.
Device).J7((F=this.Dc.Q,F[1].call(F[0])));},AWR:function(G){var F;A._GetAutoObject(
A.Device.Device).NE((F=this.GU.Q,F[1].call(F[0])));},ANH:function(G){var F;A._GetAutoObject(
A.Device.Device).Oh((F=this.CJ.Q,F[1].call(F[0])));},_Init:function(aArg){C.Ch._Init.
call(this,aArg);C.BW._Init.call(this.ST={I:this},0);C.IB._Init.call(this.P1={I:this
},0);C.BW._Init.call(this.Dc={I:this},0);C.BW._Init.call(this.B1={I:this},0);C.Aya.
_Init.call(this.CJ={I:this},0);C.Atf._Init.call(this.GU={I:this},0);C.AnimalType.
_Init.call(this.AnimalType={I:this},0);C.WeightRecordingScope._Init.call(this.WeightRecordingScope={
I:this},0);C.Gender._Init.call(this.Gender={I:this},0);C.Breed._Init.call(this.Breed={
I:this},0);A.Device.Nl._Init.call(this.PL={I:this},0);C.Va._Init.call(this.Va={I:
this},0);A.Device.K_._Init.call(this.K_={I:this},0);C.Z6._Init.call(this.Ji={I:this
},0);C.D5._Init.call(this.D5={I:this},0);this.__proto__=C.AVi;var B;this.Jl((A.aaR(
A.acf.As4)+Ay0)+A.aaR(A.acf.Aj4));this.ST.H(Aio);this.ST.Af(true);this.ST.T(A.aaR(
A.acf.Bbi));this.ST.Bh(true);this.ST.By(0);this.P1.H(AyO);this.P1.Af(true);this.
P1.Y(true);this.P1.T(A.aaR(A.acf.Aec));this.P1.Gh(0);this.P1.EZ(99);this.P1.I2(A.
aaR(A.acf.Kv));this.P1.Jm(A.aaR(A.acf.GO));this.Dc.H(AaF);this.Dc.Af(true);this.
Dc.T(A.aaR(A.acf.AfL));this.Dc.Bh(true);this.Dc.By(0);this.B1.H(AlJ);this.B1.Af(
true);this.B1.T(A.aaR(A.acf.AfQ));this.B1.Bh(true);this.B1.By(0);this.CJ.H(Adc);
this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.Breed));this.CJ.Bh(false);this.GU.H(Adc);
this.GU.Af(true);this.GU.T(A.aaR(A.acf.Js));this.GU.Bh(true);this.AnimalType.Au(
A._GetAutoObject(A.Device.Device).AnimalType);this.WeightRecordingScope.Au(A._GetAutoObject(
A.Device.Device).WeightRecordingScope);this.Gender.Au(A._GetAutoObject(A.Device.
Device).Gender);this.Breed.Au(A._GetAutoObject(A.Device.Device).Breed);this.Va.Au(
A._GetAutoObject(A.Device.Device).WhereAbouts);this.Ji.H(Bvh);this.Ji.Af(true);this.
Ji.T(A.aaR(A.acf.AGQ));this.Ji.Bh(false);this.J(this.ST,0);this.J(this.P1,0);this.
J(this.Dc,0);this.J(this.B1,0);this.J(this.CJ,0);this.J(this.GU,0);this.J(this.Ji
,0);this.ST.Au([B=this.WeightRecordingScope,B.Cb,B.Cd]);this.ST.CI(this.WeightRecordingScope
);this.P1.Au([B=A._GetAutoObject(A.Device.Device),B.A9w,B.Bb_]);this.Dc.Au([B=this.
Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.B1.Au([B=this.AnimalType,B.Cb,B.
Cd]);this.B1.CI(this.AnimalType);this.CJ.FU([this,this.D2,this.Gv]);this.CJ.Lz([
B=this.CJ,B.F0]);this.CJ.KF(A.aaL(A.ach.Edit));this.CJ.Au([B=this.Breed,B.Cb,B.Cd
]);this.CJ.CI(this.Breed);this.CJ.An2(this.PL);this.GU.FU([this,this.D2,this.Gv]
);this.GU.Lz([B=this.GU,B.F0]);this.GU.KF(A.aaL(A.ach.Edit));this.GU.Au([B=this.
Va,B.Cb,B.Cd]);this.GU.CI(this.Va);this.GU.An2(this.K_);this.Ji.FU([this,this.D2
,this.Gv]);this.Ji.KF(A.aaL(A.ach.Edit));this.Ji.CI(this.D5);this.Ji.Afu([B=A._GetAutoObject(
A.Device.Device),B.AwS,B.Bcn]);this.Init(aArg);},_Done:function(){this.__proto__=
C.Ch;this.ST._Done();this.P1._Done();this.Dc._Done();this.B1._Done();this.CJ._Done(
);this.GU._Done();this.AnimalType._Done();this.WeightRecordingScope._Done();this.
Gender._Done();this.Breed._Done();this.PL._Done();this.Va._Done();this.K_._Done(
);this.Ji._Done();this.D5._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch.
_ReInit.call(this);this.ST._ReInit();this.P1._ReInit();this.Dc._ReInit();this.B1.
_ReInit();this.CJ._ReInit();this.GU._ReInit();this.AnimalType._ReInit();this.WeightRecordingScope.
_ReInit();this.Gender._ReInit();this.Breed._ReInit();this.PL._ReInit();this.Va._ReInit(
);this.K_._ReInit();this.Ji._ReInit();this.D5._ReInit();this.Jl((A.aaR(A.acf.As4
)+Ay0)+A.aaR(A.acf.Aj4));this.ST.T(A.aaR(A.acf.Bbi));this.P1.T(A.aaR(A.acf.Aec));
this.P1.I2(A.aaR(A.acf.Kv));this.P1.Jm(A.aaR(A.acf.GO));this.Dc.T(A.aaR(A.acf.AfL
));this.B1.T(A.aaR(A.acf.AfQ));this.CJ.T(A.aaR(A.acf.Breed));this.GU.T(A.aaR(A.acf.
Js));this.Ji.T(A.aaR(A.acf.AGQ));},_Mark:function(D){var B;C.Ch._Mark.call(this,
D);if((B=this.ST)._cycle!=D)B._Mark(B._cycle=D);if((B=this.P1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.GU
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.WeightRecordingScope)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.PL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Va)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.K_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ji)._cycle!=D)
B._Mark(B._cycle=D);if((B=this.D5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RegistrationPresettingsSettingsScreen"
};C.AVh={Q7:null,FF:null,Iw:null,Db:null,Do:null,EO:null,AutoRegistrationMode:null
,Aef:null,Init:function(aArg){var B;A.zX([this,this.BiB],this.Q7.Q,0);A.zX([this
,this.BfR],[B=A._GetAutoObject(A.Device.Device),B.ATd,B.A1d],0);A.zX([this,this.
AdS],[B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm],0);A.zX([this,this.AdS],[B=
A._GetAutoObject(A.Device.Device),B.UH,B.Vn],0);A.pe([this,this.BfR],this);A.pe([
this,this.AdS],this);},BiB:function(G){var F;A._GetAutoObject(A.Device.Device).Aw4((
F=this.Q7.Q,F[1].call(F[0])));},BfR:function(G){switch(A._GetAutoObject(A.Device.
Device).AgX){case 0:A._GetAutoObject(A.Device.Helper).JI(this.Iw,true);break;case
1:A._GetAutoObject(A.Device.Helper).JI(this.Iw,false);break;default:throw new Error(
Bvi+A._GetAutoObject(A.Device.Device).AgX.toFixed());}},AdS:function(G){var F,Cv;
if(((F=this.Db.Q,F[1].call(F[0]))+(Cv=this.Do.Q,Cv[1].call(Cv[0])))>12)(Cv=this.
Do.Q,Cv[2].call(Cv[0],12-(F=this.Db.Q,F[1].call(F[0]))));},_Init:function(aArg){
C.Ch._Init.call(this,aArg);C.BW._Init.call(this.Q7={I:this},0);C.BW._Init.call(this.
FF={I:this},0);C.AHd._Init.call(this.Iw={I:this},0);C.IB._Init.call(this.Db={I:this
},0);C.IB._Init.call(this.Do={I:this},0);C.Awy._Init.call(this.EO={I:this},0);C.
AutoRegistrationMode._Init.call(this.AutoRegistrationMode={I:this},0);C.Aef._Init.
call(this.Aef={I:this},0);this.__proto__=C.AVh;var B;this.Jl(A.aaR(A.acf.Aq2));this.
Q7.H(Aza);this.Q7.Af(true);this.Q7.T(A.aaR(A.acf.Aq2));this.Q7.Bh(false);this.Q7.
Gh(-1);this.Q7.EZ(1);this.FF.H(Vj);this.FF.Af(true);this.FF.Y(true);this.FF.T(A.
aaR(A.acf.AqZ));this.FF.Bh(true);this.Iw.H(AaF);this.Iw.Af(true);this.Iw.Y(true);
this.Iw.T(A.aaR(A.acf.AEZ));this.Iw.Bh(true);this.Db.H(AlJ);this.Db.Af(true);this.
Db.Y(true);this.Db.T(A.aaR(A.acf.Ark));this.Db.Bh(false);this.Db.Gh(2);this.Db.EZ(
6);this.Db.I2(A.aaR(A.acf.OW));this.Db.Jm(A.aaR(A.acf.EC));this.Do.H(Adc);this.Do.
Af(true);this.Do.T(A.aaR(A.acf.ZF));this.Do.Bh(true);this.Do.Gh(0);this.Do.EZ(12
);this.Do.I2(A.aaR(A.acf.OW));this.Do.Jm(A.aaR(A.acf.EC));this.EO.H(Bvj);this.EO.
Aq(true);this.EO.Af(true);this.EO.Bh(false);this.EO.AsG(A.aaR(A.acf.Aq1));this.AutoRegistrationMode.
Au(A._GetAutoObject(A.Device.Device).AutoRegistrationMode);this.J(this.Q7,0);this.
J(this.FF,0);this.J(this.Iw,0);this.J(this.Db,0);this.J(this.Do,0);this.J(this.EO
,0);this.Q7.Au([B=this.AutoRegistrationMode,B.Cb,B.Cd]);this.Q7.CI(this.AutoRegistrationMode
);this.FF.Au([B=this.Aef,B.Cb,B.Cd]);this.FF.CI(this.Aef);this.Iw.UL([B=A._GetAutoObject(
A.Device.Device),B.WZ,B.A1h]);this.Iw.AkT([B=A._GetAutoObject(A.Device.Device),B.
AwN,B.Aze]);this.Db.Au([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm]);this.Do.
Au([B=A._GetAutoObject(A.Device.Device),B.UH,B.Vn]);this.EO.DD(A.aaL(A.ach.Akj));
this.EO.O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm]);this.EO.Qd([B=A._GetAutoObject(
A.Device.Device),B.UH,B.Vn]);this.Init(aArg);},_Done:function(){this.__proto__=C.
Ch;this.Q7._Done();this.FF._Done();this.Iw._Done();this.Db._Done();this.Do._Done(
);this.EO._Done();this.AutoRegistrationMode._Done();this.Aef._Done();C.Ch._Done.
call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.Q7._ReInit();this.FF.
_ReInit();this.Iw._ReInit();this.Db._ReInit();this.Do._ReInit();this.EO._ReInit(
);this.AutoRegistrationMode._ReInit();this.Aef._ReInit();this.Jl(A.aaR(A.acf.Aq2
));this.Q7.T(A.aaR(A.acf.Aq2));this.FF.T(A.aaR(A.acf.AqZ));this.Iw.T(A.aaR(A.acf.
AEZ));this.Db.T(A.aaR(A.acf.Ark));this.Db.I2(A.aaR(A.acf.OW));this.Db.Jm(A.aaR(A.
acf.EC));this.Do.T(A.aaR(A.acf.ZF));this.Do.I2(A.aaR(A.acf.OW));this.Do.Jm(A.aaR(
A.acf.EC));this.EO.AsG(A.aaR(A.acf.Aq1));},_Mark:function(D){var B;C.Ch._Mark.call(
this,D);if((B=this.Q7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FF)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Iw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Db)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Do)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
EO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AutoRegistrationMode)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Aef)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::RegistrationAutomaticSettingsScreen"
};C.AWm={O1:null,FF:null,Iw:null,Db:null,Do:null,EO:null,AfP:null,Init:function(
aArg){var B;A.zX([this,this.Bgu],[B=A._GetAutoObject(A.Device.Device),B.ATH,B.A1v
],0);A.zX([this,this.AdS],[B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm],0);A.zX([
this,this.AdS],[B=A._GetAutoObject(A.Device.Device),B.UH,B.Vn],0);A.pe([this,this.
Bgu],this);A.pe([this,this.AdS],this);},Bgu:function(G){var ALL=false;var Abc=false;
switch(A._GetAutoObject(A.Device.Device).Als){case 0:{ALL=false;Abc=false;}break;
case 1:{ALL=true;Abc=false;}break;case 2:{ALL=false;Abc=true;}break;default:throw new
Error(Bvk+A._GetAutoObject(A.Device.Device).Als.toFixed());}A._GetAutoObject(A.Device.
Helper).JI(this.Iw,ALL);A._GetAutoObject(A.Device.Helper).JI(this.Db,Abc);A._GetAutoObject(
A.Device.Helper).JI(this.Do,Abc);A._GetAutoObject(A.Device.Helper).JI(this.EO,Abc
);},AdS:function(G){var F,Cv;if(((F=this.Db.Q,F[1].call(F[0]))+(Cv=this.Do.Q,Cv[
1].call(Cv[0])))>12)(Cv=this.Do.Q,Cv[2].call(Cv[0],12-(F=this.Db.Q,F[1].call(F[0
]))));},_Init:function(aArg){C.Ch._Init.call(this,aArg);C.IB._Init.call(this.O1={
I:this},0);C.BW._Init.call(this.FF={I:this},0);C.AHd._Init.call(this.Iw={I:this}
,0);C.IB._Init.call(this.Db={I:this},0);C.IB._Init.call(this.Do={I:this},0);C.Awy.
_Init.call(this.EO={I:this},0);C.AfP._Init.call(this.AfP={I:this},0);this.__proto__=
C.AWm;var B;this.Jl(A.aaR(A.acf.LinkTransponder));this.O1.H(Aza);this.O1.Af(true
);this.O1.Y(true);this.O1.T(A.aaR(A.acf.A8O));this.O1.Bh(false);this.O1.Gh(1);this.
O1.EZ(365);this.O1.I2(A.aaR(A.acf.Kv));this.O1.Jm(A.aaR(A.acf.GO));this.FF.H(Vj);
this.FF.Af(true);this.FF.Y(true);this.FF.T(A.aaR(A.acf.AqZ));this.FF.Bh(true);this.
Iw.H(AaF);this.Iw.Af(true);this.Iw.Y(true);this.Iw.T(A.aaR(A.acf.AEZ));this.Iw.Bh(
false);this.Db.H(AlJ);this.Db.Af(true);this.Db.Y(true);this.Db.T(A.aaR(A.acf.Ark
));this.Db.Bh(false);this.Db.Gh(2);this.Db.EZ(6);this.Db.I2(A.aaR(A.acf.OW));this.
Db.Jm(A.aaR(A.acf.EC));this.Do.H(Adc);this.Do.Af(true);this.Do.T(A.aaR(A.acf.ZF)
);this.Do.Bh(true);this.Do.Gh(0);this.Do.EZ(12);this.Do.I2(A.aaR(A.acf.OW));this.
Do.Jm(A.aaR(A.acf.EC));this.EO.H(Ao3);this.EO.Aq(true);this.EO.Af(true);this.EO.
Bh(false);this.EO.AsG(A.aaR(A.acf.Aq1));this.J(this.O1,0);this.J(this.FF,0);this.
J(this.Iw,0);this.J(this.Db,0);this.J(this.Do,0);this.J(this.EO,0);this.O1.Au([B=
A._GetAutoObject(A.Device.Device),B.A93,B.Bcq]);this.FF.Au([B=this.AfP,B.Cb,B.Cd
]);this.FF.CI(this.AfP);this.Iw.UL([B=A._GetAutoObject(A.Device.Device),B.WZ,B.A1h
]);this.Iw.AkT([B=A._GetAutoObject(A.Device.Device),B.AwN,B.Aze]);this.Db.Au([B=
A._GetAutoObject(A.Device.Device),B.UG,B.Vm]);this.Do.Au([B=A._GetAutoObject(A.Device.
Device),B.UH,B.Vn]);this.EO.DD(A.aaL(A.ach.Akj));this.EO.O6([B=A._GetAutoObject(
A.Device.Device),B.UG,B.Vm]);this.EO.Qd([B=A._GetAutoObject(A.Device.Device),B.UH
,B.Vn]);this.Init(aArg);},_Done:function(){this.__proto__=C.Ch;this.O1._Done();this.
FF._Done();this.Iw._Done();this.Db._Done();this.Do._Done();this.EO._Done();this.
AfP._Done();C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.
O1._ReInit();this.FF._ReInit();this.Iw._ReInit();this.Db._ReInit();this.Do._ReInit(
);this.EO._ReInit();this.AfP._ReInit();this.Jl(A.aaR(A.acf.LinkTransponder));this.
O1.T(A.aaR(A.acf.A8O));this.O1.I2(A.aaR(A.acf.Kv));this.O1.Jm(A.aaR(A.acf.GO));this.
FF.T(A.aaR(A.acf.AqZ));this.Iw.T(A.aaR(A.acf.AEZ));this.Db.T(A.aaR(A.acf.Ark));this.
Db.I2(A.aaR(A.acf.OW));this.Db.Jm(A.aaR(A.acf.EC));this.Do.T(A.aaR(A.acf.ZF));this.
Do.I2(A.aaR(A.acf.OW));this.Do.Jm(A.aaR(A.acf.EC));this.EO.AsG(A.aaR(A.acf.Aq1));
},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.O1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.FF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Iw)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Db)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Do
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EO)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AfP)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderAssignmentSettingsScreen"
};C.AfP={TransponderLinkageIdChangeMethodToString:null,Init:function(aArg){var B;
A.zX([this,this.BhT],[B=A._GetAutoObject(A.Device.Device),B.ATH,B.A1v],0);A.pe([
this,this.BhT],this);},Dx:function(){return 3;},Ge:function(aIndex){if((aIndex<0
)||(aIndex>=4))return A.jV;return this.TransponderLinkageIdChangeMethodToString.
BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).AxO(E);},BhT:function(G){this.Q=A._GetAutoObject(A.Device.Device).Als;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.TransponderLinkageIdChangeMethodToString._Init.call(this.TransponderLinkageIdChangeMethodToString={
I:this},0);this.__proto__=C.AfP;this.BL.Set(0,0);this.BL.Set(1,1);this.BL.Set(2,
2);this.Init(aArg);},_Done:function(){this.__proto__=C.Cp;this.TransponderLinkageIdChangeMethodToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
TransponderLinkageIdChangeMethodToString._ReInit();},_Mark:function(D){var B;C.Cp.
_Mark.call(this,D);if((B=this.TransponderLinkageIdChangeMethodToString)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::TransponderAssignmentIdChangeMode"
};C.Jo={B_:null,I7:null,Cs:null,Am3:null,Sy:null,AnN:null,Aj1:null,Text:null,C0:
null,D9:0,LQ:false,Aj:function(Ae){var B;A.acn.Jo.Aj.call(this,Ae);if(((Ae&0x40)===
0x40))this.I7.Aq(true);else{this.I7.Aq(false);this.C0.Y(false);}},A5J:function(G
){var B;var Bf=this.Text.M;var NS=0;var NT=0;if(this.C0.Ew[0]<Bf[0])NS=Bf[0]-this.
C0.Ew[0];if(this.C0.Ew[0]>Bf[2])NS=Bf[2]-this.C0.Ew[0];if(this.C0.Ew[1]<Bf[1])NT=
Bf[1]-this.C0.Ew[1];if(this.C0.EH[1]>Bf[3])NT=Bf[3]-this.C0.EH[1];if(!!NS||!!NT)
this.Text.Gi(A.abf(this.Text.Bs,[NS,NT]));NS=this.Text.Bs[0];NT=this.Text.Bs[1];
var C8=[(B=this.Text.De())[2]-B[0],B[3]-B[1]];if(C8[0]<=((B=this.Text.M)[2]-B[0]
))NS=0;if(C8[1]<=((B=this.Text.M)[3]-B[1]))NT=0;this.Text.Gi([NS,NT]);},AmQ:function(
G){if(!this.B_)return;var A4_=this.Text.AHq(this.D9);var pos=this.Text.AfD(A4_);
this.C0.DO(A.abe(pos,[0,this.B_.Ascent]));this.C0.DE(A.abf(pos,[0,this.B_.Descent
]));if(this.I7.Bw){this.I7.Aq(false);this.I7.Aq(true);}if(this.LQ){A.pe([this,this.
A5J],this);this.LQ=false;}},AA4:function(G){if(!this.B_)return;var EL=this.Text.
AHq(this.D9);if(this.Cs.CS===6){EL=[EL[0]-1,EL[1]];if(this.Text.Aoj(EL)===this.D9
){EL=[EL[0],EL[1]-1];EL=[this.Text.ADG(EL[1]).length,EL[1]];}}if(this.Cs.CS===7){
EL=[EL[0]+1,EL[1]];if(this.Text.Aoj(EL)===this.D9){EL=[EL[0],EL[1]+1];EL=[0,EL[1
]];}}if(this.Cs.CS===4){var pos=this.Text.AfD(EL);var Abb=(this.B_.Ascent+this.B_.
Descent)+this.B_.Leading;EL=this.Text.AUU(A.abe(pos,[0,Abb]));}if(this.Cs.CS===5
){var pos=this.Text.AfD(EL);var Abb=(this.B_.Ascent+this.B_.Descent)+this.B_.Leading;
EL=this.Text.AUU(A.abf(pos,[0,Abb]));}var VD=this.Text.Aoj(EL);var II=this.Text.
String.charCodeAt(VD)||0;if(((II===0x5E)||(II===0x7E))||(II===0x25))VD=VD-1;if(VD
!==this.D9){this.D9=VD;A.pe([this,this.AmQ],this);this.LQ=true;}},Bf0:function(G
){if(!this.D9)return;var II=this.Text.String.charCodeAt(this.D9-1)||0;var CC=1;if(((
II===0x5E)||(II===0x7E))||(II===0x25))CC=2;this.Text.R(A.ab1(this.Text.String,this.
D9-CC,CC));this.D9=this.D9-CC;this.LQ=true;},AA5:function(G){if(this.D9>=(this.Text.
String.length-1))return;var II=this.Text.String.charCodeAt(this.D9)||0;var CC=1;
if(II===0x25)CC=2;this.Text.R(A.ab1(this.Text.String,this.D9,CC));this.LQ=true;}
,Bgd:function(G){this.Text.R(A.abU(this.Text.String,Bvl,this.D9));this.D9=this.D9+
1;this.LQ=true;},Bf2:function(G){var II=this.Aj1.Dz;var Au1=String.fromCharCode(
II);A.ab5("%c",II);if((((II===0x5E)||(II===0x7E))||(II===0xAD))||(II===0x25))Au1=
Bvm+String.fromCharCode(II);this.Text.R(A.abU(this.Text.String,Au1,this.D9));this.
D9=this.D9+Au1.length;this.LQ=true;},_Init:function(aArg){A.acn.Jo._Init.call(this
,aArg);A.acl.T6._Init.call(this.I7={I:this},0);A.Core.BI._Init.call(this.Cs={I:this
},0);A.Core.BI._Init.call(this.Am3={I:this},0);A.Core.BI._Init.call(this.Sy={I:this
},0);A.Core.BI._Init.call(this.AnN={I:this},0);A.Core.BI._Init.call(this.Aj1={I:
this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.C_._Init.call(this.C0={
I:this},0);this.__proto__=C.Jo;var B;this.H(Bvn);this.I7.B5=false;this.I7.Cy=true;
this.I7.Fu(500);this.I7.UM(500);this.Cs.Filter=147;this.Cs.Bw=false;this.Am3.Filter=
151;this.Sy.Filter=44;this.AnN.Filter=149;this.Aj1.Filter=145;this.Text.A1(0x3F);
this.Text.H(Bvo);this.Text.LC(true);this.Text.A6(0x11);this.Text.R(A.jV);this.Text.
L(0xFF000000);this.C0.DE(Bvp);this.C0.DO(Bvq);this.C0.A$V(2);this.C0.A$U(2);this.
C0.L(0xFF000000);this.C0.Y(false);this.J(this.Text,0);this.J(this.C0,0);this.I7.
Q=[B=this.C0,B.Ft,B.Y];this.Cs.BJ=[this,this.AA4];this.Cs.D3=[this,this.AA4];this.
Am3.BJ=[this,this.Bf0];this.Am3.D3=[this,this.Bf0];this.Sy.BJ=[this,this.AA5];this.
Sy.D3=[this,this.AA5];this.AnN.BJ=[this,this.Bgd];this.AnN.D3=[this,this.Bgd];this.
Aj1.BJ=[this,this.Bf2];this.Aj1.D3=[this,this.Bf2];this.Text.Rm([this,this.AmQ]);
this.Text.S(A.aaL(A.aci.ADs));this.B_=A.aaL(A.aci.ADs);},_Done:function(){this.__proto__=
A.acn.Jo;this.I7._Done();this.Cs._Done();this.Am3._Done();this.Sy._Done();this.AnN.
_Done();this.Aj1._Done();this.Text._Done();this.C0._Done();A.acn.Jo._Done.call(this
);},_ReInit:function(){A.acn.Jo._ReInit.call(this);this.I7._ReInit();this.Cs._ReInit(
);this.Am3._ReInit();this.Sy._ReInit();this.AnN._ReInit();this.Aj1._ReInit();this.
Text._ReInit();this.C0._ReInit();},_Mark:function(D){var B;A.acn.Jo._Mark.call(this
,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I7)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Am3)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Sy)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AnN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aj1)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.C0)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::TextEditor"};C.AWa={Jo:null,DG:function(G
){switch(this.Cs.CS){case 6:A._GetAutoObject(A.Device.Device).Aq6();break;case 7:
A._GetAutoObject(A.Device.Device).Aq4();break;case 4:A._GetAutoObject(A.Device.Device
).Yk();break;case 5:A._GetAutoObject(A.Device.Device).Aq5();break;default:;}},Ez:
function(G){A._GetAutoObject(C.A7).FD();},_Init:function(aArg){C.AB._Init.call(this
,aArg);C.Jo._Init.call(this.Jo={I:this},0);this.__proto__=C.AWa;this.H(Cg);this.
N.Y(true);this.Du(C.ArG);this.Jo.H(Fi);this.J(this.Jo,0);this.Bb(this.Jo);this.N.
CF=[this,this.Ez];this.N.C5(A.aaL(A.ach.E6));},_Done:function(){this.__proto__=C.
AB;this.Jo._Done();C.AB._Done.call(this);},_ReInit:function(){C.AB._ReInit.call(
this);this.Jo._ReInit();},_Mark:function(D){var B;C.AB._Mark.call(this,D);if((B=
this.Jo)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TextInputScreen"
};C.AU2={W0:function(G){this.A53();if((!!this.Bg&&!!this.Bg.AY)&&(this.Bg.AY.B8(
)>0)){A._GetAutoObject(C.B4).TU(A.aaR(A.acf.ACN),[this,this.Bb0]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.AHK),[this,this.A9n]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.A6R),[this,this.BbZ]);A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.UnlinkTransponder),[this,this.Bpl
]);}else{A._GetAutoObject(C.B4).Abj(A.aaR(A.acf.ACN));A._GetAutoObject(C.B4).F$(
);A._GetAutoObject(C.B4).Abj(A.aaR(A.acf.AHK));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).Abj(A.aaR(A.acf.A6R));A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).Abj(
A.aaR(A.acf.UnlinkTransponder));}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.
B4).N0(A.aaR(A.acf.A7f)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();this.Avg(
A.aaR(A.acf.A69),[this,this.BhQ],this.MK);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).N0(A.aaR(A.acf.Options)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device
).Dr(6);},AbT:function(){return C.ACJ;},AbU:function(){return C.AD1;},Rp:function(
G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).Av4(
));},HV:function(G){C.Alb.HV.call(this,G);this.N.Cu(null);this.N.E8(A.aaR(A.acf.
Bj3));if(this.AKm()){this.N.Cf=[this,this.AJq];this.N.JJ.C1(255);}else{this.N.Cf=
null;this.N.JJ.C1(100);}this.N.C6(A.aaL(A.ach.Options));this.N.CU(A.jV);this.N.O8(
false);this.N.O9(false);this.N.IY.C1(255);},AS8:function(G){A._GetAutoObject(A.Device.
Device).Dr(0);var Ajk=A._GetAutoObject(A.Device.Device).BatchResetPurchasedNoticePending(
);A._GetAutoObject(A.Device.Device).AV(96,true,Ajk.toFixed(),0,null);},AS9:function(
G){A._GetAutoObject(A.Device.Device).Dr(0);this.A7l(this);},ATb:function(G){var B;
if(!A._GetAutoObject(A.Device.Device).Es.EI){A.zX([this,this.Ajb],[B=A._GetAutoObject(
A.Device.Device).Es,B.S0,B.EQ],0);A._GetAutoObject(A.Device.Device).Dr(17);}else
if(A._GetAutoObject(A.Device.Device).Es.EI===1)A.pe([this,this.Ajb],this);},AKm:
function(){if(!this.Bg)return false;var Aui=this.Bg.AY;if(!Aui)return false;if(!
Aui.B8())return false;return true;},Ajb:function(G){var B;var F;switch(A._GetAutoObject(
A.Device.Device).Es.EI){case 0:A.z$([this,this.Ajb],[B=A._GetAutoObject(A.Device.
Device).Es,B.S0,B.EQ],0);break;case 1:{if(!A._GetAutoObject(A.Device.Device).BH){
A._GetAutoObject(A.Device.Device).AV(118,true,A.jV,0,[this,this.A4w]);return;}if((
A._GetAutoObject(A.Device.Device).BH!==1)&&!A._GetAutoObject(A.Device.Device).O$
){A._GetAutoObject(A.Device.Device).AV(73,true,A.jV,0,[this,this.A4w]);return;}if(
A._GetAutoObject(A.Device.Device).ArZ()===false){A.zX([this,this.X0],[B=A._GetAutoObject(
A.Device.Device),B.UI,B.Vp],0);A._GetAutoObject(A.Device.Device).AV(74,true,A.jV
,0,[this,this.AgF]);return;}A._GetAutoObject(A.Device.Device).Ata();}break;case 3:{
if(!!this.MK&&(F=this.MK,F[1].call(F[0])))A._GetAutoObject(A.Device.Device).BatchResetPurchasedNoticePending(
);if(A._GetAutoObject(A.Device.Converter).Tm(A._GetAutoObject(A.Device.Device).O$
)===10){this.Dm(A.aaR(A.acf.BkM));this.Bg.N7.S(A.aaL(A.fl.Bi));}else this.Dm(A.aaR(
A.acf.A$$));A._GetAutoObject(A.Device.Device).Ari();}break;case 4:{switch(A._GetAutoObject(
A.Device.Device).Es.Wc){case 3:A._GetAutoObject(A.Device.Device).AV(97,true,A.jV
,0,null);break;case 4:A._GetAutoObject(A.Device.Device).AV(121,true,A.jV,0,null);
break;case 5:A._GetAutoObject(A.Device.Device).AV(124,true,A.jV,0,null);break;default:
A.ab5("%s",Bvr+A._GetAutoObject(A.Device.Device).Es.Wc.toFixed());}A._GetAutoObject(
A.Device.Device).Es.E9();}break;default:;}},_Init:function(aArg){C.Alb._Init.call(
this,aArg);this.__proto__=C.AU2;var B;this.Du(C.AP_);this.A_6([B=A._GetAutoObject(
A.Device.Device),B.ATy,B.A1o]);},_className:"Application::PurchasedAnimalsListScreen"
};C.AD1={PZ:null,Jg:null,_Init:function(aArg){C.Df._Init.call(this,aArg);A.acg.Ap.
_Init.call(this.PZ={I:this},0);A.acg.Ap._Init.call(this.Jg={I:this},0);this.__proto__=
C.AD1;this.Ev.Y(false);this.DT.Y(false);this.PZ.H(Bvs);this.PZ.L(A.jb.Text);this.
Jg.H(Bvt);this.Jg.L(A.jb.Text);this.J(this.PZ,0);this.J(this.Jg,0);this.PZ.Ax(A.
aaL(A.ach.Awf));this.Jg.Ax(A.aaL(A.ach.Awa));},_Done:function(){this.__proto__=C.
Df;this.PZ._Done();this.Jg._Done();C.Df._Done.call(this);},_ReInit:function(){C.
Df._ReInit.call(this);this.PZ._ReInit();this.Jg._ReInit();},_Mark:function(D){var
B;C.Df._Mark.call(this,D);if((B=this.PZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Jg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineIdPurchasedAnimal"
};C.ANC={Init:function(aArg){var B;A.zX([this,this.AA_],[B=A._GetAutoObject(A.Device.
Device),B.AFa,B.AJu],0);A.pe([this,this.AA_],this);},W0:function(G){if((!!this.Bg&&
!!this.Bg.AY)&&(this.Bg.AY.B8()>0)){if(this.AKm())A._GetAutoObject(C.B4).TU(A.aaR(
A.acf.AO3),[this,this.AJq]);else A._GetAutoObject(C.B4).Abj(A.aaR(A.acf.AO3));A.
_GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.ACL),[this,this.
Bb0]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.AHK),[this
,this.A9n]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).TU(A.aaR(A.acf.A6Q
),[this,this.BbZ]);}else{A._GetAutoObject(C.B4).Abj(A.aaR(A.acf.AO3));A._GetAutoObject(
C.B4).F$();A._GetAutoObject(C.B4).Abj(A.aaR(A.acf.ACL));A._GetAutoObject(C.B4).F$(
);A._GetAutoObject(C.B4).Abj(A.aaR(A.acf.AHK));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).Abj(A.aaR(A.acf.A6Q));}A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).
N0(A.aaR(A.acf.A7f)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();this.Avg(A.aaR(
A.acf.A69),[this,this.BhQ],this.MK);A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).N0(A.aaR(A.acf.Options)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();A.
_GetAutoObject(C.B4).N0(A.aaR(A.acf.BjN));A._GetAutoObject(C.B4).F$();A._GetAutoObject(
C.B4).N0(A.aaR(A.acf.Ar7)+A.aaR(A.acf.Colon));A._GetAutoObject(A.Device.Device).
Dr(6);},AbT:function(){return C.ACF;},AbU:function(){return C.ADZ;},Rp:function(
G){A._GetAutoObject(A.Device.Device).Am.Bk(A._GetAutoObject(A.Device.Helper).APo(
));},HV:function(G){C.Alb.HV.call(this,G);this.N.Cu(A.aaL(A.ach.AeZ));this.N.Cf=[
this,this.AdR];this.N.E8(A.jV);this.N.C6(null);this.N.CU((A.aaR(A.acf.BiQ)+String.
fromCharCode(0x0A))+A.aaR(A.acf.BiJ));this.N.O8(false);this.N.O9(false);this.N.IY.
C1(255);},AS8:function(G){A._GetAutoObject(A.Device.Device).Dr(0);var Ajk=A._GetAutoObject(
A.Device.Device).BatchResetBirthNoticePending();A._GetAutoObject(A.Device.Device
).AV(96,true,Ajk.toFixed(),0,null);},AS9:function(G){A._GetAutoObject(A.Device.Device
).Dr(0);this.A7k(this);},ATb:function(G){var B;var F;A._GetAutoObject(A.Device.Device
).Dr(0);A.zX([this,this.Ajb],[B=A._GetAutoObject(A.Device.Device).Es,B.S0,B.EQ],
0);var A5p=!!this.MK&&!(F=this.MK,F[1].call(F[0]));A._GetAutoObject(A.Device.Device
).Are(A._GetAutoObject(A.Device.Device).BH,1,A5p);},AKm:function(){var Aui=this.
Bg.AY;if(!Aui)return false;var O;for(O=0;O<Aui.B8();O++)if(A._GetAutoObject(A.Device.
Helper).Aks(Aui.APC(O,34))===false)return true;return false;},AdR:function(G){A.
_GetAutoObject(A.Device.Device).UpdateOverlayMenu(16);},AA_:function(G){if(A._GetAutoObject(
A.Device.Device).Aq8===1)A.pe([this,this.A7o],this);},Ajb:function(G){var B;var F;
switch(A._GetAutoObject(A.Device.Device).Es.EI){case 0:A.z$([this,this.Ajb],[B=A.
_GetAutoObject(A.Device.Device).Es,B.S0,B.EQ],0);break;case 1:{if(!A._GetAutoObject(
A.Device.Device).O$){A._GetAutoObject(A.Device.Device).AV(73,true,A.jV,0,[this,this.
A4w]);return;}if(A._GetAutoObject(A.Device.Device).ArZ()===false){A.zX([this,this.
X0],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vp],0);A._GetAutoObject(A.Device.
Device).AV(74,true,A.jV,0,[this,this.AgF]);return;}A._GetAutoObject(A.Device.Device
).Ata();}break;case 3:{if(!!this.MK&&(F=this.MK,F[1].call(F[0])))A._GetAutoObject(
A.Device.Device).BatchResetBirthNoticePending();this.Dm(A.aaR(A.acf.BiK));A._GetAutoObject(
A.Device.Device).Ari();}break;case 4:{A._GetAutoObject(A.Device.Device).AV(70,true
,A.jV,0,null);A._GetAutoObject(A.Device.Device).Es.E9();}break;default:;}},_Init:
function(aArg){C.Alb._Init.call(this,aArg);this.__proto__=C.ANC;var B;this.Du(C.
APH);this.A_6([B=A._GetAutoObject(A.Device.Device),B.A9E,B.Bcd]);this.Init(aArg);
},_className:"Application::BirthRegistrationsListScreen"};C.APH={DY:function(G){
C.AeR.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter).Aej(11));}
,_Init:function(aArg){C.AeR._Init.call(this,aArg);this.__proto__=C.APH;this.Text.
R(A.aaR(A.acf.ACy));},_ReInit:function(){C.AeR._ReInit.call(this);this.Text.R(A.
aaR(A.acf.ACy));},_className:"Application::HeaderBirthRegistrationsList"};C.AP_={
DY:function(G){C.AeR.DY.call(this,G);this.Dg.Ax(A._GetAutoObject(A.Device.Converter
).Aej(12));},_Init:function(aArg){C.AeR._Init.call(this,aArg);this.__proto__=C.AP_;
this.Text.R(A.aaR(A.acf.AGR));},_ReInit:function(){C.AeR._ReInit.call(this);this.
Text.R(A.aaR(A.acf.AGR));},_className:"Application::HeaderPurchasedAnimalsList"};
C.ACJ={Kn:0,AP:null,Te:null,Px:0,Init:function(aArg){},Bl:function(aSize){C.Ba.Bl.
call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize));this.V.H(A.abN(
this.V.M,((aSize[0]*70)/100)|0));this.AP.H([this.V.M[2]-1,0,this.V.M[2]+1,aSize[
1]]);this.Te.H([this.V.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(
this,Ae);this.Te.L(this.V.AR);this.T(A._GetAutoObject(A.Device.Converter).Acj(this.
Kn));this.Te.R(A._GetAutoObject(A.acj.K0).ADu(this.Px));},Ci:function(Ad){if(!this.
AY)return;this.Hv=Ad;if(!!this.AY){this.Kn=this.AY.K2(Ad,26);this.Px=this.AY.Hy(
Ad,4);this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.
call(this.AP={I:this},0);C.CG._Init.call(this.Te={I:this},0);this.__proto__=C.ACJ;
this.AP.H(A0_);this.AP.L(A.jb.Bd);this.Te.H(A0$);this.J(this.AP,0);this.J(this.Te
,0);this.V.S(A.aaL(A.fl.Ak));this.V.AZ(A.aaL(A.fl.Bi));this.Te.S(A.aaL(A.fl.Ak));
this.Te.AZ(A.aaL(A.fl.Bi));this.Te.Co(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.AP._Done();this.Te._Done();C.Ba._Done.call(this);},_ReInit:
function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.Te._ReInit();this.V.S(
A.aaL(A.fl.Ak));this.V.AZ(A.aaL(A.fl.Bi));this.Te.S(A.aaL(A.fl.Ak));this.Te.AZ(A.
aaL(A.fl.Bi));this.Te.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Ba._Mark.call(
this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Te)._cycle!=D)B.
_Mark(B._cycle=D);},_className:"Application::CalfListPurchasedAnimalItem"};C.AVB={
W1:null,S1:null,Ub:null,HL:null,L8:null,IT:null,KT:A.jV,Aj:function(Ae){var F;C.
Tb.Aj.call(this,Ae);this.Ub.L(this.V.AR);var Ap9=false;if((!this.Dn||!(F=this.Dn
,F[1].call(F[0])))&&!this.A_)Ap9=true;this.Ub.Y(Ap9);this.PR.Y(!Ap9);this.We.Y(!
Ap9);this.Rh.Y(!Ap9);this.YH.Y(!Ap9);this.Qq.Y(!Ap9);},AdT:function(G){var B;var
F;if(!this.KT.length){C.Tb.AdT.call(this,G);return;}var BR=this.Gb;var FO=A._GetAutoObject(
A.Device.Ak7).BgQ(this.KT);this.KT=A.jV;if(!FO){A._GetAutoObject(A.Device.Device
).AV(101,true,A.jV,0,this.S1);A.pe(this.W1,this);return;}if(this.As3&&(FO>A._GetAutoObject(
A.Device.Helper).Dq())){A._GetAutoObject(A.Device.Device).AV(102,true,A.jV,0,this.
S1);A.pe(this.W1,this);return;}this.UK(((B=(FO|0))<0)?B+0x100000000:B);if(this.Gb
!==BR){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}if(!!this.
O0)A.pe(this.O0,this);},AA6:function(G){if(this.KT.length<10)this.KT=this.KT+String.
fromCharCode(this.HL.Dz);},AwF:function(G){if((this.IT.Dz===0x0D)||(this.IT.Dz===
0x0A))this.AdT(this);else this.IT.MJ=true;},AUd:function(E){if(A.aa0(this.W1,E))
return;this.W1=E;},AUe:function(E){if(A.aa0(this.S1,E))return;this.S1=E;},_Init:
function(aArg){C.Tb._Init.call(this,aArg);A.acg.Text._Init.call(this.Ub={I:this}
,0);A.Core.BI._Init.call(this.HL={I:this},0);A.Core.BI._Init.call(this.L8={I:this
},0);A.Core.BI._Init.call(this.IT={I:this},0);this.__proto__=C.AVB;this.Ub.H(Bvu
);this.Ub.Jk(true);this.Ub.A6(0x12);this.Ub.R(A.aaR(A.acf.A64));this.HL.Filter=143;
this.L8.Filter=149;this.IT.Filter=145;this.J(this.Ub,0);this.Ub.S(A.aaL(A.fl.EN)
);this.HL.BJ=[this,this.AA6];this.L8.BJ=[this,this.BcP];this.IT.BJ=[this,this.AwF
];},_Done:function(){this.__proto__=C.Tb;this.Ub._Done();this.HL._Done();this.L8.
_Done();this.IT._Done();C.Tb._Done.call(this);},_ReInit:function(){C.Tb._ReInit.
call(this);this.Ub._ReInit();this.HL._ReInit();this.L8._ReInit();this.IT._ReInit(
);this.Ub.R(A.aaR(A.acf.A64));this.Ub.S(A.aaL(A.fl.EN));},_Mark:function(D){var B;
C.Tb._Mark.call(this,D);if((B=this.W1)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.S1)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ub)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.HL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.L8
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IT)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::SettingsItemDateHid"};C.AVF={W1:null,S1:null,HL:null,L8:null,IT:null
,KT:A.jV,H4:function(G){var F;if(!this.KT.length){C.Rs.H4.call(this,G);return;}if(
this.As2)return;if(!this.KT.length)this.L8.MJ=true;var BR=this.AM;var FO=A._GetAutoObject(
A.Device.Ak7).BgR(this.KT);this.KT=A.jV;if(!FO){if((this.KT.length<13)&&!A._GetAutoObject(
A.Device.Device).O$)A._GetAutoObject(A.Device.Device).AV(105,true,A.jV,0,this.S1
);else A._GetAutoObject(A.Device.Device).AV(103,true,A.jV,0,this.S1);A.pe(this.W1
,this);return;}this.By(FO);if(this.AM!==BR){if(!!this.Q)(F=this.Q,F[2].call(F[0]
,this.AM));A.abo(this.Q,0);}if(!!this.O0)A.pe(this.O0,this);},AA6:function(G){if(
this.As2)return;if(this.KT.length<17)this.KT=this.KT+String.fromCharCode(this.HL.
Dz);},AwF:function(G){if((this.IT.Dz===0x0D)||(this.IT.Dz===0x0A))this.H4(this);
else this.IT.MJ=true;},AUd:function(E){if(A.aa0(this.W1,E))return;this.W1=E;},AUe:
function(E){if(A.aa0(this.S1,E))return;this.S1=E;},_Init:function(aArg){C.Rs._Init.
call(this,aArg);A.Core.BI._Init.call(this.HL={I:this},0);A.Core.BI._Init.call(this.
L8={I:this},0);A.Core.BI._Init.call(this.IT={I:this},0);this.__proto__=C.AVF;this.
AsH(false);this.HL.Filter=142;this.L8.Filter=149;this.IT.Filter=145;this.HL.BJ=[
this,this.AA6];this.L8.BJ=[this,this.AlM];this.IT.BJ=[this,this.AwF];},_Done:function(
){this.__proto__=C.Rs;this.HL._Done();this.L8._Done();this.IT._Done();C.Rs._Done.
call(this);},_ReInit:function(){C.Rs._ReInit.call(this);this.HL._ReInit();this.L8.
_ReInit();this.IT._ReInit();},_Mark:function(D){var B;C.Rs._Mark.call(this,D);if((
B=this.W1)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.S1)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.HL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
L8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.IT)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::SettingsItemNaisdHid"};C.AP7={Ako:null,Akm:null,Gy:null
,Rq:null,S_:null,C_:null,Init:function(aArg){var B;A.zX([this,this.DY],[B=A._GetAutoObject(
A.Device.Device),B.A91,B.AF3],0);A.pe([this,this.DY],this);},Dh:function(E){C.BT.
Dh.call(this,E);this.Ako.L(E);this.Akm.L(E);this.Rq.ZM(E);this.Gy.L(E);this.S_.ZM(
E);},W2:function(E){this.Rq.CY(E);this.S_.CY(E);},DY:function(G){this.Rq.T(A._GetAutoObject(
A.Device.Device).Awv.toFixed());A.pe([this,this.BEb],this);},BEb:function(G){var
XM=A._GetAutoObject(A.Device.Device).Am.Filter;A._GetAutoObject(A.Device.Device).
Am.Bk(A._GetAutoObject(A.Device.Helper).Av4());this.S_.T(A._GetAutoObject(A.Device.
Device).Am.B8().toFixed());A._GetAutoObject(A.Device.Device).Am.Bk(XM);},_Init:function(
aArg){C.BT._Init.call(this,aArg);A.acg.Ap._Init.call(this.Ako={I:this},0);A.acg.
Ap._Init.call(this.Akm={I:this},0);A.acg.Ap._Init.call(this.Gy={I:this},0);C.D4.
_Init.call(this.Rq={I:this},0);C.D4._Init.call(this.S_={I:this},0);A.acg.C_._Init.
call(this.C_={I:this},0);this.__proto__=C.AP7;this.Ako.H(Pp);this.Akm.H(Bvv);this.
Gy.H(Bvw);this.Gy.L(A.jb.CX);this.Rq.A1(0x14);this.Rq.H(Bvx);this.Rq.ZM(A.jb.Bm);
this.Rq.CY(A.jb.Rz);this.Rq.Hq(2);this.Rq.Bnh(0x11);this.S_.A1(0x14);this.S_.H(Bvy
);this.S_.ZM(A.jb.Bm);this.S_.CY(A.jb.Rz);this.S_.Hq(2);this.C_.DE(Vg);this.C_.DO(
Bvz);this.C_.L(A.jb.Bd);this.J(this.Ako,0);this.J(this.Akm,0);this.J(this.Gy,0);
this.J(this.Rq,0);this.J(this.S_,0);this.J(this.C_,0);this.Ako.Ax(A.aaL(A.ach.ArM
));this.Akm.Ax(A.aaL(A.ach.AQF));this.Gy.Ax(A.aaL(A.ach.Gy));this.Rq.S(A.aaL(A.fl.
Bi));this.S_.S(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(){this.__proto__=
C.BT;this.Ako._Done();this.Akm._Done();this.Gy._Done();this.Rq._Done();this.S_._Done(
);this.C_._Done();C.BT._Done.call(this);},_ReInit:function(){C.BT._ReInit.call(this
);this.Ako._ReInit();this.Akm._ReInit();this.Gy._ReInit();this.Rq._ReInit();this.
S_._ReInit();this.C_._ReInit();this.Rq.S(A.aaL(A.fl.Bi));this.S_.S(A.aaL(A.fl.Bi
));},_Mark:function(D){var B;C.BT._Mark.call(this,D);if((B=this.Ako)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Akm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gy)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Rq)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
S_)._cycle!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Application::HeaderMassRecordings"};C.ASA={AbH:null,AeK:null,Wb:null
,Init:function(aArg){this.Bb(this.AbH);},Lx:function(){if(!this.BS){this.BS=A._NewObject(
C.N,0);this.BS.CF=[this,this.Aa7];this.BS.Cf=null;this.BS.Ce=[this,this.A4l];this.
BS.CU(A.jV);this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YU));}return this.BS;},AA2:function(
G){var Aa=(C.AjI.isPrototypeOf(G)?G:null);if(Aa===this.AbH)A._GetAutoObject(A.Device.
Device).UpdateOverlayMenu(14);else if(Aa===this.AeK)A._GetAutoObject(A.Device.Device
).UpdateOverlayMenu(15);else throw new Error(AJg);},_Init:function(aArg){C.Fv._Init.
call(this,aArg);C.AjI._Init.call(this.AbH={I:this},0);C.AjI._Init.call(this.AeK={
I:this},0);C.ASE._Init.call(this.Wb={I:this},0);this.__proto__=C.ASA;var B;this.
H(Qv);this.Text.R(A.aaR(A.acf.ACD));this.AbH.H(HD);this.AbH.T(A.aaR(A.acf.Aj4));
this.AeK.H(Pr);this.AeK.T(A.aaR(A.acf.AGY));this.Wb.H(AaE);this.Wb.T(A.aaR(A.acf.
A6A));this.J(this.AbH,0);this.J(this.AeK,0);this.J(this.Wb,0);this.Text.S(A.aaL(
A.fl.Ak));this.AbH.AQ=[this,this.AA2];this.AeK.AQ=[this,this.AA2];this.Wb.ATS([B=
A._GetAutoObject(A.Device.Device),B.AFe,B.AJx]);this.Init(aArg);},_Done:function(
){this.__proto__=C.Fv;this.AbH._Done();this.AeK._Done();this.Wb._Done();C.Fv._Done.
call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.AbH._ReInit();this.
AeK._ReInit();this.Wb._ReInit();this.Text.R(A.aaR(A.acf.ACD));this.AbH.T(A.aaR(A.
acf.Aj4));this.AeK.T(A.aaR(A.acf.AGY));this.Wb.T(A.aaR(A.acf.A6A));this.Text.S(A.
aaL(A.fl.Ak));},_Mark:function(D){var B;C.Fv._Mark.call(this,D);if((B=this.AbH).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.AeK)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Wb)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingOverlayMenu"
};C.ASz={AnimalTableFields:null,Ay:null,Z:null,J2:null,CT:function(){this.Ai8(this
);},Init:function(aArg){A.zV([this,this.Ai8],this.AnimalTableFields,0);A.pe([this
,this.Ai8],this);},DG:function(G){C.Fv.DG.call(this,G);this.Na(this);},Lx:function(
){if(!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.Ez];this.BS.Cf=[
this,this.A4j];this.BS.Ce=[this,this.A4O];this.BS.C6(A.aaL(A.ach.ArV));this.BS.Cu(
A.aaL(A.ach.ArN));this.BS.C5(A.aaL(A.ach.YU));}return this.BS;},Ez:function(G){this.
ABF();this.Aa7(this);},Ai8:function(G){this.ApG();var O;for(O=0;O<this.AnimalTableFields.
Ns();O=O+1){var AaN=A._GetAutoObject(C.AmV).OY(O);this.A2m(AaN);}this.J(this.J2,
0);A.aaS([this,this.Na],this);},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(0x1
))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},Na:function(
G){var B;this.Z.VV(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HN(
this.AW,true,null,null);},A2m:function(Hc){var AzD=A._NewObject(A.Device.AnimalTableFieldsToString
,0);var Aa=A._NewObject(C.Sz,0);Aa.T(AzD.BU(Hc));Aa.Af(true);Aa.G9=Hc;Aa.A$g(this.
AnimalTableFields.MO(Hc));this.J(Aa,0);this.ZY(Aa);},ApG:function(){var B;var X=
this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){var Ad7=X;X=X.Ai;if(((Ad7.U&0x400)===
0x400))this.HU(Ad7);}},ABF:function(){var B;this.AnimalTableFields.Clear();var X=
this.Z.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)&&!(X===this.
J2)){var Aa=(C.Sz.isPrototypeOf(X)?X:null);if(!!Aa){this.AnimalTableFields.J(Aa.
G9);if(Aa.ATo())this.AnimalTableFields.AVx(Aa.G9);}else A.ab5("%s",AyU);}X=X.Ai;
}this.AnimalTableFields.Cj();},A4j:function(G){var B;var Aa=(C.Sz.isPrototypeOf(
B=this.AW)?B:null);if(!!Aa){var AAV=(C.Sz.isPrototypeOf(B=Aa.Ai)?B:null);if(!!AAV
){this.AhZ(AAV,Aa);A.pe([this,this.Na],this);}}},A4O:function(G){var B;var Aa=(C.
Sz.isPrototypeOf(B=this.AW)?B:null);if(!!Aa){var ABr=(C.Sz.isPrototypeOf(B=Aa.AJ
)?B:null);if(!!ABr){this.AhZ(Aa,ABr);A.pe([this,this.Na],this);}}},Arp:function(
G){var B;A._GetAutoObject(A.Device.Device).As6(this);A.pe([this,this.Ai8],this);
},_Init:function(aArg){C.Fv._Init.call(this,aArg);C.Ay._Init.call(this.Ay={I:this
},0);A.Core.Z._Init.call(this.Z={I:this},0);C.AvI._Init.call(this.J2={I:this},0);
this.__proto__=C.ASz;this.H(Qv);this.Text.R(A.aaR(A.acf.AGY));this.Ay.H(ID);this.
Z.H(BbO);this.Z.J6(1);this.J2.H(AyV);this.J2.Af(true);this.J2.T(A.aaR(A.acf.A7g)
);this.J(this.Ay,0);this.J(this.Z,0);this.J(this.J2,0);this.Z.Eq=[this,this.Fo];
this.J2.AQ=[this,this.Arp];this.AnimalTableFields=A._GetAutoObject(C.AmV);this.Init(
aArg);},_Done:function(){this.__proto__=C.Fv;this.Ay._Done();this.Z._Done();this.
J2._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this);this.
Ay._ReInit();this.Z._ReInit();this.J2._ReInit();this.Text.R(A.aaR(A.acf.AGY));this.
J2.T(A.aaR(A.acf.A7g));this.CT();},_Mark:function(D){var B;C.Fv._Mark.call(this,
D);if((B=this.AnimalTableFields)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ay
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.J2)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingFieldSettingsMenu"
};C.ASy={Z:null,B1:null,Dc:null,CJ:null,GU:null,Ay:null,AnimalType:null,Gender:null
,Breed:null,U$:null,Init:function(aArg){A.zX([this,this.Avo],this.B1.Q,0);A.zX([
this,this.ANH],this.CJ.Q,0);A.zX([this,this.AWR],this.GU.Q,0);A.zX([this,this.Av1
],this.Dc.Q,0);this.Bb(this.B1);},DG:function(G){C.Fv.DG.call(this,G);this.Na(this
);},Lx:function(){if(!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.
Aa7];this.BS.Cf=null;this.BS.Ce=null;this.BS.CU(A.jV);this.BS.Cu(null);this.BS.C5(
A.aaL(A.ach.YU));}return this.BS;},Fo:function(G){var B;this.Ay.MR((B=this.Z.De(
0x1))[3]-B[1]);this.Ay.MU((B=this.Z.M)[3]-B[1]);this.Ay.MT(-this.Z.Bs[1]);},Na:function(
G){var B;this.Z.VV(null,null);if(!!this.AW&&((this.AW.U&0x400)===0x400))this.Z.HN(
this.AW,true,null,null);},Avo:function(G){var F;A._GetAutoObject(A.Device.Device
).EG((F=this.B1.Q,F[1].call(F[0])));},AWR:function(G){var F;A._GetAutoObject(A.Device.
Device).NE((F=this.GU.Q,F[1].call(F[0])));},Av1:function(G){var F;A._GetAutoObject(
A.Device.Device).J7((F=this.Dc.Q,F[1].call(F[0])));},ANH:function(G){var F;A._GetAutoObject(
A.Device.Device).Oh((F=this.CJ.Q,F[1].call(F[0])));},_Init:function(aArg){C.Fv._Init.
call(this,aArg);A.Core.Z._Init.call(this.Z={I:this},0);C.Abi._Init.call(this.B1={
I:this},0);C.Abi._Init.call(this.Dc={I:this},0);C.Abi._Init.call(this.CJ={I:this
},0);C.Abi._Init.call(this.GU={I:this},0);C.Ay._Init.call(this.Ay={I:this},0);C.
AnimalType._Init.call(this.AnimalType={I:this},0);C.Gender._Init.call(this.Gender={
I:this},0);C.Breed._Init.call(this.Breed={I:this},0);C.Va._Init.call(this.U$={I:
this},0);this.__proto__=C.ASy;var B;this.H(Qv);this.Text.R(A.aaR(A.acf.Aj4));this.
Z.H(BbO);this.Z.J6(1);this.B1.H(AlH);this.B1.Aq(true);this.B1.Af(true);this.B1.T(
A.aaR(A.acf.AfQ));this.Dc.H(AyO);this.Dc.Aq(true);this.Dc.Af(true);this.Dc.T(A.aaR(
A.acf.AfL));this.CJ.H(Ao0);this.CJ.Aq(true);this.CJ.Af(true);this.CJ.T(A.aaR(A.acf.
Breed));this.GU.H(AtH);this.GU.Aq(true);this.GU.Af(true);this.GU.T(A.aaR(A.acf.Js
));this.Ay.H(ID);this.AnimalType.Au(A._GetAutoObject(A.Device.Device).AnimalType
);this.Gender.Au(A._GetAutoObject(A.Device.Device).Gender);this.Breed.Au(A._GetAutoObject(
A.Device.Device).Breed);this.U$.Au(A._GetAutoObject(A.Device.Device).WhereAbouts
);this.J(this.Z,0);this.J(this.B1,0);this.J(this.Dc,0);this.J(this.CJ,0);this.J(
this.GU,0);this.J(this.Ay,0);this.Z.Eq=[this,this.Fo];this.B1.ZN(A.aaL(A.fl.H9));
this.B1.ZO(A.aaL(A.fl.H9));this.B1.Au([B=this.AnimalType,B.Cb,B.Cd]);this.B1.CI(
this.AnimalType);this.Dc.ZN(A.aaL(A.fl.H9));this.Dc.ZO(A.aaL(A.fl.H9));this.Dc.Au([
B=this.Gender,B.Cb,B.Cd]);this.Dc.CI(this.Gender);this.CJ.ZN(A.aaL(A.fl.H9));this.
CJ.ZO(A.aaL(A.fl.H9));this.CJ.Au([B=this.Breed,B.Cb,B.Cd]);this.CJ.CI(this.Breed
);this.GU.ZN(A.aaL(A.fl.H9));this.GU.ZO(A.aaL(A.fl.H9));this.GU.Au([B=this.U$,B.
Cb,B.Cd]);this.GU.CI(this.U$);this.Init(aArg);},_Done:function(){this.__proto__=
C.Fv;this.Z._Done();this.B1._Done();this.Dc._Done();this.CJ._Done();this.GU._Done(
);this.Ay._Done();this.AnimalType._Done();this.Gender._Done();this.Breed._Done();
this.U$._Done();C.Fv._Done.call(this);},_ReInit:function(){C.Fv._ReInit.call(this
);this.Z._ReInit();this.B1._ReInit();this.Dc._ReInit();this.CJ._ReInit();this.GU.
_ReInit();this.Ay._ReInit();this.AnimalType._ReInit();this.Gender._ReInit();this.
Breed._ReInit();this.U$._ReInit();this.Text.R(A.aaR(A.acf.Aj4));this.B1.T(A.aaR(
A.acf.AfQ));this.Dc.T(A.aaR(A.acf.AfL));this.CJ.T(A.aaR(A.acf.Breed));this.GU.T(
A.aaR(A.acf.Js));},_Mark:function(D){var B;C.Fv._Mark.call(this,D);if((B=this.Z).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.B1)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Dc)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CJ)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.GU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ay)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AnimalType)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Gender
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Breed)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.U$)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::MassRecordingDefaultsSettingsOverlayMenu"
};C.AmZ={CC:0,AlX:A.abi(17,0,null),OY:function(HF){return this.AlX.Get(HF);},Ns:
function(){return this.CC;},Clear:function(){var O;for(O=0;O<17;O=O+1)this.AlX.Set(
O,0);this.CC=0;},J:function(AaI){if(this.CC>=17)A.ab5("%s",BvA);else{this.AlX.Set(
this.CC,AaI);this.CC=this.CC+1;}},Cj:function(){},EP:function(Aiq){var AKI=Aiq.indexOf(
String.fromCharCode(0x2C),0);var A2L=A.jV;var O=0;this.CC=0;while(O<17)if(Aiq===
A.jV)O++;else{if(AKI===-1){A2L=Aiq;Aiq=A.jV;}else{A2L=A.abV(Aiq,AKI);Aiq=A.ab1(Aiq
,0,AKI+1);}var AaN=A.abZ(A2L,0,10)|0;if(this.Bk3(AaN)){this.AlX.Set(this.CC,AaN);
this.CC=this.CC+1;O++;}AKI=Aiq.indexOf(String.fromCharCode(0x2C),0);}if(Aiq!==A.
jV)A.ab5("%s",BvB);},toString:function(){var B;var AAT=A.jV;var O;for(O=0;O<this.
CC;O=O+1){if(O>0)AAT=AAT+AIM;AAT=AAT+(((B=this.AlX.Get(O))<0)?B+0x100000000:B).toFixed(
);}return AAT;},Contains:function(AaI){var O;for(O=0;O<this.CC;O=O+1)if(this.AlX.
Get(O)===AaI)return true;return false;},Bk3:function(AaI){return true;},_Init:function(
aArg){(this.AlX=[]).__proto__=C.AmZ.AlX;this.__proto__=C.AmZ;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Application::AnimalDataFieldList"};C.AMO={Age:null,Init:function(aArg){var B;A.
zX([this,this.BfV],[B=A._GetAutoObject(A.Device.Device),B.A9s,B.Bb7],0);A.zX([this
,this.BfW],[B=A._GetAutoObject(A.Device.Device),B.A9t,B.Bb8],0);A.pe([this,this.
BfV],this);A.pe([this,this.BfW],this);},Clear:function(){C.AmZ.Clear.call(this);
this.Age.Clear();},Cj:function(){A._GetAutoObject(A.Device.Device).Aso(this.Age.
toString());A._GetAutoObject(A.Device.Device).Asp(this.toString());},BfV:function(
G){this.Age.EP(A._GetAutoObject(A.Device.Device).ACd);A.we(this,0);},BfW:function(
G){this.EP(A._GetAutoObject(A.Device.Device).ACe);A.we(this,0);},MO:function(AaI
){return this.Age.Contains(AaI);},AVx:function(AaI){if(!this.MO(AaI))this.Age.J(
AaI);},APp:function(){return this.Age.Ns();},_Init:function(aArg){C.AmZ._Init.call(
this,aArg);this.__proto__=C.AMO;this.Age=A._NewObject(C.AmZ,0);this.Init(aArg);}
,_Mark:function(D){var B;C.AmZ._Mark.call(this,D);if((B=this.Age)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},_className:"Application::ActiveAnimalTableFieldsClass"};C.
AmV={_Init:function(){C.AMO._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.ASE={Init:function(aArg){this.V.S(A.aaL(A.
fl.Ak));this.V.Text.A6(0x11);this.V.Text.Hq(10);},Bl:function(aSize){C.Uy.Bl.call(
this,aSize);this.V.H(A.abN(this.V.M,this.MH.M[0]));},Aj:function(Ae){var B;C.Uy.
Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===0x20);var GH=this.
Bo.Bw;var FX=A.jb.Aew;var G1=A.jb.Bm;if(this.Ho){FX=A.jb.Bm;G1=A.jb.Text;}if(!Hh
){this.Background.L(FX);this.V.L(A.jb.CM);}else if(GH){this.Background.L(A.jb.AW
);this.V.L(A.jb.Bm);}else if(Fz){this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);}else{
this.Background.L(FX);this.V.L(G1);}this.LX=Hh;this.KU=Fz;this.QN=GH;},_Init:function(
aArg){C.Uy._Init.call(this,aArg);this.__proto__=C.ASE;this.Init(aArg);},_className:
"Application::MenuItemCheckBoxOverlay"};C.ANA={Za:null,Alv:null,Lx:function(){if(
!this.BS){this.BS=A._NewObject(C.N,0);this.BS.CF=[this,this.Aa7];this.BS.Cf=null;
this.BS.Ce=null;this.BS.CU(A.jV);this.BS.Cu(null);this.BS.C5(A.aaL(A.ach.YU));}return this.
BS;},_Init:function(aArg){C.OverlayMenu._Init.call(this,aArg);C.Abi._Init.call(this.
Za={I:this},0);C.AEM._Init.call(this.Alv={I:this},0);this.__proto__=C.ANA;var B;
this.H(KN);this.Za.H(KN);this.Za.T(A.aaR(A.acf.Display));this.Alv.Au(A._GetAutoObject(
A.Device.Device).Aq8);this.J(this.Za,0);this.Za.ZN(A.aaL(A.fl.H9));this.Za.ZO(A.
aaL(A.fl.H9));this.Za.Au([B=this.Alv,B.Cb,B.Cd]);this.Za.CI(this.Alv);this.Alv.Bov([
B=A._GetAutoObject(A.Device.Device),B.AFa,B.AJu]);},_Done:function(){this.__proto__=
C.OverlayMenu;this.Za._Done();this.Alv._Done();C.OverlayMenu._Done.call(this);},
_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Za._ReInit();this.Alv._ReInit(
);this.Za.T(A.aaR(A.acf.Display));},_Mark:function(D){var B;C.OverlayMenu._Mark.
call(this,D);if((B=this.Za)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Alv)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::BirthRegistrationsListOverlayMenu"
};C.AEM={Acc:null,ListViewScopeToString:null,Dx:function(){return 2;},C9:function(
aIndex){if((aIndex<0)||(aIndex>=2))return-1;return aIndex;},Ge:function(aIndex){
if((aIndex<0)||(aIndex>=2))return A.jV;return this.ListViewScopeToString.BU(aIndex
);},D0:function(A8){return A8;},H$:function(){return 1;},Au:function(E){var F;C.
AC.Au.call(this,E);if(!!this.Acc)(F=this.Acc,F[2].call(F[0],E));},Bov:function(E
){if(A.aaZ(this.Acc,E))return;if(!!this.Acc)A.z$([this,this.A4U],this.Acc,0);this.
Acc=E;if(!!this.Acc)A.zX([this,this.A4U],this.Acc,0);A.pe([this,this.A4U],this);
},A4U:function(G){var F;if(!!this.Acc)this.Q=(F=this.Acc,F[1].call(F[0]));else this.
Q=0;A.abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.AC._Init.call(this,
aArg);A.Device.ListViewScopeToString._Init.call(this.ListViewScopeToString={I:this
},0);this.__proto__=C.AEM;},_Done:function(){this.__proto__=C.AC;this.ListViewScopeToString.
_Done();C.AC._Done.call(this);},_ReInit:function(){C.AC._ReInit.call(this);this.
ListViewScopeToString._ReInit();},_Mark:function(D){var B;C.AC._Mark.call(this,D
);if((B=this.Acc)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ListViewScopeToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::ListViewScope"};C.AHx={
ACQ:0,ACP:0,Aj:function(Ae){C.Pe.Aj.call(this,Ae);this.Background.L(this.ACP);this.
V.L(this.ACQ);},A_T:function(E){if(this.ACQ===E)return;this.ACQ=E;this.An();},Bnn:
function(E){if(this.ACP===E)return;this.ACP=E;this.An();},_Init:function(aArg){C.
Pe._Init.call(this,aArg);this.__proto__=C.AHx;this.Aq(false);this.ACQ=A.jb.Text;
this.ACP=A.jb.CM;},_className:"Application::TextCaptionItem"};C.AHV={WeightValuePrecisionToString:
null,Init:function(aArg){var B;A.zX([this,this.Bfo],[B=A._GetAutoObject(A.Device.
Device),B.A92,B.Bcp],0);A.pe([this,this.Bfo],this);},Dx:function(){return 3;},Ge:
function(aIndex){return this.WeightValuePrecisionToString.BU(this.C9(aIndex));},
Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.Device).Axu(E);},Bfo:
function(G){this.Q=A._GetAutoObject(A.Device.Device).O5;A.abo([this,this.Cb,this.
Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);A.Device.WeightValuePrecisionToString.
_Init.call(this.WeightValuePrecisionToString={I:this},0);this.__proto__=C.AHV;this.
BL.Set(0,0);this.BL.Set(1,1);this.BL.Set(2,2);this.Init(aArg);},_Done:function(){
this.__proto__=C.Cp;this.WeightValuePrecisionToString._Done();C.Cp._Done.call(this
);},_ReInit:function(){C.Cp._ReInit.call(this);this.WeightValuePrecisionToString.
_ReInit();},_Mark:function(D){var B;C.Cp._Mark.call(this,D);if((B=this.WeightValuePrecisionToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::WeightValuePrecision"
};C.AVD={UZ:null,BaM:A.jV,Init:function(aArg){},Bl:function(aSize){C.BW.Bl.call(
this,[aSize[0],80]);this.Background.H(A.abK(this.Background.M,aSize));this.UZ.H([
0,80,aSize[0],aSize[1]]);},Aj:function(Ae){C.BW.Aj.call(this,Ae);this.UZ.L(this.
V.AR);},Bo0:function(E){if(this.BaM===E)return;this.BaM=E;this.UZ.R(E);},_Init:function(
aArg){C.BW._Init.call(this,aArg);C.CG._Init.call(this.UZ={I:this},0);this.__proto__=
C.AVD;this.H(AaD);this.UZ.H(BvC);this.J(this.UZ,0);this.UZ.S(A.aaL(A.fl.Ag));this.
UZ.AZ(A.aaL(A.fl.Ak));this.UZ.Co(null);this.Init(aArg);},_Done:function(){this.__proto__=
C.BW;this.UZ._Done();C.BW._Done.call(this);},_ReInit:function(){C.BW._ReInit.call(
this);this.UZ._ReInit();this.UZ.S(A.aaL(A.fl.Ag));this.UZ.AZ(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;C.BW._Mark.call(this,D);if((B=this.UZ)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Application::SettingsItemGroupSubCaption"};C.WI={ACh:null,MassDeregistrationCriterionToString:
null,Dx:function(){return 2;},Ge:function(aIndex){var F;if((aIndex<0)||(aIndex>=
2))return A.jV;var A8=this.C9(aIndex);var Nh=this.MassDeregistrationCriterionToString.
BU(this.C9(aIndex));if(!!this.ACh&&!A8)Nh=A._GetAutoObject(A.Device.Helper).M1(Nh
,NK,(F=this.ACh,F[1].call(F[0])).toFixed());return Nh;},_Init:function(aArg){C.Cp.
_Init.call(this,aArg);A.Device.MassDeregistrationCriterionToString._Init.call(this.
MassDeregistrationCriterionToString={I:this},0);this.__proto__=C.WI;this.BL.Set(
0,0);this.BL.Set(1,1);},_Done:function(){this.__proto__=C.Cp;this.MassDeregistrationCriterionToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
MassDeregistrationCriterionToString._ReInit();},_Mark:function(D){var B;C.Cp._Mark.
call(this,D);if((B=this.ACh)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
MassDeregistrationCriterionToString)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Application::MassDeregistrationCriterion"};C.AOw={VG:null,WI:null,Zr:null,J3:null
,AuL:0,Abk:100,Init:function(aArg){this.Bb(this.Zr);},Aj:function(Ae){C.En.Aj.call(
this,Ae);var BDK=((A.aaR(A.acf.Arf)+A.aaR(A.acf.Colon))+CK)+this.AuL.toFixed();this.
J3.Bo0(BDK);},CD:function(G){C.En.CD.call(this,G);A.zX([this,this.AB5],this.J3.Q
,0);A.pe([this,this.AB5],this);},E7:function(G){C.En.E7.call(this,G);A.z$([this,
this.AB5],this.J3.Q,0);},DM:function(G){var F;C.En.DM.call(this,G);this.N.E8(A.jV
);this.N.Cf=null;if((this.AW===this.J3)&&!!this.J3.Q){this.N.Ce=[this,this.Bga];
switch((F=this.J3.Q,F[1].call(F[0]))){case 1:if(!this.AuL)this.N.GZ.C1(100);else
this.N.GZ.C1(255);break;case 0:{this.N.E8(A.aaR(A.acf.Bje));this.N.Cf=[this,this.
BAm];if(this.Abk<=1)this.N.GZ.C1(100);else this.N.GZ.C1(255);this.N.CU(A.aaR(A.acf.
Bjf));this.N.Ce=[this,this.BBq];if(this.Abk>=2147483647)this.N.GZ.C1(100);else this.
N.GZ.C1(255);this.N.W9=true;}break;default:throw new Error(BvD+(F=this.J3.Q,F[1].
call(F[0])).toFixed());}this.J3.Acp(this.N.Ce);}},Bga:function(G){if(this.AuL>0)
A._GetAutoObject(A.Device.Device).AV(108,true,this.AuL.toFixed(),0,[this,this.BBY
]);},AB5:function(G){var F;this.AuL=A._GetAutoObject(A.Device.Helper).Bkq((F=this.
J3.Q,F[1].call(F[0])),this.Abk);this.An();A.pe([this,this.M6],this);},Bf6:function(
G){var B;A.zX([this,this.Ajb],[B=A._GetAutoObject(A.Device.Device).Es,B.S0,B.EQ]
,0);A._GetAutoObject(A.Device.Device).Are(A._GetAutoObject(A.Device.Device).BH,2
,false);},AgF:function(G){var B;var At=(A.Device.PopupContext.isPrototypeOf(G)?G:
null);if(!!At&&(At.PopupState===5)){A.z$([this,this.X0],[B=A._GetAutoObject(A.Device.
Device),B.UI,B.Vp],0);this.VG=null;}},X0:function(G){var B;if(A._GetAutoObject(A.
Device.Device).Qm.Aak===3){A._GetAutoObject(A.Device.Device).AV(74,false,A.jV,0,[
this,this.AgF]);A.z$([this,this.X0],[B=A._GetAutoObject(A.Device.Device),B.UI,B.
Vp],0);if(!!this.VG)A.pe(this.VG,this);this.VG=null;}},BBY:function(G){var At=(A.
Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))A.pe([
this,this.BDF],this);},BDF:function(G){A._GetAutoObject(A.Device.Helper).BzN(this.
WI.Q,this.Abk);A._GetAutoObject(A.Device.Device).AV(109,true,this.AuL.toFixed(),
0,null);A.pe([this,this.M6],this);A.pe([this,this.AB5],this);},Ajb:function(G){var
B;switch(A._GetAutoObject(A.Device.Device).Es.EI){case 0:A.z$([this,this.Ajb],[B=
A._GetAutoObject(A.Device.Device).Es,B.S0,B.EQ],0);break;case 1:{if(!A._GetAutoObject(
A.Device.Device).Am.B8()){A._GetAutoObject(A.Device.Device).AV(30,true,A.jV,0,null
);return;}if(A._GetAutoObject(A.Device.Device).ArZ()===false){this.VG=[this,this.
Bf6];A.zX([this,this.X0],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vp],0);A._GetAutoObject(
A.Device.Device).AV(74,true,A.jV,0,[this,this.AgF]);return;}A._GetAutoObject(A.Device.
Device).Ata();}break;case 3:A._GetAutoObject(A.Device.Device).Ari();break;case 4:{
A._GetAutoObject(A.Device.Device).AV(88,true,A.jV,0,null);A._GetAutoObject(A.Device.
Device).Es.E9();}break;default:;}},BBq:function(G){if(this.Abk<2147483647)this.ATN(
this.Abk+1);},BAm:function(G){if(this.Abk>1)this.ATN(this.Abk-1);},ATN:function(
E){if(this.Abk===E)return;this.Abk=E;A.pe([this,this.AB5],this);this.J3.An();},BlZ:
function(){return this.Abk;},_Init:function(aArg){C.En._Init.call(this,aArg);C.WI.
_Init.call(this.WI={I:this},0);C.Cn._Init.call(this.Zr={I:this},0);C.AVD._Init.call(
this.J3={I:this},0);this.__proto__=C.AOw;var B;this.Du(C.APJ);this.Zr.H(HD);this.
Zr.Af(true);this.Zr.T(A.aaR(A.acf.A7z));this.Zr.Bh(false);this.J3.H(BbM);this.J3.
Af(true);this.J3.T(A.aaR(A.acf.Ba6));this.J3.Bh(true);this.J3.A$K(A.aaR(A.acf.Ok
));this.J(this.Zr,0);this.J(this.J3,0);this.WI.ACh=[this,this.BlZ,this.ATN];this.
Zr.AQ=[this,this.Bf6];this.J3.AQ=[this,this.Bga];this.J3.Acp(this.N.Ce);this.J3.
Au([B=this.WI,B.Cb,B.Cd]);this.J3.CI(this.WI);this.Init(aArg);},_Done:function(){
this.__proto__=C.En;this.WI._Done();this.Zr._Done();this.J3._Done();C.En._Done.call(
this);},_ReInit:function(){C.En._ReInit.call(this);this.WI._ReInit();this.Zr._ReInit(
);this.J3._ReInit();this.Zr.T(A.aaR(A.acf.A7z));this.J3.T(A.aaR(A.acf.Ba6));this.
J3.A$K(A.aaR(A.acf.Ok));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=
this.VG)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.WI)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Zr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.J3)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::DeviceAnimalDataMenuScreen"};C.
APJ={_Init:function(aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APJ;this.Text.
R(A.aaR(A.acf.Aee));},_ReInit:function(){C.Kz._ReInit.call(this);this.Text.R(A.aaR(
A.acf.Aee));},_className:"Application::HeaderDeviceAnimalDataMenu"};C.AOz={VG:null
,Zq:null,Acg:null,Init:function(aArg){this.Bb(this.Zq);A.pe([this,this.M6],this);
},Bf5:function(G){var B;var AAC=A._GetAutoObject(A.Device.Device).AEy();switch(AAC
){case 1:A._GetAutoObject(A.Device.Device).AV(84,true,A.jV,0,null);break;case 0:
A._GetAutoObject(A.Device.Device).AV(91,true,Vk,0,[this,this.Bgm]);break;case 2:{
this.VG=[this,this.Bf5];A.zX([this,this.X0],[B=A._GetAutoObject(A.Device.Device)
,B.UI,B.Vp],0);A._GetAutoObject(A.Device.Device).AV(74,true,A.jV,0,[this,this.AgF
]);}break;default:throw new Error(BbP+AAC.toFixed());}},AgF:function(G){var B;var
At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===5)){
A.z$([this,this.X0],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vp],0);this.VG=null;
}},X0:function(G){var B;if(A._GetAutoObject(A.Device.Device).Qm.Aak===3){A._GetAutoObject(
A.Device.Device).AV(74,false,A.jV,0,[this,this.AgF]);A.z$([this,this.X0],[B=A._GetAutoObject(
A.Device.Device),B.UI,B.Vp],0);if(!!this.VG)A.pe(this.VG,this);this.VG=null;}},Bgo:
function(G){var B;var AAC=A._GetAutoObject(A.Device.Device).AEz();switch(AAC){case
1:A._GetAutoObject(A.Device.Device).AV(84,true,A.jV,0,null);break;case 0:A._GetAutoObject(
A.Device.Device).AV(95,true,A.jV,0,[this,this.BBZ]);break;case 2:{this.VG=[this,
this.Bgo];A.zX([this,this.X0],[B=A._GetAutoObject(A.Device.Device),B.UI,B.Vp],0);
A._GetAutoObject(A.Device.Device).AV(74,true,A.jV,0,[this,this.AgF]);}break;case
3:A._GetAutoObject(A.Device.Device).AV(94,true,A.jV,0,null);break;case 4:A._GetAutoObject(
A.Device.Device).AV(93,true,A.jV,0,null);break;default:throw new Error(BbP+AAC.toFixed(
));}},Bgm:function(G){var At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);switch(
At.Id){case 91:if(At.PopupState===9)A.aaS([this,this.BAq],this);break;case 92:if(
At.PopupState===9)A.aaS([this,this.BAs],this);break;default:throw new Error(BvE+
At.Id.toFixed());}},BAq:function(G){if(A._GetAutoObject(A.Device.Device).AC0()){
var A39=A._GetAutoObject(A.Device.Device).Am.Q1();A._GetAutoObject(A.Device.Device
).AV(80,true,A39.toFixed(),0,null);}else A._GetAutoObject(A.Device.Device).AV(82
,true,A.jV,0,null);A.aaS([this,this.BBU],this);},BAs:function(G){if(A._GetAutoObject(
A.Device.Device).AG2()){var A39=A._GetAutoObject(A.Device.Device).Am.Q1();A._GetAutoObject(
A.Device.Device).AV(81,true,A39.toFixed(),0,null);}else A._GetAutoObject(A.Device.
Device).AV(83,true,A.jV,0,null);A.aaS([this,this.BCz],this);},BBZ:function(G){var
At=(A.Device.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===7))
A.pe([this,this.BDG],this);},BDG:function(G){A._GetAutoObject(A.Device.Device).AV(
92,true,Vk,0,[this,this.Bgm]);},BCz:function(G){A._GetAutoObject(A.Device.Device
).AV(92,false,A.jV,0,null);},BBU:function(G){A._GetAutoObject(A.Device.Device).AV(
91,false,A.jV,0,null);},_Init:function(aArg){C.En._Init.call(this,aArg);C.Cn._Init.
call(this.Zq={I:this},0);C.Cn._Init.call(this.Acg={I:this},0);this.__proto__=C.AOz;
this.Du(C.APM);this.Zq.H(HD);this.Zq.Af(true);this.Zq.T(A.aaR(A.acf.AC0));this.Zq.
Bh(false);this.Acg.H(Pr);this.Acg.Af(true);this.Acg.T(A.aaR(A.acf.AG2));this.Acg.
Bh(true);this.J(this.Zq,-1);this.J(this.Acg,-1);this.Zq.AQ=[this,this.Bf5];this.
Acg.AQ=[this,this.Bgo];this.Init(aArg);},_Done:function(){this.__proto__=C.En;this.
Zq._Done();this.Acg._Done();C.En._Done.call(this);},_ReInit:function(){C.En._ReInit.
call(this);this.Zq._ReInit();this.Acg._ReInit();this.Zq.T(A.aaR(A.acf.AC0));this.
Acg.T(A.aaR(A.acf.AG2));},_Mark:function(D){var B;C.En._Mark.call(this,D);if((B=
this.VG)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Zq)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Acg)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::DeviceDeviceDataMenuScreen"
};C.APM={_Init:function(aArg){C.Kz._Init.call(this,aArg);this.__proto__=C.APM;this.
Text.R(A.aaR(A.acf.AC6));},_ReInit:function(){C.Kz._ReInit.call(this);this.Text.
R(A.aaR(A.acf.AC6));},_className:"Application::HeaderDeviceDeviceDataMenu"};C.MB={
Mc:null,AU8:0,AEB:false,AEx:false,AEC:false,AgD:function(G){this.A7j(this);},AT$:
function(E){if(this.Mc===E)return;this.Mc=E;if(!this.Mc)return;this.DR.AutoActions=
E;A.zV([this,this.Bhp],this.Mc,0);A.zV([this,this.Apd],this.Mc,0);A.pe([this,this.
Bhp],this);A.pe([this,this.Apd],this);},AMP:function(){this.AMR(A.aaR(A.acf.Bbc)
,[this,this.BDW],[this,this.A9W,this.AFU]);this.AMR(A.aaR(A.acf.AGS),[this,this.
BDU],[this,this.A9T,this.AFS]);this.AMR(A.aaR(A.acf.Aos),[this,this.BDV],[this,this.
A9U,this.AFT]);A._GetAutoObject(C.B4).F$();A._GetAutoObject(C.B4).N0(A.aaR(A.acf.
Bpw)+A.aaR(A.acf.Colon));A._GetAutoObject(C.B4).F$();},AMR:function(Byf,Bzp,ByL){
if(!this.Mc)return;this.Avg(Byf,Bzp,ByL);},BDW:function(G){this.AFU(!this.AEC);}
,BDU:function(G){this.AFS(!this.AEx);},BDV:function(G){this.AFT(!this.AEB);},A5k:
function(Ek,ByK){if(!this.Mc)return;if(ByK)this.Mc.Bil(Ek);else this.Mc.BpQ(Ek);
this.Mc.Cj();},A55:function(AiD,AiE,BzI){A._GetAutoObject(C.B4).ACf(AiD,AiE,[this
,this.A_a,this.AUm],BzI);},AHb:function(Ek){if(!this.Mc)return;this.Mc.AHb(Ek);this.
Mc.Cj();},AFU:function(E){if(this.AEC===E)return;this.AEC=E;this.A5k(256,E);A.abo([
this,this.A9W,this.AFU],0);},AFS:function(E){if(this.AEx===E)return;this.AEx=E;this.
A5k(2,E);A.abo([this,this.A9T,this.AFS],0);},AFT:function(E){if(this.AEB===E)return;
this.AEB=E;this.A5k(1,E);A.abo([this,this.A9U,this.AFT],0);},Bhp:function(G){this.
AFU(this.Mc.Contains(256));this.AFS(this.Mc.Contains(2));this.AFT(this.Mc.Contains(
1));if(this.Mc.Ns()>0)this.AUm(this.Mc.ADE());},AUm:function(E){if(this.AU8===E)
return;this.AU8=E;A.abo([this,this.A_a,this.AUm],0);},A9W:function(){return this.
AEC;},A9T:function(){return this.AEx;},A9U:function(){return this.AEB;},A_a:function(
){return this.AU8;},_Init:function(aArg){C.GM._Init.call(this,aArg);this.__proto__=
C.MB;},_Mark:function(D){var B;C.GM._Mark.call(this,D);if((B=this.Mc)&&(B._cycle
!=D))B._Mark(B._cycle=D);},_className:"Application::ActionListAnimalListScreen"};
C.Awu={Q:null,Cj:function(){var F;(F=this.Q,F[2].call(F[0],this.toString()));},AEv:
function(Ek){switch(Ek){case 16384:case 131072:case 1024:case 1:case 2:case 256:
return true;default:return false;}},Hi:function(G){var F;if(!!this.Q)this.EP((F=
this.Q,F[1].call(F[0])));A.we(this,0);},Au:function(E){if(A.aaZ(this.Q,E))return;
if(!!this.Q)A.z$([this,this.Hi],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.Hi],E,
0);if(!!E)A.pe([this,this.Hi],this);},AHb:function(Ek){if(this.Ns()>0)this.Ax_(this.
Ns()-1,Ek);},Bil:function(Ek){if(this.Contains(Ek))return;if(this.CC>=17){A.ab5(
"%s",AtI);return;}var AAv=0;for(;(AAv<=this.Ns())&&(this.OY(AAv)<Ek);AAv++);var ABK=
this.Ns()-1;this.J(this.OY(ABK));for(;ABK>AAv;ABK--)this.Ax_(ABK,this.OY(ABK-1));
this.Ax_(AAv,Ek);},BpQ:function(Ek){var index=this.D0(Ek);if(index<0)return;for(;
index<(this.Ns()-1);index++)this.Ax_(index,this.OY(index+1));this.Ax_(index,0);this.
CC--;},ADE:function(){var TA=0;if(this.Ns()>0)TA=this.OY(this.Ns()-1);return TA;
},_Init:function(aArg){C.VU._Init.call(this,aArg);this.__proto__=C.Awu;},_Mark:function(
D){var B;C.VU._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Application::ListActionsListClass"};C.AwD={_Init:function(){C.Awu.
_Init.call(this,0);var B;this.Au([B=A._GetAutoObject(A.Device.Device),B.A96,B.Bct
]);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.AwE={
_Init:function(){C.Awu._Init.call(this,0);var B;this.Au([B=A._GetAutoObject(A.Device.
Device),B.A97,B.Bcu]);},_ReInit:function(){},_variants:function(){return this;},
_this:null};C.AyG={_Init:function(){C.Awu._Init.call(this,0);var B;this.Au([B=A.
_GetAutoObject(A.Device.Device),B.A_C,B.BcI]);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.AD3={Q$:null,Aki:null,_Init:function(aArg){C.Df._Init.
call(this,aArg);C.CG._Init.call(this.Q$={I:this},0);A.acg.Ap._Init.call(this.Aki={
I:this},0);this.__proto__=C.AD3;this.Ev.H(BvF);this.DT.H(BvG);this.Q$.H(BvH);this.
Q$.R(A.aaR(A.acf.UE));this.Q$.A6(0x11);this.Q$.L(A.jb.Text);this.Aki.H(A07);this.
Aki.L(A.jb.Text);this.J(this.Q$,0);this.J(this.Aki,0);this.Q$.S(A.aaL(A.fl.Ag));
this.Q$.AZ(A.aaL(A.fl.Ak));this.Q$.Co(A.aaL(A.fl.Bi));this.Aki.Ax(A.aaL(A.ach.Av$
));},_Done:function(){this.__proto__=C.Df;this.Q$._Done();this.Aki._Done();C.Df.
_Done.call(this);},_ReInit:function(){C.Df._ReInit.call(this);this.Q$._ReInit();
this.Aki._ReInit();this.Q$.R(A.aaR(A.acf.UE));this.Q$.S(A.aaL(A.fl.Ag));this.Q$.
AZ(A.aaL(A.fl.Ak));this.Q$.Co(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.Df._Mark.
call(this,D);if((B=this.Q$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aki)._cycle
!=D)B._Mark(B._cycle=D);},_className:"Application::HeadlineNaisIdAnimalId"};C.ACI={
AP:null,Tg:null,Pf:null,Bfx:A.jV,Bfy:A.jV,Mz:0,Init:function(aArg){},Bl:function(
aSize){C.Ba.Bl.call(this,aSize);this.Background.H(A.abK(this.Background.M,aSize)
);this.V.H(A.abN(this.V.M,((aSize[0]*40)/100)|0));this.Pf.H([this.V.M[2]-1,0,((aSize[
0]*70)/100)|0,aSize[1]]);this.AP.H([this.Pf.M[2]-1,0,this.Pf.M[2]+1,aSize[1]]);this.
Tg.H([this.Pf.M[2],0,aSize[0],aSize[1]]);},Aj:function(Ae){C.Ba.Aj.call(this,Ae);
this.Pf.L(this.V.AR);this.Tg.L(this.V.AR);this.T(this.Bfx);this.Pf.R(this.Bfy);this.
Tg.R(this.Mz.toFixed());},Ci:function(Ad){if(!this.AY)return;this.Hv=Ad;if(!!this.
AY){var Kn=this.AY.K2(Ad,26);var A31=A._GetAutoObject(A.Device.Converter).Acj(Kn
);this.Bfx=A.abV(A31,A31.length-5);this.Bfy=A.ab2(A31,5);this.Mz=this.AY.CH(Ad,1
);this.An();}},_Init:function(aArg){C.Ba._Init.call(this,aArg);A.acg.AL._Init.call(
this.AP={I:this},0);C.CG._Init.call(this.Tg={I:this},0);C.CG._Init.call(this.Pf={
I:this},0);this.__proto__=C.ACI;this.V.H(BvI);this.AP.H(A0_);this.AP.L(A.jb.Bd);
this.Tg.H(A0$);this.Pf.H(BvJ);this.J(this.AP,0);this.J(this.Tg,0);this.J(this.Pf
,0);this.V.S(A.aaL(A.fl.Bi));this.V.AZ(A.aaL(A.fl.Bi));this.Tg.S(A.aaL(A.fl.Ak));
this.Tg.AZ(A.aaL(A.fl.Bi));this.Tg.Co(A.aaL(A.fl.Bi));this.Pf.S(A.aaL(A.fl.Ag));
this.Pf.AZ(A.aaL(A.fl.Bi));this.Pf.Co(A.aaL(A.fl.Bi));this.Init(aArg);},_Done:function(
){this.__proto__=C.Ba;this.AP._Done();this.Tg._Done();this.Pf._Done();C.Ba._Done.
call(this);},_ReInit:function(){C.Ba._ReInit.call(this);this.AP._ReInit();this.Tg.
_ReInit();this.Pf._ReInit();this.V.S(A.aaL(A.fl.Bi));this.V.AZ(A.aaL(A.fl.Bi));this.
Tg.S(A.aaL(A.fl.Ak));this.Tg.AZ(A.aaL(A.fl.Bi));this.Tg.Co(A.aaL(A.fl.Bi));this.
Pf.S(A.aaL(A.fl.Ag));this.Pf.AZ(A.aaL(A.fl.Bi));this.Pf.Co(A.aaL(A.fl.Bi));},_Mark:
function(D){var B;C.Ba._Mark.call(this,D);if((B=this.AP)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Tg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pf)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Application::CalfListNaisIdAnimalIdItem"};C.AQc={Q:null
,Init:function(aArg){var B;this.ABz(this);this.Au([B=A._GetAutoObject(A.Device.Device
).Am,B.Ff,B.Fj]);},AFn:function(G){var B;var F;var Filter;var FilterCriterion;if(
!!this.Q&&!!(F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc();FilterCriterion=(
A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.DH(26,4))?B:null);}
else{Filter=A._NewObject(A.Device.Filter,0);FilterCriterion=null;}if(!!FilterCriterion
)Filter.MZ(FilterCriterion);var Ajr=this.AwQ();if((Ajr.length>0)&&(Ajr!==Vk)){FilterCriterion=
A._NewObject(A.Device.UInt64PartialFilterCriterion,0);FilterCriterion.Initialize(
26,4,Ajr,0,6,false);Filter.CR(FilterCriterion);}if(!!this.Q)(F=this.Q,F[2].call(
F[0],Filter));this.AX.Afj(false);},ABz:function(G){var B;var F;var Filter;var FilterCriterion;
if(!!this.Q&&!!(F=this.Q,F[1].call(F[0]))){Filter=(F=this.Q,F[1].call(F[0])).Fc(
);FilterCriterion=(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(B=Filter.
DH(26,4))?B:null);if(!!FilterCriterion)Filter.MZ(FilterCriterion);(F=this.Q,F[2].
call(F[0],Filter));}},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([
this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.C7],E,0);if(!!E)A.pe([this
,this.C7],this);},C7:function(G){var B;var F;if(!(F=this.Q,F[1].call(F[0]))){this.
AX.AT4(A.jV);return;}var Azu=(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(
B=(F=this.Q,F[1].call(F[0])).DH(26,4))?B:null);if(!Azu){this.AX.AT4(Vk);this.AX.
Afj(true);}else this.AX.AT4(Azu.A4);},_Init:function(aArg){C.Ake._Init.call(this
,aArg);this.__proto__=C.AQc;this.AX.Axn(0);this.AX.Boh(true);this.AX.Dl=[this,this.
AFn];this.Init(aArg);},_Mark:function(D){var B;C.Ake._Mark.call(this,D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Application::HeaderSearchNaisId"
};C.AWp={FF:null,Db:null,Do:null,EO:null,Att:null,Init:function(aArg){var B;A.zX([
this,this.Bgv],[B=A._GetAutoObject(A.Device.Device),B.ATI,B.A1w],0);A.zX([this,this.
AdS],[B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm],0);A.zX([this,this.AdS],[B=
A._GetAutoObject(A.Device.Device),B.UH,B.Vn],0);A.pe([this,this.Bgv],this);A.pe([
this,this.AdS],this);},Bgv:function(G){var Abc=false;switch(A._GetAutoObject(A.Device.
Device).Aoy){case 0:Abc=false;break;case 3:Abc=true;break;default:throw new Error(
BvK+A._GetAutoObject(A.Device.Device).Aoy.toFixed());}A._GetAutoObject(A.Device.
Helper).JI(this.Db,Abc);A._GetAutoObject(A.Device.Helper).JI(this.Do,Abc);A._GetAutoObject(
A.Device.Helper).JI(this.EO,Abc);},AdS:function(G){var F,Cv;if(((F=this.Db.Q,F[1
].call(F[0]))+(Cv=this.Do.Q,Cv[1].call(Cv[0])))>12)(Cv=this.Do.Q,Cv[2].call(Cv[0
],12-(F=this.Db.Q,F[1].call(F[0]))));},_Init:function(aArg){C.Ch._Init.call(this
,aArg);C.BW._Init.call(this.FF={I:this},0);C.IB._Init.call(this.Db={I:this},0);C.
IB._Init.call(this.Do={I:this},0);C.Awy._Init.call(this.EO={I:this},0);C.AWo._Init.
call(this.Att={I:this},0);this.__proto__=C.AWp;var B;this.Jl(A.aaR(A.acf.UnlinkTransponder
));this.FF.H(Vj);this.FF.Af(true);this.FF.Y(true);this.FF.T(A.aaR(A.acf.AqZ));this.
FF.Bh(true);this.Db.H(AlJ);this.Db.Af(true);this.Db.Y(true);this.Db.T(A.aaR(A.acf.
Ark));this.Db.Bh(false);this.Db.Gh(2);this.Db.EZ(6);this.Db.I2(A.aaR(A.acf.OW));
this.Db.Jm(A.aaR(A.acf.EC));this.Do.H(Adc);this.Do.Af(true);this.Do.T(A.aaR(A.acf.
ZF));this.Do.Bh(true);this.Do.Gh(0);this.Do.EZ(12);this.Do.I2(A.aaR(A.acf.OW));this.
Do.Jm(A.aaR(A.acf.EC));this.EO.H(Ao3);this.EO.Aq(true);this.EO.Af(true);this.EO.
Bh(false);this.EO.AsG(A.aaR(A.acf.Aq1));this.J(this.FF,0);this.J(this.Db,0);this.
J(this.Do,0);this.J(this.EO,0);this.FF.Au([B=this.Att,B.Cb,B.Cd]);this.FF.CI(this.
Att);this.Db.Au([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm]);this.Do.Au([B=A.
_GetAutoObject(A.Device.Device),B.UH,B.Vn]);this.EO.DD(A.aaL(A.ach.Akj));this.EO.
O6([B=A._GetAutoObject(A.Device.Device),B.UG,B.Vm]);this.EO.Qd([B=A._GetAutoObject(
A.Device.Device),B.UH,B.Vn]);this.Init(aArg);},_Done:function(){this.__proto__=C.
Ch;this.FF._Done();this.Db._Done();this.Do._Done();this.EO._Done();this.Att._Done(
);C.Ch._Done.call(this);},_ReInit:function(){C.Ch._ReInit.call(this);this.FF._ReInit(
);this.Db._ReInit();this.Do._ReInit();this.EO._ReInit();this.Att._ReInit();this.
Jl(A.aaR(A.acf.UnlinkTransponder));this.FF.T(A.aaR(A.acf.AqZ));this.Db.T(A.aaR(A.
acf.Ark));this.Db.I2(A.aaR(A.acf.OW));this.Db.Jm(A.aaR(A.acf.EC));this.Do.T(A.aaR(
A.acf.ZF));this.Do.I2(A.aaR(A.acf.OW));this.Do.Jm(A.aaR(A.acf.EC));this.EO.AsG(A.
aaR(A.acf.Aq1));},_Mark:function(D){var B;C.Ch._Mark.call(this,D);if((B=this.FF).
_cycle!=D)B._Mark(B._cycle=D);if((B=this.Db)._cycle!=D)B._Mark(B._cycle=D);if((B=
this.Do)._cycle!=D)B._Mark(B._cycle=D);if((B=this.EO)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Att)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::TransponderUnlinkSettingsScreen"
};C.AWo={TransponderLinkageIdChangeMethodToString:null,Init:function(aArg){var B;
A.zX([this,this.BhY],[B=A._GetAutoObject(A.Device.Device),B.ATI,B.A1w],0);A.pe([
this,this.BhY],this);},Dx:function(){return 2;},Ge:function(aIndex){if((aIndex<0
)||(aIndex>=4))return A.jV;return this.TransponderLinkageIdChangeMethodToString.
BU(this.C9(aIndex));},Au:function(E){C.Cp.Au.call(this,E);A._GetAutoObject(A.Device.
Device).AxP(E);},BhY:function(G){this.Q=A._GetAutoObject(A.Device.Device).Aoy;A.
abo([this,this.Cb,this.Cd],0);},_Init:function(aArg){C.Cp._Init.call(this,aArg);
A.Device.TransponderLinkageIdChangeMethodToString._Init.call(this.TransponderLinkageIdChangeMethodToString={
I:this},0);this.__proto__=C.AWo;this.BL.Set(0,0);this.BL.Set(1,3);this.Init(aArg
);},_Done:function(){this.__proto__=C.Cp;this.TransponderLinkageIdChangeMethodToString.
_Done();C.Cp._Done.call(this);},_ReInit:function(){C.Cp._ReInit.call(this);this.
TransponderLinkageIdChangeMethodToString._ReInit();},_Mark:function(D){var B;C.Cp.
_Mark.call(this,D);if((B=this.TransponderLinkageIdChangeMethodToString)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Application::TransponderUnlinkIdChangeMode"};
C.AOg={Ge:function(aIndex){if((aIndex<0)||(aIndex>=40))return A.jV;return this.CountryToString.
BU(aIndex);},_Init:function(aArg){C.BH._Init.call(this,aArg);this.__proto__=C.AOg;
},_className:"Application::CountryLongName"};C.AU1={MK:null,Y5:null,Wr:null,SQ:null
,Init:function(aArg){var B;this.Bb(this.Wr);A.zX([this,this.Bf4],[B=A._GetAutoObject(
A.Device.Device),B.ATi,B.A1e],0);A.pe([this,this.Bf4],this);},TJ:function(G){var
F;var Aa=(C.Cn.isPrototypeOf(G)?G:null);var A5p=!!this.MK&&!(F=this.MK,F[1].call(
F[0]));var Az5=0;if(!Aa)return;if(Aa===this.Y5)Az5=4;else if(Aa===this.Wr)Az5=3;
else if(Aa===this.SQ)Az5=5;else throw new Error(AtE);if(!!Az5)A._GetAutoObject(A.
Device.Device).Are(A._GetAutoObject(A.Device.Device).BH,Az5,A5p);A._GetAutoObject(
A.Device.Device).Dr(0);},Bf4:function(G){var Bd7=A._GetAutoObject(A.Device.Device
).BH===1;this.SQ.Aq(Bd7);this.SQ.Y(Bd7);},_Init:function(aArg){C.OverlayMenu._Init.
call(this,aArg);C.KZ._Init.call(this.Y5={I:this},0);C.KZ._Init.call(this.Wr={I:this
},0);C.KZ._Init.call(this.SQ={I:this},0);this.__proto__=C.AU1;var B;this.H(AaD);
this.Y5.H(HD);this.Y5.Aq(true);this.Y5.T(A.aaR(A.acf.A6J));this.Y5.Bh(true);this.
Wr.H(Pr);this.Wr.Aq(true);this.Wr.T(A.aaR(A.acf.A6I));this.Wr.Bh(true);this.SQ.H(
BC);this.SQ.Aq(false);this.SQ.Y(false);this.SQ.T(A.aaR(A.acf.AOu));this.SQ.Bh(true
);this.J(this.Y5,0);this.J(this.Wr,0);this.J(this.SQ,0);this.Y5.AQ=[this,this.TJ
];this.Wr.AQ=[this,this.TJ];this.MK=[B=A._GetAutoObject(A.Device.Device),B.ATy,B.
A1o];this.SQ.AQ=[this,this.TJ];this.Init(aArg);},_Done:function(){this.__proto__=
C.OverlayMenu;this.Y5._Done();this.Wr._Done();this.SQ._Done();C.OverlayMenu._Done.
call(this);},_ReInit:function(){C.OverlayMenu._ReInit.call(this);this.Y5._ReInit(
);this.Wr._ReInit();this.SQ._ReInit();this.Y5.T(A.aaR(A.acf.A6J));this.Wr.T(A.aaR(
A.acf.A6I));this.SQ.T(A.aaR(A.acf.AOu));},_Mark:function(D){var B;C.OverlayMenu.
_Mark.call(this,D);if((B=this.MK)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Y5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Wr)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.SQ)._cycle!=D)B._Mark(B._cycle=D);},_className:"Application::PurchasedAnimalsListOverlayMenu"
};
C._Init=function(){C.ANo.__proto__=A.Core.Root;C.AB.__proto__=C.AbJ;C.Xa.__proto__=
A.Core.P;C.OS.__proto__=A.Core.P;C.ZV.__proto__=A.acl.Gp;C.Eo.__proto__=A.Core.P;
C.Yl.__proto__=C.AB;C.AVR.__proto__=C.AB;C.Av_.__proto__=C.AB;C.Rr.__proto__=C.AB;
C.Fs.__proto__=C.Hl;C.Ay.__proto__=A.Core.P;C.Ch.__proto__=C.AB;C.ArG.__proto__=
C.BT;C.BT.__proto__=A.Core.P;C.N.__proto__=A.Core.P;C.ADV.__proto__=C.Ans;C.AHt.
__proto__=C.DS;C.Cn.__proto__=C.Pe;C.Dv.__proto__=C.Ej;C.IB.__proto__=C.Dv;C.BW.
__proto__=C.Dv;C.Tb.__proto__=C.Dv;C.O3.__proto__=C.Cp;C.Rw.__proto__=C.AC;C.AV6.
__proto__=C.Ba;C.Gj.__proto__=A.Core.P;C.Ba.__proto__=C.Cn;C.GM.__proto__=C.AB;C.
ACH.__proto__=C.Ba;C.Aeu.__proto__=C.AB;C.MG.__proto__=C.OS;C.AV1.__proto__=C.AB;
C.ArF.__proto__=C.ADV;C.Gender.__proto__=C.AC;C.BirthType.__proto__=C.AC;C.AnimalType.
__proto__=C.AC;C.AVG.__proto__=C.AcP;C.EF.__proto__=A.Core.P;C.Rating.__proto__=
A.Core.P;C.As_.__proto__=A.Core.P;C.AHf.__proto__=C.Dv;C.CG.__proto__=A.Core.P;C.
Akd.__proto__=C.YO;C.AmY.__proto__=C.Rv;C.AhW.__proto__=A.Core.P;C.En.__proto__=
C.AB;C.AUR.__proto__=C.AB;C.KZ.__proto__=C.Cn;C.AnL.__proto__=C.Cn;C.OverlayMenu.
__proto__=C.AbJ;C.AQs.__proto__=C.OverlayMenu;C.GN.__proto__=A.Core.P;C.AbJ.__proto__=
A.Core.P;C.AVL.__proto__=A.acl.AeI;C.Ans.__proto__=C.BT;C.ADW.__proto__=C.Ans;C.
Kv.__proto__=C.AC;C.AVI.__proto__=C.Dv;C.AGT.__proto__=C.AB;C.H6.__proto__=C.AB;
C.WV.__proto__=C.Asb;C.IV.__proto__=C.ADW;C.Jd.__proto__=C.AB;C.AMY.__proto__=C.
AGT;C.AMU.__proto__=C.GM;C.AOc.__proto__=C.GM;C.AeM.__proto__=C.Cn;C.PK.__proto__=
C.AeM;C.AQf.__proto__=C.BT;C.Ake.__proto__=C.BT;C.DI.__proto__=C.EC;C.AX.__proto__=
A.Core.P;C.D5.__proto__=C.AC;C.Z6.__proto__=C.BW;C.AU9.__proto__=C.AB;C.Ach.__proto__=
C.Cn;C.Uy.__proto__=C.Cn;C.AOp.__proto__=C.Ch;C.AV8.__proto__=C.Ch;C.AOD.__proto__=
C.Ch;C.AVj.__proto__=C.Ch;C.Xp.__proto__=A.Core.P;C.Rc.__proto__=C.Fs;C.D4.__proto__=
A.Core.P;C.Uu.__proto__=C.AB;C.AWG.__proto__=C.GM;C.AMZ.__proto__=C.AyE;C.AWr.__proto__=
C.Ch;C.Afa.__proto__=C.AC;C.AyE.__proto__=C.AB;C.AWP.__proto__=C.Ch;C.AVH.__proto__=
C.AcP;C.ACb.__proto__=A.Graphics.HC;C.AqV.__proto__=C.AB;C.ASv.__proto__=A.Core.
P;C.Fv.__proto__=C.OverlayMenu;C.Abi.__proto__=C.BW;C.AjI.__proto__=C.Cn;C.AMG.__proto__=
C.Fv;C.Cp.__proto__=C.AC;C.AutoAction.__proto__=C.AC;C.AMM.__proto__=C.VU;C.AMN.
__proto__=C.Fv;C.Sz.__proto__=C.Uy;C.ANt.__proto__=C.VU;C.WK.__proto__=C.Fs;C.VQ.
__proto__=A.Core.P;C.KJ.__proto__=A.Core.P;C.AST.__proto__=C.H6;C.AVa.__proto__=
C.OverlayMenu;C.RatingMode.__proto__=C.Cp;C.AOd.__proto__=C.AmY;C.Hl.__proto__=A.
Core.P;C.AWI.__proto__=C.OverlayMenu;C.WeightRecordingMode.__proto__=C.Cp;C.Abs.
__proto__=C.D5;C.Ayw.__proto__=C.ACb;C.AUM.__proto__=C.OverlayMenu;C.APi.__proto__=
A.Core.P;C.Ol.__proto__=A.Core.P;C.AUN.__proto__=A.Core.P;C.AVK.__proto__=A.acl.
AeI;C.Ali.__proto__=C.IB;C.Am0.__proto__=C.OverlayMenu;C.ACK.__proto__=C.Ba;C.YP.
__proto__=C.Ake;C.Aro.__proto__=C.H6;C.AcO.__proto__=C.Dv;C.WeightRecordingScope.
__proto__=C.AC;C.Avl.__proto__=C.AB;C.AVJ.__proto__=C.IB;C.AMW.__proto__=C.AB;C.
Asb.__proto__=C.H6;C.AHQ.__proto__=A.Core.P;C.AWL.__proto__=A.Core.P;C.Ej.__proto__=
C.Cn;C.Afc.__proto__=C.Ej;C.Ar_.__proto__=C.Afc;C.SetTransponderScreen.__proto__=
C.Rr;C.AD4.__proto__=C.EF;C.AHU.__proto__=C.Ba;C.WeightListScreen.__proto__=C.AB;
C.MC.__proto__=C.Rr;C.AME.__proto__=C.MC;C.ManualActionScanScreen.__proto__=C.MC;
C.AMF.__proto__=A.Core.P;C.AQj.__proto__=C.Df;C.AD2.__proto__=C.Df;C.Uh.__proto__=
C.Df;C.AQl.__proto__=C.Df;C.ANT.__proto__=C.Ba;C.Nm.__proto__=C.Ba;C.ANR.__proto__=
C.Ba;C.JB.__proto__=A.Core.P;C.ANQ.__proto__=C.Ba;C.Anr.__proto__=C.T5;C.AGI.__proto__=
C.Ax0;C.Ak5.__proto__=C.Ax0;C.ZU.__proto__=C.Ak5;C.AOl.__proto__=C.Pe;C.Pe.__proto__=
C.Hl;C.AQo.__proto__=C.EF;C.DT.__proto__=A.Core.P;C.ANN.__proto__=C.Aj0;C.ADY.__proto__=
C.Ui;C.Ku.__proto__=A.Core.P;C.Am_.__proto__=C.KZ;C.APG.__proto__=C.KA;C.AutoRegistrationMode.
__proto__=C.AC;C.AQp.__proto__=C.EF;C.TY.__proto__=C.AB;C.Ea.__proto__=A.Core.P;
C.AM_.__proto__=C.Sf;C.ANm.__proto__=C.Abp;C.ANh.__proto__=C.Abp;C.AU$.__proto__=
C.Ba;C.AQn.__proto__=C.EF;C.ANb.__proto__=C.Abp;C.IQ.__proto__=C.Jc;C.R$.__proto__=
C.FC;C.Sd.__proto__=C.FC;C.TX.__proto__=C.JW;C.QV.__proto__=C.FC;C.TW.__proto__=
C.JW;C.AMV.__proto__=C.AqV;C.ARS.__proto__=C.Ch;C.Abp.__proto__=C.Ea;C.Kt.__proto__=
C.Cp;C.ASr.__proto__=C.Ch;C.AM8.__proto__=C.Lk;C.AM9.__proto__=C.Ea;C.AM6.__proto__=
C.Lk;C.AM7.__proto__=C.Lk;C.Xc.__proto__=C.Ej;C.AVE.__proto__=C.Xc;C.Se.__proto__=
C.FC;C.AQe.__proto__=C.IV;C.AOe.__proto__=C.AB;C.ANX.__proto__=C.Aeu;C.AMT.__proto__=
C.Jd;C.AWF.__proto__=C.Jd;C.API.__proto__=C.KA;C.AQg.__proto__=C.KA;C.AQk.__proto__=
C.Ui;C.ANS.__proto__=C.Aj0;C.Ui.__proto__=C.Df;C.Aq$.__proto__=A.acv.ACU;C.Aj0.__proto__=
C.Ba;C.DS.__proto__=A.Core.P;C.ANE.__proto__=C.DS;C.Pm.__proto__=C.DS;C.ArD.__proto__=
A.Core.P;C.ANd.__proto__=C.Gj;C.AVd.__proto__=A.Core.P;C.Lk.__proto__=C.Ea;C.AOm.
__proto__=C.Ch;C.AvI.__proto__=C.Cn;C.ADS.__proto__=C.BT;C.ADT.__proto__=C.BT;C.
FC.__proto__=C.JW;C.APl.__proto__=C.GM;C.APk.__proto__=C.Jd;C.APW.__proto__=C.KA;
C.AD0.__proto__=C.Df;C.ACG.__proto__=C.Ba;C.AU_.__proto__=C.AhW;C.FactoryResetScope.
__proto__=C.Cp;C.SetSaveTransponderScreen.__proto__=C.SetTransponderScreen;C.AS5.
__proto__=C.MB;C.AS4.__proto__=C.Jd;C.ADU.__proto__=C.KA;C.ACo.__proto__=C.D5;C.
AMJ.__proto__=C.Fv;C.AMX.__proto__=C.Avl;C.NewAnimalSetTransponderScreen.__proto__=
C.Ate;C.BH.__proto__=C.AC;C.Pi.__proto__=A.Core.P;C.Sa.__proto__=C.FC;C.Sb.__proto__=
C.FC;C.EaseOfDelivery.__proto__=C.AC;C.Breed.__proto__=C.AC;C.ASC.__proto__=C.OverlayMenu;
C.Wb.__proto__=C.Uy;C.Awy.__proto__=C.Cn;C.AnimalSingleInfoScreen.__proto__=C.TY;
C.AnimalMultiInfoScreen.__proto__=C.TY;C.ANa.__proto__=C.OverlayMenu;C.Jh.__proto__=
A.Core.P;C.AMI.__proto__=C.GM;C.AMH.__proto__=C.Jd;C.AQd.__proto__=C.IV;C.Ato.__proto__=
C.Pi;C.ArU.__proto__=C.Pi;C.AvE.__proto__=C.AC;C.AM4.__proto__=C.AC;C.AHe.__proto__=
C.Ej;C.G8.__proto__=A.Core.P;C.ARV.__proto__=C.HQ;C.AWw.__proto__=C.Yl;C.ASP.__proto__=
C.WV;C.AEr.__proto__=C.Lq;C.HQ.__proto__=C.G8;C.Lq.__proto__=C.G8;C.EartagNrAssignmentMode.
__proto__=C.AC;C.Awo.__proto__=C.HQ;C.AVC.__proto__=C.BW;C.NewAnimalsSetTransponderScreen.
__proto__=C.Ate;C.ReasonOfLeaving.__proto__=C.AC;C.Pb.__proto__=C.BW;C.Aff.__proto__=
C.Ep;C.ASI.__proto__=C.Ep;C.ASH.__proto__=C.Ep;C.Ep.__proto__=A.Core.P;C.Rs.__proto__=
C.Ej;C.ARW.__proto__=C.Lq;C.Awn.__proto__=A.Core.P;C.EC.__proto__=A.Core.P;C.FE.
__proto__=C.AB;C.AOW.__proto__=C.AB;C.AOZ.__proto__=C.FE;C.AO0.__proto__=C.FE;C.
Arr.__proto__=C.FE;C.AbV.__proto__=C.Akd;C.KA.__proto__=C.Akd;C.Av8.__proto__=C.
AbV;C.APU.__proto__=C.AbV;C.APT.__proto__=C.AbV;C.APS.__proto__=C.BT;C.AeU.__proto__=
C.EF;C.Ang.__proto__=C.Ba;C.AjQ.__proto__=C.IQ;C.ADj.__proto__=A.Core.P;C.Alf.__proto__=
A.Core.P;C.Rv.__proto__=C.AB;C.AV7.__proto__=C.Rv;C.APV.__proto__=C.BT;C.Df.__proto__=
C.EF;C.Kz.__proto__=C.BT;C.APO.__proto__=C.Kz;C.APQ.__proto__=C.Kz;C.YK.__proto__=
C.Ang;C.AgW.__proto__=C.Hl;C.AOJ.__proto__=C.GM;C.AOI.__proto__=C.Jd;C.APR.__proto__=
C.KA;C.AbQ.__proto__=C.AcO;C.Aj7.__proto__=C.PK;C.ACA.__proto__=C.PK;C.AQi.__proto__=
C.Df;C.ANP.__proto__=C.Ba;C.Sc.__proto__=C.FC;C.AM5.__proto__=C.FC;C.AOB.__proto__=
C.En;C.AOC.__proto__=C.En;C.APP.__proto__=C.Kz;C.NA.__proto__=C.Ach;C.AOx.__proto__=
C.En;C.APK.__proto__=C.Kz;C.Qa.__proto__=C.Cn;C.SA.__proto__=C.AB;C.AOX.__proto__=
C.SA;C.AOY.__proto__=C.SA;C.AO1.__proto__=C.Arr;C.AOU.__proto__=C.FE;C.Abo.__proto__=
C.IQ;C.PJ.__proto__=C.IQ;C.ANf.__proto__=C.Am0;C.ASp.__proto__=C.Uu;C.ASo.__proto__=
C.Uu;C.AS0.__proto__=C.MB;C.ASZ.__proto__=C.Jd;C.AP9.__proto__=C.KA;C.Alb.__proto__=
C.GM;C.AVk.__proto__=C.Jd;C.AeR.__proto__=C.YO;C.ACF.__proto__=C.Ba;C.ADZ.__proto__=
C.Df;C.AP$.__proto__=C.BT;C.Abr.__proto__=C.N2;C.Yd.__proto__=C.N2;C.Sf.__proto__=
C.Ea;C.Ye.__proto__=C.Sf;C.Yb.__proto__=C.IP;C.Abm.__proto__=C.IP;C.Ya.__proto__=
C.IP;C.Abl.__proto__=C.IP;C.ANc.__proto__=C.AB;C.IP.__proto__=C.Jc;C.Jc.__proto__=
C.Hl;C.N2.__proto__=C.FC;C.AxZ.__proto__=C.ZU;C.AOk.__proto__=C.Am_;C.Ax1.__proto__=
C.ZU;C.AUZ.__proto__=C.Ch;C.AUX.__proto__=C.Ep;C.ART.__proto__=C.Lq;C.AUY.__proto__=
C.Ep;C.NewMenu.__proto__=C.AB;C.ASQ.__proto__=C.H6;C.ANe.__proto__=C.Am0;C.ANu.__proto__=
C.VU;C.JW.__proto__=C.Jc;C.AQb.__proto__=C.YP;C.AbP.__proto__=C.Cp;C.AQm.__proto__=
C.EF;C.MotherScanScreen.__proto__=C.MC;C.AQa.__proto__=C.ArF;C.Jr.__proto__=A.Core.
P;C.AP8.__proto__=C.BT;C.SetSaveNaisIdScreen.__proto__=C.Rr;C.AOK.__proto__=C.Aro;
C.U$.__proto__=C.Cp;C.Va.__proto__=C.U$;C.Ac_.__proto__=C.U$;C.Aef.__proto__=C.AC;
C.AHd.__proto__=C.Ej;C.AOA.__proto__=C.En;C.APN.__proto__=C.Kz;C.AOy.__proto__=C.
En;C.APL.__proto__=C.Kz;C.ArH.__proto__=C.Uh;C.AQh.__proto__=C.Uh;C.Ara.__proto__=
C.Nm;C.ANO.__proto__=C.Nm;C.ASJ.__proto__=C.Aff;C.YO.__proto__=C.BT;C.AcP.__proto__=
C.BW;C.FP.__proto__=C.AC;C.ANi.__proto__=C.FP;C.ANj.__proto__=C.FP;C.AM1.__proto__=
C.Jd;C.T5.__proto__=C.BW;C.ASS.__proto__=C.AB;C.Ate.__proto__=C.SetTransponderScreen;
C.AEs.__proto__=C.HQ;C.Atf.__proto__=C.Pb;C.Aya.__proto__=C.Pb;C.AcR.__proto__=C.
Cp;C.AWV.__proto__=C.MB;C.AWU.__proto__=C.Jd;C.ARX.__proto__=A.Core.P;C.ARU.__proto__=
C.HQ;C.ADo.__proto__=C.AbQ;C.Md.__proto__=A.Core.P;C.AVi.__proto__=C.Ch;C.AVh.__proto__=
C.Ch;C.AWm.__proto__=C.Ch;C.AfP.__proto__=C.Cp;C.Jo.__proto__=A.acn.Jo;C.AWa.__proto__=
C.AB;C.AU2.__proto__=C.Alb;C.AD1.__proto__=C.Df;C.ANC.__proto__=C.Alb;C.APH.__proto__=
C.AeR;C.AP_.__proto__=C.AeR;C.ACJ.__proto__=C.Ba;C.AVB.__proto__=C.Tb;C.AVF.__proto__=
C.Rs;C.AP7.__proto__=C.BT;C.ASA.__proto__=C.Fv;C.ASz.__proto__=C.Fv;C.ASy.__proto__=
C.Fv;C.AMO.__proto__=C.AmZ;C.ASE.__proto__=C.Uy;C.ANA.__proto__=C.OverlayMenu;C.
AEM.__proto__=C.AC;C.AHx.__proto__=C.Pe;C.AHV.__proto__=C.Cp;C.AVD.__proto__=C.BW;
C.WI.__proto__=C.Cp;C.AOw.__proto__=C.En;C.APJ.__proto__=C.Kz;C.AOz.__proto__=C.
En;C.APM.__proto__=C.Kz;C.MB.__proto__=C.GM;C.Awu.__proto__=C.VU;C.AD3.__proto__=
C.Df;C.ACI.__proto__=C.Ba;C.AQc.__proto__=C.Ake;C.AWp.__proto__=C.Ch;C.AWo.__proto__=
C.Cp;C.AOg.__proto__=C.BH;C.AU1.__proto__=C.OverlayMenu;};C._ReInit=function(){var
B;if((B=C.Aye._this))B._ReInit(),C.Aye._ReInit.call(B);if((B=C.Ayf._this))B._ReInit(
),C.Ayf._ReInit.call(B);if((B=C.A7._this))B._ReInit(),C.A7._ReInit.call(B);if((B=
C.PH._this))B._ReInit(),C.PH._ReInit.call(B);if((B=C.AutoActions._this))B._ReInit(
),C.AutoActions._ReInit.call(B);if((B=C.AfF._this))B._ReInit(),C.AfF._ReInit.call(
B);if((B=C.B4._this))B._ReInit(),C.B4._ReInit.call(B);if((B=C.W6._this))B._ReInit(
),C.W6._ReInit.call(B);if((B=C.Atg._this))B._ReInit(),C.Atg._ReInit.call(B);if((
B=C.Aon._this))B._ReInit(),C.Aon._ReInit.call(B);if((B=C.DR._this))B._ReInit(),C.
DR._ReInit.call(B);if((B=C.Avt._this))B._ReInit(),C.Avt._ReInit.call(B);if((B=C.
AmV._this))B._ReInit(),C.AmV._ReInit.call(B);if((B=C.AwD._this))B._ReInit(),C.AwD.
_ReInit.call(B);if((B=C.AwE._this))B._ReInit(),C.AwE._ReInit.call(B);if((B=C.AyG.
_this))B._ReInit(),C.AyG._ReInit.call(B);};C.DK=function(D){var B;if((B=C.Aye._this
)&&(B._cycle!=D))B._Done(C.Aye._this=null);if((B=C.Ayf._this)&&(B._cycle!=D))B._Done(
C.Ayf._this=null);if((B=C.A7._this)&&(B._cycle!=D))B._Done(C.A7._this=null);if((
B=C.PH._this)&&(B._cycle!=D))B._Done(C.PH._this=null);if((B=C.AutoActions._this)&&(
B._cycle!=D))B._Done(C.AutoActions._this=null);if((B=C.AfF._this)&&(B._cycle!=D)
)B._Done(C.AfF._this=null);if((B=C.B4._this)&&(B._cycle!=D))B._Done(C.B4._this=null
);if((B=C.W6._this)&&(B._cycle!=D))B._Done(C.W6._this=null);if((B=C.Atg._this)&&(
B._cycle!=D))B._Done(C.Atg._this=null);if((B=C.Aon._this)&&(B._cycle!=D))B._Done(
C.Aon._this=null);if((B=C.DR._this)&&(B._cycle!=D))B._Done(C.DR._this=null);if((
B=C.Avt._this)&&(B._cycle!=D))B._Done(C.Avt._this=null);if((B=C.AmV._this)&&(B._cycle
!=D))B._Done(C.AmV._this=null);if((B=C.AwD._this)&&(B._cycle!=D))B._Done(C.AwD._this=
null);if((B=C.AwE._this)&&(B._cycle!=D))B._Done(C.AwE._this=null);if((B=C.AyG._this
)&&(B._cycle!=D))B._Done(C.AyG._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */