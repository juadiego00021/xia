package com.mx.xia.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "alm_carga_stock", schema="system_xia_transactional")
public class AlmCargaStock {
	
	private int id;
	private String codigoSku;
	private String desCorta;
	private double stockMin;
	private double stockMax;
	private double stockAct;
	private int facConvert;
	private int idAlm;
	private int idProd;
	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "codigo_sku")
	public String getCodigoSku() {
		return codigoSku;
	}
	public void setCodigoSku(String codigoSku) {
		this.codigoSku = codigoSku;
	}
	
	@Column(name = "des_corta")
	public String getDesCorta() {
		return desCorta;
	}
	public void setDesCorta(String desCorta) {
		this.desCorta = desCorta;
	}
	
	@Column(name = "stock_min")
	public double getStockMin() {
		return stockMin;
	}
	public void setStockMin(double stockMin) {
		this.stockMin = stockMin;
	}
	
	@Column(name = "stock_max")
	public double getStockMax() {
		return stockMax;
	}
	public void setStockMax(double stockMax) {
		this.stockMax = stockMax;
	}
	
	@Column(name = "stock_act")
	public double getStockAct() {
		return stockAct;
	}
	public void setStockAct(double stockAct) {
		this.stockAct = stockAct;
	}
	
	@Column(name = "fac_convert")
	public int getFacConvert() {
		return facConvert;
	}
	public void setFacConvert(int facConvert) {
		this.facConvert = facConvert;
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
	
	
}
