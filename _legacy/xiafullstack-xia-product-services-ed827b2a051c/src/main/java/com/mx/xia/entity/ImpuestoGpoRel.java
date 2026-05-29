package com.mx.xia.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "impuesto_gpo_rel", schema="system_xia_transactional")
public class ImpuestoGpoRel {

	private int id;
	private int idImpuestoGpo;
	private int idImpuesto;
	private int flag;

	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "id_impuesto_gpo")
	public int getIdImpuestoGpo() {
		return idImpuestoGpo;
	}
	public void setIdImpuestoGpo(int idImpuestoGpo) {
		this.idImpuestoGpo = idImpuestoGpo;
	}
	
	@Column(name = "id_impuesto")
	public int getIdImpuesto() {
		return idImpuesto;
	}
	public void setIdImpuesto(int idImpuesto) {
		this.idImpuesto = idImpuesto;
	}
	@Column(name = "flag")
	public int getFlag() {
		return flag;
	}
	public void setFlag(int flag) {
		this.flag = flag;
	}
	
	
	
}