[
    //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	//                                                                      ARCHIVO DE CONTROL                                                          		        //
	//                                       Archivo para el control de versiones de la aplicación MozartMovil y MozartWebServices	                                    //
	////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// 

        // Información de la clase UpdateInfo2.
 		    // - VersionCode: código de versión escrito en el manifiesto.
 		    // - VersionName: nombre de versión escrito en el manifiesto.
 		    // - DownloadURL: url del archivo de instalación a descargar.
 		    // - Size: tamaño en bytes del instalador a descargar.
            // - Companies: arreglo de empresas que aplican para actualización.
 		    // - Users: arreglo de usuarios de las empresas que aplican para actualización.
 		    // - MasterKey: Contraseña para acceso con licencia temporal de 1 día. Para que la MasterKey funcione debe estar en GLOBALES o en la empresa actual.
 		    // - ApiLevels: arreglo de números de API correspondiente a la versión de Android.
 		    // - BuildVersion: Número de compilación (revisión) en formato YYYYMMDDHHMM.
 		    // - DevicesSerialNumbers: Arreglo de números seriales de dispositivos móviles admitidos.
 		    // - ScheduleDateRelease: String que indica la fecha de lanzamiento programada en formato YYYY-MM-DD.
 		    // - ReleasesNotesURL: Enlace de las notas de versión en Github.
 		    // - Required: booleano para especificar si la actualización es requerida.
 		    // - NotificationEmails: Arreglo de correos electrónicos que recibirán correo de notificación de MozartMovil (beta).
 		    // - ErrorEmails: Arreglo de correos electrónicos que recibirán correo de notificación de MozartMovil cuando falle (beta).
 		    // - DisableEmailNotifications: booleano para activar o inactivar envío de notificaciones por correo desde MozartMovil.
 		    // - PayConditions: Esta clase la utiliza especificarle a MozartWebServices el número de movimientos para considerar un dispositivo como parte de la factura del mes.
 		    // - SerialDeviceFormats: Se utiliza para la validación de números seriales de dispositivos en MozartMovil.
	        // - NewMarchLabelFormatSCProduce: Parametro especial para SC_PRODUCE para usar nuevo formato de etiquetas de producto terminado vigente en Marzo.


	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	//                                                          CONTROL DE ACTUALIZACIONES POR EMPRESA                                                                  //
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

			// IMPORTANTE:
			// NO BORRAR NINGUNA EMPRESA PARA EVITAR FALLAS EN MOZARTMOVIL Y MOZARTWEBSERVICES.
			{
				"CommonName":"PILOTO 3.21.1",
				"VersionCode":32110,
				"VersionName":"3.21.1",
				"BuildVersion":202612240200,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/3.21.1.2612240200/MozartMovil.Ver.3.21.1.Build.202612240200.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/3.21.1.2612240200",
				"Size":26590166,
				"EnableSimultaneousScanLock":false,
				"Companies":["VEGEX","DONSABINO","MAGANA2016"],
				"DevicesSerialNumbers":["23066524700346","26004524700225","R3CM40FT34A"],
				"MasterKey":"Mozart2010",
				"Required":false
			},
			{
				"CommonName":"RANCHO NUEVO",
				"VersionCode":246,
				"VersionName":"2.4.6",
				"BuildVersion":2023121511052,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.4.6.2311290155/MozartMovil.Ver.2.4.6.Build.2023121511052.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.4.6.2311290155",
				"Size":51559721,
				"Companies":["RANCHO_NUEVO"],
				"EnableSimultaneousScanLock":false,
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"FLOWERS",
				"VersionCode":251,
				"VersionName":"2.5.1",
				"BuildVersion":2024041510581,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.5.1.24041510581/MozartMovil.Ver.2.5.1.Build.2024041510581.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.5.1.24041510581",
				"Size":24973608,
				"EnableSimultaneousScanLock":false,
				"Companies":["FLOWERS"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"RANCHO EDGARMUNGUIA",
				"VersionCode":286,
				"VersionName":"2.8.6",
				"BuildVersion":2026010613091,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.8.6.26010613091/MozartMovil.Ver.2.8.6.Build.2026010613091.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.8.6.26010613091",
				"Size":26029085,
				"EnableSimultaneousScanLock":false,
				"Companies":["EDGARMUNGUIA"],
				"MasterKey":"Mozart2010",
				"Required":false
			},
			{
				"CommonName":"AGRÍCOLA NKR",
				"VersionCode":0,
				"VersionName":"0.0.0",
				"BuildVersion":0,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.3.6.2210211915/MozartMovil.Ver.2.3.6.Build.202210211915.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.3.6.2210211915",
				"Size":49825908,
				"EnableSimultaneousScanLock":false,
				"Companies":["AGRICOLA_NKR"],
				"MasterKey":"Mozart2010"
			},
			{   "CommonName":"RANCHO HH AND SONS",                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                
				"VersionCode":0,
				"VersionName":"0.0.0",
				"BuildVersion":0,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.3.6.2210211915/MozartMovil.Ver.2.3.6.Build.202210211915.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.3.6.2210211915",
				"Size":49825908,
				"EnableSimultaneousScanLock":false,
				"Companies":["HH_SONS","EL_ENCANTO"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"RANCHO DOS MARES",
				"VersionCode":0,
				"VersionName":"0.0.0",
				"BuildVersion":0,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.4.5.2310101546/MozartMovil.Ver.2.4.5.Build.2023101015462.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.4.5.2310101546",
				"Size":51071864,
				"EnableSimultaneousScanLock":false,
				"Companies":["DOSMARES"],
				"MasterKey":"Mozart2010"
			},
			{	
				"CommonName":"RANCHO SECO",
				"VersionCode":0,
				"VersionName":"0.0.0",
				"BuildVersion":0,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.3.6.2210211915/MozartMovil.Ver.2.3.6.Build.202210211915.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.3.6.2210211915",
				"Size":49825908,
				"EnableSimultaneousScanLock":false,
				"Companies":["AFRAGARIA2019","FFPRODUCTORES","HORTALIZAS2019","RS2019"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"AGRÍCOLA VEMA",
				"VersionCode":0,
				"VersionName":"0.0.0",
				"BuildVersion":0,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.3.6.2210211915/MozartMovil.Ver.2.3.6.Build.202210211915.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.3.6.2210211915",
				"Size":49825908,
				"EnableSimultaneousScanLock":false,
				"Companies":["VEMA","AGRICOLA_HNOS_VEGA"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"RANCHO HERMANOS MAGAÑA",
				"VersionCode":0,
				"VersionName":"0.0.0",
				"BuildVersion":0,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.4.5.2310101546/MozartMovil.Ver.2.4.5.Build.2023101015461.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.4.5.2310101546",
				"Size":51071864,
				"EnableSimultaneousScanLock":false,
				"DevicesSerialNumbers":["21263523022243","22164523020204"],
				"Companies":["MAGANA2016"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"RANCHO SAN RAFAEL",
				"VersionCode":0,
				"VersionName":"0.0.0",
				"BuildVersion":0,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.2.2.2201041215/MozartMovil.Ver.2.2.2.Build.202201041215.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.2.2.2201041215",
				"Size":49403598,
				"EnableSimultaneousScanLock":false,
				"Companies":["SANRAFAEL"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"RANCHO SANTA MONICA",
				"VersionCode":0,
				"VersionName":"0.0.0",
				"BuildVersion":0,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.4.0.2304111523/MozartMovil.Ver.2.4.0.Build.2023041115232.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.4.0.2304111523",
				"Size":50489901,
				"EnableSimultaneousScanLock":false,
				"Companies":["SANTAMONICA"],
				"DevicesSerialNumbers":["B10C90BB4D363C11","R52MA0ZGBKJ","R52MA0ZHAJF","R52N81FLB8P","V790202011000498"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"MERCADOS EL ROBLE",
				"VersionCode":247,
				"VersionName":"2.4.7",
				"BuildVersion":2024010612230,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.4.7.24010612230/MozartMovil.Ver.2.4.7.Build.2024010612230.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.4.7.24010612230",
				"Size":51559721,
				"EnableSimultaneousScanLock":false,
				"Companies":["DISTRIB_NOROESTE"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"PUREANDCLEAR",
				"VersionCode":254,
				"VersionName":"2.5.4",
				"BuildVersion":2024110714301,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.5.4.24110714301/MozartMovil.Ver.2.5.4.Build.2024110714301.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.5.4.24110714301",
				"Size":24998367,
				"EnableSimultaneousScanLock":false,
				"Companies":["PUREANDCLEAR","YUMAWATERCO"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"RANCHO DON JUANITO",
				"VersionCode":252,
				"VersionName":"2.5.2",
				"BuildVersion":2024061216429,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.5.1.24061216429/MozartMovil.Ver.2.5.2.Build.2024061216429.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.5.1.24061216429",
				"Size":24990085,
				"EnableSimultaneousScanLock":false,
				"Companies":["RDJ2016"],
				"MasterKey":"Mozart2010"
			},
			{
				"CommonName":"RANCHO SANTA MONICA",
				"VersionCode":31620,
				"VersionName":"3.16.2",
				"BuildVersion":202611052142,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/3.16.2.2611052142/MozartMovil.Ver.3.16.2.Build.202611052142.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/3.16.2.2611052142",
				"Size":26491397,
				"EnableSimultaneousScanLock":false,
				"Companies":["SANTAMONICA"],
				"MasterKey":"Mozart2010",
				"Required":false
			},
			{
				"CommonName":"PRODUCTORA COSTA FARMS",
				"VersionCode":270,
				"VersionName":"2.7.0",
				"BuildVersion":2025081810074,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.7.0.25081810074/MozartMovil.Ver.2.7.0.Build.2025081810074.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.7.0.25081810074",
				"Size":25315867,
				"Companies":["COSTA_FARMS"],
				"MasterKey":"Mozart2010"
			},
	        {
				"CommonName":"AGRÍCOLA VEGEX",
				"VersionCode":31500,
				"VersionName":"3.15.0",
				"BuildVersion":202610190907,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/3.15.0.2610190907/MozartMovil.Ver.3.15.0.Build.202610190907.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/3.15.0.2610190907",
				"Size":26491397,
				"EnableSimultaneousScanLock":false,
				"Companies":["VEGEX","SHANI"],
				"MasterKey":"Mozart2010",
				"Required":false
			},
			{
				"CommonName":"AGRÍCOLA FRUVAS",
				"VersionCode":273,
				"VersionName":"2.7.3",
				"BuildVersion":2025090812543,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.7.3.25090812543/MozartMovil.Ver.2.7.3.Build.2025090812543.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.7.3.25090812543",
				"Size":25311854,
				"Companies":["FRUVAS"],
				"MasterKey":"Mozart2010"
			},
	        {
				"CommonName":"PRODUCTORA SC PRODUCE",
				"VersionCode":31600,
				"VersionName":"3.16.0",
				"BuildVersion":202610210459,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/3.16.0.2610210459/MozartMovil.Ver.3.16.0.Build.202610210459.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/3.16.0.2610210459",
				"Size":26491397,
				"Companies":["SC_PRODUCE"],
				"MasterKey":"Mozart2010",
				"NewMarchLabelFormatSCProduce":false,
				"Required":true
			},
			{
				"CommonName":"SC PRUEBAS",
				"VersionCode":287,
				"VersionName":"2.8.7",
				"BuildVersion":2026022707531,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/2.8.7.26022707531/MozartMovil.Ver.2.8.7.Build.2026022707531.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/2.8.7.26022707531",
				"Size":26049976,
				"Companies":["SC_PRUEBAS"],
				"MasterKey":"Mozart2010",
				"NewMarchLabelFormatSCProduce":false,
				"Required":false
			},
			{
				"CommonName":"DONSABINO",
				"VersionCode":31800,
				"VersionName":"3.18.0",
				"BuildVersion":202612100037,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/3.18.0.2612100037/MozartMovil.Ver.3.18.0.Build.202612100037.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/3.18.0.2612100037",
				"Size":26511877,
				"Companies":["DONSABINO"],
				"MasterKey":"Mozart2010",
				"Required":false
			},
			{
				"CommonName":"CRISTAPURO",
				"VersionCode":31610,
				"VersionName":"3.16.1",
				"BuildVersion":202610272315,
				"DownloadURL":"https://github.com/yolovany/MozartMovilReleases/releases/download/3.16.1.2610272315/MozartMovil.Ver.3.16.1.Build.202610272315.apk",
				"ReleasesNotesURL":"https://github.com/yolovany/MozartMovilReleases/releases/tag/3.16.1.2610272315",
				"Size":26495493,
				"EnableSimultaneousScanLock":false,
				"Companies":["CRISTA","QI"],
				"DevicesSerialNumbers":["83CF2F483054CDCB","132FBA93C7AE8FA7","70C6EFE96C4BA7FF"],
				"MasterKey":"Mozart2010",
				"Required":false
			},
	
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	//                                                                            OTRAS VARIABLES                                                                       //
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

			{
				"CommonName":"GLOBAL",
				"Companies":["GLOBAL"],
				"NotificationEmails":["jovany.infotek@gmail.com","fabiola.infotek@gmail.com","rumago@gmail.com"],
				"ErrorEmails":["jovany.infotek@gmail.com"],
				"MasterKey":"Mozart2010",
				"CompaniesWithRollCall":["VEGEX","SANRAFAEL","HH_SONS"],
				"CompaniesWithEnabledDateVerification":["SANTAMONICA"],
				"CompaniesKeys":["SANTAMONICA:santamonica2022"],
				
				"PayConditions":
				{
					"DESTAJOS_TAREAS":25,
					"ENTRADAS_ARTICULOS":25,
					"RELOJ_CHECADOR_TIEMPOS":25,
					"RONDINES":25,
					"SALIDAS_ARTICULOS":25,
					"PLANES_TRABAJO_EMPLEADOS":25
				},
				"SerialDeviceFormats":
				[
					{
						"Devices":["BV5200","BV4900","BV7100"],
						"Manufacturer":"Blackview",
						"Formats":["[a-z-0-9-A-Z]{16}"],
						"FormatsDescription":"debe ser alfanumérico de 16 caracteres"
					},
					{
						"Devices":["BV5500Plus"],
						"Manufacturer":"wheatek",
						"Formats":["[a-z-0-9-A-Z]{18}"],
						"FormatsDescription":"debe ser alfanumérico de 18 caracteres"
					},
					{
						"Devices":["NBP-60"],
						"Manufacturer":"alps",
						"Formats":["[0-9]{7}"],
						"FormatsDescription":"debe ser un número de 7 dígitos"
					},
					{
						"Devices":["TC15","TC21","TC22","TC26","TC27"],
						"Manufacturer":"Zebra Technologies",
						"Formats":["[0-9]{14}"],
						"FormatsDescription":"debe ser un número de 14 dígitos"
					},
					{
						"Devices":["TC52"],
						"Manufacturer":"Zebra Technologies",
						"Formats":["[0-9]{8}"],
						"FormatsDescription":"debe ser un número de 8 dígitos"
					},
					{
						"Devices":["U8000S","AN60","T80S"],
						"Manufacturer":"alps",
						"Formats":["[0-9]{12}"],
						"FormatsDescription":"debe ser un número de 12 dígitos"
					},
					{
						"Devices":["N60"],
						"Manufacturer":"BLD",
						"Formats":["[0-9]{12}"],
						"FormatsDescription":"debe ser un número de 12 dígitos"
					},
					{
						"Devices":["V790pro"],
						"Manufacturer":"V790pro",
						"Formats":["[V790][0-9]{15}"],
						"FormatsDescription":"debe contener una cadena \"V790\" y 15 números considerando los números de la cadena"
					},
					{
						"Devices":["X704A","X704V","TB125FU"],
						"Manufacturer":"LENOVO",
						"Formats":["[a-z-0-9-A-Z]{8}"],
						"FormatsDescription":"debe ser alfanumérico de 8 caracteres"
					},
					{
						"Devices":["gtowifi","gta3xlwifi","a22","x1s","a31","beyondxq","dm2q","r9s","a05m"],
						"Manufacturer":"samsung",
						"Formats":["[a-z-0-9-A-Z]{11}"],
						"FormatsDescription":"debe ser Alfanumérico de 11 caracteres"
					},
					{
						"Devices":["beyond2q","dm3q"],
						"Manufacturer":"samsung",
						"Formats":["[a-z-0-9-A-Z]{16}"],
						"FormatsDescription":"debe ser Alfanumérico de 16 caracteres"
					},
					{
						"Devices":["generic_x86"],
						"Manufacturer":"unknown",
						"Formats":["[0-9-A-Z]{16}"],
						"FormatsDescription":"debe ser Alfanumérico de 16 caracteres"
					},
					{
						"Devices":["generic_x86_arm","generic_x86"],
						"Manufacturer":"Google",
						"Formats":["[0-9-A-Z]{16}"],
						"FormatsDescription":"debe ser Alfanumérico de 16 caracteres"
					},
					{
						"Devices":["merlin"],
						"Manufacturer":"Xiaomi",
						"Formats":["[0-9-A-Z]{12}"],
						"FormatsDescription":"debe ser Alfanumérico de 12 caracteres"
					},
					{
						"Devices":["Armor_X6_Pro"],
						"Manufacturer":"Ulefone",
						"Formats":["[0-9-A-Z]{16}"],
						"FormatsDescription":"debe ser Alfanumérico de 16 caracteres"
					},
					{
						"Devices":["RS35"],
						"Manufacturer":"CipherLab",
						"Formats":["[0-9-A-Z]{15}"],
						"FormatsDescription":"debe ser Alfanumérico de 15 caracteres"
					},
					{
						"Devices":["EDA52"],
						"Manufacturer":"Honeywell",
						"Formats":["[a-z-0-9-A-Z]{10}"],
						"FormatsDescription":"debe ser alfanumérico de 10 caracteres"
					},
					{
						"Devices":["bengal_515"],
						"Manufacturer":"QUALCOMM",
						"Formats":["[0-9]{14}"],
						"FormatsDescription":"debe ser un número de 14 dígitos"
					}
				]
			}
]

































