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

import com.mx.xia.model.LuMarcaVO;
import com.mx.xia.model.response.XiaMarcaResponse;
import com.mx.xia.model.response.XiaMarcaListResponse;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.service.MarcaService;
import com.mx.xia.service.business.BusinessServices;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/marca")
public class MarcaServiceImpl implements MarcaService{

	@Autowired
	BusinessServices service;
	
	@GetMapping("/getAll")
	public ResponseEntity<XiaMarcaListResponse> getListUser(HttpServletRequest request) {
		
		XiaMarcaListResponse response = service.getListMarcas();
		
		return new ResponseEntity<XiaMarcaListResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/save")
	public ResponseEntity<XiaMarcaResponse> savePermiso(@RequestBody LuMarcaVO input, HttpServletRequest request) {
		
		XiaMarcaResponse reponse = service.saveMarca(input);
		
		return new ResponseEntity<XiaMarcaResponse>(reponse, HttpStatus.OK);
	}

	@PostMapping("/remove")
	public ResponseEntity<XiaRemoveResponse> removeUser(@RequestBody LuMarcaVO input, HttpServletRequest requestt) {
		
		XiaRemoveResponse response = service.removeMarca(input);
		
		return new ResponseEntity<XiaRemoveResponse>(response, HttpStatus.OK);
	}
}
