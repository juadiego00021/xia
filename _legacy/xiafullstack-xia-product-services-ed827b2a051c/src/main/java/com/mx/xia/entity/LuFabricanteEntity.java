package com.mx.xia.entity;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "lu_fabricante", schema="system_xia_transactional")
public class LuFabricanteEntity {
	
	private int id;
	private String profteCodigo;
	private String profteDescripcion;
	private int sControl;
	private Date sFecha;
	private String sUsuario;
	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "profte_codigo")
	public String getProfteCodigo() {
		return profteCodigo;
	}
	public void setProfteCodigo(String profteCodigo) {
		this.profteCodigo = profteCodigo;
	}
	
	@Column(name = "profte_descripcion")
	public String getProfteDescripcion() {
		return profteDescripcion;
	}
	public void setProfteDescripcion(String profteDescripcion) {
		this.profteDescripcion = profteDescripcion;
	}
	
	@Column(name = "s_control")
	public int getsControl() {
		return sControl;
	}
	public void setsControl(int sControl) {
		this.sControl = sControl;
	}
	
	@Column(name = "s_fecha")
	public Date getsFecha() {
		return sFecha;
	}
	public void setsFecha(Date sFecha) {
		this.sFecha = sFecha;
	}
	
	@Column(name = "s_usuario")
	public String getsUsuario() {
		return sUsuario;
	}
	public void setsUsuario(String sUsuario) {
		this.sUsuario = sUsuario;
	}
	
	

}
