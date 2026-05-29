package com.mx.xia.service.impl;

import javax.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mx.xia.model.ListaPrecioVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.response.XiaListPrecioListResponse;
import com.mx.xia.model.response.XiaListPrecioResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.service.ListaPrecioService;
import com.mx.xia.service.business.BusinessServices;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/precios")
public class ListaPrecioImpl implements ListaPrecioService{

	
	@Autowired
	BusinessServices service;
	
	@GetMapping("/getAll")
	@Override
	public ResponseEntity<XiaListPrecioListResponse> getListaPrecio(HttpServletRequest request) {
		XiaListPrecioListResponse response = service.getListPrecio();
		
		return new ResponseEntity<XiaListPrecioListResponse>(response, HttpStatus.OK);
	}

	@Override
	@PostMapping("/save")
	public ResponseEntity<XiaListPrecioResponse> saveListaPrecio(@RequestBody ListaPrecioVO input, HttpServletRequest request) {
		XiaListPrecioResponse reponse = service.saveListPrecio(input);
		
		return new ResponseEntity<XiaListPrecioResponse>(reponse, HttpStatus.OK);
	}

	@Override
	@PostMapping("/remove")
	public ResponseEntity<XiaRemoveResponse> removeListaPrecio(@RequestBody ListaPrecioVO input, HttpServletRequest requestt) {
		XiaRemoveResponse response = service.removeListPrecio(input);
		
		return new ResponseEntity<XiaRemoveResponse>(response, HttpStatus.OK);
	}
	
	@Override
	@PostMapping("/getPrecioById")
	public ResponseEntity<XiaListPrecioResponse> getPrecioById(@RequestBody ListaPrecioVO input, HttpServletRequest requestt) {
		XiaListPrecioResponse response = service.getPrecioById(input);
		
		return new ResponseEntity<XiaListPrecioResponse>(response, HttpStatus.OK);
	}

	@Override
	@PostMapping("/getListPrecioProducts")
	public ResponseEntity<XiaListPrecioListResponse> getListPrecioProducts(@RequestBody LuProductoVO input, HttpServletRequest request) {
		
		XiaListPrecioListResponse response = service.getListPrecioProducts(input);
		
		return new ResponseEntity<XiaListPrecioListResponse>(response, HttpStatus.OK);
	}

}
