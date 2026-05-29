package com.mx.xia.service.impl;

import java.awt.Image;
import java.io.IOException;

import javax.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.mx.xia.model.LuImagenVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.response.XiaImagenResponse;
import com.mx.xia.model.response.XiaListImageResponse;
import com.mx.xia.model.response.XiaProdSalesListResponse;
import com.mx.xia.model.response.XiaProductoListResponse;
import com.mx.xia.model.response.XiaProductoResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.service.ProductoService;
import com.mx.xia.service.business.BusinessServices;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/producto")
public class ProductoServiceImpl implements ProductoService{

	@Autowired
	BusinessServices service;
	
	@GetMapping("/getAll")
	public ResponseEntity<XiaProductoListResponse> getListProducto(HttpServletRequest request) {
		
		XiaProductoListResponse response = service.getListProducto();
		
		return new ResponseEntity<XiaProductoListResponse>(response, HttpStatus.OK);
	}
	
	@GetMapping("/getAllPagination")
	public ResponseEntity<XiaProductoListResponse> getListProductoPagination(@RequestParam("page") int page, @RequestParam("size") int size, HttpServletRequest request) {
		
		XiaProductoListResponse response = service.getListProductoPagination(page, size);
		
		return new ResponseEntity<XiaProductoListResponse>(response, HttpStatus.OK);
	}
	
	@PostMapping("/save")
	public ResponseEntity<XiaProductoResponse> saveProducto(@RequestBody LuProductoVO input, HttpServletRequest request) {
		
		XiaProductoResponse reponse = service.saveProducto(input);
		
		return new ResponseEntity<XiaProductoResponse>(reponse, HttpStatus.OK);
	}

	@PostMapping("/remove")
	public ResponseEntity<XiaRemoveResponse> removeProducto(@RequestBody LuProductoVO input, HttpServletRequest requestt) {
		
		XiaRemoveResponse response = service.removeProducto(input);
		
		return new ResponseEntity<XiaRemoveResponse>(response, HttpStatus.OK);
	}
	
	
	@PostMapping("/whole")
	public ResponseEntity<XiaProductoListResponse> getListWholeProducto(HttpServletRequest request) {
		
		XiaProductoListResponse response = service.getListWholeProducto();
		
		return new ResponseEntity<XiaProductoListResponse>(response, HttpStatus.OK);
	}
	
	@GetMapping("/getProdSales")
	public ResponseEntity<XiaProdSalesListResponse> getProdSales(@RequestParam("idAlm") int idAlm, @RequestParam("barcode") String barcode,HttpServletRequest request) {
		
		XiaProdSalesListResponse response = service.getListProdSales(idAlm, barcode);
		
		return new ResponseEntity<XiaProdSalesListResponse>(response, HttpStatus.OK);
	}
	
	@GetMapping("/getProdSalesDesc")
	public ResponseEntity<XiaProdSalesListResponse> getProdSalesDesc(@RequestParam("idAlm") int idAlm, @RequestParam("description") String description,HttpServletRequest request) {
		
		XiaProdSalesListResponse response = service.getListProdSalesDesc(idAlm, description);
		
		return new ResponseEntity<XiaProdSalesListResponse>(response, HttpStatus.OK);
	}

	@GetMapping("/getProdSalesSku")
	public ResponseEntity<XiaProdSalesListResponse> getProdSalesSku(@RequestParam("idAlm") int idAlm, @RequestParam("sku") String sku,HttpServletRequest request) {
		
		XiaProdSalesListResponse response = service.getListProdSalesSku(idAlm, sku);
		
		return new ResponseEntity<XiaProdSalesListResponse>(response, HttpStatus.OK);
	}
	
	@PostMapping("/getAllDescriptions")
	public ResponseEntity<XiaProductoListResponse> getAllDescription(@RequestBody LuProductoVO input, HttpServletRequest request) {
		
		XiaProductoListResponse response = service.getAllProductoDesc(input);
		
		return new ResponseEntity<XiaProductoListResponse>(response, HttpStatus.OK);
	}
	
	@PostMapping("/getAllBarcode")
	public ResponseEntity<XiaProductoListResponse> getBarcode(@RequestBody LuProductoVO input, HttpServletRequest request) {
		
		XiaProductoListResponse response = service.getBarcode(input);
		
		return new ResponseEntity<XiaProductoListResponse>(response, HttpStatus.OK);
	}
	
	@PostMapping("/getAllSku")
	public ResponseEntity<XiaProductoListResponse> getSku(@RequestBody LuProductoVO input, HttpServletRequest request) {
		
		XiaProductoListResponse response = service.getSku(input);
		
		return new ResponseEntity<XiaProductoListResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/getProductoById")
	public ResponseEntity<XiaProductoResponse> getProductoById(@RequestBody LuProductoVO input, HttpServletRequest request) {
		
		XiaProductoResponse reponse = service.getProductoById(input);
		
		return new ResponseEntity<XiaProductoResponse>(reponse, HttpStatus.OK);
	}

	@PutMapping("/update")
	public ResponseEntity<XiaProductoResponse> updateProducto(@RequestBody LuProductoVO input, HttpServletRequest request) {
		XiaProductoResponse reponse = service.updateProducto(input);
		
		return new ResponseEntity<XiaProductoResponse>(reponse, HttpStatus.OK);
	}

	@PostMapping("/imagen/upload")
	public ResponseEntity<XiaImagenResponse> upload(@RequestParam("imagen") MultipartFile imagen,
			@RequestParam("descriptionShort") String descriptionShort, 
				@RequestParam("descriptionLong") String descriptionLong,
					@RequestParam("idProduct") int idProduct,
						HttpServletRequest request) {

		LuImagenVO vo = new LuImagenVO();
		vo.setDescriptionSort(descriptionShort);
		vo.setDescriptionLong(descriptionLong);
		vo.setIdProduct(idProduct);
		XiaImagenResponse reponse = service.upload(imagen, vo);
		
		return new ResponseEntity<XiaImagenResponse>(reponse, HttpStatus.OK);
	}
	
	@GetMapping("/imagen/getAll")
	public ResponseEntity<XiaListImageResponse> getAll(@RequestParam("page") int page, @RequestParam("size") int size) {
		
		XiaListImageResponse reponse = service.getAll(page, size);
		
		return new ResponseEntity<XiaListImageResponse>(reponse, HttpStatus.OK);
	}

	@PostMapping("/imagen/remove")
	public ResponseEntity<XiaImagenResponse> removeImagen(@RequestBody LuImagenVO input, HttpServletRequest request) {
		
		XiaImagenResponse reponse = service.removeImage(input);
		
		return new ResponseEntity<XiaImagenResponse>(reponse, HttpStatus.OK);
	}
	
	@GetMapping("/imagen/getById")
	public ResponseEntity<XiaListImageResponse> getById(@RequestParam("id") int id) {
		
		XiaListImageResponse reponse = service.getById(id);
		
		return new ResponseEntity<XiaListImageResponse>(reponse, HttpStatus.OK);
	}
}
