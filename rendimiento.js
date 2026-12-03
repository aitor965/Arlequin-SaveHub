// Copia de src/rendimiento.js de GameHub (la genera herramientas/textos_web_estadisticas.py): no cambiar aquí.
(function () {
// Puntuación de rendimiento en JUEGOS de cada procesador y gráfica (no productividad), hecha a mano el 14-11-2026.
// Lo usa Estadísticas para ordenar los modelos: más puntos = más potente; los que no están, al final.
// Escala: Procesadores, 100 = Ryzen 7 9850X3D (juegos a 1080p). Gráficas, 100 = RTX 5090 (raster, 1440p/4K).
// El ORDEN de las líneas da igual: para añadir un modelo, escribe «Nombre | puntos» donde quieras (aquí van de
// mayor a menor por comodidad). Los nombres van como los da Windows (sin (R)/(TM));
// las gráficas de portátil NVIDIA llevan «Laptop GPU».

const PROCESADORES = `
AMD Ryzen 7 9850X3D | 100
AMD Ryzen 9 9950X3D2 | 97
AMD Ryzen 7 9800X3D | 96
AMD Ryzen 9 9950X3D | 95
AMD Ryzen 9 9900X3D | 92
AMD Ryzen 9 7950X3D | 87
AMD Ryzen 7 7800X3D | 87
AMD Ryzen 9 9950X | 85
AMD Ryzen 9 9955HX3D | 84
AMD Ryzen 9 7900X3D | 83
AMD Ryzen 9 9900X | 83
AMD Ryzen 7 9700X | 82
AMD Ryzen 9 7945HX3D | 81
AMD Ryzen 7 7700X3D | 80
Intel Core Ultra 7 270K Plus | 80
Intel Core i9-14900KS | 79
AMD Ryzen 9 7950X | 79
AMD Ryzen 9 9955HX | 79
AMD Ryzen 5 7600X3D | 78
Intel Core i9-14900K | 78
Intel Core Ultra 9 285K | 77
Intel Core i9-13900KS | 77
AMD Ryzen 5 9600X | 77
AMD Ryzen 9 7900X | 76
Intel Core Ultra 9 290HX Plus | 76
Intel Core i7-14700K | 75
Intel Core i9-13900K | 75
AMD Ryzen 7 7700X | 74
AMD Ryzen 5 9600 | 74
AMD Ryzen 9 7945HX | 74
Intel Core Ultra 7 265K | 73
Intel Core Ultra 9 285HX | 73
Intel Core i9-14900HX | 72
AMD Ryzen 7 7700 | 71
Intel Core i7-13700K | 70
Intel Core Ultra 5 250K Plus | 70
AMD Ryzen 5 7600X | 70
Intel Core Ultra 9 275HX | 70
Intel Core i9-13980HX | 70
Intel Core i9-13950HX | 69
Intel Core i9-12900KS | 68
Intel Core i5-14600K | 67
AMD Ryzen 5 7600 | 67
AMD Ryzen 7 5800X3D | 67
Intel Core Ultra 5 245K | 66
Intel Core i9-12900K | 66
AMD Ryzen 7 7745HX | 66
Intel Core i5-13600K | 65
AMD Ryzen AI Max+ 395 | 65
AMD Ryzen 5 7500F | 64
Intel Core i7-14650HX | 64
AMD Ryzen 7 5700X3D | 62
Intel Core i7-13700HX | 62
Intel Core Ultra 7 255HX | 62
Intel Core i7-12700K | 61
Intel Core i7-13650HX | 60
AMD Ryzen 5 5600X3D | 59
AMD Ryzen 9 5950X | 58
Intel Core i5-12600K | 57
AMD Ryzen 9 5900X | 56
Intel Core i9-13900H | 56
AMD Ryzen 7 5800X | 55
Intel Core Ultra 9 386H | 55
Intel Core Ultra 9 285H | 55
AMD Ryzen AI 9 HX 370 | 54
Intel Core i5-14400 | 53
Intel Core i5-13400 | 52
AMD Ryzen 7 5700X | 52
AMD Ryzen 7 8700G | 52
AMD Ryzen 9 8945HS | 52
AMD Ryzen 9 7940HS | 52
Intel Core Ultra 7 265H | 52
Intel Core i7-13700H | 52
Intel Core i9-12900H | 52
AMD Ryzen 5 5600X | 50
AMD Ryzen 7 8845HS | 50
AMD Ryzen 7 7840HS | 50
Intel Core Ultra 7 255H | 50
Intel Core i5-12400 | 49
AMD Ryzen 5 8600G | 48
AMD Ryzen 5 5600 | 48
Intel Core Ultra 9 185H | 48
Intel Core i7-13620H | 48
Intel Core i7-12700H | 48
Intel Core i9-11900K | 48
Intel Core Ultra 7 165H | 46
Intel Core i7-12650H | 46
Intel Core i5-13500H | 46
Intel Core i9-10900K | 46
Intel Core Ultra 7 155H | 45
Intel Core i7-11700K | 45
Intel Core i5-11600K | 45
AMD Ryzen 7 7735HS | 44
AMD Ryzen 9 6900HX | 44
Intel Core i5-12500H | 44
AMD Ryzen 7 6800H | 43
Intel Core i7-11700 | 43
Intel Core i7-10700K | 43
AMD Ryzen AI 7 350 | 42
Intel Core Ultra 7 258V | 42
Intel Core i5-13420H | 42
Intel Core Ultra 5 125H | 42
AMD Ryzen 9 5900HX | 42
AMD Ryzen 5 8645HS | 42
AMD Ryzen 5 7640HS | 42
Intel Core i7-11800H | 42
AMD Ryzen 7 5800H | 41
Intel Core i7-10700 | 41
Intel Core i5-10600K | 41
Intel Core i9-9900K | 41
Intel Core i5-12450H | 40
AMD Ryzen 7 8840U | 40
AMD Ryzen 7 7840U | 40
AMD Ryzen Z1 Extreme | 40
Intel Core i3-13100 | 40
Intel Core i3-12100 | 40
Intel Core i5-11400 | 40
AMD Ryzen 7 5700G | 40
Intel Xeon E-2288G | 40
AMD Ryzen 7 3800X | 40
AMD Ryzen 5 5600H | 38
AMD Ryzen 5 5500 | 38
AMD Ryzen 5 5600G | 38
AMD Ryzen 7 3700X | 38
Intel Core i5-10600 | 38
Intel Core i7-9700K | 37
AMD Ryzen 5 6600H | 36
AMD Ryzen 5 7640U | 36
AMD Ryzen 5 8500G | 36
Intel Core i5-11400H | 36
Intel Core i7-1360P | 36
AMD Ryzen 5 3600X | 36
Intel Core i7-8700K | 36
AMD Ryzen 5 3600 | 35
Intel Core i5-10400 | 35
AMD Ryzen 7 5800U | 34
Intel Core i7-10750H | 34
AMD Ryzen 5 7430U | 33
AMD Ryzen 7 7730U | 33
Intel Core i7-9700 | 33
Intel Core i7-8700 | 33
AMD Ryzen 7 4800H | 33
Intel Core i5-1335U | 32
AMD Ryzen 7 5700U | 32
Intel Xeon E-2176G | 32
AMD Ryzen 5 5600U | 31
AMD Ryzen 5 5625U | 31
AMD Ryzen 5 4600H | 31
AMD Ryzen 3 3300X | 31
Intel Core i5-9600K | 31
Intel Core i7-7700K | 31
Intel Core i7-1255U | 30
Intel Core i5-1235U | 30
Intel Core i7-9750H | 30
AMD Ryzen 5 3500X | 29
Intel Core i5-8600K | 29
AMD Ryzen 7 2700X | 29
Intel Core i3-10100 | 28
Intel Core i7-1165G7 | 28
AMD Ryzen 5 3500 | 28
Intel Core i5-9600 | 28
Intel Core i7-8750H | 28
Intel Xeon E3-1270 v6 | 28
Intel Core i7-7700 | 28
AMD Ryzen 5 2600X | 27
AMD Ryzen 7 2700 | 27
Intel Core i5-1135G7 | 26
Intel Core i5-9400 | 26
AMD Ryzen 3 3100 | 26
Intel Core i5-8400 | 26
AMD Ryzen 5 2600 | 25
Intel Core i7-6700K | 25
AMD Ryzen 5 1600 AF | 24
Intel Core i5-10300H | 24
Intel Core i3-8350K | 24
Intel Core i5-7600K | 24
Intel Core i7-4790K | 23
Intel Core i3-9100 | 22
Intel Core i5-9300H | 22
Intel Xeon E3-1245 v5 | 22
Intel Core i7-6700 | 22
Intel Core i5-8300H | 22
Intel Core i5-6600K | 22
AMD Ryzen 7 1700X | 21
AMD Ryzen 5 1600X | 21
Intel Core i7-7700HQ | 21
Intel Core i5-7600 | 21
Intel Core i3-8100 | 21
Intel Core i7-4790 | 21
Intel Xeon E5-1650 v4 | 21
AMD Custom APU 0932 | 20
AMD Custom APU 0405 | 20
AMD Ryzen 5 1600 | 20
Intel Core i7-4770K | 20
AMD Ryzen 7 1700 | 19
Intel Core i5-7500 | 19
Intel Core i5-6600 | 19
Intel Core i7-4770 | 19
Intel Core i7-4790S | 19
Intel Core i7-7700T | 18
Intel Core i7-6700HQ | 18
Intel Xeon E3-1230 v3 | 18
Intel Core i5-4690K | 18
Intel Core i5-7400 | 17
Intel Core i5-6500 | 17
AMD Ryzen 5 2400G | 17
Intel Core i5-4690 | 17
Intel Core i5-4670K | 17
Intel Core i5-4590 | 16
Intel Core i5-4670 | 16
Intel Xeon E5-2680 v4 | 16
AMD Ryzen 5 3550H | 15
Intel Core i7-4770T | 15
Intel Core i5-6400 | 15
Intel Core i7-3770K | 15
Intel Core i3-7350K | 15
Intel Core i5-7300HQ | 14
Intel Core i7-3770 | 14
Intel Xeon E3-1230 v2 | 14
Intel Xeon E5-2670 v3 | 14
Intel Core i5-4570 | 14
Intel Core i5-3570K | 14
Intel Core i3-7100 | 14
Intel Core i5-6300HQ | 13
Intel Core i5-4460 | 13
Intel Core i5-4440 | 13
Intel Core i7-2600K | 13
Intel Core i5-3570 | 13
Intel Core i5-4570S | 12
Intel Core i3-6100 | 12
Intel Pentium G4620 | 11
Intel Pentium G4560 | 10
AMD FX-9590 | 9.5
Intel Core i3-4170 | 9.5
AMD Athlon 3000G | 9
AMD FX-9370 | 9
Intel Xeon X5675 | 9
Intel Core i3-4160 | 9
AMD FX-8370 | 8.8
Intel Xeon X5670 | 8.8
AMD FX-8350 | 8.5
Intel Core i3-4130 | 8.5
Intel Pentium G4500 | 8.5
AMD FX-8320 | 8.2
AMD Athlon 200GE | 8
AMD FX-8300 | 8
AMD Athlon X4 880K | 8
AMD A10-7890K | 8
Intel Xeon X5650 | 7.5
AMD Athlon X4 870K | 7.5
AMD A10-7870K | 7.5
Intel Pentium G4400 | 7.5
AMD Athlon X4 860K | 7
AMD A10-7850K | 7
Intel Pentium G3258 | 7
AMD FX-6350 | 6.8
AMD Phenom II X6 1100T | 6.8
Intel Core i3-3250 | 6.8
AMD Phenom II X6 1090T | 6.6
AMD FX-8150 | 6.5
AMD FX-6300 | 6.5
Intel Core i3-3220 | 6.5
AMD Phenom II X6 1075T | 6.4
Intel Core i3-2120 | 6.3
AMD Athlon X4 840 | 6
AMD A8-7650K | 6
AMD Phenom II X6 1055T | 6
AMD Athlon X4 750K | 5.8
AMD A10-6800K | 5.8
Intel Pentium G3220 | 5.8
AMD A10-5800K | 5.5
AMD Phenom II X4 980 | 5.5
AMD Phenom II X4 975 | 5.4
AMD A8-6600K | 5.3
Intel Core 2 Extreme QX9775 | 5.3
AMD Phenom II X4 965 | 5.2
AMD A8-5600K | 5
AMD Phenom II X4 955 | 5
Intel Core 2 Extreme QX9770 | 5
Intel Pentium G2130 | 5
Intel Core 2 Quad Q9650 | 4.9
Intel Core 2 Extreme QX9650 | 4.8
Intel Pentium G2020 | 4.7
AMD Athlon II X4 645 | 4.6
Intel Core 2 Quad Q9550 | 4.5
AMD A8-3870K | 4.4
AMD Athlon II X4 640 | 4.4
AMD Athlon II X4 635 | 4.2
Intel Pentium G870 | 4.2
AMD Athlon II X4 630 | 4
Intel Core 2 Quad Q9450 | 4
Intel Celeron G1620 | 4
Intel Pentium G860 | 4
AMD A6-3670K | 3.8
Intel Core 2 Quad Q9400 | 3.8
Intel Celeron G1610 | 3.8
Intel Core 2 Quad Q8400 | 3.5
Intel Core 2 Quad Q8300 | 3.4
Intel Celeron G550 | 3.3
Intel Core 2 Quad Q6600 | 3.2
Intel Celeron G540 | 3.2
Intel Celeron G530 | 3
Intel Core 2 Duo E8600 | 3
Intel Core 2 Duo E8500 | 2.9
Intel Core 2 Duo E8400 | 2.8
Intel Core 2 Duo E7600 | 2.5
Intel Core 2 Duo E7500 | 2.4
Intel Core 2 Duo E7400 | 2.3
`

const GRAFICAS = `
NVIDIA GeForce RTX 5090 | 100
NVIDIA GeForce RTX 4090 | 76
NVIDIA GeForce RTX 5080 | 64
AMD Radeon RX 7900 XTX | 60
NVIDIA GeForce RTX 4080 Super | 59
NVIDIA GeForce RTX 4080 | 57
NVIDIA GeForce RTX 5070 Ti | 57
AMD Radeon RX 9070 XT | 56
AMD Radeon RX 7900 XT | 52
NVIDIA GeForce RTX 4070 Ti Super | 52
NVIDIA GeForce RTX 5090 Laptop GPU | 52
NVIDIA GeForce RTX 3090 Ti | 50.5
AMD Radeon RX 9070 | 50
NVIDIA GeForce RTX 4070 Ti | 48
NVIDIA GeForce RTX 5070 | 48
AMD Radeon RX 7900 GRE | 47
NVIDIA GeForce RTX 5080 Laptop GPU | 47
NVIDIA GeForce RTX 4090 Laptop GPU | 46.5
NVIDIA GeForce RTX 4070 Super | 46
NVIDIA GeForce RTX 3090 | 46
AMD Radeon RX 6950 XT | 45
AMD Radeon RX 9070 GRE | 44
NVIDIA GeForce RTX 3080 Ti | 44
AMD Radeon RX 6900 XT | 43
AMD Radeon RX 7800 XT | 42.5
NVIDIA GeForce RTX 3080 | 41
AMD Radeon RX 6800 XT | 41
NVIDIA GeForce RTX 4070 | 39.5
NVIDIA GeForce RTX 4080 Laptop GPU | 38.5
NVIDIA GeForce RTX 5070 Ti Laptop GPU | 38
AMD Radeon RX 9060 XT 16GB | 36
NVIDIA GeForce RTX 5060 Ti 16GB | 36
AMD Radeon RX 7700 XT | 35
AMD Radeon RX 6800 | 35
AMD Radeon RX 9060 XT 8GB | 35
NVIDIA GeForce RTX 5060 Ti 8GB | 35
NVIDIA GeForce RTX 3070 Ti | 34
AMD Radeon RX 6750 XT | 33
NVIDIA GeForce RTX 3080 Ti Laptop GPU | 32
NVIDIA GeForce RTX 4060 Ti 16GB | 31.5
NVIDIA GeForce RTX 3070 | 31.5
NVIDIA GeForce RTX 4060 Ti 8GB | 31
NVIDIA GeForce RTX 2080 Ti | 31
NVIDIA GeForce RTX 5060 | 30.5
AMD Radeon RX 6700 XT | 30
AMD Radeon 8060S | 30
NVIDIA GeForce RTX 5070 Laptop GPU | 30
AMD Radeon RX 6700 | 29
NVIDIA GeForce RTX 3080 Laptop GPU | 29
NVIDIA GeForce RTX 3060 Ti | 28.5
NVIDIA GeForce RTX 4070 Laptop GPU | 27.5
Intel Arc B580 | 27.5
AMD Radeon RX 7600 XT | 27
NVIDIA GeForce RTX 2080 Super | 27
AMD Radeon 8050S | 26
NVIDIA GeForce RTX 3070 Ti Laptop GPU | 26
NVIDIA GeForce RTX 2080 | 26
NVIDIA GeForce RTX 4060 | 25.5
AMD Radeon RX 7600 | 24.5
AMD Radeon RX 6650 XT | 24
Intel Arc B570 | 24
NVIDIA GeForce RTX 2070 Super | 24
NVIDIA GeForce RTX 3070 Laptop GPU | 24
AMD Radeon RX 6600 XT | 24
NVIDIA GeForce RTX 5060 Laptop GPU | 23.5
AMD Radeon RX 5700 XT | 23.5
Intel Arc A770 | 22.5
NVIDIA GeForce RTX 5050 | 22
NVIDIA GeForce RTX 3060 12GB | 22
AMD Radeon RX 5700 | 22
NVIDIA GeForce GTX 1080 Ti | 22
NVIDIA GeForce RTX 4060 Laptop GPU | 21.5
AMD Radeon RX 6600 | 21.5
NVIDIA GeForce RTX 2070 | 21.5
Intel Arc A750 | 21
NVIDIA GeForce RTX 2060 Super | 20.5
AMD Radeon RX 6650M XT | 20
AMD Radeon RX 5600 XT | 19.5
NVIDIA GeForce RTX 3060 Laptop GPU | 19
NVIDIA GeForce RTX 4050 Laptop GPU | 18.5
NVIDIA GeForce RTX 2060 | 18.5
Intel Arc A580 | 18.5
NVIDIA GeForce GTX 1080 | 18.5
AMD Radeon RX 5700M | 18
AMD Radeon RX Vega 64 | 17.5
AMD Radeon RX 6600M | 17
NVIDIA GeForce GTX 1070 Ti | 17
AMD Radeon RX Vega 56 | 16
NVIDIA GeForce RTX 3050 | 15
NVIDIA GeForce GTX 1660 Ti | 15
NVIDIA GeForce GTX 1660 Super | 15
NVIDIA GeForce GTX 980 Ti | 14.5
NVIDIA GeForce GTX 1070 | 14.5
AMD Radeon RX 5600M | 14
NVIDIA GeForce GTX 1660 | 13.5
AMD Radeon RX 590 | 13
AMD Radeon RX 590 GME | 13
AMD Radeon RX 5500 XT | 12.5
NVIDIA GeForce GTX 1650 Super | 12.5
NVIDIA GeForce RTX 3050 Ti Laptop GPU | 11.5
AMD Radeon RX 580 | 11.5
Radeon RX 580 Series | 11.5
AMD Radeon RX 5500 | 11
NVIDIA GeForce GTX 1060 6GB | 11
NVIDIA GeForce RTX 3050 Laptop GPU | 10.5
AMD Radeon RX 580 2048SP | 10.5
NVIDIA GeForce GTX 980 | 10.5
AMD Radeon R9 390 | 10.5
AMD Radeon RX 570 | 10
AMD Radeon R9 290X | 10
NVIDIA GeForce GTX 970 | 10
AMD Radeon RX 6500 XT | 9.5
AMD Radeon RX 5500M | 9.5
AMD Radeon RX 470 | 9.5
NVIDIA GeForce GTX 1060 3GB | 9.5
AMD Radeon R9 290 | 9.5
AMD Radeon 890M | 9
AMD Radeon Graphics (16 CU, RDNA 3.5) | 9
NVIDIA GeForce GTX 780 Ti | 9
AMD Radeon RX 6500M | 9
NVIDIA GeForce GTX 1650 Ti | 8.5
NVIDIA GeForce GTX 1650 | 8
NVIDIA GeForce GTX 780 | 8
AMD Radeon 880M | 7.5
AMD Radeon R9 380X | 7.5
Intel Arc A380 | 7.2
NVIDIA GeForce GTX 980M | 7
AMD Radeon HD 7970 | 7
Intel Arc 140V | 7
AMD Radeon RX 5300 | 7
AMD Radeon RX 6400 | 6.8
AMD Radeon R9 380 | 6.8
AMD Radeon R9 280X | 6.8
AMD Radeon 860M | 6.6
NVIDIA GeForce GTX 960 | 6.5
NVIDIA GeForce GTX 1050 Ti | 6.5
AMD Radeon 780M | 6.2
AMD Radeon Graphics (12 CU, RDNA 3) | 6.2
Intel Arc 140T | 6.2
AMD Radeon HD 7950 | 6.2
NVIDIA GeForce GTX 770 | 5.8
Intel Arc 130V | 5.8
Intel Arc Graphics (8 Xe) | 5.5
AMD Radeon RX 560X | 5.5
AMD Radeon R9 270X | 5.5
AMD Radeon RX 560 | 5.3
NVIDIA GeForce GTX 1050 | 5.2
AMD Radeon RX 460 | 5.2
NVIDIA GeForce GTX 660 Ti | 5.2
Intel Arc A370M | 5
Intel Arc 130T | 5
Intel Arc Graphics (7 Xe) | 5
AMD Radeon Pro 460 | 5
AMD Radeon R7 370 | 5
AMD Radeon R9 270 | 5
AMD Radeon HD 7870 | 5
NVIDIA GeForce GTX 760 | 5
NVIDIA GeForce GTX 950 | 5
AMD Radeon 760M | 4.8
AMD Radeon 680M | 4.8
AMD Radeon Graphics (12 CU, RDNA 2) | 4.8
AMD Custom GPU 0932 | 4.7
AMD Custom GPU 0405 | 4.7
NVIDIA GeForce GTX 950M | 4.4
NVIDIA GeForce GTX 660 | 4.4
AMD Radeon HD 7850 | 4.2
NVIDIA GeForce GTX 650 Ti Boost | 4.2
AMD Radeon 840M | 4
AMD Radeon R7 260X | 3.8
NVIDIA GeForce GTX 750 Ti | 3.8
AMD Radeon 740M | 3.8
Intel Iris Xe Graphics (96 EU) | 3.8
Intel Graphics (96 EU) | 3.8
Intel Iris Xe Graphics | 3.6
AMD Radeon RX 550 | 3.6
Intel Graphics (4 Xe) | 3.5
NVIDIA GeForce MX450 | 3.5
NVIDIA GeForce GTX 750 | 3.4
Intel Iris Xe Graphics (80 EU) | 3.4
Intel Graphics (80 EU) | 3.4
AMD Radeon R7 260 | 3.3
AMD Radeon 660M | 3.2
AMD Radeon Vega 11 | 3.2
NVIDIA GeForce GTX 650 Ti | 3.2
Intel Iris Pro Graphics 580 | 3
Intel Graphics (3 Xe) | 3
AMD Radeon HD 7770 | 3
AMD Radeon Vega 10 | 3
NVIDIA GeForce GT 1030 | 2.8
AMD Radeon R7 250X | 2.8
AMD Radeon Vega 9 | 2.8
AMD Radeon Vega 8 | 2.7
NVIDIA GeForce GTX 650 | 2.6
AMD Radeon Vega 7 | 2.5
AMD Radeon HD 7750 | 2.4
AMD Radeon 820M | 2.4
Intel Iris Plus Graphics (64 EU) | 2.4
NVIDIA GeForce MX350 | 2.2
AMD Radeon Vega 6 | 2.2
Intel UHD Graphics (64 EU) | 2.2
Intel Graphics (64 EU) | 2.2
AMD Radeon Vega 5 | 2
Intel Iris Plus Graphics 655 | 2
NVIDIA GeForce 940MX | 1.9
Intel UHD Graphics (48 EU) | 1.9
Intel Iris Plus Graphics (48 EU) | 1.9
Intel Iris Plus Graphics 650 | 1.9
Intel UHD Graphics 770 | 1.9
Intel Iris Plus Graphics 640 | 1.8
Intel Iris Graphics 550 | 1.8
Intel UHD Graphics (32 EU) | 1.7
AMD Radeon R7 240 | 1.6
Intel Graphics (2 Xe) | 1.6
Intel Iris Graphics 540 | 1.6
Intel UHD Graphics 750 | 1.6
NVIDIA GeForce 930MX | 1.5
NVIDIA GeForce GT 740M | 1.5
AMD Radeon 610M | 1.5
Intel UHD Graphics 730 | 1.4
AMD Radeon Graphics (2 CU) | 1.3
Intel UHD Graphics (24 EU) | 1.3
Intel UHD Graphics (23 EU) | 1.3
Intel UHD Graphics 630 | 1.3
Intel HD Graphics 630 | 1.25
NVIDIA GeForce 920MX | 1.2
AMD Radeon Vega 3 | 1.2
NVIDIA GeForce 920M | 1.2
Intel UHD Graphics (16 EU) | 1.1
Intel UHD Graphics 710 | 1.1
Intel UHD Graphics 620 | 1.05
Intel HD Graphics 620 | 1
Intel HD Graphics 530 | 1
AMD Radeon R7 Graphics | 1
NVIDIA GeForce GT 730 | 1
Intel HD Graphics 4600 | 1
AMD Radeon Vega 2 | 0.9
Intel HD Graphics 520 | 0.9
AMD Radeon R5 Graphics | 0.9
NVIDIA GeForce 820M | 0.9
Intel UHD Graphics 610 | 0.8
Intel HD Graphics 4400 | 0.8
Intel HD Graphics 610 | 0.75
Intel UHD Graphics 615 | 0.75
Intel HD Graphics 615 | 0.7
Intel HD Graphics 510 | 0.7
Intel HD Graphics 515 | 0.7
Intel UHD Graphics | 0.7
NVIDIA GeForce GT 710 | 0.6
Intel HD Graphics 4000 | 0.6
Intel UHD Graphics 600 | 0.5
Intel HD Graphics 500 | 0.5
Intel HD Graphics 3000 | 0.35
AMD Radeon HD 6310 | 0.3
Intel HD Graphics 2000 | 0.25
Intel HD Graphics | 0.2
`

// «12th Gen Intel(R) Core(TM) i5-12400F» → « intel core i5 12400 » (en procesadores, la F no cuenta).
function normal(nombre, cpu) {
  let s = String(nombre).toLowerCase().replace(/\((r|tm)\)|®|™/g, ' ').replace(/@.*$/, '')
    .replace(/\b\d+(st|nd|rd|th) gen\b/g, ' ').replace(/core2/g, 'core 2').replace(/\b(cpu|processor)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ')
  if (cpu) s = s.replace(/(\d)(k?)f\b/g, '$1$2')
  return ` ${s.trim()} `
}

// Devuelve una función: nombre → puntuación o null si no está en la lista.
// Gana el nombre más largo que encaje («RTX 4070 Super» antes que «RTX 4070»), y una gráfica
// de portátil solo encaja con las de portátil. «RX 9060 XT 16GB» también vale sin la memoria.
function puntuaciones(lista, cpu) {
  let claves = null
  return (nombre) => {
    if (!claves) {
      const m = new Map()
      lista.trim().split('\n').forEach((linea) => {
        const [n, p] = linea.split(' | '), puntos = parseFloat(p)
        if (!(puntos >= 0)) return
        for (const k of [normal(n, cpu), normal(n.replace(/\s*\d+GB$/i, ''), cpu)]) if (!m.has(k)) m.set(k, puntos)
      })
      claves = [...m.entries()]
    }
    const n = normal(nombre, cpu)
    const portatil = n.includes(' laptop ')
    let mejor = null
    for (const [k, puntos] of claves) {
      if (n.includes(k) && k.includes(' laptop ') === portatil && (!mejor || k.length > mejor[0].length)) mejor = [k, puntos]
    }
    return mejor ? mejor[1] : null
  }
}

const puntuacionProcesador = puntuaciones(PROCESADORES, true)
const puntuacionGrafica = puntuaciones(GRAFICAS, false)

// El mismo modelo llega escrito de varias formas («AMD Radeon(TM) 610M» y «AMD Radeon 610M Graphics»):
// una sola forma para cada uno, para que salga en una fila y cuenten juntos. Otros valores no cambian.
const PROCESADOR = 'Procesador (modelo)', GRAFICA = 'Gráfica (modelo)'
function nombreUnico(c, v) {
  if (c !== PROCESADOR && c !== GRAFICA) return v
  let s = String(v).replace(/\((r|tm)\)|®|™/gi, ' ').replace(/\s+/g, ' ').trim().replace(/\bcustom (apu|gpu) 0932\b/i, 'Custom $1 0405')
  if (c === PROCESADOR) {
    return s.replace(/\b\d+(st|nd|rd|th) Gen\s*/i, '').replace(/\s+(with|w\/)\s.*$/i, '').replace(/\s*@.*$/, '')
      .replace(/\s+\d+-Core.*$/i, '').replace(/\s+(CPU|Processor)\s*$/i, '').trim() || String(v)
  }
  // «R7 Graphics» y «R5 Graphics» se quedan como están: así se llaman en la lista.
  return s.replace(/^Radeon\b/i, 'AMD Radeon').replace(/^GeForce\b/i, 'NVIDIA GeForce').replace(/\s+Series$/i, '')
    .replace(/^(.*\b(?:\d{3,}\w*|Vega \d+))\s+Graphics$/i, '$1').replace(/ Laptop$/i, ' Laptop GPU') || String(v)
}

// Las estadísticas con cada modelo en una sola fila: en las listas y en los equipos que usan los filtros.
function unirModelos(datos) {
  if (!datos) return datos
  const categorias = { ...datos.categorias }
  for (const c of [PROCESADOR, GRAFICA]) {
    if (!categorias[c]) continue
    const unidas = new Map()
    for (const f of categorias[c]) {
      const valor = nombreUnico(c, f.valor), ya = unidas.get(valor)
      if (ya) { ya.equipos += f.equipos; ya.porcentaje = Math.round((ya.porcentaje + f.porcentaje) * 10) / 10 } else unidas.set(valor, { ...f, valor })
    }
    categorias[c] = [...unidas.values()]
  }
  const columnas = datos.columnas || []
  const filas = datos.filas?.map((f) => f.map((x, i) => (x == null ? x : nombreUnico(columnas[i], x))))
  return { ...datos, categorias, filas }
}

window.RENDIMIENTO = { puntuacionProcesador, puntuacionGrafica, unirModelos }
})()
