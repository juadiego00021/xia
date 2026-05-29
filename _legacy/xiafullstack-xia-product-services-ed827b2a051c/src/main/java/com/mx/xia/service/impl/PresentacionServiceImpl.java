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

import com.mx.xia.model.LuPresentacionVO;
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaPresentacionResponse;
import com.mx.xia.model.response.XiaPresentacionListResponse;
import com.mx.xia.service.PresentacionService;
import com.mx.xia.service.business.BusinessServices;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/presentacion")
public class PresentacionServiceImpl implements PresentacionService{
	
	@Autowired
	BusinessServices service;

	@GetMapping("/getAll")
	public ResponseEntity<XiaPresentacionListResponse> getListPresentaciones(HttpServletRequest request) {
		
		XiaPresentacionListResponse response = service.getListPresentaciones();
		
		return new ResponseEntity<XiaPresentacionListResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/save")
	public ResponseEntity<XiaPresentacionResponse> savePresentacion(@RequestBody LuPresentacionVO input, HttpServletRequest request) {
		
		XiaPresentacionResponse response = service.savePresentacion(input);
		
		return new ResponseEntity<XiaPresentacionResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/remove")
	public ResponseEntity<XiaRemoveResponse> removePresentacion(@RequestBody LuPresentacionVO input, HttpServletRequest requestt) {
		
		XiaRemoveResponse response = service.removePresentacion(input);
		
		return new ResponseEntity<XiaRemoveResponse>(response, HttpStatus.OK);
	}
	
	

}
