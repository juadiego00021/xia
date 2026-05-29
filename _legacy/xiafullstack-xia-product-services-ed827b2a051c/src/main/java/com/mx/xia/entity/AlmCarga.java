package com.mx.xia.entity;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "alm_carga", schema="system_xia_transactional")
public class AlmCarga {

	private int id;
	private int almOrigen;
	private int almDestino;
	private Date fechaCarga;
	private String statusCarga;
	private String notas;
	private String user;
	private String tipoCarga;
	private String codigo;
	
	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "alm_origen")
	public int getAlmOrigen() {
		return almOrigen;
	}
	public void setAlmOrigen(int almOrigen) {
		this.almOrigen = almOrigen;
	}
	
	@Column(name = "alm_destino")
	public int getAlmDestino() {
		return almDestino;
	}
	public void setAlmDestino(int almDestino) {
		this.almDestino = almDestino;
	}
	
	@Column(name = "fecha_carga")
	public Date getFechaCarga() {
		return fechaCarga;
	}
	public void setFechaCarga(Date fechaCarga) {
		this.fechaCarga = fechaCarga;
	}
	
	@Column(name = "status_carga")
	public String getStatusCarga() {
		return statusCarga;
	}
	public void setStatusCarga(String statusCarga) {
		this.statusCarga = statusCarga;
	}
	
	@Column(name = "notas")
	public String getNotas() {
		return notas;
	}
	public void setNotas(String notas) {
		this.notas = notas;
	}
	
	@Column(name = "user_carga")
	public String getUser() {
		return user;
	}
	public void setUser(String user) {
		this.user = user;
	}
	
	@Column(name = "tipo_carga")
	public String getTipoCarga() {
		return tipoCarga;
	}
	public void setTipoCarga(String tipoCarga) {
		this.tipoCarga = tipoCarga;
	}
	@Column(name = "codigo")
	public String getCodigo() {
		return codigo;
	}
	public void setCodigo(String codigo) {
		this.codigo = codigo;
	}
}
