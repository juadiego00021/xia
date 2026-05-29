package com.mx.xia.service.business;

import java.util.Date;

import javax.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.multipart.MultipartFile;

import com.mx.xia.model.ImpuestoGpoRelVO;
import com.mx.xia.model.ImpuestoGpoVO;
import com.mx.xia.model.ImpuestoProdGpoVO;
import com.mx.xia.model.ImpuestoVO;
import com.mx.xia.model.ListaPrecioVO;
import com.mx.xia.model.LuFabricanteVO;
import com.mx.xia.model.LuImagenVO;
import com.mx.xia.model.LuMarcaVO;
import com.mx.xia.model.LuPresentacionVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.LuSegmentoVO;
import com.mx.xia.model.LuSubUnidadVO;
import com.mx.xia.model.LuUnidadVO;
import com.mx.xia.model.UserAlmacenVO;
import com.mx.xia.model.response.XiaMarcaListResponse;
import com.mx.xia.model.response.XiaMarcaResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaSegmentoListResponse;
import com.mx.xia.model.response.XiaSegmentoResponse;
import com.mx.xia.model.response.XiaSubUnidadListResponse;
import com.mx.xia.model.response.XiaSubUnidadResponse;
import com.mx.xia.model.response.XiaUnidadListResponse;
import com.mx.xia.model.response.XiaUnidadResponse;
import com.mx.xia.model.response.XiaUserAlmacenResponse;
import com.mx.xia.model.response.XiaPresentacionListResponse;
import com.mx.xia.model.response.XiaPresentacionResponse;
import com.mx.xia.model.response.XiaProdSalesListResponse;
import com.mx.xia.model.response.XiaProductoListResponse;
import com.mx.xia.model.response.XiaProductoResponse;
import com.mx.xia.model.response.XiaAlmCargaRequest;
import com.mx.xia.model.response.XiaAlmCargaResponse;
import com.mx.xia.model.response.XiaAlmMovimientoCargaResponse;
import com.mx.xia.model.response.XiaAlmStockCargaResponse;
import com.mx.xia.model.response.XiaAlmMovimientoResponse;
import com.mx.xia.model.response.XiaFabricanteListResponse;
import com.mx.xia.model.response.XiaFabricanteResponse;
import com.mx.xia.model.response.XiaImagenResponse;
import com.mx.xia.model.response.XiaImpuestoResponse;
import com.mx.xia.model.response.XiaListImageResponse;
import com.mx.xia.model.response.XiaListPrecioListResponse;
import com.mx.xia.model.response.XiaListPrecioResponse;
import com.mx.xia.model.response.XiaListUserAlmacenResponse;

public interface BusinessServices {
	
	XiaFabricanteListResponse getListFabricante();
	XiaFabricanteResponse saveFabricante(LuFabricanteVO input);
	XiaRemoveResponse removeFabricante(LuFabricanteVO input);
	XiaFabricanteResponse updateFabricante(LuFabricanteVO input);

	XiaPresentacionListResponse getListPresentaciones();
	XiaPresentacionResponse savePresentacion(LuPresentacionVO input);
	XiaRemoveResponse removePresentacion(LuPresentacionVO input);
	
	XiaMarcaListResponse getListMarcas();
	XiaMarcaResponse saveMarca(LuMarcaVO input);
	XiaRemoveResponse removeMarca(LuMarcaVO input);
	
	XiaSegmentoListResponse getListSegmento();
	XiaSegmentoResponse saveSegmento(LuSegmentoVO input);
	XiaRemoveResponse removeSegmento(LuSegmentoVO input);
	
	XiaUnidadListResponse getListUnidad();
	XiaUnidadResponse saveUnidad(LuUnidadVO input);
	XiaRemoveResponse removeUnidad(LuUnidadVO input);
	
	XiaProductoListResponse getListProducto();
	XiaProductoListResponse getListProductoPagination(int page, int size);
	XiaProductoResponse saveProducto(LuProductoVO input);
	XiaProductoResponse updateProducto(LuProductoVO input);
	XiaRemoveResponse removeProducto(LuProductoVO input);
	XiaProductoResponse getProductoById(LuProductoVO input);
	
	XiaProductoListResponse getListWholeProducto();
	XiaProdSalesListResponse getListProdSales(int idAlm, String barcode);
	XiaProdSalesListResponse getListProdSalesDesc(int idAlm, String description);
	XiaProdSalesListResponse getListProdSalesSku(int idAlm, String sku); 
	XiaProductoListResponse getAllProductoDesc(LuProductoVO input);
	XiaProductoListResponse getBarcode(LuProductoVO input);
	XiaProductoListResponse getSku(LuProductoVO input);
	
	XiaListPrecioListResponse getListPrecio();
	XiaListPrecioResponse saveListPrecio(ListaPrecioVO input);
	XiaRemoveResponse removeListPrecio(ListaPrecioVO input);
	XiaListPrecioListResponse getListPrecioProducts(LuProductoVO input);
	XiaListPrecioResponse getPrecioById(ListaPrecioVO input);
	
	XiaSubUnidadListResponse getListSubUnidad();
	XiaSubUnidadResponse saveSubUnidad(LuSubUnidadVO input);
	XiaRemoveResponse removeSubUnidad(LuSubUnidadVO input);
	
	
	XiaImagenResponse upload(MultipartFile imagen, LuImagenVO input);
	XiaListImageResponse getAll(int page, int size);
	XiaImagenResponse removeImage(LuImagenVO input);
	XiaListImageResponse getById(int input);
	
	XiaAlmCargaResponse saveAlmCarga(XiaAlmCargaRequest input);
	XiaAlmStockCargaResponse getAlmStock(int idAlm);
	XiaAlmStockCargaResponse getAlmStockXId(int idProd);
	XiaAlmMovimientoResponse getMovientosAlm(int idAlm);
	XiaAlmMovimientoCargaResponse getDetalleMovientosAlm(int idCarga);
	XiaAlmMovimientoResponse getMovientosAlmXDate(int idAlm, String date1, String date2);
	XiaAlmStockCargaResponse updateAlmCargaStatus(int idCarga, int status);
	
	XiaListUserAlmacenResponse getUsuarioAlmacen(int idUser);
	XiaUserAlmacenResponse saveUsuarioAlmacen(UserAlmacenVO input);
	XiaUserAlmacenResponse removeUsuarioAlmacen(UserAlmacenVO input);
	
	XiaImpuestoResponse getListaImpuesto();
	XiaImpuestoResponse getListaGrupo();
	XiaImpuestoResponse getImpuestoGpoProd(int idProd);
	XiaImpuestoResponse saveImpuesto(ImpuestoVO impuestoVO);
	XiaImpuestoResponse saveGrupo(ImpuestoGpoVO impuestoGpoVO);
	XiaImpuestoResponse saveGrpRel(ImpuestoGpoRelVO input);
	XiaImpuestoResponse saveProdGpo(ImpuestoProdGpoVO input);
}
