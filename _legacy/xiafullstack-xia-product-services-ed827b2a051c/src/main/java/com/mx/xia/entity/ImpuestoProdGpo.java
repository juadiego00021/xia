package com.mx.xia.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity  
@Table(name = "impuesto_prod_gpo", schema="system_xia_transactional")
public class ImpuestoProdGpo {

	private int id;
	private int idImpuestoGpoRel;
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
	
	@Column(name = "id_impuesto_gpo_rel")
	public int getIdImpuestoGpoRel() {
		return idImpuestoGpoRel;
	}
	public void setIdImpuestoGpoRel(int idImpuestoGpoRel) {
		this.idImpuestoGpoRel = idImpuestoGpoRel;
	}
	
	@Column(name = "id_prod")
	public int getIdProd() {
		return idProd;
	}
	public void setIdProd(int idProd) {
		this.idProd = idProd;
	}

	
}
