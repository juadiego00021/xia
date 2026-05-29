package com.mx.xia.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "alm_carga_pro", schema="system_xia_transactional")
public class AlmCargaProd {
	
	private int id;
	private int idAlm;
	private int idProd;
	private String codigoSku;
	private double cantidad;
	private int idCarga;
	private double precioUnitario;

	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "id_alm")
	public int getIdAlm() {
		return idAlm;
	}
	public void setIdAlm(int idAlm) {
		this.idAlm = idAlm;
	}
	
	@Column(name = "id_prod")
	public int getIdProd() {
		return idProd;
	}
	public void setIdProd(int idProd) {
		this.idProd = idProd;
	}
	
	@Column(name = "codigo_sku")
	public String getCodigoSku() {
		return codigoSku;
	}
	public void setCodigoSku(String codigoSku) {
		this.codigoSku = codigoSku;
	}
	
	@Column(name = "cantidad")
	public double getCantidad() {
		return cantidad;
	}
	public void setCantidad(double cantidad) {
		this.cantidad = cantidad;
	}
	@Column(name = "id_carga")
	public int getIdCarga() {
		return idCarga;
	}
	public void setIdCarga(int idCarga) {
		this.idCarga = idCarga;
	}
	
	@Column(name = "precio_unitario")
	public double getPrecioUnitario() {
		return precioUnitario;
	}
	public void setPrecioUnitario(double precioUnitario) {
		this.precioUnitario = precioUnitario;
	}
}
