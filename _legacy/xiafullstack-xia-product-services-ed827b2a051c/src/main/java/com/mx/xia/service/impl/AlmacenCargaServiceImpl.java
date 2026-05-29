package com.mx.xia.service.impl;

import java.util.Date;

import javax.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.mx.xia.model.UserAlmacenVO;
import com.mx.xia.model.response.XiaAlmCargaRequest;
import com.mx.xia.model.response.XiaAlmCargaResponse;
import com.mx.xia.model.response.XiaAlmMovimientoCargaResponse;
import com.mx.xia.model.response.XiaAlmMovimientoResponse;
import com.mx.xia.model.response.XiaAlmStockCargaResponse;
import com.mx.xia.model.response.XiaListUserAlmacenResponse;
import com.mx.xia.model.response.XiaUserAlmacenResponse;
import com.mx.xia.service.AlmacenCargaServices;
import com.mx.xia.service.business.BusinessServices;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping(value = "/carga")
public class AlmacenCargaServiceImpl implements AlmacenCargaServices{
	
	@Autowired
	BusinessServices service;

	@PostMapping("/saveAlmCarga")
	public ResponseEntity<XiaAlmCargaResponse> saveAlmCarga(@RequestBody XiaAlmCargaRequest input, HttpServletRequest request) {
		XiaAlmCargaResponse response = service.saveAlmCarga(input);
		return  new ResponseEntity<XiaAlmCargaResponse>(response, HttpStatus.OK);
	}

	@GetMapping("/getAlmStock")
	public ResponseEntity<XiaAlmStockCargaResponse> getAlmStock(@RequestParam("idAlm") int idAlm, HttpServletRequest request) {
		XiaAlmStockCargaResponse response = service.getAlmStock(idAlm);
		return  new ResponseEntity<XiaAlmStockCargaResponse>(response, HttpStatus.OK);
	}
	
	@GetMapping("/getAlmStockXId")
	public ResponseEntity<XiaAlmStockCargaResponse> getAlmStockXId(@RequestParam("idProd") int idProd, HttpServletRequest request) {
		XiaAlmStockCargaResponse response = service.getAlmStockXId(idProd);
		return  new ResponseEntity<XiaAlmStockCargaResponse>(response, HttpStatus.OK);
	}
	@GetMapping("/getMovimientosAlm")
	public ResponseEntity<XiaAlmMovimientoResponse> getMovientosAlm(@RequestParam("idAlmOrigen") int idAlmOrigen, HttpServletRequest request) {
		XiaAlmMovimientoResponse response = service.getMovientosAlm(idAlmOrigen);
		return  new ResponseEntity<XiaAlmMovimientoResponse>(response, HttpStatus.OK);
	}
	
	@GetMapping("/getMovimientosAlmXDate")
	public ResponseEntity<XiaAlmMovimientoResponse> getMovientosAlmXDate(@RequestParam("idAlmOrigen") int idAlmOrigen, @RequestParam("date1") String date1, @RequestParam("date2") String date2,
			HttpServletRequest request) {
		XiaAlmMovimientoResponse response = service.getMovientosAlmXDate(idAlmOrigen, date1, date2);
		return  new ResponseEntity<XiaAlmMovimientoResponse>(response, HttpStatus.OK);
	}
	
	@GetMapping("/getDetalleMovimientos")
	public ResponseEntity<XiaAlmMovimientoCargaResponse> getDetalleMovientosAlm(@RequestParam("idCarga") int idCarga, HttpServletRequest request) {
		XiaAlmMovimientoCargaResponse response = service.getDetalleMovientosAlm(idCarga);
		return new ResponseEntity<XiaAlmMovimientoCargaResponse>(response, HttpStatus.OK);
	}

	@GetMapping("/getUsuarioAlmacen")
	public ResponseEntity<XiaListUserAlmacenResponse> getUsuarioAlmacen(@RequestParam("idUser")int idUser, HttpServletRequest request) {
		XiaListUserAlmacenResponse response = service.getUsuarioAlmacen(idUser);
		return new ResponseEntity<XiaListUserAlmacenResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/saveUserAlmacen")
	public ResponseEntity<XiaUserAlmacenResponse> saveUsuarioAlmacen(@RequestBody UserAlmacenVO input, HttpServletRequest request) {
		XiaUserAlmacenResponse response = service.saveUsuarioAlmacen(input);
		return new ResponseEntity<XiaUserAlmacenResponse>(response, HttpStatus.OK);
	}

	@PostMapping("/removeUserAlmacen")
	public ResponseEntity<XiaUserAlmacenResponse> removeUsuarioAlmacen(@RequestBody UserAlmacenVO input, HttpServletRequest requestt) {
		XiaUserAlmacenResponse response = service.removeUsuarioAlmacen(input);
		return new ResponseEntity<XiaUserAlmacenResponse>(response, HttpStatus.OK);
	}

	@GetMapping("/updateAlmCargaStatus")
	public ResponseEntity<XiaAlmStockCargaResponse> updateAlmStatusCarga(@RequestParam("idCarga") int idCarga, @RequestParam("status") int status,
			HttpServletRequest request) {
		XiaAlmStockCargaResponse response = service.updateAlmCargaStatus(idCarga, status);
		return  new ResponseEntity<XiaAlmStockCargaResponse>(response, HttpStatus.OK);
	}
}
