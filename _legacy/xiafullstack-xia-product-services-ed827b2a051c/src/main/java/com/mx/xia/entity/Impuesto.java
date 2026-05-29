package com.mx.xia.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "impuesto", schema="system_xia_transactional")
public class Impuesto {

	private int id;
	private String tipoImpuesto;
	private String descripcion;
	private String claveImpuesto;
	private double porcentaje;
	private String aplicacion;
	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "tipo_impuesto")
	public String getTipoImpuesto() {
		return tipoImpuesto;
	}
	public void setTipoImpuesto(String tipoImpuesto) {
		this.tipoImpuesto = tipoImpuesto;
	}
	
	@Column(name = "description")
	public String getDescripcion() {
		return descripcion;
	}
	public void setDescripcion(String descripcion) {
		this.descripcion = descripcion;
	}
	
	@Column(name = "clave_impuesto")
	public String getClaveImpuesto() {
		return claveImpuesto;
	}
	public void setClaveImpuesto(String claveImpuesto) {
		this.claveImpuesto = claveImpuesto;
	}
	
	@Column(name = "porcentaje")
	public double getPorcentaje() {
		return porcentaje;
	}
	public void setPorcentaje(double porcentaje) {
		this.porcentaje = porcentaje;
	}
	
	@Column(name = "aplicacion")
	public String getAplicacion() {
		return aplicacion;
	}
	public void setAplicacion(String aplicacion) {
		this.aplicacion = aplicacion;
	}
}
