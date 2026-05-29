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
import com.mx.xia.model.response.XiaRemoveResponse;
import com.mx.xia.model.response.XiaSegmentoListResponse;
import com.mx.xia.model.response.XiaSegmentoResponse;
import com.mx.xia.service.SegmentoService;
import com.mx.xia.service.business.BusinessServices;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/segmento")
public class SegmentoServiceImpl implements SegmentoService{

	@Autowired
	BusinessServices service;
	
	@GetMapping("/getAll")
	public ResponseEntity<XiaSegmentoListResponse> getListSegmento(HttpServletRequest request) {
		
		XiaSegmentoListResponse response = service.getListSegmento();
		
		return new ResponseEntity<XiaSegmentoListResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/save")
	public ResponseEntity<XiaSegmentoResponse> saveSegmento(@RequestBody LuSegmentoVO input, HttpServletRequest request) {
		
		XiaSegmentoResponse reponse = service.saveSegmento(input);
		
		return new ResponseEntity<XiaSegmentoResponse>(reponse, HttpStatus.OK);
	}

	@PostMapping("/remove")
	public ResponseEntity<XiaRemoveResponse> removeUser(@RequestBody LuSegmentoVO input, HttpServletRequest requestt) {
		
		XiaRemoveResponse response = service.removeSegmento(input);
		
		return new ResponseEntity<XiaRemoveResponse>(response, HttpStatus.OK);
	}
}
