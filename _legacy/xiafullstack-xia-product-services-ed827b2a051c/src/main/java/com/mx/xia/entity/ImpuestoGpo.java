package com.mx.xia.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "impuesto_gpo", schema="system_xia_transactional")
public class ImpuestoGpo {

	private int id;
	private String nombreGpo;
	private String descripcion;

	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "nombre_gpo")
	public String getNombreGpo() {
		return nombreGpo;
	}
	public void setNombreGpo(String nombreGpo) {
		this.nombreGpo = nombreGpo;
	}
	
	@Column(name = "description")
	public String getDescripcion() {
		return descripcion;
	}
	public void setDescripcion(String descripcion) {
		this.descripcion = descripcion;
	}
	
	
}
