package com.mx.xia.service;

import javax.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;
import com.mx.xia.model.LuImagenVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.response.XiaImagenResponse;
import com.mx.xia.model.response.XiaListImageResponse;
import com.mx.xia.model.response.XiaProdSalesListResponse;
import com.mx.xia.model.response.XiaProductoListResponse;
import com.mx.xia.model.response.XiaProductoResponse;
import com.mx.xia.model.response.XiaRemoveResponse;

public interface ProductoService {

	ResponseEntity<XiaProductoListResponse> getListProducto(HttpServletRequest request);
	ResponseEntity<XiaProductoResponse> saveProducto(LuProductoVO input, HttpServletRequest request);
	ResponseEntity<XiaProductoResponse> updateProducto(LuProductoVO input, HttpServletRequest request);
	ResponseEntity<XiaRemoveResponse> removeProducto(LuProductoVO inpu, HttpServletRequest request);
	
	ResponseEntity<XiaProductoListResponse> getListWholeProducto(HttpServletRequest request);
	ResponseEntity<XiaProdSalesListResponse> getProdSales(@RequestParam("idAlm") int idAlm,  @RequestParam("barcode") String barcode, HttpServletRequest request);
	ResponseEntity<XiaProdSalesListResponse> getProdSalesDesc(@RequestParam("idAlm") int idAlm, @RequestParam("description") String description,HttpServletRequest request);
	ResponseEntity<XiaProdSalesListResponse> getProdSalesSku(@RequestParam("idAlm") int idAlm, @RequestParam("sku") String sku,HttpServletRequest request);
	ResponseEntity<XiaProductoListResponse> getAllDescription(@RequestBody LuProductoVO input, HttpServletRequest request);
	ResponseEntity<XiaProductoListResponse> getBarcode(@RequestBody LuProductoVO input, HttpServletRequest request);
	ResponseEntity<XiaProductoListResponse> getSku(@RequestBody LuProductoVO input, HttpServletRequest request);
	ResponseEntity<XiaProductoResponse> getProductoById(LuProductoVO input, HttpServletRequest request);
	
	ResponseEntity<XiaImagenResponse> upload(MultipartFile imagen, String decriptionShort, String decriptionLong,
					int idProduct, 	HttpServletRequest request);
	ResponseEntity<XiaListImageResponse> getAll(int page, int size);
	ResponseEntity<XiaImagenResponse> removeImagen(LuImagenVO input, HttpServletRequest request);
	ResponseEntity<XiaListImageResponse> getById(int id);
}
