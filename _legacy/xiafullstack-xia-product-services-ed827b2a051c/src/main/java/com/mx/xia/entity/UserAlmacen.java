package com.mx.xia.entity;


import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity  
@Table(name = "user_almacen", schema="system_xia_transactional")
public class UserAlmacen {

	private int id;
	private int idAlmacen;
	private int idUser;
	private int group;
	
	
	@Id
	@Column(name = "id")			   
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	@Column(name = "id_almacen")
	public int getIdAlmacen() {
		return idAlmacen;
	}
	public void setIdAlmacen(int idAlmacen) {
		this.idAlmacen = idAlmacen;
	}
	
	@Column(name = "id_user")
	public int getIdUser() {
		return idUser;
	}
	public void setIdUser(int idUser) {
		this.idUser = idUser;
		this.group = group;
	
	}
	
	@Column(name = "id_group")
	public int getGroup() {
		return group;
	}
	public void setGroup(int group) {
		this.group = group;
	}

	
}
