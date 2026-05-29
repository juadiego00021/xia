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
import com.mx.xia.model.LuFabricanteVO;
import com.mx.xia.model.response.XiaFabricanteListResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaFabricanteResponse;
import com.mx.xia.service.FabricanteServices;
import com.mx.xia.service.business.BusinessServices;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/fabricante")
public class FabricanteServiceImpl implements FabricanteServices{
	
	@Autowired
	BusinessServices service;

	@GetMapping("/getAll")
	public ResponseEntity<XiaFabricanteListResponse> getListFabricante(HttpServletRequest request) {
		
		XiaFabricanteListResponse response = service.getListFabricante();

		return new ResponseEntity<XiaFabricanteListResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/saveFabricante")
	public ResponseEntity<XiaFabricanteResponse> saveFabricante(@RequestBody LuFabricanteVO input, HttpServletRequest request) {
		
		XiaFabricanteResponse response = service.saveFabricante(input);

		return new ResponseEntity<XiaFabricanteResponse>(response, HttpStatus.OK);
	}
	
	@PostMapping("/removeFabricante")	
	public ResponseEntity<XiaRemoveResponse> removeFabricante(@RequestBody LuFabricanteVO input, HttpServletRequest request) {
		
		XiaRemoveResponse response = service.removeFabricante(input);
		
		return new ResponseEntity<XiaRemoveResponse>(response, HttpStatus.OK);
	}
	
	
	@PostMapping("/updateFabricante")
	public ResponseEntity<XiaFabricanteResponse> updateFabricante(@RequestBody LuFabricanteVO input, HttpServletRequest request) {
		
		XiaFabricanteResponse response = service.updateFabricante(input);

		return new ResponseEntity<XiaFabricanteResponse>(response, HttpStatus.OK);

	}

}
