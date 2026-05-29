package com.mx.xia.entity;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity  
@Table(name = "lu_imagen", schema="system_xia_transactional")
public class LuImagenEntity {
	
	private int id;
	private int idProduct;
	private String descriptionSort;
	private String descriptionLong;
	private byte[] imagen;
	private Date sFecha;
	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)	
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "id_product")
	public int getIdProduct() {
		return idProduct;
	}
	public void setIdProduct(int idProduct) {
		this.idProduct = idProduct;
	}
	
	@Column(name = "description_sort")
	public String getDescriptionSort() {
		return descriptionSort;
	}
	public void setDescriptionSort(String descriptionSort) {
		this.descriptionSort = descriptionSort;
	}
	
	@Column(name = "description_long")
	public String getDescriptionLong() {
		return descriptionLong;
	}
	public void setDescriptionLong(String descriptionLong) {
		this.descriptionLong = descriptionLong;
	}
	
	@Column(name = "imagen")
	public byte[] getImagen() {
		return imagen;
	}
	public void setImagen(byte[] imagen) {
		this.imagen = imagen;
	}
	
	@Column(name = "s_fecha")
	public Date getsFecha() {
		return sFecha;
	}
	public void setsFecha(Date sFecha) {
		this.sFecha = sFecha;
	}
}
