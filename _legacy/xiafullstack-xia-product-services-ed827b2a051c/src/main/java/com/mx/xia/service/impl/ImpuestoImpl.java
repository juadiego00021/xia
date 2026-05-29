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

import com.mx.xia.model.ImpuestoGpoRelVO;
import com.mx.xia.model.ImpuestoGpoVO;
import com.mx.xia.model.ImpuestoProdGpoVO;
import com.mx.xia.model.ImpuestoVO;
import com.mx.xia.model.ListaPrecioVO;
import com.mx.xia.model.LuProductoVO;
import com.mx.xia.model.response.XiaImpuestoResponse;
import com.mx.xia.model.response.XiaListPrecioListResponse;
import com.mx.xia.model.response.XiaListPrecioResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.service.ImpuestoService;
import com.mx.xia.service.ListaPrecioService;
import com.mx.xia.service.business.BusinessServices;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/impuesto")
public class ImpuestoImpl implements ImpuestoService{

	
	@Autowired
	BusinessServices service;
	
	@GetMapping("/getListaImpuestos")
	@Override
	public ResponseEntity<XiaImpuestoResponse> getListaImpuesto(HttpServletRequest request) {
		XiaImpuestoResponse response = service.getListaImpuesto();
		
		return new ResponseEntity<XiaImpuestoResponse>(response, HttpStatus.OK);
	}

	
	@GetMapping("/getListaGrupos")
	@Override
	public ResponseEntity<XiaImpuestoResponse> getListaGrupos(HttpServletRequest request) {
		XiaImpuestoResponse response = service.getListaGrupo();
		
		return new ResponseEntity<XiaImpuestoResponse>(response, HttpStatus.OK);
	}
	@Override
	@PostMapping("/saveImpuesto")
	public ResponseEntity<XiaImpuestoResponse> saveImpuesto(@RequestBody ImpuestoVO input, HttpServletRequest request) {
		XiaImpuestoResponse reponse = service.saveImpuesto(input);
		
		return new ResponseEntity<XiaImpuestoResponse>(reponse, HttpStatus.OK);
	}

	@Override
	@PostMapping("/saveGrupo")
	public ResponseEntity<XiaImpuestoResponse> saveGrupo(@RequestBody ImpuestoGpoVO input, HttpServletRequest requestt) {
		XiaImpuestoResponse response = service.saveGrupo(input);
		
		return new ResponseEntity<XiaImpuestoResponse>(response, HttpStatus.OK);
	}
	
	@Override
	@PostMapping("/saveGrpRel")
	public ResponseEntity<XiaImpuestoResponse> saveGrpRel(@RequestBody ImpuestoGpoRelVO input, HttpServletRequest requestt) {
		XiaImpuestoResponse response = service.saveGrpRel(input);
		
		return new ResponseEntity<XiaImpuestoResponse>(response, HttpStatus.OK);
	}

	@Override
	@PostMapping("/saveProdGpo")
	public ResponseEntity<XiaImpuestoResponse> saveProdGpo(@RequestBody ImpuestoProdGpoVO input, HttpServletRequest requestt) {
		XiaImpuestoResponse response = service.saveProdGpo(input);
		
		return new ResponseEntity<XiaImpuestoResponse>(response, HttpStatus.OK);
	}
	@Override
	@PostMapping("/getListImpProd")
	public ResponseEntity<XiaImpuestoResponse> getListImpuestoProd(@RequestBody ImpuestoVO input, HttpServletRequest request) {
		
		XiaImpuestoResponse response = service.getImpuestoGpoProd(input.getId());
		
		return new ResponseEntity<XiaImpuestoResponse>(response, HttpStatus.OK);
	}

}
