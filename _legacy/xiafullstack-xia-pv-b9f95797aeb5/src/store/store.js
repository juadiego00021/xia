import { DUMMY_CART,DUMMY_ITEMS, DUMMY_USER } from '../data'

export const initialStore = {
    isLogged: false, // 
    isOpen: false, // modal
    user: [],
    errorlogin:"",
    selected: 0,
    cartItems: 0,
    subtotal:0,
    impuesto:0,
    total: 0,
    carrito:[],
    articulos: [],
    articulos_busqueda: [],
    articulos_nuevos: [
        {
            "id": 233,
            "codigoSku": "75007614",
            "desCortaProd": "\tSOBRE INDIVIDUAL DE 25G",
            "desLargaProd": "BLOND STUDIO SOBRE 25G\t",
            "stockMin": 0,
            "stockMax": 100,
            "stockAct": -10.5,
            "facConvert": 20,
            "idAlm": 42,
            "idProd": 311,
            "idUnidadMedida": 1,
            "unidadMedidaDes": "PIEZA",
            "idSubUnidadMedida": 1,
            "subUnidadMedidaDes": "Medida Litros",
            "LuFabricanteVO": {
                "id": 1,
                "profteCodigo": "F1",
                "profteDescripcion": "X-TM",
                "sControl": 2021,
                "sFecha": "2021-09-10T00:00:00.000+00:00",
                "sUsuario": "ADMIN"
            },
            "LuMarcaVO": {
                "id": 1,
                "promarCodigo": "M1",
                "promarDescripcion": "X-TM",
                "sControl": 2021,
                "sFecha": "2021-09-10T00:00:00.000+00:00",
                "sUsuario": "ADMIN"
            },
            "LuPresentacionVO": {
                "id": 1,
                "propreCodigo": "P1",
                "propreDescripcion": "PRESENTACION",
                "sControl": 0,
                "sFecha": "2021-05-21T00:00:00.000+00:00",
                "sUsuario": "TEST"
            },
            "LuSegmentoVO": {
                "id": 1,
                "prosegCodigo": "S1",
                "prosegDescripcion": "SEGMENTO 1",
                "sControl": 0,
                "sFecha": "2021-05-21T00:00:00.000+00:00",
                "sUsuario": "TEST"
            },
            "listaPrecioVO": {
                "idListaPrecio": 15,
                "idproducto": 311,
                "precioCosto": 15,
                "precioVta": 58,
                "porcentajeDescuento": 1,
                "importeDescuento": 1,
                "sControl": 1,
                "sFecha": "2021-07-13T00:00:00.000+00:00",
                "sUsuario": "admin",
                "luProductoVO": null
            }
        },
        {
            "id": 229,
            "codigoSku": "7501059274488",
            "desCortaProd": "\tACONDICIONADOR SMARTBOUND",
            "desLargaProd": "ADITIVO SMARTBOUND\t",
            "stockMin": 0,
            "stockMax": 100,
            "stockAct": 12,
            "facConvert": 0,
            "idAlm": 42,
            "idProd": 309,
            "idUnidadMedida": 1,
            "unidadMedidaDes": "PIEZA",
            "idSubUnidadMedida": 1,
            "subUnidadMedidaDes": "Medida Litros",
            "LuFabricanteVO": {
                "id": 1,
                "profteCodigo": "F1",
                "profteDescripcion": "X-TM",
                "sControl": 2021,
                "sFecha": "2021-09-10T00:00:00.000+00:00",
                "sUsuario": "ADMIN"
            },
            "LuMarcaVO": {
                "id": 1,
                "promarCodigo": "M1",
                "promarDescripcion": "X-TM",
                "sControl": 2021,
                "sFecha": "2021-09-10T00:00:00.000+00:00",
                "sUsuario": "ADMIN"
            },
            "LuPresentacionVO": {
                "id": 1,
                "propreCodigo": "P1",
                "propreDescripcion": "PRESENTACION",
                "sControl": 0,
                "sFecha": "2021-05-21T00:00:00.000+00:00",
                "sUsuario": "TEST"
            },
            "LuSegmentoVO": {
                "id": 1,
                "prosegCodigo": "S1",
                "prosegDescripcion": "SEGMENTO 1",
                "sControl": 0,
                "sFecha": "2021-05-21T00:00:00.000+00:00",
                "sUsuario": "TEST"
            },
            "listaPrecioVO": null
        },
        {
            "id": 227,
            "codigoSku": "",
            "desCortaProd": "\tRETOCADOR CASTAO CLARO",
            "desLargaProd": "RETOCADOR DE RAICES CASTAO CLARO\t",
            "stockMin": 0,
            "stockMax": 100,
            "stockAct": 500,
            "facConvert": 0,
            "idAlm": 42,
            "idProd": 310,
            "idUnidadMedida": 1,
            "unidadMedidaDes": "PIEZA",
            "idSubUnidadMedida": 1,
            "subUnidadMedidaDes": "Medida Litros",
            "LuFabricanteVO": {
                "id": 1,
                "profteCodigo": "F1",
                "profteDescripcion": "X-TM",
                "sControl": 2021,
                "sFecha": "2021-09-10T00:00:00.000+00:00",
                "sUsuario": "ADMIN"
            },
            "LuMarcaVO": {
                "id": 1,
                "promarCodigo": "M1",
                "promarDescripcion": "X-TM",
                "sControl": 2021,
                "sFecha": "2021-09-10T00:00:00.000+00:00",
                "sUsuario": "ADMIN"
            },
            "LuPresentacionVO": {
                "id": 1,
                "propreCodigo": "P1",
                "propreDescripcion": "PRESENTACION",
                "sControl": 0,
                "sFecha": "2021-05-21T00:00:00.000+00:00",
                "sUsuario": "TEST"
            },
            "LuSegmentoVO": {
                "id": 1,
                "prosegCodigo": "S1",
                "prosegDescripcion": "SEGMENTO 1",
                "sControl": 0,
                "sFecha": "2021-05-21T00:00:00.000+00:00",
                "sUsuario": "TEST"
            },
            "listaPrecioVO": null
        },
        {
            "id": 226,
            "codigoSku": "",
            "desCortaProd": "\tCASTAO",
            "desLargaProd": "RETOCADOR DE RAICES CASTAO\t",
            "stockMin": 0,
            "stockMax": 100,
            "stockAct": 406,
            "facConvert": 0,
            "idAlm": 42,
            "idProd": 306,
            "idUnidadMedida": 1,
            "unidadMedidaDes": "PIEZA",
            "idSubUnidadMedida": 1,
            "subUnidadMedidaDes": "Medida Litros",
            "LuFabricanteVO": {
                "id": 1,
                "profteCodigo": "F1",
                "profteDescripcion": "X-TM",
                "sControl": 2021,
                "sFecha": "2021-09-10T00:00:00.000+00:00",
                "sUsuario": "ADMIN"
            },
            "LuMarcaVO": {
                "id": 1,
                "promarCodigo": "M1",
                "promarDescripcion": "X-TM",
                "sControl": 2021,
                "sFecha": "2021-09-10T00:00:00.000+00:00",
                "sUsuario": "ADMIN"
            },
            "LuPresentacionVO": {
                "id": 1,
                "propreCodigo": "P1",
                "propreDescripcion": "PRESENTACION",
                "sControl": 0,
                "sFecha": "2021-05-21T00:00:00.000+00:00",
                "sUsuario": "TEST"
            },
            "LuSegmentoVO": {
                "id": 1,
                "prosegCodigo": "S1",
                "prosegDescripcion": "SEGMENTO 1",
                "sControl": 0,
                "sFecha": "2021-05-21T00:00:00.000+00:00",
                "sUsuario": "TEST"
            },
            "listaPrecioVO": {
                "idListaPrecio": 5,
                "idproducto": 306,
                "precioCosto": 123,
                "precioVta": 150,
                "porcentajeDescuento": 25,
                "importeDescuento": 100,
                "sControl": 1,
                "sFecha": "2021-07-08T00:00:00.000+00:00",
                "sUsuario": "JCSI",
                "luProductoVO": null
            }
        }
    ],
    clientes: [],
    clientes_selecionado: [{
      id: 0,
      desc: "Cliente Mostrador"
    }],
    snack: {open:false,text:'',severity:'success'},
    backdrop: false,
    resumen_orden: { subtotal: 0,descuento: 0,impuesto: 0,total:0},
    datos_ticket: { pedidoid: 0,alm_id: "",alm_txt:"",alm_loc:"", cantidad: 0, },
    articulos_seleccionados: [],
    alm_movimientos: [],
    alm_movimientos_totales: [
        {
            "grandTotal":0,
            "totales":[],    
        }
    ],
    alm_mov_detalle: [],
    totales_corte:  {
        "totalcorte":0,
        "fecha": "" 
       },
       totales_mov:  {
        "totalcorte":0,
        "fecha": "" 
       },
    reimprime: {
        row: [],
        rows: [],
        fecha: "",
        pedidoid: "",
        alm_id: "",
        alm_txt:"",
        alm_loc:"", 
        cantidad: 0, 
        total: 0,
      },
      openModal: false,
      articulosEncontrados: []

  }


