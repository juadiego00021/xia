package com.mx.xia.repository;

import java.util.List;

import javax.transaction.Transactional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.mx.xia.entity.LuImagenEntity;


@Repository
@Transactional
public interface ImageRepository extends JpaRepository<LuImagenEntity, Integer>{
	
	@Query("FROM LuImagenEntity p where p.idProduct =:idProduct")
	List<LuImagenEntity> getById(@Param("idProduct") int idProduct);
	
//	@Query(" Select p.id, p.idProduct, p.descriptionSort, p.descriptionLong, p.imagen,  FROM LuImagenEntity p Group by p.idProduct")
//	Page<LuImagenEntity> findAllOrder(Pageable pageable);
	

}
