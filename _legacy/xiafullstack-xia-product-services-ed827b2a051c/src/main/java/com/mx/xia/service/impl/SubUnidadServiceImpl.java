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
import com.mx.xia.model.LuSegmentoVO;
import com.mx.xia.model.LuSubUnidadVO;
import com.mx.xia.model.LuUnidadVO;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaSegmentoListResponse;
import com.mx.xia.model.response.XiaSegmentoResponse;
import com.mx.xia.model.response.XiaSubUnidadListResponse;
import com.mx.xia.model.response.XiaSubUnidadResponse;
import com.mx.xia.model.response.XiaUnidadListResponse;
import com.mx.xia.model.response.XiaUnidadResponse;
import com.mx.xia.service.SegmentoService;
import com.mx.xia.service.SubUnidadService;
import com.mx.xia.service.UnidadService;
import com.mx.xia.service.business.BusinessServices;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/subUnidad")
public class SubUnidadServiceImpl implements SubUnidadService{

	@Autowired
	BusinessServices service;
	
	@GetMapping("/getAll")
	public ResponseEntity<XiaSubUnidadListResponse> getListUnidad(HttpServletRequest request) {
		
		XiaSubUnidadListResponse response = service.getListSubUnidad();
		
		return new ResponseEntity<XiaSubUnidadListResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/save")
	public ResponseEntity<XiaSubUnidadResponse> saveUnidad(@RequestBody LuSubUnidadVO input, HttpServletRequest request) {
		
		XiaSubUnidadResponse reponse = service.saveSubUnidad(input);
		
		return new ResponseEntity<XiaSubUnidadResponse>(reponse, HttpStatus.OK);
	}

	@PostMapping("/remove")
	public ResponseEntity<XiaRemoveResponse> removeUnidad(@RequestBody LuSubUnidadVO input, HttpServletRequest requestt) {
		
		XiaRemoveResponse response = service.removeSubUnidad(input);
		
		return new ResponseEntity<XiaRemoveResponse>(response, HttpStatus.OK);
	}

}
